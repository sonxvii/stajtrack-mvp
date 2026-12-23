<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Format extends Model
{
    protected $fillable = ['name'];

    public function internships(): BelongsToMany
    {
        return $this->belongsToMany(Internship::class, 'format_internship');
    }
}
