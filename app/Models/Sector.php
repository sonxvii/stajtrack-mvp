<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Sector extends Model
{
    protected $fillable = ['name'];

    public function internships(): HasMany
    {
        return $this->hasMany(Internship::class);
    }
}
