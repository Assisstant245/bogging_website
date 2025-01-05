<?php

namespace App\Http\Controllers;

use App\Models\Contact;
use Illuminate\Http\Request;

class ContactController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email',
            'message' => 'required|string',
            'ip_address' => 'nullable|ip',
            'latitude' => 'nullable|numeric',
            'longitude' => 'nullable|numeric',
        ]);

        $contact = Contact::create($validated);

        return response()->json([
            'message' => 'Contact saved successfully!',
            'contact' => $contact
        ], 201);
    }
}
