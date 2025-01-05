<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Blog;
use Illuminate\Http\JsonResponse;
use App\Models\Category;
use App\Models\Like;
use App\Models\Comment;
use Validator;

class BlogController extends Controller
{
    public function getAllBlogs(Request $request)
    {
        $perPage = $request->query('per_page', 4); // Default to 4 blogs per page
        $page = $request->query('page', 1);

        $blogs = Blog::with(['category', 'team'])
            ->paginate($perPage, ['*'], 'page', $page);

        return response()->json([
            'data' => $blogs->map(function ($blog) {
                return [
                    'id' => $blog->id,
                    'title' => $blog->title,
                    'content' => $blog->content,
                    'slug' => $blog->slug,
                    'summary' => $blog->summary,
                    'description' => $blog->description,
                    'keywords' => $blog->keywords,
                    'thumbnail' => asset('storage/thumbnails/' . $blog->thumbnail),
                    'category' => [
                        'id' => $blog->category->id,
                        'name' => $blog->category->name,
                        'slug' => $blog->category->slug,
                        'img' => asset('storage/categories/' . $blog->category->img),
                        'description' => $blog->category->description,
                        'created_at' => $blog->category->created_at,
                        'updated_at' => $blog->category->updated_at,
                    ],
                    'team' => [
                        'id' => $blog->team->id,
                        'name' => $blog->team->name,
                        'slug' => $blog->team->slug,
                        'img' => asset('storage/teams/' . $blog->team->img),
                        'created_at' => $blog->team->created_at,
                        'updated_at' => $blog->team->updated_at,
                    ],
                    'created_at' => $blog->created_at,
                    'updated_at' => $blog->updated_at,
                ];
            }),
            'current_page' => $blogs->currentPage(),
            'last_page' => $blogs->lastPage(),
        ]);
    }

    public function getTrendingBlogs(Request $request)
    {
        $perPage = $request->query('per_page', 3); // Default to 3 blogs per page
        $page = $request->query('page', 1);

        $trendingBlogs = Blog::with('category')
            ->where('is_trending', true)
            ->paginate($perPage, ['*'], 'page', $page);

        return response()->json([
            'data' => $trendingBlogs->map(function ($trending) {
                return [
                    'id' => $trending->id,
                    'title' => $trending->title,
                    'content' => $trending->content,
                    'slug' => $trending->slug,
                    'summary' => $trending->summary,
                    'description' => $trending->description,
                    'keywords' => $trending->keywords,
                    'thumbnail' => asset('storage/thumbnails/' . $trending->thumbnail), // Thumbnail path
                    'category' => [
                        'id' => $trending->category->id,
                        'name' => $trending->category->name,
                        'slug' => $trending->category->slug,
                        'img' => asset('storage/categories/' . $trending->category->img), // Category image path
                        'description' => $trending->category->description,
                        'created_at' => $trending->category->created_at,
                        'updated_at' => $trending->category->updated_at,
                    ],
                    'created_at' => $trending->created_at,
                    'updated_at' => $trending->updated_at,
                ];
            }),
            'current_page' => $trendingBlogs->currentPage(),
            'last_page' => $trendingBlogs->lastPage(),
        ]);
    }

