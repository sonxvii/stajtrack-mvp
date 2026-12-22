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
        Schema::create('internships', function (Blueprint $table) {
            $table->id();
            $table->foreignId('company_id')->constrained('companies')->cascadeOnDelete();
            $table->foreignId('sector_id')->constrained('sectors')->cascadeOnDelete();
            $table->foreignId('status_id')->constrained('statuses')->cascadeOnDelete();
            $table->foreignId('condition_id')->nullable()->constrained('conditions')->nullOnDelete();

            // Название
            $table->string('title'); 
            // Требования
            $table->text('requirements')->nullable(); 
            // Открытие
            $table->date('opens_at')->nullable(); 
            // Закрытие
            $table->date('closes_at')->nullable(); 
            // Часы
            $table->unsignedTinyInteger('hours_min')->nullable();
            $table->unsignedTinyInteger('hours_max')->nullable();
             // Длительность
            $table->string('duration')->nullable();
             // Процесс подачи
            $table->text('application_process')->nullable();
            $table->timestamps();
            $table->string('source_url')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('internships');
    }
};
