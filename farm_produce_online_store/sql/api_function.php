<?php
header('Content-Type: application/json; charset=utf-8');

$method   = $_SERVER['REQUEST_METHOD'];
$pathInfo = isset($_SERVER['PATH_INFO']) ? trim($_SERVER['PATH_INFO'], '/') : '';
$request  = $pathInfo === '' ? [] : explode('/', $pathInfo);

require_once __DIR__ . '/config.php';  // sets $db and $table = 'tblproduct'

// key field and value from URL, e.g. /code/P001
$fld = '';
$key = '';

if (count($request) >= 2) {
    $fld = preg_replace('/[^a-z0-9_]+/i', '', array_shift($request));
    $key = mysqli_real_escape_string($db, array_shift($request));
}

// read JSON body
$rawInput = file_get_contents('php://input');
$input    = $rawInput !== '' ? json_decode($rawInput, true) : null;

// build SET clause from JSON
$set = '';
if (is_array($input)) {
    foreach ($input as $col => $val) {
        $col = preg_replace('/[^a-z0-9_]+/i', '', $col);
        $val = mysqli_real_escape_string($db, (string)$val);
        $set .= ($set ? ',' : '') . "$col=\"$val\"";
    }
}

// create SQL
switch ($method) {
  case 'GET':
    $sql = "SELECT * FROM `$table`" . ($key ? " WHERE $fld='$key'" : '');
    break;
  case 'PUT':
    $sql = "UPDATE `$table` SET $set WHERE " . ($key ? "$fld='$key'" : "0=1");
    break;
  case 'POST':
    $sql = "INSERT INTO `$table` SET $set";
    break;
  case 'DELETE':
    $sql = "DELETE FROM `$table` WHERE " . ($key ? "$fld='$key'" : "0=1");
    break;
  default:
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$result = mysqli_query($db, $sql);

if ($result === false) {
    http_response_code(500);
    echo json_encode(['error' => mysqli_error($db)]);
} else {
    if ($method === 'GET') {
        $rows = [];
        while ($row = mysqli_fetch_object($result)) {
            $rows[] = $row;
        }
        echo json_encode($rows);
    } elseif ($method === 'POST') {
        echo json_encode(['insert_id' => mysqli_insert_id($db)]);
    } else {
        echo json_encode(['affected' => mysqli_affected_rows($db)]);
    }
}

mysqli_close($db);
