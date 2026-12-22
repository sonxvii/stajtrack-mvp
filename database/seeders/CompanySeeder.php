<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class CompanySeeder extends Seeder
{
    public function run(): void
    {
        $companies = [
            'Яндекс',
            'МТС',
            'Т-Банк',
            'Альфа-Банк',
            'X5 Tech',
            'Авито',
            'Сбер',
            'ВТБ',
            'VK',
            'Ростелеком',
            'Ozon',
            'Контур',
            'Билайн',
            'МегаФон',
            'Райффайзен Банк',
            'Kaspersky',
            'Wildberries & Russ',
            'Магнит Tech',
            'Lamoda',
            'ЮMoney',
        ];

        foreach ($companies as $company) {
            DB::table('companies')->updateOrInsert(
                ['name' => $company]
            );
        }
    }
}
