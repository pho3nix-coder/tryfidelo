<?php

require_once __DIR__ . '/../config/database.php';

class ProductController {
    public function getProducts() {
        try {
            $pdo = get_db_connection();

            // The 'products' table does not exist yet.
            // This is just an example of how to fetch data.
            $stmt = $pdo->query("SELECT * FROM products");
            $products = $stmt->fetchAll();

            header('Content-Type: application/json');
            echo json_encode([
                'status' => 'success',
                'data' => $products,
            ]);
        } catch (PDOException $e) {
            header('Content-Type: application/json');
            http_response_code(500);
            echo json_encode([
                'status' => 'error',
                'message' => 'Failed to fetch products: ' . $e->getMessage(),
            ]);
        }
    }
}
