<?php
header('Content-Type: application/json');

// get the HTTP method, path and body of the request
$method = $_SERVER['REQUEST_METHOD'];
$request = explode('/', trim($_SERVER['PATH_INFO'], '/'));
$input = json_decode(file_get_contents('php://input'), true);

$db = mysqli_connect('localhost', 'root', '', 'vueproject');
mysqli_set_charset($db, 'utf8');

$table = "tblenquiry";

// retrieve the search key field name and value from the path
$fld = preg_replace('/[^a-z0-9_]+/i', '', array_shift($request));
$key = array_shift($request);

// retrieve the data to prepare set values
if (isset($input)) {
    $columns = preg_replace('/[^a-z0-9_]+/i', '', array_keys($input));
    $values = array_map(function ($value) use ($db) {
        if ($value === null) return null;
        return mysqli_real_escape_string($db, (string)$value);
    }, array_values($input));

    $set = '';
    for ($i = 0; $i < count($columns); $i++) {
        $set .= ($i > 0 ? ',' : '') . '`' . $columns[$i] . '`=';
        $set .= ($values[$i] === null ? 'NULL' : '"' . $values[$i] . '"');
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
        echo json_encode(['success' => false, 'message' => 'Invalid HTTP method']);
        exit;
}

$result = mysqli_query($db, $sql);
$response = [];

// execute SQL statement
if ($result) {
    if ($method == 'GET') {
        $data = [];
        while ($row = mysqli_fetch_object($result)) {
            $data[] = $row;
        }
        $response = ['success' => true, 'data' => $data];
    } elseif ($method == 'POST') {
        $response = ['success' => true, 'id' => mysqli_insert_id($db)];
    } else {
        $response = ['success' => true, 'affected_rows' => mysqli_affected_rows($db)];
    }
} else {
    $response = ['success' => false, 'message' => mysqli_error($db)];
}

echo json_encode($response);

// close mysql connection
mysqli_close($db);
?>
