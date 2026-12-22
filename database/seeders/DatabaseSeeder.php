<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory()->create([
        //     'name' => 'Admin',
        //     'email' => 'admin@example.com',
        // ]);

        $this->call([
            SectorSeeder::class,
            CompanySeeder::class,
            DirectionSeeder::class,
            FormatSeeder::class,
            StageSeeder::class,
            ConditionsSeeder::class,
            InternshipSeeder::class,
        ]);
    }
}
