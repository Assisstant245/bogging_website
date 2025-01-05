<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Blog;

class Team extends Model
{
    protected $fillable = [
        'name',
        'slug',
        'specialization',
        'mobile',
        'email',
        'description',
        'linkedin',
        'twitter',
        'website',
        'github',
        'img',
    ];
    // In Team.php
    public function articles()
    {
        return $this->hasMany(Blog::class);
    }
}
