<?php

// An array of routes.
// The key is the route path, and the value is an array with the controller and action.
return [
    '/api/products' => [
        'controller' => 'ProductController',
        'action' => 'getProducts'
    ],
];
