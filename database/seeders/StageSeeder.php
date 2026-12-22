<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class StageSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $stages = [
    'Онлайн-тестирование',
    'Офлайн-тестирование',
    'Тестовое задание',
    'HR-интервью',
    'Техническое интервью',
    'Интервью с командой',
    'Интервью с руководителем',
];
        foreach ($stages as $stage) {
            DB::table('stages')->updateOrInsert(
                ['name' => $stage]
            );
        }
    }
}
