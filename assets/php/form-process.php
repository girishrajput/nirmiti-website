<?php
header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'status' => 'error',
        'message' => 'Method not allowed.'
    ]);
    exit;
}

function sanitize_single_line($value) {
    $cleaned = trim((string)$value);
    $cleaned = str_replace(["\r", "\n"], ' ', $cleaned);
    return htmlspecialchars(strip_tags($cleaned), ENT_QUOTES, 'UTF-8');
}

function sanitize_multiline($value) {
    $cleaned = trim((string)$value);
    return htmlspecialchars(strip_tags($cleaned), ENT_QUOTES, 'UTF-8');
}

$errors = [];

$name = isset($_POST['name']) ? sanitize_single_line($_POST['name']) : '';
$emailRaw = isset($_POST['email']) ? trim(str_replace(["\r", "\n"], '', (string)$_POST['email'])) : '';
$email = filter_var($emailRaw, FILTER_VALIDATE_EMAIL) ? $emailRaw : '';
$msg_subject = isset($_POST['msg_subject']) ? sanitize_single_line($_POST['msg_subject']) : '';
$phone_number = isset($_POST['phone_number']) ? sanitize_single_line($_POST['phone_number']) : '';
$message = isset($_POST['message']) ? sanitize_multiline($_POST['message']) : '';

if ($name === '') {
    $errors[] = 'Name is required.';
}
if ($email === '') {
    $errors[] = 'A valid email address is required.';
}
if ($msg_subject === '') {
    $errors[] = 'Subject is required.';
}
if ($phone_number === '') {
    $errors[] = 'Phone number is required.';
}
if ($message === '') {
    $errors[] = 'Message is required.';
}

if (!empty($errors)) {
    http_response_code(422);
    echo json_encode([
        'status' => 'error',
        'message' => implode(' ', $errors)
    ]);
    exit;
}

$EmailTo = 'info@nirmitiinfosystems.com';
$Subject = 'New Inquiry: ' . $msg_subject;

$Body = "Name: {$name}\n";
$Body .= "Email: {$email}\n";
$Body .= "Phone Number: {$phone_number}\n";
$Body .= "Subject: {$msg_subject}\n";
$Body .= "Message:\n{$message}\n";

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: Nirmiti Infosystems Website <info@nirmitiinfosystems.com>',
    'Reply-To: ' . $email
];

$success = @mail($EmailTo, $Subject, $Body, implode("\r\n", $headers));

if ($success) {
    echo json_encode([
        'status' => 'success',
        'message' => 'Thank you! Your message has been sent to Nirmiti Infosystems.'
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        'status' => 'error',
        'message' => 'Unable to send email from this server. Please email info@nirmitiinfosystems.com or call +91 6352945251.'
    ]);
}
