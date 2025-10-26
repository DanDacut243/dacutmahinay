<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up() {
        Schema::create('students', function (Blueprint $table) {
            $table->id();
            $table->string('student_id');
            $table->string('name');
            $table->string('course');
            $table->string('year_level');
            $table->string('status');
            $table->timestamps();
        });
    }

    public function down() {
        Schema::dropIfExists('students');
    }
};

