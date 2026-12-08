<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Charla extends Model
{
    // Referenciamos las claves foraneas de la tabla Reservas que vayamos a necesitar.
    public function ponente() : BelongsTo {
        return $this->belongsTo(Usuario::class);
    }

    public function sala() : BelongsTo {
        return $this->belongsTo(Sala::class);
    }
}
