<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;

class UserController extends Controller
{
    public function signup(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'username' => 'required|string|max:255|unique:users',
            'email' => 'required|string|email|unique:users',
            'password' => 'required|string|min:8',
        ]);

        try {
            $user = User::create([
                'name' => $request->name,
                'username' => $request->username,
                'email' => $request->email,
                'password' => Hash::make($request->password),
            ]);

            return response()->json([
                'message' => 'User registered successfully.',
                'user' => $user,
            ], 201);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Signup failed. Please try again.',
            ], 500);
        }
    }
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required|string|min:8',
        ]);

        if (Auth::attempt($request->only('email', 'password'))) {
            $user = Auth::user();
            $token = $user->createToken('API Token')->plainTextToken;

            return response()->json([
                'message' => 'Login successful',
                'token' => $token,
                'user' => $user,
            ], 200);
        } else {
            return response()->json(['message' => 'Invalid credentials'], 401);
        }
    }
    public function getAllUsers()
    {
        $users = User::where('type', 'U')->get();
        return response()->json([
            'users' => $users,
        ]);
    }
    public function searchUserByName(Request $request)
    {
        // Validate the incoming request
        $request->validate([
            'name' => 'required|string|min:1'
        ]);

        // Get the search name from the request
        $name = $request->input('name');

        // Search for users whose name includes the search term
        $users = User::where([['name', 'like', '%' . $name . '%'],['type', '=', 'U']])->get();

        // Return response with matched users
        return response()->json([
            'req_status' => 200,
            'users' => $users
        ]);
    }
}
