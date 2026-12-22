<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class InternshipSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Находим или создаём компанию
        DB::table('companies')->updateOrInsert(
            ['name' => 'Название компании'],
            [
                'created_at' => now(),
                'updated_at' => now(),
            ]
        );

        $company = DB::table('companies')
            ->where('name', 'Название компании')
            ->first();

        // 2. Находим сектор
        $sector = DB::table('sectors')
            ->where('name', 'Разработка ПО')
            ->first();

        if (!$sector) {
            throw new \Exception('Сектор «Разработка ПО» не найден. Сначала запусти SectorSeeder.');
        }

        // 3. Находим или создаём условия стажировки
        $conditionData = [
            'is_paid' => null,
            'resume_required' => null,
            'cover_letter_required' => null,
        ];

        DB::table('conditions')->updateOrInsert(
            $conditionData,
            [
                'created_at' => now(),
                'updated_at' => now(),
            ]
        );

        $condition = DB::table('conditions')
            ->where($conditionData)
            ->first();

        // 4. Создаём или обновляем стажировку
        DB::table('internships')->updateOrInsert(
            [
                'company_id' => $company->id,
                'title' => 'Название программы стажировки',
            ],
            [
                'sector_id' => $sector->id,
                'condition_id' => $condition->id,
                'requirements' => null,
                'opens_at' => null,
                'closes_at' => null,
                'hours_min' => null,
                'hours_max' => null,
                'duration' => null,
                'application_process' => null,
                'source_url' => null,
                'updated_at' => now(),
            ]
        );

        $internship = DB::table('internships')
            ->where('company_id', $company->id)
            ->where('title', 'Название программы стажировки')
            ->first();

        // 5. Привязываем направления
        $directionNames = [
            'Frontend',
            'Backend',
            'Android',
            'iOS',
            'QA',
            'Data Science',
            'DevOps',
        ];

        foreach ($directionNames as $directionName) {
            $direction = DB::table('directions')
                ->where('name', $directionName)
                ->first();

            if ($direction) {
                DB::table('direction_internship')->insertOrIgnore([
                    'internship_id' => $internship->id,
                    'direction_id' => $direction->id,
                ]);
            }
        }
    }
}
