{{date:2026-11-06}}

Adrian y David han tenido un problema en el cual en VScode sale como errores algunos comandos de Laravel.
El problema viene al clonar el repositorio, Joan es el que ha hecho la integración de Laravel en su ordenador, el si que tiene la carpeta /vendor falta la carpeta backend/app/vendor/.
Esa carpeta contiene Laravel y el resto de dependencias, y la extensión Intelephense de VS Code busca ahí clases como Migration, Schema y Blueprint. No se descarga con git pull porque está en el .gitignore, así que hay que generarla en cada copia del repositorio.

Comando para solucionarlo.
´´´bash
cd /Users/davidmartin/Projects/sabitech/backend/app
docker run --rm -v "$PWD":/app -w /app composer:2 composer install --ignore-platform-reqs
,,,



{{date:2026-12-15}}

Joan a visto al entrar a la app que con el token caducado se entra autenticado pero no permite hacer nada, hay que autenticarse de nuevo.
Con ayuda de la IA se han añadido una ruta y comprobaciones para que si al entrar existe un token caducado directamente elimine los datos de la sesión y se entra como anónimo, ya solo hay que autenticarse.
A raíz de este problema se ha visto que esos tokens caducados iban a ir acumulándose en la base de datos, que al autenticarse de nuevo se crea un nuevo token quedando el antiguo caducado pero guardado, solo se borraban al cerrar sesión, acción que pocos usuarios tienen costumbre de hacer.
Se ha añadido una linea en AuthController, mas exactamente en la función de login, en la que antes de crear el token, mira si el usuario tenia uno token anterior y lo elimina, de este modo solo habrá un token por usuario. Esto tiene el efecto secundario de que solo se podrá tener una sesion activa, ya no es posible tener abierta la sesión en varios dispositivos a la vez.