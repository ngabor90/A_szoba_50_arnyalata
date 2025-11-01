<?php
/**
 * Email Sending API Endpoint
 * 
 * Handles contact form submissions via EmailJS API
 * Requires .env file with EmailJS credentials in pass/ directory
 */

// ========================================
// CORS & HEADERS CONFIGURATION
// ========================================
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendError("Only POST method is allowed", 405);
}

// ========================================
// ENVIRONMENT CONFIGURATION
// ========================================
function loadEnvironment() {
    $envPath = __DIR__ . "/pass/.env";
    
    if (!file_exists($envPath)) {
        sendError("Configuration file not found", 500);
    }
    
    $env = parse_ini_file($envPath);
    
    if (!$env || !isset($env['EMAILJS_SERVICE_ID']) || !isset($env['EMAILJS_TEMPLATE_ID']) || !isset($env['EMAILJS_PUBLIC_KEY'])) {
        sendError("Invalid configuration file", 500);
    }
    
    return $env;
}

// ========================================
// INPUT VALIDATION
// ========================================
function getJsonInput() {
    $input = file_get_contents('php://input');
    $data = json_decode($input, true);
    
    if (json_last_error() !== JSON_ERROR_NONE) {
        sendError("Invalid JSON format: " . json_last_error_msg(), 400);
    }
    
    return $data;
}

function validateFormData($data) {
    $requiredFields = ['form_name', 'input-email', 'input-phone', 'input-subject', 'input-text'];
    $missingFields = [];
    
    foreach ($requiredFields as $field) {
        if (!isset($data[$field]) || trim($data[$field]) === '') {
            $missingFields[] = $field;
        }
    }
    
    if (!empty($missingFields)) {
        sendError("Missing required fields: " . implode(', ', $missingFields), 400);
    }
    
    // Validate email format
    if (!filter_var($data['input-email'], FILTER_VALIDATE_EMAIL)) {
        sendError("Invalid email format", 400);
    }
    
    // Sanitize inputs
    return [
        'form_name' => htmlspecialchars(trim($data['form_name']), ENT_QUOTES, 'UTF-8'),
        'input-email' => filter_var($data['input-email'], FILTER_SANITIZE_EMAIL),
        'input-phone' => htmlspecialchars(trim($data['input-phone']), ENT_QUOTES, 'UTF-8'),
        'input-subject' => htmlspecialchars(trim($data['input-subject']), ENT_QUOTES, 'UTF-8'),
        'input-text' => htmlspecialchars(trim($data['input-text']), ENT_QUOTES, 'UTF-8')
    ];
}

// ========================================
// EMAILJS API INTEGRATION
// ========================================
function sendEmailViaEmailJS($env, $formData) {
    $payload = [
        'service_id' => $env['EMAILJS_SERVICE_ID'],
        'template_id' => $env['EMAILJS_TEMPLATE_ID'],
        'user_id' => $env['EMAILJS_PUBLIC_KEY'],
        'template_params' => $formData
    ];
    
    $ch = curl_init('https://api.emailjs.com/api/v1.0/email/send');
    
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => json_encode($payload),
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
        CURLOPT_TIMEOUT => 30,
        CURLOPT_SSL_VERIFYPEER => true
    ]);
    
    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $curlError = curl_error($ch);
    
    curl_close($ch);
    
    // Handle cURL errors
    if ($curlError) {
        error_log("EmailJS cURL Error: " . $curlError);
        sendError("Failed to connect to email service", 500);
    }
    
    // Handle HTTP errors
    if ($httpCode !== 200) {
        error_log("EmailJS API Error - HTTP $httpCode: " . $response);
        sendError("Email service returned error (HTTP $httpCode)", 500);
    }
    
    // Parse response
    $responseData = json_decode($response, true);
    
    if (json_last_error() !== JSON_ERROR_NONE) {
        error_log("EmailJS Invalid Response: " . $response);
        sendError("Invalid response from email service", 500);
    }
    
    return $responseData;
}

// ========================================
// RESPONSE HELPERS
// ========================================
function sendSuccess($data = null) {
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'Email sent successfully',
        'data' => $data
    ]);
    exit;
}

function sendError($message, $code = 400) {
    http_response_code($code);
    echo json_encode([
        'success' => false,
        'error' => $message
    ]);
    error_log("Email API Error ($code): $message");
    exit;
}

// ========================================
// MAIN EXECUTION
// ========================================
try {
    // Load environment variables
    $env = loadEnvironment();
    
    // Get and validate input
    $rawData = getJsonInput();
    $formData = validateFormData($rawData);
    
    // Send email via EmailJS
    $response = sendEmailViaEmailJS($env, $formData);
    
    // Log success (optional - remove in production if not needed)
    error_log("Email sent successfully to: " . $formData['input-email']);
    
    // Return success response
    sendSuccess($response);
    
} catch (Exception $e) {
    error_log("Unexpected error: " . $e->getMessage());
    sendError("An unexpected error occurred", 500);
}