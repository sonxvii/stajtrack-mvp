<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Conditions extends Model
{
    protected $fillable = [
        'is_paid',
        'resume_required',
        'cover_letter_required',
    ];

    public function internship(): HasOne
    {
        return $this->hasOne(Internship::class, 'condition_id');
    }
}