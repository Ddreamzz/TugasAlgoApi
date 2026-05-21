<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class User extends Model
{
    use HasFactory;

    /**
     * Kolom yang boleh diisi via mass assignment
     */
    protected $fillable = [
        'name',
        'email',
        'phone',
    ];
}
