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
        handleGetBillings($conn);
        break;
    case 'POST':
        handleCreateBilling($conn);
        break;
    case 'PUT':
        handleUpdateBilling($conn);
        break;
    case 'DELETE':
        handleDeleteBilling($conn);
        break;
    default:
        http_response_code(405);
        echo json_encode(['error' => 'Method not allowed']);
}

function handleGetBillings($conn) {
    $result = $conn->query("SELECT * FROM billings ORDER BY created_at DESC");
    
    if (!$result) {
        http_response_code(500);
        echo json_encode(['error' => $conn->error]);
        return;
    }
    
    $billings = [];
    while ($row = $result->fetch_assoc()) {
        $billings[] = $row;
    }
    
    echo json_encode($billings);
}

function handleCreateBilling($conn) {
    $data = json_decode(file_get_contents("php://input"), true);
    
    if (!isset($data['billing_number']) || !isset($data['description']) || !isset($data['qty']) || !isset($data['price'])) {
        http_response_code(400);
        echo json_encode(['error' => 'Missing required fields']);
        return;
    }
    
    $total = $data['qty'] * $data['price'];
    
    $stmt = $conn->prepare("INSERT INTO billings (billing_number, description, qty, price, total) VALUES (?, ?, ?, ?, ?)");
    $stmt->bind_param("ssidi", $data['billing_number'], $data['description'], $data['qty'], $data['price'], $total);
    
    if ($stmt->execute()) {
        http_response_code(201);
        echo json_encode(['id' => $conn->insert_id, 'message' => 'Billing created successfully']);
    } else {
        http_response_code(500);
        echo json_encode(['error' => $stmt->error]);
    }
    
    $stmt->close();
}

function handleUpdateBilling($conn) {
    $data = json_decode(file_get_contents("php://input"), true);
    
    if (!isset($data['id']) || !isset($data['billing_number']) || !isset($data['description']) || !isset($data['qty']) || !isset($data['price'])) {
        http_response_code(400);
        echo json_encode(['error' => 'Missing required fields']);
        return;
    }
    
    $total = $data['qty'] * $data['price'];
    
    $stmt = $conn->prepare("UPDATE billings SET billing_number = ?, description = ?, qty = ?, price = ?, total = ? WHERE id = ?");
    $stmt->bind_param("ssidii", $data['billing_number'], $data['description'], $data['qty'], $data['price'], $total, $data['id']);
    
    if ($stmt->execute()) {
        echo json_encode(['message' => 'Billing updated successfully']);
    } else {
        http_response_code(500);
        echo json_encode(['error' => $stmt->error]);
    }
    
    $stmt->close();
}

function handleDeleteBilling($conn) {
    $data = json_decode(file_get_contents("php://input"), true);
    
    if (!isset($data['id'])) {
        http_response_code(400);
        echo json_encode(['error' => 'ID is required']);
        return;
    }
    
    $stmt = $conn->prepare("DELETE FROM billings WHERE id = ?");
    $stmt->bind_param("i", $data['id']);
    
    if ($stmt->execute()) {
        echo json_encode(['message' => 'Billing deleted successfully']);
    } else {
        http_response_code(500);
        echo json_encode(['error' => $stmt->error]);
    }
    
    $stmt->close();
}
?>
