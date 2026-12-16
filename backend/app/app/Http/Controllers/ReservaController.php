<?php

namespace App\Http\Controllers;

use App\Mail\ReservaConfirmada;
use App\Models\Reserva;
use App\Models\Usuario;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;

class ReservaController extends Controller
{
    public function index(Request $peticion): JsonResponse
    {
        if($peticion->user()->rol !== 'administrador'){
            return response()->json(['message' => 'No tienes permisos para esta accion'], 403);
        }

        // Filtro opcional: /api/reservas?estado=confirmada
        $datos = $peticion->validate(
            ['estado' => ['nullable', 'in:confirmada,cancelada']],
            ['estado.in' => 'El estado ha de ser confirmada o cancelada.']
        );
        $estado = $datos['estado'] ?? null;

        $reservas = DB::table('reservas')
            ->join('usuarios', 'reservas.usuario_id', '=', 'usuarios.id')
            ->join('charlas', 'reservas.charla_id', '=', 'charlas.id')
            ->join('salas', 'charlas.sala_id', '=', 'salas.id')
            ->select(
                'reservas.id',
                'reservas.usuario_id',
                'usuarios.nombre AS nombre_usuario',
                'usuarios.apellidos AS apellidos_usuario',
                'reservas.charla_id',
                'charlas.titulo AS titulo_charla',
                'salas.nombre AS nombre_sala',
                'charlas.fecha_hora_charla',
                'reservas.estado',
                'reservas.correo_enviado_en',
                'reservas.hora_entrada',
                'reservas.created_at',
                'reservas.updated_at'
            )
            ->when($estado, function ($consulta) use ($estado) {
                $consulta->where('reservas.estado', $estado);
            })
            ->orderBy('reservas.id')
            ->get();

        return response()->json(['data' => $reservas], 200);

        // Respuesta JSON
        // ==============
        // id
        // usuario_id
        // nombre_usuario
        // apellidos_usuario
        // charla_id
        // titulo_charla
        // nombre_sala
        // fecha_hora_charla
        // estado
        // correo_enviado_en
        // hora_entrada
        // created_at
    }

