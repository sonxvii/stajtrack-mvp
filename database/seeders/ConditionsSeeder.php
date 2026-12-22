<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ConditionsSeeder extends Seeder
{
    public function run(): void
    {
        $conditions = [
            [
                'is_paid' => true,
                'resume_required' => true,
                'cover_letter_required' => false,
            ],
            [
                'is_paid' => false,
                'resume_required' => true,
                'cover_letter_required' => false,
            ],
            [
                'is_paid' => null,
                'resume_required' => true,
                'cover_letter_required' => true,
            ],
            [
                'is_paid' => true,
                'resume_required' => false,
                'cover_letter_required' => false,
            ],
            [
                'is_paid' => false,
                'resume_required' => false,
                'cover_letter_required' => false,
            ],
        ];

        foreach ($conditions as $condition) {
            DB::table('conditions')->updateOrInsert(
                $condition,
                $condition
            );
        }
    }
}