    public function getLatestBlogs()
    {
        $latesBlogs = Blog::with('category')
            ->orderBy('id', 'DESC')
            ->skip(0)->take(6)
            ->get();

        return response()->json([
            'latest_blogs' => $latesBlogs->map(function ($latest) {
                return [
                    'id' => $latest->id,
                    'title' => $latest->title,
                    'content' => $latest->content,
                    'slug' => $latest->slug,
                    'summary' => $latest->summary,
                    'description' => $latest->description,
                    'keywords' => $latest->keywords,
                    'thumbnail' => asset('storage/thumbnails/' . $latest->thumbnail),
                    'category' => [
                        'id' => $latest->category->id,
                        'name' => $latest->category->name,
                        'slug' => $latest->category->slug,
                        'img' => asset('storage/categories/' . $latest->category->img), // Corrected path
                        'description' => $latest->category->description,
                        'created_at' => $latest->category->created_at,
                        'updated_at' => $latest->category->updated_at,
                    ],
                    'created_at' => $latest->created_at,
                    'updated_at' => $latest->updated_at,
                ];
            })
        ]);
    }
    public function getBlogsByCategory($categoryId): JsonResponse
    {
        // Fetch blogs by category ID
        $blogs = Blog::where('category_id', $categoryId)->with(['category', 'team'])->get();

        if ($blogs->isEmpty()) {
            return response()->json([
                'success' => false,
                'message' => 'No blogs found for this category'
            ], 404);
        }

        return response()->json([
            'blogs' => $blogs->map(function ($blog) {
                return [
                    'id' => $blog->id,
                    'title' => $blog->title,
                    'content' => $blog->content,
                    'slug' => $blog->slug,
                    'summary' => $blog->summary,
                    'description' => $blog->description,
                    'keywords' => $blog->keywords,
                    'thumbnail' => asset('storage/thumbnails/' . $blog->thumbnail),
                    'category' => [
                        'id' => $blog->category->id,
                        'name' => $blog->category->name,
                        'slug' => $blog->category->slug,
                        'img' => asset('storage/categories/' . $blog->category->img),
                        'description' => $blog->category->description,
                        'created_at' => $blog->category->created_at,
                        'updated_at' => $blog->category->updated_at,
                    ],
                    'team' => [
                        'id' => $blog->team->id,
                        'name' => $blog->team->name,
                        'slug' => $blog->team->slug,
                        'img' => asset('storage/teams/' . $blog->team->img),
                        'created_at' => $blog->team->created_at,
                        'updated_at' => $blog->team->updated_at,
                    ],
                    'created_at' => $blog->created_at,
                    'updated_at' => $blog->updated_at,
                ];
            })
        ]);
    }

    public function getBlogBySlug($slug)
    {
        try {
            // Find the blog by slug
            $blog = Blog::where('slug', $slug)
                ->with(['category', 'team']) // Assuming each blog has a 'category' relationship
                ->firstOrFail(); // Returns 404 if no blog is found

            // Format the response as needed
            return response()->json([
                'success' => true,
                'blog' => [
                    'id' => $blog->id,
                    'title' => $blog->title,
                    'content' => $blog->content,
                    'slug' => $blog->slug,
                    'summary' => $blog->summary,
                    'thumbnail' => $blog->thumbnail,
                    'category' => [
                        'id' => $blog->category->id,
                        'name' => $blog->category->name,
                        'slug' => $blog->category->slug,
                        'description' => $blog->category->description,
                    ],
                    'team' => [
                        'id' => $blog->team->id,
                        'name' => $blog->team->name,
                        'slug' => $blog->team->slug,
                        'description' => $blog->team->description,
                        'linkedin' => $blog->team->linkedin,
                        'twitter' => $blog->team->twitter,
                        'img' => asset('storage/teams/' . $blog->team->img),
                        'created_at' => $blog->team->created_at,
                        'updated_at' => $blog->team->updated_at,
                    ],
                    'created_at' => $blog->created_at,
                    'updated_at' => $blog->updated_at,
                ],
            ], 200);
        } catch (\Exception $e) {
            // Handle errors and return a 404 if blog is not found
            return response()->json([
                'success' => false,
                'message' => 'Blog not found'
            ], 404);
        }
    }
    // In BlogController.php
    public function search(Request $request)
    {
        $query = $request->input('query');
        $blogs = Blog::where('title', 'LIKE', "%{$query}%")
            ->select('title', 'slug') // Adjust fields as needed
            ->limit(5) // Limit results for suggestions
            ->get();
        return response()->json($blogs);
    }
    public function getBlogs()
    {
        $blogs = Blog::with('category')->get();
        return response()->json([
            'blogs' => $blogs->map(function ($blog) {
                return [
                    'id' => $blog->id,
                    'title' => $blog->title,
                    'content' => $blog->content,
                    'slug' => $blog->slug,
                    'thumbnail' => $blog->thumbnail ? asset('storage/thumbnails/' . $blog->thumbnail) : null, // Adjusted for the correct asset path
                    'summary' => $blog->summary,
                    'description' => $blog->description,
                    'keywords' => $blog->keywords,
                    'is_trending' => $blog->is_trending,
                    'reading_time' => $blog->reading_time,
                    'category_id' => $blog->category_id,
                    'category_name' => $blog->category->name ?? null, // Including category name
                    'created_at' => $blog->created_at,
                    'updated_at' => $blog->updated_at,
                ];
            }),
        ], 200);
    }

