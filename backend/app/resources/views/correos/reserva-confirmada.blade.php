<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
</head>
<body>
    <p>Hola {{ $reserva->usuario->nombre }}.</p>

    <p>
        Has reservado con éxito una plaza para la charla
        <strong>{{ $reserva->charla->titulo }}</strong>,
        impartida por {{ $reserva->charla->ponente->nombre }} {{ $reserva->charla->ponente->apellidos }},
        en la sala {{ $reserva->charla->sala->nombre }},
        el día {{ \Carbon\Carbon::parse($reserva->charla->fecha_hora_charla)->format('d/m/Y') }}.
    </p>
</body>
</html>