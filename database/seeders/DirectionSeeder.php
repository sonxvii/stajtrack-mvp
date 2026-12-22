<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Direction;

class DirectionSeeder extends Seeder
{
    public function run(): void
    {
        $directions = [
            'Frontend',
            'Backend',
            'Fullstack',
            'Android',
            'iOS',
            'QA',
            'DevOps',
        ];

        foreach ($directions as $direction) {
            Direction::firstOrCreate([
                'name' => $direction,
            ]);
        }
    }
}