   // POST /api/reservas (requiere token)
    // El usuario que hace la petición reserva una plaza en una charla
    public function reservar(Request $peticion): JsonResponse
    {
        $datos = $peticion->validate(
            ['charla_id' => ['required', 'integer', 'exists:charlas,id']],
            [
                'charla_id.required' => 'Falta indicar la charla.',
                'charla_id.integer'  => 'La charla indicada no es válida.',
                'charla_id.exists'   => 'La charla no existe.',
            ]
        );

        //No puedes reservar si no tienes el correo confirmado
        if (!$peticion->user()->correo_confirmado){
            return response()->json(['message' => 'Tienes que confirmar tu correo antes de reservar.'], 403);
        }
       
        // El usuario sale del token, nunca de los datos enviados
        $idUsuario = $peticion->user()->id;
        $idCharla  = $datos['charla_id'];
               
        // Hacemos todo dentro de una transacción: o se hace entero o no se hace nada
        $respuesta = DB::transaction(function () use ($idUsuario, $idCharla) {

            // Bloquea la charla hasta terminar: si llegan dos reservas a la vez,
            // la segunda espera a que acabe la primera antes de contar plazas
            $charla = DB::table('charlas')
                ->join('salas', 'charlas.sala_id', '=', 'salas.id')
                ->where('charlas.id', $idCharla)
                ->select('charlas.estado', 'charlas.fecha_hora_charla', 'charlas.fecha_hora_fin', 'salas.aforo')
                ->lockForUpdate()
                ->first();


            // Solo se puede reservar en charlas activas
            if ($charla->estado !== 'activa') {
                return response()->json(['message' => 'Esta charla no admite reservas.'], 422);
            }

            // No se puede reservar una charla que ya ha empezado
            if (now()->greaterThanOrEqualTo($charla->fecha_hora_charla)) {
                return response()->json(['message' => 'La charla ya ha empezado.'], 422);
            }

            // ¿Tenía ya una reserva de esta charla (confirmada o cancelada)?
            $reservaPrevia = DB::table('reservas')
                ->where('usuario_id', $idUsuario)
                ->where('charla_id', $idCharla)
                ->first();

            if ($reservaPrevia && $reservaPrevia->estado === 'confirmada') {
                return response()->json(['message' => 'Ya tienes una plaza reservada en esta charla.'], 409);
            }

            // ¿Alguna reserva confirmada del usuario coincide en horario con esta charla?
            $haySolape = DB::table('reservas')
                ->join('charlas', 'reservas.charla_id', '=', 'charlas.id')
                ->where('reservas.usuario_id', $idUsuario)
                ->where('reservas.estado', 'confirmada')
                ->where('charlas.fecha_hora_charla', '<', $charla->fecha_hora_fin)
                ->where('charlas.fecha_hora_fin', '>', $charla->fecha_hora_charla)
                ->exists();

            if ($haySolape) {
                return response()->json(['message' => 'Ya tienes una reserva que coincide en horario con esta charla.'], 409);
            }

            // Control de aforo: solo cuentan las reservas confirmadas
            $plazasOcupadas = DB::table('reservas')
                ->where('charla_id', $idCharla)
                ->where('estado', 'confirmada')
                ->count();

            if ($plazasOcupadas >= $charla->aforo) {
                return response()->json(['message' => 'No quedan plazas disponibles.'], 409);
            }

            if ($reservaPrevia) {
                // La había cancelado: se vuelve a confirmar la misma reserva
                DB::table('reservas')
                    ->where('id', $reservaPrevia->id)
                    ->update([
                        'estado'     => 'confirmada',
                        'updated_at' => now(),
                    ]);

                $idReserva = $reservaPrevia->id;
            } else {
                $idReserva = DB::table('reservas')->insertGetId([
                    'usuario_id' => $idUsuario,
                    'charla_id'  => $idCharla,
                    'estado'     => 'confirmada',
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }

            return response()->json([
                'message' => 'Plaza reservada correctamente.',
                'data'    => ['id' => $idReserva],
            ], 201);
        });

        // Si la reserva es exitosa se le manda un correo de confirmación.
        if ($respuesta->getStatusCode() === 201) {
            $reserva = Reserva::find($respuesta->getData()->data->id);

            Mail::to($peticion->user()->correo_electronico)->queue(new ReservaConfirmada($reserva));
        }

        return $respuesta;
    }

    public function reservasUsuario(Request $request, int $idUsuario): JsonResponse
    {
        $usuarioActual = $request->user();

        //Muestra si eres el user o admin
        if ($usuarioActual->id === $idUsuario || $usuarioActual->rol === 'administrador') {

            $reservas = DB::table('reservas')
                ->join('charlas', 'reservas.charla_id', '=', 'charlas.id')
                ->join('salas', 'charlas.sala_id', '=', 'salas.id')
                ->select(
                'reservas.id AS reservas_id',
                'charlas.id',
                'charlas.titulo',
                'charlas.rama',
                'charlas.resumen_contenido',
                'charlas.contenido',
                'charlas.url_imagen',
                'salas.nombre AS nombre_sala',
                'charlas.fecha_hora_charla',
                'charlas.fecha_hora_entrada',
                'charlas.fecha_hora_fin',
                )
                ->where('reservas.usuario_id', $idUsuario)
                ->where('reservas.estado', "confirmada")
                ->orderBy('charlas.fecha_hora_charla')
                ->get();

                        return response()->json($reservas, 200);
        }

        //Si no eres el usuario o administrador, no muestra nada.
        return response()->json(['message' => 'No tienes permisos para esta acción.'], 403);
    }

     public function reservasCharla(Request $request, int $idCharla): JsonResponse
    {
        $usuarioActual = $request->user();
        
        // ¿La charla existe?
        $charla = DB::table('charlas')->where('id', $idCharla)->first();
        if (!$charla) {
            return response()->json(['message' => 'La charla no existe.'], 404);
        }

        // Permiso: administrador, o el supervisor de ESTA charla
        $esAdministrador        = $usuarioActual->rol === 'administrador';
        $esSupervisorDeLaCharla = $usuarioActual->rol === 'supervisor'
                                  && $charla->supervisor_id === $usuarioActual->id;

        if (!$esAdministrador && !$esSupervisorDeLaCharla) {
            return response()->json(['message' => 'No tienes permisos para esta acción.'], 403);
        }

        // Filtro opcional por estado: /api/reserva?estado=cancelada
        $datos = $request->validate(
            ['estado' => ['nullable', 'in:confirmada,cancelada']],
            ['estado.in' => 'El estado ha de ser confirmada o cancelada.']
        );
        $estado = $datos['estado'] ?? null;

        $reservas = DB::table('reservas')
            ->join('usuarios', 'reservas.usuario_id', '=', 'usuarios.id')
            ->join('charlas', 'reservas.charla_id', '=', 'charlas.id')
            ->join('salas', 'charlas.sala_id', '=', 'salas.id')
            ->select(
            'reservas.id',
            'reservas.usuario_id',
            'usuarios.nombre AS nombre_usuario',
            'usuarios.apellidos AS apellidos_usuario',
            'salas.nombre AS nombre_sala',
            'reservas.created_at',
            'reservas.updated_at'
            )
            ->where('reservas.charla_id', $idCharla)
            ->when($estado, function ($consulta) use ($estado) {
            $consulta->where('reservas.estado', $estado);
        })
            ->orderBy('reservas.id')
            ->get();

        return response()->json($reservas, 200);
    }

    public function modificaReserva(Request $request, int $idReserva): JsonResponse
    {
        $usuarioActual = $request->user();
        $esAdministrador = $usuarioActual->rol === 'administrador';

    // La reserva existe?
    $reserva = DB::table('reservas')->where('id', $idReserva)->first();
    if (!$reserva) {
        return response()->json(['message' => 'Reserva no encontrada.'], 404);
    }

    // Permisos: el propio usuario o el administrador
    if ($usuarioActual->id !== $reserva->usuario_id && !$esAdministrador) {
        return response()->json(['message' => 'No tienes permisos para esta acción.'], 403);
    }

    // Solo se puede cambiar el estado
    $datos = $request->validate(
        ['estado' => ['required', 'in:cancelada']],
        ['estado.in' => 'El estado solo puede cambiar a cancelada.']
    );

    DB::table('reservas')
        ->where('id', $idReserva)
        ->update([
            'estado'     => $datos['estado'],
            'updated_at' => now(),
        ]);

    return response()->json(['message' => 'Reserva actualizada correctamente.'], 200);
    }



    public function borraReserva(Request $request, int $idReserva): JsonResponse
    {
        $usuarioActual = $request->user();
        $esAdministrador = $usuarioActual->rol === 'administrador';

    // La reserva existe?
    $reserva = DB::table('reservas')->where('id', $idReserva)->first();
    if (!$reserva) {
        return response()->json(['message' => 'Reserva no encontrada.'], 404);
    }

    // Permisos: solo administrador
    if (!$esAdministrador) {
        return response()->json(['message' => 'No tienes permisos para esta acción.'], 403);
    }
    
    //ToDo sumar las reservas asistidas en la charla

    DB::table('reservas')->where('id', $idReserva)->delete();
    
    return response()->json(['message' => 'Reserva eliminada correctamente.'], 200);
    }
}

