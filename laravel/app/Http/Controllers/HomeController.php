<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class HomeController extends Controller
{
    public function index(Request $request)
    {
        // Vraća podatke ulogovanog korisnika
        return response()->json([
            'message' => 'Welcome to Home!',
            'user' => $request->user(),
        ]);
    }
}
