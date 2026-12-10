<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
</head>
<body>
    <p>Hola {{ $usuario->nombre }}.</p>

    <p>
        Se ha cancelado la charla
        <strong>{{ $charla->titulo }}</strong>,
        impartida por {{ $charla->ponente->nombre }} {{ $charla->ponente->apellidos }},
        en la sala {{ $reserva->charla->sala->nombre }},
        el día {{ \Carbon\Carbon::parse($reserva->charla->fecha_hora_charla)->format('d/m/Y') }}.

        Tu reserva ha sido cancelada, lo sentimos mucho.
    </p>
</body>
</html>