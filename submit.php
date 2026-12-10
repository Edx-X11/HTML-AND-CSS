<?php
// Contact form handler: emails the message to you, then shows the thank-you page.

// Only accept form posts
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: contact.html");
    exit;
}

// Remove line breaks so nothing can be smuggled into the email headers
function single_line($value) {
    return trim(str_replace(["\r", "\n"], " ", (string) $value));
}

$name    = single_line($_POST["name"]    ?? "");
$email   = single_line($_POST["email"]   ?? "");
$mobile  = single_line($_POST["mobile"]  ?? "");
$message = trim((string) ($_POST["message"] ?? ""));

// Basic checks: a real-looking email address, a name and a message, sensible lengths
if ($name === "" || $message === "" || !filter_var($email, FILTER_VALIDATE_EMAIL)
    || strlen($name) > 100 || strlen($mobile) > 30 || strlen($message) > 5000) {
    http_response_code(400);
    echo "Please fill in your name, a valid email address and a message, then try again.";
    exit;
}

$to      = "your-email@example.com";      // Change this to your email address
$from    = "no-reply@example.com";        // Change this to an address on your own website's domain
$subject = "New Contact Form Submission";

$body  = "Name: $name\n";
$body .= "Email: $email\n";
$body .= "Mobile Number: $mobile\n";
$body .= "Message:\n$message\n";

// The visitor's address goes in Reply-To (already checked above), never in From,
// so replying works but the form can't be used to send mail as someone else.
$headers  = "From: $from\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

if (mail($to, $subject, $body, $headers)) {
    header("Location: thank-you.html");
    exit;
}

http_response_code(500);
echo "Oops! Something went wrong. Please try again later.";
