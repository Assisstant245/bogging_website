<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Password;
use App\Mail\PasswordResetMail;

class AuthController extends Controller
{
    //
    // public function register(Request $request)
    // {
    //     $validator = Validator::make($request->all(), [
    //         'name' => 'required|string|max:255',
    //         'email' => 'required|string|email|max:255|unique:users',
    //         'password' => 'required|string|min:8',
    //         'mobile' => 'required',
    //     ]);

    //     if ($validator->fails()) {
    //         // return response()->json($validator->errors(), 422);
    //         return array("req_status" => 422, "message" => $validator->errors());
    //     } else {
    //         $user = User::create([
    //             'name' => $request->name,
    //             'email' => $request->email,
    //             'password' => Hash::make($request->password),
    //             'mobile' => $request->mobile,
    //         ]);

    //         return array("req_status" => 200, "message" => $validator->errors());
    //     }
    // }
    public function adminLogin(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => ['required', 'string', 'email'],
            'password' => ['required', 'string'],
        ]);

        if ($validator->fails()) {
            return array("req_status" => 422, "message" => $validator->errors());
        }

        if (!Auth::attempt($request->only('email', 'password'))) {
            return array("req_status" => 401, "message" => "Invalid login credentials");
        }

        $user = Auth::user();

        // Check if the type in the request matches the type in the user record
        if ($request->input('type') !== $user->type) {
            return array("req_status" => 422, "message" => "Type does not match");
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        return array("req_status" => 200, "access_token" => $token, "token_type" => "Bearer", "user" => $user);
    }
    public function profile()
    {
        $userData = auth()->user();
        return response()->json([
            "req_status" => 200,
            'message' => 'Profile information',
            'profile' => $userData

        ]);
    }
    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();
        return array("req_status" => 200, "message" => "Logout successfully");
    }

    public function updateProfile(Request $request)
    {
        // Validate the request data
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255|unique:users',
            'location' => 'required|string|max:255',
            'bio' => 'required|string',
        ]);

        if ($validator->fails()) {
            // Return validation errors with HTTP status code 422
            return response()->json([
                "req_status" => 422,
                "message" => $validator->errors()
            ]);
        }

        // Fetch the authenticated user
        $user = auth()->user();

        // Find or create a profile for the user
        $user->name = $request->input('name');
        $user->email = $request->input('email');
        $user->location = $request->input('location');
        $user->bio = $request->input('bio');
        $user->save();

        // Return success response
        return response()->json([
            "req_status" => 200,
            "message" => "Profile updated successfully."
        ]);
    }

    public function forgotPassword(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required|email',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'req_status' => 422,
                'message' => $validator->errors()
            ]);
        }

        $user = User::where('email', $request->email)->first();

        if (!$user) {
            return response()->json([
                'req_status' => 404,
                'message' => 'Email not found.'
            ]);
        }

        $status = Password::sendResetLink(
            $request->only('email')
        );

        return $status === Password::RESET_LINK_SENT
            ? response()->json(['req_status' => 200, 'message' => __($status)])
            : response()->json(['req_status' => 500, 'message' => __($status)]);
    }


    public function showResetForm($token)
    {
        return view('auth.passwords.reset', ['token' => $token]);
    }

    public function updatePassword(Request $request)
    {
        $request->validate([
            'token' => 'required',
            'email' => 'required|email',
            'password' => 'required|confirmed|min:8',
        ]);

        $status = Password::reset(
            $request->only('email', 'password', 'password_confirmation', 'token'),
            function ($user, $password) {
                $user->forceFill([
                    'password' => Hash::make($password)
                ])->save();
            }
        );

        return $status === Password::PASSWORD_RESET
            ? response()->json(['req_status' => 200, 'message' => __($status)])
            : response()->json(['req_status' => 500, 'message' => __($status)]);
    }
}
