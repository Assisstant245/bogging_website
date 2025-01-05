<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\DownloadController;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/downloadManuscript/{manuFileName}', [DownloadController::class, 'downloadManu']);
Route::get('/downloadCover/{coverFileName}', [DownloadController::class, 'downloadCover']);
Route::get('/downloadSuplementry/{suplementryFileName}', [DownloadController::class, 'downloadSuplementry']);
Route::get('/downloadPaper/{paperFileName}', [DownloadController::class, 'downloadPaper']);
Route::get('/downloadReply/{replyName}', [DownloadController::class, 'downloadReply']);
Route::get('/downloadRevReply/{revReplyName}', [DownloadController::class, 'downloadRevReply']);
Route::get('/downloadPaymentSlip/{paymentSlip}', [DownloadController::class, 'downloadPaymentSlip']);
