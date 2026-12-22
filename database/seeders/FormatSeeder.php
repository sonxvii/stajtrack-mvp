<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class FormatSeeder extends Seeder
{
    public function run(): void
    {
        $formats = [
            'Офис',
            'Гибрид',
            'Онлайн',
        ];

        foreach ($formats as $format) {
            DB::table('formats')->updateOrInsert(
                ['name' => $format]
            );
        }
    }
}
