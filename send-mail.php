
<?php

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

/* ==========================================
   MAHENDRA VARMA CANCER CARE
   CONTACT + APPOINTMENT EMAIL HANDLER
   SMTP AUTHENTICATION
========================================== */

// Load PHPMailer files
require __DIR__ . '/PHPMailer/src/Exception.php';
require __DIR__ . '/PHPMailer/src/PHPMailer.php';
require __DIR__ . '/PHPMailer/src/SMTP.php';


/* ==========================================
   REQUEST METHOD
========================================== */

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    exit("Method not allowed");
}


/* ==========================================
   SMTP CONFIGURATION
========================================== */

// Get these details from cPanel > Email Accounts > Connect Devices

$smtpHost = "YOUR_CPanel_SMTP_HOST";

$smtpUsername = "YOUR_CPANEL_EMAIL@yourdomain.com";

$smtpPassword = "YOUR_CPANEL_EMAIL_PASSWORD";

$smtpPort = 465;

// Admin receiving email
$adminEmail = "bmvarma10@gmail.com";

$siteName = "Mahendra Varma Cancer Care";


/* ==========================================
   FORM TYPE
========================================== */

$formType = trim($_POST["form_type"] ?? "");

if (!in_array($formType, ["contact", "appointment"], true)) {
    http_response_code(400);
    exit("Invalid form");
}

$page = ($formType === "appointment")
    ? "appointment.html"
    : "contact.html";


/* ==========================================
   REDIRECT FUNCTION
========================================== */

function redirectStatus($page, $status)
{
    header("Location: " . $page . "?status=" . $status);
    exit;
}


/* ==========================================
   SPAM PROTECTION
========================================== */

if (!empty($_POST["website"])) {
    redirectStatus($page, "error");
}


/* ==========================================
   REQUIRED FIELD VALIDATION
========================================== */

if ($formType === "contact") {

    $requiredFields = [
        "Name",
        "Phone",
        "Message"
    ];

} else {

    $requiredFields = [
        "First_name",
        "Last_name",
        "Mobile",
        "Date",
        "Time",
        "Concern",
        "Summary"
    ];

}

foreach ($requiredFields as $field) {

    if (
        !isset($_POST[$field]) ||
        !is_string($_POST[$field]) ||
        trim($_POST[$field]) === ""
    ) {
        redirectStatus($page, "error");
    }

}


/* ==========================================
   VISITOR EMAIL VALIDATION
========================================== */

$visitorEmail = $_POST["Email"] ?? "";

if (!is_string($visitorEmail)) {
    redirectStatus($page, "error");
}

$visitorEmail = trim($visitorEmail);

if (
    $visitorEmail !== "" &&
    !filter_var($visitorEmail, FILTER_VALIDATE_EMAIL)
) {
    redirectStatus($page, "error");
}


/* ==========================================
   PREPARE FORM DETAILS
========================================== */

$details = [];

foreach ($_POST as $key => $value) {

    if (in_array($key, ["form_type", "website"], true)) {
        continue;
    }

    if (is_array($value)) {
        $value = implode(", ", array_map("strval", $value));
    }

    if (!is_string($value)) {
        continue;
    }

    $value = trim(strip_tags($value));

    if ($value !== "") {

        $label = ucwords(
            str_replace(
                ["_", "-"],
                " ",
                $key
            )
        );

        $details[] = $label . ": " . $value;
    }

}


/* ==========================================
   EMAIL SUBJECT
========================================== */

if ($formType === "appointment") {

    $subject = "New Appointment Request - " . $siteName;

} else {

    $subject = "New Contact Enquiry - " . $siteName;

}


/* ==========================================
   EMAIL MESSAGE
========================================== */

$message  = "New " . ucfirst($formType) . " Submission\n\n";

$message .= "Website: " . $siteName . "\n";

$message .= "Date: " . date("d-m-Y h:i A") . "\n\n";

$message .= "Submitted Details:\n";

$message .= "--------------------------------------\n\n";

$message .= implode("\n\n", $details);

$message .= "\n\n--------------------------------------\n";


/* ==========================================
   SEND EMAIL USING SMTP
========================================== */

$mail = new PHPMailer(true);

try {

    // SMTP configuration
    $mail->isSMTP();

    $mail->Host = $smtpHost;

    $mail->SMTPAuth = true;

    $mail->Username = $smtpUsername;

    $mail->Password = $smtpPassword;

    // Secure SSL connection
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;

    $mail->Port = $smtpPort;

    // Email configuration
    $mail->CharSet = "UTF-8";

    $mail->setFrom(
        $smtpUsername,
        $siteName
    );

    // Admin receiving email
    $mail->addAddress($adminEmail);

    // Visitor reply address
    if ($visitorEmail !== "") {
        $mail->addReplyTo($visitorEmail);
    }

    // Email subject and body
    $mail->Subject = $subject;

    $mail->isHTML(false);

    $mail->Body = $message;

    // Send email
    $mail->send();

    // SMTP server accepted the message
    redirectStatus($page, "success");

} catch (\Throwable $e) {

    // Store actual SMTP error in hosting error log
    error_log(
        "Mahendra Varma Cancer Care SMTP Error: "
        . $e->getMessage()
    );

    redirectStatus($page, "error");

}

?>
