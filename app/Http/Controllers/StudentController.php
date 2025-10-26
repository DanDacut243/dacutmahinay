<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Student;

class StudentController extends Controller {
    public function index() {
        return response()->json(Student::all());
    }

    public function store(Request $request) {
        $data = $request->validate([
            'student_id' => 'required|string|unique:students',
            'name' => 'required|string',
            'course' => 'required|string',
            'year_level' => 'required|string',
            'status' => 'required|string',
        ]);

        $student = Student::create($data);
        return response()->json($student);
    }

    public function update(Request $request, $id) {
        $student = Student::findOrFail($id);
        $student->update($request->all());
        return response()->json($student);
    }
}
