
# Pasos para usarlo.

1. **Primer paso poner al dia el .env**
Una vez tengas al día el git, asegúrate que en el fichero .env estan los parámetros de correo, en .env.example están pero aun así los pongo aqui tambien.

```
MAIL_MAILER=smtp
MAIL_HOST=mailpit
MAIL_PORT=1025
MAIL_FROM_ADDRESS=no-responder@sabitech.test
MAIL_FROM_NAME="SABITECH"
QUEUE_CONNECTION=database
```
Si no están añadirlos al final.

2. **Arrancar los nuevos contenedores**
En el dockercompose.yaml se han añadido dos contenedores mas, el de correo y el de cola de trabajos, hay que forzar el arranque para que se añadan en docker.
Desde /backend...
```bash
docker compose up -d
docker compose exec web php artisan migrate
```


# Ya está preparado todo, a partir de aqui...

Si quieres probar que funciona...
Desde /backend...
```bash
docker compose exec web php artisan tinker
```
```php
Mail::raw('Prueba', fn ($mensaje) => $mensaje->to('prueba@correo.es')->subject('Hola'));
```
Abre `http://localhost:8025` y debe aparecer el correo. Esta prueba envía directo, sin pasar por la cola.


## Crear nuevas plantillas

Para crear las plantillas, al igual que la creación de las migraciones hay que lanzar un comando que crea el archivo inicial.

```bash
docker compose exec web php artisan make:mail NOMBRE_DEL_CORREO
```
Esto crea una nueva plantilla en /backend/app/app/Mail/NOMBRE_DEL_CORREO


Para crear el fichero re la vista del correo en .blade es el siguiente comando
```bash
docker compose exec web php artisan make:view correos.NOMBRE_DEL_CORREO
```
Esto crea el fichero en /backend/app/resources/views/correos/NOMBRE_DEL_CORREO


**Cada vez que se cambie o cree un correo, ejecutar...**
```bash
docker compose restart cola
```

