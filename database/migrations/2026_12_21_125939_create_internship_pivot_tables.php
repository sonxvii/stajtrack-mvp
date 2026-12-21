<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
   public function up(): void
{
    // Избранное
    Schema::create('favorites', function (Blueprint $table) {
        $table->foreignId('user_id')->constrained()->cascadeOnDelete();
        $table->foreignId('internship_id')->constrained()->cascadeOnDelete();
        $table->primary(['user_id', 'internship_id']);
    });

    // Направления Стажировок
    Schema::create('direction_internship', function (Blueprint $table) {
        $table->foreignId('internship_id')->constrained()->cascadeOnDelete();
        $table->foreignId('direction_id')->constrained()->cascadeOnDelete();
        $table->primary(['internship_id', 'direction_id']);
    });

    // Форматы Стажировок
    Schema::create('format_internship', function (Blueprint $table) {
        $table->foreignId('internship_id')->constrained()->cascadeOnDelete();
        $table->foreignId('format_id')->constrained()->cascadeOnDelete();
        $table->primary(['internship_id', 'format_id']);
    });

    // Этапы подачи
    Schema::create('internship_stage', function (Blueprint $table) {
        $table->foreignId('internship_id')->constrained()->cascadeOnDelete();
        $table->foreignId('stage_id')->constrained()->cascadeOnDelete();
        $table->unsignedInteger('order')->default(1); // Порядок
        $table->primary(['internship_id', 'stage_id']);
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('internship_pivot_tables');
    }
};
