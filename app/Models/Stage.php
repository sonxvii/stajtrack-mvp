<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Stage extends Model
{
    protected $fillable = ['name'];

    public function internships(): BelongsToMany
    {
        return $this->belongsToMany(Internship::class, 'internship_stage')
            ->withPivot('order');
    }
}
