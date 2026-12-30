<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use App\Mail\CharlaCancelada;
use App\Models\Charla;
use App\Models\Usuario;
use Illuminate\Support\Facades\Mail;

class CharlaController extends Controller
{
    //Listado completo de charlas (todos los datos) Para todos los publicos.
    public function index(Request $peticion): JsonResponse
    {
        // Filtro opcional por rama: /api/charlas?rama=Tech
        $datos = $peticion->validate(
            ['rama' => ['nullable', 'in:Salud,Business,Tech']],
            ['rama.in' => 'La rama debe ser Salud, Business o Tech.']
        );
        $rama = $datos['rama'] ?? null;

        // Subconsulta: reservas confirmadas de cada charla
        $reservasConfirmadas = DB::table('reservas')
            ->selectRaw('COUNT(*)')
            ->whereColumn('reservas.charla_id', 'charlas.id')
            ->where('reservas.estado', 'confirmada');

        $charlas = DB::table('charlas')
            ->join('usuarios AS ponente', 'charlas.ponente_id', '=', 'ponente.id')
            ->leftJoin('usuarios AS supervisor', 'charlas.supervisor_id', '=', 'supervisor.id')
            ->join('salas', 'charlas.sala_id', '=', 'salas.id')
            ->select(
                'charlas.id',
                'charlas.titulo',
                'charlas.rama',
                'ponente.nombre AS nombre_ponente',
                'ponente.apellidos AS apellidos_ponente',
                'especialidad_ponente',
                'supervisor.nombre AS nombre_supervisor',
                'supervisor.apellidos AS apellidos_supervisor',
                'charlas.resumen_contenido',
                'charlas.contenido',
                'charlas.url_imagen',
                'salas.nombre AS nombre_sala',
                'salas.aforo',
                'charlas.fecha_hora_charla',
                'charlas.fecha_hora_entrada',
                'charlas.fecha_hora_fin',
            )
            ->selectSub($reservasConfirmadas, 'plazas_ocupadas') //Añadimos el dato de plazas ocupadas de la Subconsulta.
            ->where('estado', 'activa')
            ->when($rama, function ($consulta) use ($rama) {
                $consulta->where('charlas.rama', $rama);
            })
            ->orderBy('fecha_hora_charla')
            ->get();

        // Plazas libres de cada charla
        foreach ($charlas as $charla) {
            $charla->plazas_libres = max(0, $charla->aforo - $charla->plazas_ocupadas);
        }

        return response()->json($charlas, 200);

        // Respuesta JSON
        // ==============
        // id
        // titulo
        // rama
        // nombre_ponente
        // apellidos_ponente
        // nombre_supervisor
        // apellidos_supervisor
        // resumen_contenido
        // contenido
        // url_imagen
        // nombre_sala
        // fecha_charla
        // hora_entrada
        // hora_fin
    }

