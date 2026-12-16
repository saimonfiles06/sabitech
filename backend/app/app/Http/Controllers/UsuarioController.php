<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use App\Models\Usuario;
use App\Mail\ConfirmaCorreo;
use Illuminate\Support\Facades\Mail;
class UsuarioController extends Controller
{


    // Muestra listado de todos
    public function index(Request $request): JsonResponse
    {
        $usuarioActual = $request->user();
        if ($usuarioActual->rol === 'administrador'){
        // Subconsulta: numero de reservas del usuario.
        $numeroReservas = DB::table('reservas')
            ->selectRaw('COUNT(*)')
            ->whereColumn('reservas.usuario_id', 'usuarios.id');

        $usuarios = DB::table('usuarios')
            ->select(
                'id',
                'nombre',
                'apellidos',
                'correo_electronico',
                'rol',
                'correo_confirmado',
                'created_at',
                'updated_at'
            )
            ->selectSub($numeroReservas, 'numero_reservas') // Añadimos cuantas reservas tiene.
            ->orderBy('id')
            ->get();

        return response()->json($usuarios, 200);
    }
        //Si no eres administrador, no muestra nada.
        return response()->json(['message' => 'No tienes permisos para esta acción.'], 403);
    }

    // Manda los datos del usuario {id}
    public function idUsuario(Request $request, int $idUsuario): JsonResponse
    {
        $usuarioActual = $request->user();

        //Datos comunes a mostrar
        $columnas = ['id', 'nombre', 'apellidos', 'correo_electronico', 'correo_confirmado', 'created_at'];

        //Si eres admin añade campo rol
        if ($usuarioActual->rol === 'administrador') {
            $columnas = [...$columnas, 'rol'];
        }

        //Muestra si eres el user o admin
        if ($usuarioActual->id === $idUsuario || $usuarioActual->rol === 'administrador') {

            $usuario = DB::table('usuarios')
                ->select($columnas)
                ->where('id', $idUsuario)
                ->first();

            if ($usuario === null) {
                return response()->json(['message' => 'Usuario no encontrado.'], 404);
            }

            return response()->json($usuario, 200);
        }

        //Si no eres el usuario o administrador, no muestra nada.
        return response()->json(['message' => 'No tienes permisos para esta acción.'], 403);
    }



    // Actualiza los datos del usuario {id}
    public function actualizaUsuario(Request $request, int $idUsuario): JsonResponse
    {
        $usuarioActual   = $request->user();
        $esAdministrador = $usuarioActual->rol === 'administrador';

    // El usuario existe?
    $usuario = DB::table('usuarios')->where('id', $idUsuario)->first();
    if (!$usuario) {
        return response()->json(['message' => 'Usuario no encontrado.'], 404);
    }

    // Permiso: el propio usuario o el administrador
    if ($usuarioActual->id !== $idUsuario && !$esAdministrador) {
        return response()->json(['message' => 'No tienes permisos para esta acción.'], 403);
    }

    // Reglas de validación
    $reglas = [
        'nombre'             => ['sometimes', 'required', 'string', 'max:50'],
        'apellidos'          => ['sometimes', 'required', 'string', 'max:50'],
        'correo_electronico' => ['sometimes', 'required', 'email', 'max:50',
                                 Rule::unique('usuarios', 'correo_electronico')->ignore($idUsuario)],
        'password'           => ['sometimes', 'required', 'string', 'min:8'],
        'confirmar_password' => ['required_with:password', 'same:password'],
    ];

    // El rol solo lo puede cambiar el administrador
    if ($esAdministrador) {
        $reglas['rol'] = ['sometimes', 'required', 'in:usuario,administrador,ponente,supervisor'];
    }

    $datos = $request->validate($reglas);

    // Si cambia el correo_electronico a de validarlo de nuevo.
    if (isset($datos['correo_electronico']) && $datos['correo_electronico'] !== $usuario->correo_electronico) {
        $datos['correo_confirmado'] = null;
        // Correo de verificación al nuevo usuario
        Mail::to($datos['correo_electronico'])->queue(new ConfirmaCorreo(Usuario::find($idUsuario)));
    }

    // confirmar_password solo sirve para validar, no es una columna
    unset($datos['confirmar_password']);

    // Con Query Builder la contraseña no se cifra sola
    if (isset($datos['password'])) {
        $datos['password'] = Hash::make($datos['password']);
    }

    $datos['updated_at'] = now();

    // Se borra el token antiguo si se ha cambiado la contraseña (medida de seguridad propuesta por la IA)
    DB::transaction(function () use ($request, $idUsuario, $datos) {
        DB::table('usuarios')->where('id', $idUsuario)->update($datos);

        if (isset($datos['password'])) {
            DB::table('personal_access_tokens')
                ->where('tokenable_type', Usuario::class)
                ->where('tokenable_id', $idUsuario)
                ->where('id', '!=', $request->user()->currentAccessToken()->id)
                ->delete();
        }
    });

    // Devuelve el usuario ya actualizado (el rol, solo al administrador)
    $columnas = ['id', 'nombre', 'apellidos', 'correo_electronico', 'correo_confirmado', 'created_at'];
    if ($esAdministrador) {
        $columnas[] = 'rol';
    }

    $usuarioActualizado = DB::table('usuarios')->select($columnas)->where('id', $idUsuario)->first();

    return response()->json($usuarioActualizado, 200);
    } 



    // Borra los datos del usuario {id}
    public function borraUsuario(Request $request, int $idUsuario): JsonResponse
    {
    $usuarioActual = $request->user();

    // ¿El usuario existe?
    $usuario = DB::table('usuarios')->where('id', $idUsuario)->first();
    if (!$usuario) {
        return response()->json(['message' => 'Usuario no encontrado.'], 404);
    }

    // Permiso: solo el administrador
    if ($usuarioActual->rol !== 'administrador') {
        return response()->json(['message' => 'No tienes permisos para esta acción.'], 403);
    }

    // El administrador no puede borrarse a sí mismo
    if ($usuarioActual->id === $idUsuario) {
        return response()->json(['message' => 'No puedes borrar tu propia cuenta.'], 409);
    }

    // No se borra si tiene reservas o charlas (se conserva el historial)
    $tieneReservas = DB::table('reservas')->where('usuario_id', $idUsuario)->exists();
    $tieneCharlas  = DB::table('charlas')
        ->where('ponente_id', $idUsuario)
        ->orWhere('supervisor_id', $idUsuario)
        ->exists();

    if ($tieneReservas || $tieneCharlas) {
        return response()->json(['message' => 'No se puede borrar: el usuario tiene reservas o charlas.'], 409);
    }

    // Borra sus tokens de sesión
    DB::transaction(function () use ($idUsuario) {
        DB::table('personal_access_tokens')
            ->where('tokenable_type', Usuario::class)
            ->where('tokenable_id', $idUsuario)
            ->delete();

        // Borra el usuario
        DB::table('usuarios')->where('id', $idUsuario)->delete();
    });

    return response()->json(['message' => 'Usuario borrado correctamente.'], 200);
    } 
}