<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Category;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class CategoryController extends Controller
{
    // Store a new category
    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string',
            'description' => 'nullable|string',
            'img' => 'nullable|image|mimes:jpeg,png,jpg,gif'
        ]);

        if ($request->hasFile('img')) {
            $image = $request->file('img');
            $imageName = Str::slug($data['name']) . '-' . time() . '.' . $image->getClientOriginalExtension();
            $imagePath = $image->storeAs('categories', $imageName, 'public');
            $data['img'] = $imageName;
        }

        $category = Category::create($data);
        return response()->json(['status' => 'success', 'category' => $category]);
    }
    public function getCategories()
    {
        $categories = Category::all();
        return response()->json([
            'categories' => $categories->map(function ($category) {
                return [
                    'id' => $category->id,
                    'name' => $category->name,
                    'slug' => $category->slug,
                    'img' => asset('storage/categories/' . $category->img), // Corrected path
                    'description' => $category->description,
                    'created_at' => $category->created_at,
                    'updated_at' => $category->updated_at,
                ];
            }),
        ]);
    }

    public function getCategoryBySlug($slug): JsonResponse
    {
        // Fetch the category by slug
        $category = Category::where('slug', $slug)->first();

        if (!$category) {
            return response()->json([
                'success' => false,
                'message' => 'Category not found'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'category' => $category
        ]);
    }
    // Update an existing category
    public function update(Request $request, $id)
    {
        $category = Category::findOrFail($id);

        $data = $request->validate([
            'name' => 'required|string',
            'description' => 'nullable|string',
            'img' => $request->hasFile('img') ? 'image|mimes:jpeg,png,jpg,gif|max:2048' : ''
        ]);

        if ($request->hasFile('img')) {
            // Delete the old image if it exists
            if ($category->img) {
                Storage::disk('public')->delete(str_replace('/storage/', '', $category->img));
            }

            $image = $request->file('img');
            $imageName = Str::slug($data['name']) . '-' . time() . '.' . $image->getClientOriginalExtension();
            $imagePath = $image->storeAs('categories', $imageName, 'public');
            $data['img'] = $imageName;
        }

        $category->update($data);
        return response()->json(['status' => 'success', 'category' => $category]);
    }

    // Delete a category
    public function destroy($id)
    {
        $category = Category::findOrFail($id);
        if ($category->img) {
            Storage::disk('public')->delete(str_replace('/storage/', '', $category->img));
        }
        $category->delete();
        return response()->json(['status' => 'success']);
    }
}
