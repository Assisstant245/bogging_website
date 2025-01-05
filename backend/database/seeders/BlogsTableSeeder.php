<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class BlogsTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('blogs')->insert([
            [
                'title' => 'Generative AI and its Future Applications',
                'content' => 'This is the content of the first blog.',
                'category_id' => 1, // Assuming category_id is 1
                'slug' => 'generative-ai-and-its-future-applications',
                'thumbnail' => '1.jpg',
                'summary' => 'summary',
                'description' => 'description',
                'keywords' => 'first',
                'created_at' => Carbon::now(),
                'updated_at' => Carbon::now(),
            ],
            [
                'title' => 'Blockchain Interoperability',
                'content' => 'This is some more interesting content.',
                'category_id' => 3, // Assuming category_id is 2
                'slug' => 'blockchain-interoperability',
                'thumbnail' => '2.jpg',
                'summary' => 'summary',
                'description' => 'description',
                'keywords' => 'second',
                'created_at' => Carbon::now(),
                'updated_at' => Carbon::now(),
            ],
            [
                'title' => 'Green Cloud Computing',
                'content' => 'This is some more interesting content.',
                'category_id' => 2, // Assuming category_id is 2
                'slug' => 'green-cloud-computing',
                'thumbnail' => '3.jpg',
                'summary' => 'summary',
                'description' => 'description',
                'keywords' => 'second',
                'created_at' => Carbon::now(),
                'updated_at' => Carbon::now(),
            ],
            [
                'title' => 'Formation of IT',
                'content' => 'This is some more interesting content.',
                'category_id' => 4, // Assuming category_id is 2
                'slug' => 'formation-of-it',
                'thumbnail' => '4.jpg',
                'summary' => 'summary',
                'description' => 'description',
                'keywords' => 'second',
                'created_at' => Carbon::now(),
                'updated_at' => Carbon::now(),
            ],
            [
                'title' => 'The Role of AI in Sustainable Development',
                'content' => 'This is some more interesting content.',
                'category_id' => 1, // Assuming category_id is 2
                'slug' => 'the-role-of-ai-in-sustainable-development',
                'thumbnail' => '5.jpg',
                'summary' => 'summary',
                'description' => 'description',
                'keywords' => 'second',
                'created_at' => Carbon::now(),
                'updated_at' => Carbon::now(),
            ],
            [
                'title' => 'Blockchain for Digital Identity',
                'content' => 'This is some more interesting content.',
                'category_id' => 3, // Assuming category_id is 2
                'slug' => 'blockchain-for-digital-identity',
                'thumbnail' => '6.jpg',
                'summary' => 'summary',
                'description' => 'description',
                'keywords' => 'second',
                'created_at' => Carbon::now(),
                'updated_at' => Carbon::now(),
            ],
        ]);
    }
}
