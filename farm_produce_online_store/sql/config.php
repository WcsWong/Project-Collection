<?php
require_once __DIR__ . '/config.local.php';

$db = mysqli_connect($db_host, $db_user, $db_pass, $db_name);
if (!$db) {
    http_response_code(500);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['error' => 'DB connect failed']);
    exit;
}
mysqli_set_charset($db, 'utf8');

$table = 'tblproduct';