    public function createBlog(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'content' => 'required',
            'category_id' => 'required|exists:categories,id',
            'thumbnail' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $blog = new Blog();
        $blog->title = $request->title;
        $blog->content = $request->content;
        $blog->slug = $request->slug;
        $blog->summary = $request->summary;
        $blog->description = $request->description;
        $blog->keywords = $request->keywords;
        $blog->reading_time = $request->reading_time;
        $blog->category_id = $request->category_id;
        $blog->team_id = $request->team_id;

        if ($request->hasFile('thumbnail')) {
            $thumbnail = $request->file('thumbnail');
            $filename = $thumbnail->getClientOriginalName(); // Get the original filename
            $thumbnail->storeAs('thumbnails', $filename, 'public'); // Store using the original filename
            $blog->thumbnail = $filename; // Save only the filename
        }

        $blog->save();
        return response()->json(['message' => 'Blog created successfully!', 'blog' => $blog], 201);
    }
    public function updateBlog(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'content' => 'required',
            'category_id' => 'required|exists:categories,id',
            'thumbnail' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $blog = Blog::find($id);
        if (!$blog) {
            return response()->json(['message' => 'Blog not found'], 404);
        }

        $blog->title = $request->title;
        $blog->content = $request->content;
        $blog->slug = $request->slug;
        $blog->summary = $request->summary;
        $blog->description = $request->description;
        $blog->keywords = $request->keywords;
        $blog->is_trending = $request->is_trending;
        $blog->reading_time = $request->reading_time;
        $blog->category_id = $request->category_id;

        if ($request->hasFile('thumbnail')) {
            $thumbnail = $request->file('thumbnail');
            $filename = $thumbnail->getClientOriginalName(); // Get the original filename
            $thumbnail->storeAs('thumbnails', $filename, 'public'); // Store using the original filename
            $blog->thumbnail = $filename; // Save only the filename
        }

        $blog->save();
        return response()->json(['message' => 'Blog updated successfully!', 'blog' => $blog], 200);
    }
    public function deleteBlog($id)
    {
        $blog = Blog::find($id);
        if (!$blog) {
            return response()->json(['message' => 'Blog not found'], 404);
        }

        $blog->delete();
        return response()->json(['message' => 'Blog deleted successfully!'], 200);
    }
    // Method to handle like or unlike functionality
    public function toggleLike(Request $request, $id)
    {
        $ipAddress = $request->ip(); // Get the user's IP address

        try {
            // Find if the user has already liked the blog
            $existingLike = Like::where('blog_id', $id)->where('ip_address', $ipAddress)->first();

            if ($existingLike) {
                // If like exists, unlike it (delete the like)
                $existingLike->delete();
                return response()->json(['message' => 'Blog unliked successfully!'], 200);
            } else {
                // Otherwise, create a new like
                $like = new Like();
                $like->blog_id = $id;
                $like->ip_address = $ipAddress;
                $like->save();

                return response()->json(['message' => 'Blog liked successfully!'], 200);
            }
        } catch (\Exception $e) {
            return response()->json(['message' => 'Error processing like action'], 500);
        }
    }

    // Method to get likes count and status if the user has liked it
    public function getLikeStatus(Request $request, $id)
    {
        $ipAddress = $request->ip();

        try {
            $likesCount = Like::where('blog_id', $id)->count();
            $userLiked = Like::where('blog_id', $id)->where('ip_address', $ipAddress)->exists();

            return response()->json([
                'likes' => $likesCount,
                'userLiked' => $userLiked
            ], 200);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Error fetching like status'], 500);
        }
    }

    // Method to add a comment to a blog post
    public function addComment(Request $request, $id)
    {
        $request->validate([
            'content' => 'required|string|max:500',
        ]);

        try {
            $blog = Blog::findOrFail($id);

            $comment = new Comment();
            $comment->content = $request->content;
            $comment->author = $request->author ?? 'Anonymous'; // Optional author, defaults to 'Anonymous'
            $comment->blog_id = $blog->id;
            $comment->save();

            return response()->json(['comment' => $comment, 'message' => 'Comment added successfully!'], 201);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Error adding comment'], 500);
        }
    }

    // Method to get all comments for a specific blog post
    public function getComments($id)
    {
        try {
            $blog = Blog::findOrFail($id);
            $comments = $blog->comments()->orderBy('created_at', 'desc')->get();

            return response()->json(['comments' => $comments], 200);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Error fetching comments'], 500);
        }
    }
}
