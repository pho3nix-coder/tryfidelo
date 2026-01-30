<?php
require_once __DIR__ . '/config/database.php';

try {
    $pdo = get_db_connection();
    echo "Database connection successful!\n";
} catch (PDOException $e) {
    echo "Database connection failed: " . $e->getMessage() . "\n";
}
?>