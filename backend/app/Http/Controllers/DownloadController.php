<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Support\Facades\Response;

class DownloadController extends Controller
{
  // Download Manu File
  public function downloadManu($manuName){
    $manuFileName = storage_path()."/app/uploads/manuscript/$manuName";
    if (File::exists($manuFileName)){
      return Response::download($manuFileName);
    }else{
      // return Redirect::route('home')->withMessage('Manu file not found.');
      return view('error');
    }
  }
  // Download Cover File
  public function downloadCover($coverName){
    $coverFileName = storage_path()."/app/uploads/cover/$coverName";
    if (File::exists($coverFileName)){
      return Response::download($coverFileName);
    }else{
      // return Redirect::route('home')->withMessage('Cover file not found.');
      return view('error');
    }
  }
  // Download Suplementry File
  public function downloadSuplementry($supName){
    $supFileName = storage_path()."/app/uploads/suplementry/$supName";
    if (File::exists($supFileName)){
      return Response::download($supFileName);
    }else{
      // return Redirect::route('home')->withMessage('Suplementry file not found.');
      return view('error');
    }
  }
  // Download Paper File
  public function downloadPaper($paperName){
    $paperFileName = storage_path()."/app/uploads/paper/$paperName";
    if (File::exists($paperFileName)){
      return Response::download($paperFileName);
    }else{
      return view('error');
    }
  }
  // Download Reply File
  public function downloadReply($replyName){
    $replyFileName = storage_path()."/app/uploads/reply/$replyName";
    if (File::exists($replyFileName)) {
      return Response::download($replyFileName);
    }else{
      return view('error');
    }
  }
  // Download Rev Reply File
  public function downloadRevReply($revReplyName){
    $revReplyFileName = storage_path()."/app/uploads/revreply/$revReplyName";
    if (File::exists($revReplyFileName)) {
      return Response::download($revReplyFileName);
    }else{
      return view('error');
    }
  }
  // Download Payment Slip File
  public function downloadPaymentSlip($paymentSlip){
    $paymentSlipName = storage_path()."/app/uploads/slip/$paymentSlip";
    if (File::exists($paymentSlipName)) {
      return Response::download($paymentSlipName);
    }else{
      return view('error');
    }
  }
}
