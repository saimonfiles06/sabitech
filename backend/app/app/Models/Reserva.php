<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Reserva extends Model
{
    // Referenciamos las claves foraneas de la tabla Reservas que vayamos a necesitar.
    public function charla(): BelongsTo {
        return $this->belongsTo(Charla::class);
    }

    public function usuario(): BelongsTo {
        return $this->belongsTo(Usuario::class);
    }
}
