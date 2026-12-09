<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <p>Hola {{ $usuario->nombre }}.</p>

    <p>
        Te has registrado en Sabitech, solo falta pulsar el boton para confirmar tu correo.
        <a href="{{ $enlace }}">Confirmar correo</a>
    </p>
</body>
</html>