    //Obtener charla por id
    public function idCharla(int $idCharla): JsonResponse
    {
        // Subconsulta: reservas confirmadas de cada charla
        $reservasConfirmadas = DB::table('reservas')
            ->selectRaw('COUNT(*)')
            ->whereColumn('reservas.charla_id', 'charlas.id')
            ->where('reservas.estado', 'confirmada');

        $charla = DB::table('charlas')
            ->join('usuarios AS ponente', 'charlas.ponente_id', '=', 'ponente.id')
            ->leftJoin('usuarios AS supervisor', 'charlas.supervisor_id', '=', 'supervisor.id')
            ->join('salas', 'charlas.sala_id', '=', 'salas.id')
            ->select(
                'charlas.id',
                'charlas.titulo',
                'charlas.rama',
                'ponente.nombre AS nombre_ponente',
                'ponente.apellidos AS apellidos_ponente',
                'especialidad_ponente',
                'supervisor.nombre AS nombre_supervisor',
                'supervisor.apellidos AS apellidos_supervisor',
                'charlas.resumen_contenido',
                'charlas.contenido',
                'charlas.url_imagen',
                'salas.nombre AS nombre_sala',
                'salas.aforo',
                'charlas.fecha_hora_charla',
                'charlas.fecha_hora_entrada',
                'charlas.fecha_hora_fin',
            )
            ->selectSub($reservasConfirmadas, 'plazas_ocupadas') //Añadimos el dato de plazas ocupadas de la Subconsulta.
            ->where('charlas.id', $idCharla)
            ->first();

        if (!$charla) {
            return response()->json(['message' => 'La charla no existe.'], 404);
        }

        // Plazas libres de la charla
        $charla->plazas_libres = max(0, $charla->aforo - $charla->plazas_ocupadas);

        return response()->json($charla, 200);
    }
    // Listado para el panel de administración: todas las charlas, sea cual sea su estado
    public function indexAdmin(Request $request): JsonResponse
    {
        // Permiso: solo el administrador
        if ($request->user()->rol !== 'administrador') {
            return response()->json(['message' => 'No tienes permisos para esta acción.'], 403);
        }

        // Subconsulta: reservas confirmadas de cada charla
        $reservasConfirmadas = DB::table('reservas')
            ->selectRaw('COUNT(*)')
            ->whereColumn('reservas.charla_id', 'charlas.id')
            ->where('reservas.estado', 'confirmada');

        $charlas = DB::table('charlas')
            ->join('usuarios AS ponente', 'charlas.ponente_id', '=', 'ponente.id')
            ->leftJoin('usuarios AS supervisor', 'charlas.supervisor_id', '=', 'supervisor.id')
            ->join('salas', 'charlas.sala_id', '=', 'salas.id')
            ->select(
                'charlas.id',
                'charlas.titulo',
                'charlas.rama',
                'charlas.estado',
                'charlas.ponente_id',
                'ponente.nombre AS nombre_ponente',
                'ponente.apellidos AS apellidos_ponente',
                'charlas.especialidad_ponente',
                'charlas.supervisor_id',
                'supervisor.nombre AS nombre_supervisor',
                'supervisor.apellidos AS apellidos_supervisor',
                'charlas.resumen_contenido',
                'charlas.contenido',
                'charlas.url_imagen',
                'charlas.sala_id',
                'salas.nombre AS nombre_sala',
                'salas.aforo',
                'charlas.fecha_hora_charla',
                'charlas.fecha_hora_entrada',
                'charlas.fecha_hora_fin',
            )
            ->selectSub($reservasConfirmadas, 'plazas_ocupadas')
            ->orderBy('charlas.fecha_hora_charla')
            ->get();

        // Plazas libres de cada charla
        foreach ($charlas as $charla) {
            $charla->plazas_libres = max(0, $charla->aforo - $charla->plazas_ocupadas);
        }

        return response()->json($charlas, 200);
    }
    //Crear nueva charla POST /api/charlas
    public function creaCharla(Request $peticion): JsonResponse
    {

        // Permiso: solo el administrador
        if ($peticion->user()->rol !== 'administrador') {
            return response()->json(['message' => 'No tienes permiso.'], 403);
        }

        $datos = $peticion->validate([
            'sala_id'              => ['required', 'exists:salas,id'],
            'ponente_id'           => ['required', Rule::exists('usuarios', 'id')->where('rol', 'ponente')],
            'especialidad_ponente' => ['required', 'string'],
            'supervisor_id'        => ['nullable', Rule::exists('usuarios', 'id')->where('rol', 'supervisor')],
            'titulo'               => ['required', 'string', 'max:80'],
            'rama'                 => ['required', 'string', 'in:Salud,Business,Tech'],
            'resumen_contenido'    => ['required', 'string'],
            'contenido'            => ['required', 'string'],
            'url_imagen'           => ['nullable', 'string'],
            'fecha_hora_charla'    => ['required', 'date'],
            'fecha_hora_entrada'   => ['required', 'date', 'before_or_equal:fecha_hora_charla'],
            'fecha_hora_fin'       => ['required', 'date', 'after:fecha_hora_charla']
        ]);

        $datos['created_at'] = now();
        $datos['updated_at'] = now();

        $idCharla = DB::table('charlas')->insertGetId($datos);

        return response()->json(['id' => $idCharla], 201);
    }

