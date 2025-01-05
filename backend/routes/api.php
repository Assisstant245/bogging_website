<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\BlogController;
use App\Http\Controllers\TeamController;
use App\Http\Controllers\SubscriberController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\AdminListController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

//Admin List Controller
Route::get('/dashboardCounts', [AdminListController::class, 'getCounts']);

//Auth  Controller
Route::post('/adminLogin', [AuthController::class, 'adminLogin']);
//Category Controller
Route::get('/getCategories', [CategoryController::class, 'getCategories']);
Route::get('getCategoryBySlug/{slug}', [CategoryController::class, 'getCategoryBySlug']);
Route::post('/addCategory', [CategoryController::class, 'store']);
Route::put('/updateCategory/{id}', [CategoryController::class, 'update']);
Route::delete('/deleteCategory/{id}', [CategoryController::class, 'destroy']);

//Blog Controller
Route::get('/getTrendingBlogs', [BlogController::class, 'getTrendingBlogs']);
Route::get('/getLatestBlogs', [BlogController::class, 'getLatestBlogs']);
Route::get('/getAllBlogs', [BlogController::class, 'getAllBlogs']);
Route::get('getBlogsByCategory/{categoryId}', [BlogController::class, 'getBlogsByCategory']);
Route::get('/getBlogBySlug/{slug}', [BlogController::class, 'getBlogBySlug']);
Route::get('/searchBlogs', [BlogController::class, 'search']);
Route::get('/getBlogs', [BlogController::class, 'getBlogs']);
Route::post('/createBlog', [BlogController::class, 'createBlog']);
Route::post('/updateBlog/{id}', [BlogController::class, 'updateBlog']);
Route::delete('/deleteBlog/{id}', [BlogController::class, 'deleteBlog']);
Route::post('/toggleLike/{id}', [BlogController::class, 'toggleLike']);
Route::get('/getLikeStatus/{id}', [BlogController::class, 'getLikeStatus']);
// Route to add a comment to a specific blog post
Route::post('/addComment/{id}', [BlogController::class, 'addComment']);

// Route to get all comments for a specific blog post
Route::get('/getComments/{id}', [BlogController::class, 'getComments']);

//Team Controller
Route::get('/getTeam', [TeamController::class, 'getTeam']);
Route::get('/getTeamMemberBySlug/{slug}', [TeamController::class, 'getMemberBySlug']);
Route::get('/getTeamMemberWithArticlesBySlug/{slug}', [TeamController::class, 'getMemberWithArticlesBySlug']);
Route::post('/addTeamMember', [TeamController::class, 'addTeamMember']);
Route::get('/getTeamMembers', [TeamController::class, 'getTeamMembers']);
Route::put('/updateTeamMember/{id}', [TeamController::class, 'update']);
Route::delete('/deleteTeamMember/{id}', [TeamController::class, 'destroy']);

//Subscriber  Controller
Route::post('/subscribe', [SubscriberController::class, 'store']);

//Contact Controller
Route::post('/contacts', [ContactController::class, 'store']);

//User Controller
Route::post('/signup', [UserController::class, 'signup']);
Route::post('/login', [UserController::class, 'login']);
Route::get('/getAllUsers', [UserController::class, 'getAllUsers']);
Route::post('/searchUserByName', [UserController::class, 'searchUserByName']);
