<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Carbon\Carbon;

class CategoriesTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('categories')->insert([
            [
                'name' => 'Artificial Intelligence',
                'slug' => Str::slug('artificial-intelligence'),
                'img' => '1.jpg',
                'description' => 'Stay Ahead with the Latest in Tech and Innovation',
                'created_at' => Carbon::now(),
                'updated_at' => Carbon::now(),
            ],
            [
                'name' => 'Cloud Computing',
                'slug' => Str::slug('cloud-computing'),
                'img' => '2.jpg',
                'description' => 'Empowering Businesses with Scalable, On-Demand Digital Solutions',
                'created_at' => Carbon::now(),
                'updated_at' => Carbon::now(),
            ],
            [
                'name' => 'Block Chain',
                'slug' => Str::slug('block-chain'),
                'img' => '3.jpg',
                'description' => 'Decentralizing Trust and Transforming Industries with Transparent Technology',
                'created_at' => Carbon::now(),
                'updated_at' => Carbon::now(),
            ],
            [
                'name' => 'Information Technology',
                'slug' => Str::slug('information-technology'),
                'img' => '4.jpg',
                'description' => 'Harnessing Technology to Innovate, Streamline Operations, and Propel Businesses into the Future',
                'created_at' => Carbon::now(),
                'updated_at' => Carbon::now(),
            ],
        ]);
    }
}
