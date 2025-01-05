<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Category;
use App\Models\Blog;
use App\Models\Subscriber;
use App\Models\User;
use App\Models\Team;

class AdminListController extends Controller
{
    // In your Controller, e.g., DashboardController.php
    public function getCounts()
    {
        return response()->json([
            'manu_count' => Category::count(),
            'user_count' => Blog::count(),
            'paper_count' => Subscriber::count(),
            'se_count' => User::where('type', 'U')->count(),
            'rev_count' => Team::count(),
        ]);
    }


}
