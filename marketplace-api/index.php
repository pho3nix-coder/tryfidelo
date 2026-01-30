<?php

// The main entry point for the application.

// Get the requested URI.
$request_uri = $_SERVER['REQUEST_URI'];

// Remove query string from URI
if (strpos($request_uri, '?') !== false) {
    $request_uri = strstr($request_uri, '?', true);
}


// Load the routes.
$routes = require_once __DIR__ . '/routes/api.php';

// Check if the requested route exists.
if (array_key_exists($request_uri, $routes)) {
    $route = $routes[$request_uri];
    $controller_name = $route['controller'];
    $action_name = $route['action'];

    // Include the controller file.
    require_once __DIR__ . '/controllers/' . $controller_name . '.php';

    // Create an instance of the controller and call the action.
    $controller = new $controller_name();
    $controller->$action_name();
} else {
    // Handle 404 Not Found.
    header("HTTP/1.0 404 Not Found");
    echo '404 Not Found';
}
