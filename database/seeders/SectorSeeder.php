<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class SectorSeeder extends Seeder
{
    public function run(): void
    {
        $sectors = [
            'Бигтех',
            'Финтех',
            'Телеком',
            'Электронная коммерция',
            'Ритейл',
            'Разработка ПО',
            'Кибербезопасность',
        ];

        foreach ($sectors as $sector) {
            DB::table('sectors')->updateOrInsert(
                ['name' => $sector]
            );
        }
    }
}
