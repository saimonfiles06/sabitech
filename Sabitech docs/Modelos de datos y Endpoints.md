
# Diseño de endpoints REST

**Endpoints de usuarios**

|            |               |                    |          |
| ---------- | ------------- | ------------------ | -------- |
| **Método** | **Endpoint**  | **Descripción**    | **HTTP** |
| GET        | /usuarios     | Listar usuarios    | 200      |
| GET        | /usuarios/:id | Obtener usuario    | 200      |
| POST       | /usuarios     | Crear usuario      | 201      |
| PUT        | /usuarios/:id | Actualizar usuario | 200      |
| DELETE     | /usuarios/:id | Eliminar usuario   | 204      |


**Endpoints de charlas**

|   |   |   |   |
|---|---|---|---|
|**Método**|**Endpoint**|**Descripción**|**HTTP**|
|GET|/charlas|Listar charlas|200|
|GET|/charlas/:id|Obtener charla|200|
|POST|/charlas|Crear charla|201|
|PUT|/charlas/:id|Actualizar charla|200|
|DELETE|/charlas/:id|Eliminar charla|204|


**Endpoints de reservas**

|            |                     |                                  |          |
| ---------- | ------------------- | -------------------------------- | -------- |
| **Método** | **Endpoint**        | **Descripción**                  | **HTTP** |
| GET        | /reservas/:id       | Consultar reservas de un usuario | 200      |
| GET        | /reservas/:idCharla | Listar reservas de una charla    | 200      |
| POST       | /reservas           | Crear reserva                    | 201      |
| PUT        | /reservas/:id       | Modificar reserva                | 200      |
| DELETE     | /reservas/:id       | Cancelar reserva                 | 204      |



**Resumen de códigos HTTP**

Los principales códigos de estado utilizados serán:

|            |                       |                                     |
| ---------- | --------------------- | ----------------------------------- |
| **Código** | **Nombre**            | **Utilización**                     |
| 200        | OK                    | Operación correcta                  |
| 201        | Created               | Recurso creado                      |
| 204        | No Content            | Eliminación sin cuerpo de respuesta |
| 400        | Bad Request           | Datos incorrectos                   |
| 401        | Unauthorized          | Usuario no autenticado              |
| 403        | Forbidden             | Acceso no permitido                 |
| 404        | Not Found             | Recurso inexistente                 |
| 409        | Conflict              | Reserva duplicada o sin plazas      |
| 500        | Internal Server Error | Error interno                       |

# Endpoints

**2. Endpoints y métodos HTTP**

