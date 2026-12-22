<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Internship extends Model
{
    protected $fillable = [
        'company_id',
        'sector_id',
        'status_id',
        'condition_id',
        'title',
        'requirements',
        'opens_at',
        'closes_at',
        'hours_min',
        'hours_max',
        'duration',
        'application_process',
    ];

    public function company(): BelongsTo { return $this->belongsTo(Company::class); }
    public function sector(): BelongsTo { return $this->belongsTo(Sector::class); }
    public function status(): BelongsTo { return $this->belongsTo(Status::class); }
    public function condition(): BelongsTo { return $this->belongsTo(Condition::class); }
    public function directions(): BelongsToMany { return $this->belongsToMany(Direction::class, 'direction_internship'); }
    public function formats(): BelongsToMany { return $this->belongsToMany(Format::class, 'format_internship'); }
    public function stages(): BelongsToMany { return $this->belongsToMany(Stage::class, 'internship_stage')->withPivot('order')->orderByPivot('order'); }
}
