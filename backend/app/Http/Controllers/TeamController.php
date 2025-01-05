<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Team;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class TeamController extends Controller
{
    public function getTeam()
    {
        $teams = Team::all();
        return response()->json([
            'teams' => $teams->map(function ($team) {
                return [
                    'id' => $team->id,
                    'name' => $team->name,
                    'slug' => $team->slug,
                    'specialization' => $team->specialization,
                    'mobile' => $team->mobile,
                    'email' => $team->email,
                    'description' => $team->description,
                    'linkedin' => $team->linkedin,
                    'twitter' => $team->twitter,
                    'website' => $team->website,
                    'github' => $team->github,
                    'instagram' => $team->instagram,
                    'img' => asset('storage/teams/' . $team->img),
                    'created_at' => $team->created_at,
                    'updated_at' => $team->updated_at,
                ];
            })
        ]);
    }

    public function getMemberBySlug($slug)
    {
        try {
            // Find team member by slug
            $member = Team::where('slug', $slug)->firstOrFail();

            return response()->json([
                'success' => true,
                'member' => [
                    'id' => $member->id,
                    'name' => $member->name,
                    'role' => $member->specialization,
                    'profilePhoto' => asset('storage/teams/' . $member->img),
                    'description' => $member->description,
                    'linkedin' => $member->linkedin,
                    'twitter' => $member->twitter,
                    'email' => $member->email,
                ],
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Team member not found',
            ], 404);
        }
    }
    public function getMemberWithArticlesBySlug($slug)
    {
        try {
            // Find the team member by slug and load associated articles
            $member = Team::where('slug', $slug)->with('articles')->firstOrFail();

            return response()->json([
                'success' => true,
                'member' => [
                    'id' => $member->id,
                    'name' => $member->name,
                    'slug' => $member->slug,
                    'role' => $member->specialization,
                    'profilePhoto' => asset('storage/teams/' . $member->img),
                    'description' => $member->description,
                    'linkedin' => $member->linkedin,
                    'twitter' => $member->twitter,
                    'email' => $member->email,
                    'articles' => $member->articles->map(function ($article) {
                        return [
                            'title' => $article->title,
                            'description' => $article->description,
                            'slug' => $article->slug,
                            'reading_time' => $article->reading_time,
                        ];
                    })
                ],
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Team member not found',
            ], 404);
        }
    }


    public function addTeamMember(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string',
            'slug' => 'required|string|unique:teams',
            'specialization' => 'required|string',
            'mobile' => 'nullable|string',
            'email' => 'required|email|unique:teams',
            'description' => 'nullable|string',
            'linkedin' => 'nullable|url',
            'twitter' => 'nullable|url',
            'website' => 'nullable|url',
            'github' => 'nullable|url',
            'img' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048'
        ]);

        if ($request->hasFile('img')) {
            $image = $request->file('img');
            $imageName = Str::slug($data['name']) . '-' . time() . '.' . $image->getClientOriginalExtension();

            // Use `storeAs` with the `public` disk
            $imagePath = $image->storeAs('teams', $imageName, 'public');

            // Get URL for accessing image publicly
            $data['img'] = Storage::url($imagePath);
        }

        $teamMember = Team::create($data);

        return response()->json(['status' => 'success', 'teamMember' => $teamMember]);
    }

    public function getTeamMembers()
    {
        $teamMembers = Team::all();
        return response()->json(['teamMembers' => $teamMembers]);
    }
    public function update(Request $request, $id)
    {
        // Fetch the team member
        $teamMember = Team::findOrFail($id);

        // Validate input, only requiring `img` if it’s a file in the request
        $data = $request->validate([
            'name' => 'required|string',
            'slug' => 'required|string|unique:teams,slug,' . $teamMember->id,
            'specialization' => 'required|string',
            'mobile' => 'nullable|string',
            'email' => 'required|email|unique:teams,email,' . $teamMember->id,
            'description' => 'nullable|string',
            'linkedin' => 'nullable|url',
            'twitter' => 'nullable|url',
            'website' => 'nullable|url',
            'github' => 'nullable|url',
            'img' => $request->hasFile('img') ? 'image|mimes:jpeg,png,jpg,gif' : '',
        ]);

        // Handle image upload if an image is provided
        if ($request->hasFile('img')) {
            // Delete the old image if it exists
            if ($teamMember->img) {
                Storage::disk('public')->delete(str_replace('/storage/', '', $teamMember->img));
            }

            // Upload the new image
            $image = $request->file('img');
            $imageName = Str::slug($data['name']) . '-' . time() . '.' . $image->getClientOriginalExtension();
            $imagePath = $image->storeAs('public/teams', $imageName);
            $data['img'] = Storage::url($imagePath); // Set the new image URL
        }

        // Update team member record
        $teamMember->update($data);

        return response()->json(['status' => 'success', 'teamMember' => $teamMember]);
    }
    public function destroy($id)
    {
        // Find the team member by ID
        $teamMember = Team::findOrFail($id);

        // Check if the team member has an image and delete it from storage
        if ($teamMember->img) {
            Storage::disk('public')->delete(str_replace('/storage/', '', $teamMember->img));
        }

        // Delete the team member record from the database
        $teamMember->delete();

        return response()->json(['status' => 'success', 'message' => 'Team member deleted successfully']);
    }
}