| **Método**                   | **Endpoint**                  | **Código típico**             | **Descripción**                                                          | Quien                           | Datos que manda                                                                                                                                                                                                                                                                                                                                                                                   | Controlador       |
| ---------------------------- | ----------------------------- | ----------------------------- | ------------------------------------------------------------------------ | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| GET                          | /usuario                      | 200 OK                        | Lista usuarios registrados                                               | Solo administrador              | 'id'<br>'nombre'<br>'apellidos'<br>'correo_electronico'<br>'rol'<br>'correo_confirmado'<br>'created_at'                                                                                                                                                                                                                                                                                           | UsuarioController |
| GET                          | /usuario/{usuarioId}          | 200 OK / 404                  | Obtiene un usuario por ID                                                | Administrador y propio usuario  | 'id'<br>'nombre'<br>'apellidos'<br>'correo_electronico'<br>'rol' ==🟠-> Solo a Admin==<br>'correo_confirmado'<br>'created_at'                                                                                                                                                                                                                                                                     | UsuarioController |
| POST                         | /registro                     | 201 Created / 409             | Registra un nuevo usuario                                                | Administrador y propio usuario  |                                                                                                                                                                                                                                                                                                                                                                                                   | AuthController    |
| PUT                          | /usuario/{usuarioId}          | 200 OK / 404                  | Actualiza los datos de un usuario                                        | Administrador y propio usuario  |                                                                                                                                                                                                                                                                                                                                                                                                   | UsuarioController |
| DELETE                       | /usuario/{usuarioId}          | 200 OK / 404                  | Elimina un usuario                                                       | Solo administrador              |                                                                                                                                                                                                                                                                                                                                                                                                   | UsuarioController |
| GET                          | /charlas                      | 200 OK                        | Lista charlas (soporta filtros como ?rama=tech)                          | Todo el mundo                   | 'charlas.id'<br>'charlas.titulo'<br>'charlas.rama'<br>'nombre_ponente'<br>'apellidos_ponente'<br>'nombre_supervisor'<br>'apellidos_supervisor'<br>'charlas.resumen_contenido'<br>'charlas.contenido'<br>'charlas.url_imagen'<br>'nombre_sala'<br>'salas.aforo'<br>'charlas.fecha_hora_charla'<br>'charlas.fecha_hora_entrada'<br>'charlas.fecha_hora_fin'<br>'plazas_ocupadas'<br>'plazas_libres' | CharlaController  |
| GET                          | /charla/{charlaId}            | 200 OK / 404                  | Obtiene el detalle de una charla y su disponibilidad                     | Todo el mundo                   | 'charlas.id'<br>'charlas.titulo','charlas.rama'<br>'nombre_ponente'<br>'apellidos_ponente'<br>'nombre_supervisor'<br>'apellidos_supervisor'<br>'charlas.resumen_contenido'<br>'charlas.contenido'<br>'charlas.url_imagen'<br>'nombre_sala'<br>'salas.aforo'<br>'charlas.fecha_hora_charla'<br>'charlas.fecha_hora_entrada'<br>'charlas.fecha_hora_fin'<br>'plazas_ocupadas'<br>'plazas_libres'    | CharlaController  |
| POST                         | /charla                       | 201 Created                   | Crea una nueva charla                                                    | Administrador y ==🟠¿ponente?== |                                                                                                                                                                                                                                                                                                                                                                                                   | CharlaController  |
| PUT                          | /charla/{charlaId}            | 200 OK / 404                  | Reemplaza/actualiza los datos de una charla                              | Administrador y ponente         |                                                                                                                                                                                                                                                                                                                                                                                                   | CharlaController  |
| ==🔴¿DELETE O CANCELACION?== | /charla/{charlaId}            | 200 OK / 204 No Content       | Elimina una charla                                                       | Administrador                   |                                                                                                                                                                                                                                                                                                                                                                                                   | CharlaController  |
| GET                          | /charlas/{usuarioId}/reservas | 200 OK / 404<br>/403          | Lista las charlas de un usuario<br>                                      | Administrador y usuario         | 'charlas.id'<br>'charlas.titulo'<br>'charlas.rama'<br>'nombre_ponente'<br>'apellidos_ponente'<br>'nombre_supervisor'<br>'apellidos_supervisor'<br>'charlas.resumen_contenido'<br>'charlas.contenido'<br>'charlas.url_imagen'<br>'nombre_sala'<br>'charlas.fecha_hora_charla'<br>'charlas.fecha_hora_entrada'<br>'charlas.fecha_hora_fin'                                                          | ReservaController |
| GET                          | /reservas                     | 200 OK / 404<br>/403          | Lista toooodas las reservas<br>(soporta filtros como ?estado=cancelada)  | Administrador                   | 'reserva.id'<br>'usuario.nombre'<br>'usuario.apellidos'<br>'reservas.charla_id'<br>'titulo_charla',<br>'nombre_sala',<br>'charlas.fecha_hora_charla',<br>'reservas.estado',<br>'reservas.correo_enviado_en',<br>'reservas.hora_entrada',<br>'created_at'<br>'updated_at'<br>                                                                                                                      | ReservaController |
| GET                          | /charlas/{charlaId}/reservas  | 200 OK / 404                  | Lista reservas de una charla<br>(soporta filtros como ?estado=cancelada) | Administrador y ponente         | 'reserva.id'<br>'usuario.nombre'<br>'usuario.apellidos'<br>'created_at'<br>'updated_at'<br>                                                                                                                                                                                                                                                                                                       | ReservaController |
| POST                         | /reserva                      | 201 Created / 400 / 404 / 409 | Reserva plaza para un usuario en la charla                               | Administrador , usuario         |                                                                                                                                                                                                                                                                                                                                                                                                   | ReservaController |
| PUT                          | /reserva/{reservaId}          | 200 OK / 404 / 403            | Actualiza estado de una reserva (solo modifica el estado)                | Administrador , usuario         |                                                                                                                                                                                                                                                                                                                                                                                                   | ReservaController |
| DELETE                       | /reserva/{reservaId}          | 200 OK / 404<br>/403          | Cancela/elimina una reserva y libera plazas                              | Administrador y usuario         |                                                                                                                                                                                                                                                                                                                                                                                                   | ReservaController |


