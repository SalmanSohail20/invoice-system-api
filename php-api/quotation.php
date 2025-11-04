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
        handleGetQuotations($conn);
        break;
    case 'POST':
        handleCreateQuotation($conn);
        break;
    case 'PUT':
        handleUpdateQuotation($conn);
        break;
    case 'DELETE':
        handleDeleteQuotation($conn);
        break;
    default:
        http_response_code(405);
        echo json_encode(['error' => 'Method not allowed']);
}

function handleGetQuotations($conn) {
    $result = $conn->query("SELECT * FROM quotations ORDER BY created_at DESC");
    
    if (!$result) {
        http_response_code(500);
        echo json_encode(['error' => $conn->error]);
        return;
    }
    
    $quotations = [];
    while ($row = $result->fetch_assoc()) {
        $quotations[] = $row;
    }
    
    echo json_encode($quotations);
}

function handleCreateQuotation($conn) {
    $data = json_decode(file_get_contents("php://input"), true);
    
    if (!isset($data['quotation_number']) || !isset($data['description']) || !isset($data['qty']) || !isset($data['price'])) {
        http_response_code(400);
        echo json_encode(['error' => 'Missing required fields']);
        return;
    }
    
    $total = $data['qty'] * $data['price'];
    
    $stmt = $conn->prepare("INSERT INTO quotations (quotation_number, description, qty, price, total) VALUES (?, ?, ?, ?, ?)");
    $stmt->bind_param("ssidi", $data['quotation_number'], $data['description'], $data['qty'], $data['price'], $total);
    
    if ($stmt->execute()) {
        http_response_code(201);
        echo json_encode(['id' => $conn->insert_id, 'message' => 'Quotation created successfully']);
    } else {
        http_response_code(500);
        echo json_encode(['error' => $stmt->error]);
    }
    
    $stmt->close();
}

function handleUpdateQuotation($conn) {
    $data = json_decode(file_get_contents("php://input"), true);
    
    if (!isset($data['id']) || !isset($data['quotation_number']) || !isset($data['description']) || !isset($data['qty']) || !isset($data['price'])) {
        http_response_code(400);
        echo json_encode(['error' => 'Missing required fields']);
        return;
    }
    
    $total = $data['qty'] * $data['price'];
    
    $stmt = $conn->prepare("UPDATE quotations SET quotation_number = ?, description = ?, qty = ?, price = ?, total = ? WHERE id = ?");
    $stmt->bind_param("ssidii", $data['quotation_number'], $data['description'], $data['qty'], $data['price'], $total, $data['id']);
    
    if ($stmt->execute()) {
        echo json_encode(['message' => 'Quotation updated successfully']);
    } else {
        http_response_code(500);
        echo json_encode(['error' => $stmt->error]);
    }
    
    $stmt->close();
}

function handleDeleteQuotation($conn) {
    $data = json_decode(file_get_contents("php://input"), true);
    
    if (!isset($data['id'])) {
        http_response_code(400);
        echo json_encode(['error' => 'ID is required']);
        return;
    }
    
    $stmt = $conn->prepare("DELETE FROM quotations WHERE id = ?");
    $stmt->bind_param("i", $data['id']);
    
    if ($stmt->execute()) {
        echo json_encode(['message' => 'Quotation deleted successfully']);
    } else {
        http_response_code(500);
        echo json_encode(['error' => $stmt->error]);
    }
    
    $stmt->close();
}
?>