    //Modifica charla
    public function modificaCharla(Request $request, int $idCharla): JsonResponse
    {
        $usuarioActual = $request->user();
        $esAdministrador = $usuarioActual->rol === 'administrador';

        // ¿La charla existe?
        $charla = DB::table('charlas')->where('id', $idCharla)->first();
        if (!$charla) {
            return response()->json(['message' => 'Charla no encontrada'], 404);
        }

        // Permiso (administrador o ponente de esta charla)
        $esPonenteCharla = $usuarioActual->rol === 'ponente' && $charla->ponente_id === $usuarioActual->id;

        if (!$esAdministrador && !$esPonenteCharla) {
            return response()->json(['message' => 'No tienes permisos para esta acción'], 403);
        }

        // Reglas: el ponente y el administrador editan el contenido de la charla
        $reglas = [
            'sala_id'              => ['required', 'exists:salas,id'],
            'titulo'               => ['required', 'string', 'max:80'],
            'rama'                 => ['required', 'string', 'in:Salud,Business,Tech'],
            'especialidad_ponente' => ['required', 'string'],
            'resumen_contenido'    => ['required', 'string'],
            'contenido'            => ['required', 'string'],
            'url_imagen'           => ['nullable', 'string'],
            'fecha_hora_charla'    => ['required', 'date'],
            'fecha_hora_entrada'   => ['required', 'date', 'before_or_equal:fecha_hora_charla'],
            'fecha_hora_fin'       => ['required', 'date', 'after:fecha_hora_charla'],
        ];

        // Solo el administrador cambia el ponente, el supervisor y el estado
        if ($esAdministrador) {
            $reglas['supervisor_id'] = ['nullable', Rule::exists('usuarios', 'id')->where('rol', 'supervisor')];
            $reglas['ponente_id'] = ['required', Rule::exists('usuarios', 'id')->where('rol', 'ponente')];
            $reglas['estado']     = ['required', 'in:activa,en_edicion,finalizada'];
        }

        $datos = $request->validate($reglas);
        $datos['updated_at'] = now();

        DB::table('charlas')->where('id', $idCharla)->update($datos);

        return response()->json(['message' => 'Charla actualizada correctamente'], 200);
    }

    // Cancela charla
    public function cancelaCharla(Request $request, int $idCharla): JsonResponse
    {
        $usuarioActual = $request->user();
        $esAdministrador = $usuarioActual->rol === 'administrador';

        // Permiso (solo administrador)
        if (!$esAdministrador) {
            return response()->json(['message' => 'No tienes permisos para esta acción'], 403);
        }

        // ¿La charla existe?
        $charla = DB::table('charlas')->where('id', $idCharla)->first();
        if (!$charla) {
            return response()->json(['message' => 'Charla no encontrada'], 404);
        }

        // ¿La charla esta cancelada?
        if ($charla->estado === 'cancelada') {
            return response()->json(['message' => 'La charla ya está cancelada.'], 409);
        }

        // Usuarios a avisar (antes de cambiar las reservas)
        $usuariosPerjudicados = DB::table('reservas')
            ->join('usuarios', 'reservas.usuario_id', '=', 'usuarios.id')
            ->where('reservas.charla_id', $idCharla)
            ->where('reservas.estado', 'confirmada')
            ->select('usuarios.id', 'usuarios.nombre', 'usuarios.correo_electronico')
            ->get()
            ->all();

        // Cancelación de la charla y sus reservas dentro de transacción.(Se hace todo o nada)
        DB::transaction(function () use ($idCharla) {
            DB::table('charlas')
                ->where('id', $idCharla)
                ->update(['estado' => 'cancelada', 'updated_at' => now()]);

            DB::table('reservas')
                ->where('charla_id', $idCharla)
                ->where('estado', 'confirmada')
                ->update(['estado' => 'cancelada', 'updated_at' => now()]);
        });

        // Avisar a los usuarios afectados (la charla ya está cancelada)
        $modeloCharla = Charla::find($idCharla);

        foreach ($usuariosPerjudicados as $perjudicado) {
            $usuario = Usuario::find($perjudicado->id);

            Mail::to($usuario->correo_electronico)->queue(new CharlaCancelada($modeloCharla, $usuario));
        }

        return response()->json(['message' => 'Charla cancelada correctamente.'], 200);
    }
}