# Modelo de datos

**Usuarios**

| **Campo**         | **Tipo** | Restricción | **Descripción**                             |
| ----------------- | -------- | ----------- | ------------------------------------------- |
| id                | Integer  |             | Identificador único                         |
| nombre            | String   |             | Nombre                                      |
| apellidos         | String   |             | Apellidos                                   |
| email             | String   |             | Correo electrónico único                    |
| password          | String   | Unico       | Contraseña almacenada mediante hash         |
| rol               | Enum     |             | usuario, administrador, ponente, supervisor |
| correo_confirmado | DateTime | Nullable    | Date de la confirmación de correo           |
| created_at        | DateTime |             | Fecha de creación                           |
| updated_at        | DateTime |             | Fecha ultimo update                         |

**Charlas**

| **Campo**                              | **Tipo**        | Restricción                          | **Descripción**                                                    |
| -------------------------------------- | --------------- | ------------------------------------ | ------------------------------------------------------------------ |
| id                                     | Integer         |                                      | Identificador único                                                |
| titulo                                 | String          |                                      | Título de la charla                                                |
| rama                                   | enum            |                                      | salud, business, tech                                              |
| ponente_id                             | Integer         | FK contenido en usuarios             | Id_usuario del ponente                                             |
| supervisor_id                          | Integer         | FK nullable<br>contenido en usuarios | Id_usuario del supervisor                                          |
| resumen_contenido                      | String          | Nullable+                            | Resumen breve de la charla                                         |
| contenido                              | String          |                                      | Explicación de la charla.                                          |
| url_imagen                             | String          | Nullable                             | Dirección de la imagen                                             |
| sala_id                                | Integer         | FK contenido en salas                | Id_sala de la sala de la charla                                    |
| fecha_hora_charla                      | DateTime        |                                      | Fecha y hora de inicio de la charla                                |
| fecha_hora_entrada                     | DateTime        |                                      | Momento que se activan los QR                                      |
| fecha_hora_fin                         | DateTime        |                                      | Hora estimada de finalización                                      |
| contado_mas_info                       | UnsignedInteger |                                      | Contador de interes en contenido.                                  |
| estado                                 | Enum            |                                      | activa, en_edicion, finalizada, cancelada.                         |
| created_at                             | DateTime        |                                      | Fecha de creación                                                  |
| updated_at                             | DateTime        |                                      | Fecha ultimo update                                                |
| ==🟠Asistencias de usuarios borrados== | Integer         |                                      | Numero de usuarios eliminados que han asistido previo a su borrado |


**Salas**

| **Campo**  | **Tipo**        | Resticción    | **Descripción**     |
| ---------- | --------------- | ------------- | ------------------- |
| id         | Integer         |               | Identificador único |
| nombre     | String          | longitud: 100 | Nombre de la sala   |
| aforo      | UnsignedInteger |               | Charla reservada    |
| created_at | DateTime        |               | Fecha de creación   |
| updated_at | DateTime        |               | Fecha ultimo update |


**Reservas**

| **Campo**         | **Tipo** | Resticción               | **Descripción**              |
| ----------------- | -------- | ------------------------ | ---------------------------- |
| id                | Integer  |                          | Identificador único          |
| usuario_id        | Integer  | FK contenido en usuarios | Usuario que reserva          |
| charla_id         | Integer  | FK contenido en charlas  | Charla reservada             |
| estado            | Enum     |                          | confirmada, cancelada        |
| correo_enviado_en | DateTime | Nullable                 | Fecha de reserva             |
| hora_entrada      | DateTime | Nullable                 | Hora de entrada en la charla |
| created_at        | DateTime |                          | Fecha de creación            |
| updated_at        | DateTime |                          | Fecha ultimo update          |




Relaciones:

Un usuario puede realizar muchas reservas.

Una charla puede tener muchas reservas.

Un usuario no puede reservar dos veces la misma charla.

Una charla no puede superar su capacidad máxima.

