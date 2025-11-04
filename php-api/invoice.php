<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once 'database.php';

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        handleGetInvoices($conn);
        break;
    case 'POST':
        handleCreateInvoice($conn);
        break;
    case 'PUT':
        handleUpdateInvoice($conn);
        break;
    case 'DELETE':
        handleDeleteInvoice($conn);
        break;
    default:
        http_response_code(405);
        echo json_encode(['error' => 'Method not allowed']);
}

function handleGetInvoices($conn) {
    $result = $conn->query("SELECT * FROM invoices ORDER BY created_at DESC");
    
    if (!$result) {
        http_response_code(500);
        echo json_encode(['error' => $conn->error]);
        return;
    }
    
    $invoices = [];
    while ($row = $result->fetch_assoc()) {
        $invoices[] = $row;
    }
    
    echo json_encode($invoices);
}

function handleCreateInvoice($conn) {
    $data = json_decode(file_get_contents("php://input"), true);
    
    if (!isset($data['invoice_number']) || !isset($data['description']) || !isset($data['qty']) || !isset($data['price'])) {
        http_response_code(400);
        echo json_encode(['error' => 'Missing required fields']);
        return;
    }
    
    $total = $data['qty'] * $data['price'];
    
    $stmt = $conn->prepare("INSERT INTO invoices (invoice_number, description, qty, price, total) VALUES (?, ?, ?, ?, ?)");
    $stmt->bind_param("ssidi", $data['invoice_number'], $data['description'], $data['qty'], $data['price'], $total);
    
    if ($stmt->execute()) {
        http_response_code(201);
        echo json_encode(['id' => $conn->insert_id, 'message' => 'Invoice created successfully']);
    } else {
        http_response_code(500);
        echo json_encode(['error' => $stmt->error]);
    }
    
    $stmt->close();
}

function handleUpdateInvoice($conn) {
    $data = json_decode(file_get_contents("php://input"), true);
    
    if (!isset($data['id']) || !isset($data['invoice_number']) || !isset($data['description']) || !isset($data['qty']) || !isset($data['price'])) {
        http_response_code(400);
        echo json_encode(['error' => 'Missing required fields']);
        return;
    }
    
    $total = $data['qty'] * $data['price'];
    
    $stmt = $conn->prepare("UPDATE invoices SET invoice_number = ?, description = ?, qty = ?, price = ?, total = ? WHERE id = ?");
    $stmt->bind_param("ssidii", $data['invoice_number'], $data['description'], $data['qty'], $data['price'], $total, $data['id']);
    
    if ($stmt->execute()) {
        echo json_encode(['message' => 'Invoice updated successfully']);
    } else {
        http_response_code(500);
        echo json_encode(['error' => $stmt->error]);
    }
    
    $stmt->close();
}

function handleDeleteInvoice($conn) {
    $data = json_decode(file_get_contents("php://input"), true);
    
    if (!isset($data['id'])) {
        http_response_code(400);
        echo json_encode(['error' => 'ID is required']);
        return;
    }
    
    $stmt = $conn->prepare("DELETE FROM invoices WHERE id = ?");
    $stmt->bind_param("i", $data['id']);
    
    if ($stmt->execute()) {
        echo json_encode(['message' => 'Invoice deleted successfully']);
    } else {
        http_response_code(500);
        echo json_encode(['error' => $stmt->error]);
    }
    
    $stmt->close();
}
?>
