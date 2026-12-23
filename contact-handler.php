<?php
header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit;
}

/* ---------- helpers ---------- */

// Single-line, trimmed, length-limited (also blocks header injection)
function clean($value, $max = 200) {
    if (is_array($value)) { return ''; }
    $value = trim((string)($value ?? ''));
    $value = preg_replace('/[\r\n\t]+/', ' ', $value);
    return mb_substr($value, 0, $max, 'UTF-8');
}

// Array of single-line strings (checkbox groups)
function clean_list($value, $max = 200) {
    if (!is_array($value)) { $value = ($value === null || $value === '') ? [] : [$value]; }
    $out = [];
    foreach ($value as $v) {
        $v = clean($v, $max);
        if ($v !== '') { $out[] = $v; }
    }
    return array_values(array_unique($out));
}

function fail($code, $msg) {
    http_response_code($code);
    echo json_encode(['success' => false, 'error' => $msg]);
    exit;
}

/* ---------- short forms (demo / contact): no project details ---------- */
if (!isset($_POST['project_name'])) {
    $name  = clean($_POST['name'] ?? '');
    $email = clean($_POST['email'] ?? '');
    if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        fail(400, 'Name and a valid email are required');
    }
    $body = "NEW WEBSITE REQUEST (demo.induspmo.com)\n\n";
    foreach ($_POST as $key => $value) {
        $value = is_array($value) ? implode(', ', clean_list($value)) : mb_substr(trim((string)$value), 0, 5000, 'UTF-8');
        $body .= ucfirst(clean($key, 40)) . ': ' . $value . "\n";
    }
    $headers = "MIME-Version: 1.0\r\nFrom: INDUS PMO Website <no-reply@induspmo.com>\r\nReply-To: $email\r\nContent-Type: text/plain; charset=UTF-8";
    if (mail('projects@induspmo.com', 'Demo site request', $body, $headers)) {
        echo json_encode(['success' => true]);
        exit;
    }
    fail(500, 'Failed to send message');
}

/* ---------- 1. Corporate & contact ---------- */
$company = clean($_POST['company'] ?? '');
$name    = clean($_POST['name'] ?? '');            // representative name & title
$email   = clean($_POST['email'] ?? '');
$phoneCode = clean($_POST['phone_code'] ?? '', 8);
$phone   = clean($_POST['phone'] ?? '', 50);
$phoneFull = $phone !== '' ? trim($phoneCode . ' ' . $phone) : '';

/* ---------- 2. Project metadata ---------- */
$projectName = clean($_POST['project_name'] ?? '');
$sectors     = clean_list($_POST['sectors'] ?? []);
$timezone    = clean($_POST['timezone'] ?? '');

/* ---------- 3. Technical resource requirements ---------- */
$roles          = clean_list($_POST['roles'] ?? []);
$totalResources = (int)($_POST['total_resources'] ?? 0);
// Human-readable table built by the form script (one role per line). Keep line breaks, strip control chars.
$summaryRaw = (string)($_POST['resource_summary'] ?? '');
$summaryRaw = mb_substr($summaryRaw, 0, 6000, 'UTF-8');
$summaryLines = [];
foreach (preg_split('/\r\n|\r|\n/', $summaryRaw) as $line) {
    $line = trim(preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F]/', '', $line));
    if ($line !== '') { $summaryLines[] = $line; }
}

/* ---------- 4. Execution timeline ---------- */
$deploymentDate = clean($_POST['deployment_date'] ?? '', 20);
$duration       = clean($_POST['duration'] ?? '');
$message        = trim((string)($_POST['message'] ?? ''));      // optional
$message        = mb_substr($message, 0, 5000, 'UTF-8');

/* ---------- validation ---------- */
if ($company === '' || $name === '' || $email === '' || $projectName === ''
    || $timezone === '' || $deploymentDate === '' || $duration === '') {
    fail(400, 'Missing required fields');
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    fail(400, 'Invalid email address');
}
if (count($sectors) === 0) {
    fail(400, 'Please select at least one sector');
}
if (count($roles) === 0) {
    fail(400, 'Please select at least one role');
}
$d = DateTime::createFromFormat('Y-m-d', $deploymentDate);
if (!$d || $d->format('Y-m-d') !== $deploymentDate) {
    fail(400, 'Invalid deployment date');
}

/* ---------- build the email ---------- */
$to = 'projects@induspmo.com';
$subjectText = 'Manpower proposal request: ' . $projectName . ' (' . $company . ')';
$subject = mb_encode_mimeheader($subjectText, 'UTF-8', 'B', "\r\n");

$line = str_repeat('-', 48) . "\n";

$body  = "NEW PROJECT MANPOWER PROPOSAL REQUEST\n";
$body .= $line;

$body .= "\n1. CORPORATE & CONTACT DETAILS\n";
$body .= "Company: $company\n";
$body .= "Representative: $name\n";
$body .= "Email: $email\n";
$body .= "Contact Number: " . ($phoneFull !== '' ? $phoneFull : '-') . "\n";

$body .= "\n2. PROJECT METADATA\n";
$body .= "Project: $projectName\n";
$body .= "Asset Sectors: " . implode(', ', $sectors) . "\n";
$body .= "Project Time Zone: $timezone\n";

$body .= "\n3. TECHNICAL RESOURCE REQUIREMENTS\n";
if ($summaryLines) {
    $body .= implode("\n", $summaryLines) . "\n";
} else {
    $body .= implode("\n", array_map(function ($r) { return '- ' . $r; }, $roles)) . "\n";
}
$body .= "Total resources requested: " . ($totalResources > 0 ? $totalResources : '-') . "\n";

$body .= "\n4. EXECUTION TIMELINE\n";
$body .= "Target Deployment Date: $deploymentDate\n";
$body .= "Engagement Duration: $duration\n";

if ($message !== '') {
    $body .= "\nADDITIONAL REQUIREMENTS\n" . $message . "\n";
}

$headers   = [];
$headers[] = 'MIME-Version: 1.0';
$headers[] = 'From: INDUS PMO Website <no-reply@induspmo.com>';
$headers[] = 'Reply-To: ' . $email;   // plain address: name is free text, so keep it out of headers
$headers[] = 'Content-Type: text/plain; charset=UTF-8';
$headers[] = 'Content-Transfer-Encoding: 8bit';

$sent = mail($to, $subject, $body, implode("\r\n", $headers));

if ($sent) {
    echo json_encode(['success' => true]);
} else {
    fail(500, 'Failed to send message');
}