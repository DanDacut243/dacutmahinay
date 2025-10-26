<?php


use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;

Route::get('/', function () {
    return view('app');
});

// Example API routes (no controller yet)
Route::get('/api/students', function () {
    return response()->json([
        ['id' => 1, 'name' => 'Juan Dela Cruz', 'course' => 'BSIT'],
        ['id' => 2, 'name' => 'Maria Santos', 'course' => 'BSCS']
    ]);
});

Route::get('/api/faculty', function () {
    return response()->json([
        ['id' => 1, 'name' => 'Prof. Reyes', 'department' => 'Computer Studies'],
        ['id' => 2, 'name' => 'Prof. Gomez', 'department' => 'Information Systems']
    ]);
});
