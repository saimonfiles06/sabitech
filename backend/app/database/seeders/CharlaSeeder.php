<?php

namespace Database\Seeders;

use Carbon\CarbonImmutable;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class CharlaSeeder extends Seeder
{
    public function run(): void
    {
        // Ids de los 10 ponentes, los 3 supervisores y las 5 salas, en orden de creación
        $ponentes     = DB::table('usuarios')->where('rol', 'ponente')->orderBy('id')->pluck('id');
        $supervisores = DB::table('usuarios')->where('rol', 'supervisor')->orderBy('id')->pluck('id');
        $salas        = DB::table('salas')->orderBy('id')->pluck('id');

        // Días lectivos de la tercera semana de febrero
        $dias = ['2027-02-15', '2027-02-16', '2027-02-17', '2027-02-18', '2027-02-19'];

        // Horario de cada día: [posición de la sala, hora de inicio, duración en minutos]
        $horario = [
            [0, '09:00', 60],
            [1, '09:00', 45],
            [2, '09:30', 75],
            [1, '10:00', 70],
            [0, '10:30', 75],
            [3, '10:45', 60],
            [2, '11:15', 45],
            [3, '12:15', 75],
            [4, '12:50', 65],
        ];

        // Ponentes agrupados por rama. Cada ponente tiene una especialidad y sus charlas.
        // Cada charla es: [título, resumen, contenido]
        $ramas = [
            'Salud' => [
                ['ponente' => 0, 'especialidad' => 'Telemedicina', 'charlas' => [
                    ['La consulta médica a distancia', 'Qué tecnologías hacen posible atender pacientes sin que se desplacen.', 'Repasaremos las plataformas de videoconsulta, sus ventajas y los casos en los que sigue siendo necesaria la visita presencial.'],
                    ['Seguimiento remoto de pacientes crónicos', 'Cómo controlar enfermedades crónicas desde casa.', 'Veremos dispositivos de medición, alertas automáticas y la coordinación entre atención primaria y hospital.'],
                    ['Receta electrónica e historia clínica digital', 'Cómo circula la información clínica entre centros y farmacias.', 'Explicaremos el funcionamiento de la receta electrónica y el acceso compartido al historial del paciente.'],
                    ['Brecha digital en la atención sanitaria', 'Cómo evitar que la tecnología deje fuera a parte de los pacientes.', 'Analizaremos las dificultades de las personas mayores y de las zonas rurales, y las medidas para reducirlas.'],
                    ['Urgencias y triaje a distancia', 'Cómo se prioriza la atención por teléfono y videollamada.', 'Estudiaremos protocolos de triaje remoto, sus límites y ejemplos de coordinación con los servicios de emergencia.'],
                ]],
                ['ponente' => 1, 'especialidad' => 'Nutrición y bienestar', 'charlas' => [
                    ['Alimentación saludable para estudiantes', 'Pautas sencillas para comer bien con poco tiempo.', 'Planificaremos menús equilibrados, aprenderemos a leer etiquetas y desmontaremos mitos frecuentes sobre la comida.'],
                    ['Descanso y rendimiento', 'Por qué dormir bien mejora la concentración y la salud.', 'Veremos las fases del sueño, el efecto de las pantallas y hábitos para descansar mejor.'],
                    ['Ergonomía frente al ordenador', 'Cómo cuidar la espalda y la vista en trabajos sedentarios.', 'Ajustaremos la silla y el monitor, y practicaremos pausas activas y ejercicios de descanso visual.'],
                    ['Gestión del estrés en época de exámenes', 'Técnicas para organizarse y mantener la calma.', 'Practicaremos respiración, planificación del estudio y señales que indican que conviene pedir ayuda profesional.'],
                    ['Actividad física en la vida diaria', 'Cómo moverse más sin necesidad de un gimnasio.', 'Revisaremos las recomendaciones de actividad semanal y propondremos rutinas fáciles de mantener.'],
                ]],
                ['ponente' => 2, 'especialidad' => 'Datos de salud', 'charlas' => [
                    ['Apps de salud y protección de datos', 'Qué datos recogen las apps de salud y quién accede a ellos.', 'Aplicaremos el RGPD a las apps de salud: permisos, consentimiento y almacenamiento de datos sensibles.'],
                    ['Wearables: datos que cuidan tu salud', 'Qué miden los relojes y pulseras inteligentes.', 'Analizaremos la fiabilidad del ritmo cardiaco, el sueño y la actividad, y sus límites frente a un diagnóstico.'],
                    ['Inteligencia artificial en el diagnóstico', 'Cómo ayudan los algoritmos a interpretar pruebas médicas.', 'Veremos ejemplos en imagen médica, los riesgos de sesgo y el papel imprescindible del profesional sanitario.'],
                    ['Investigación con datos clínicos anónimos', 'Cómo usar datos de pacientes sin revelar su identidad.', 'Explicaremos la anonimización, la seudonimización y los comités que autorizan los estudios.'],
                    ['Bulos de salud en internet', 'Cómo distinguir información fiable de la que no lo es.', 'Aprenderemos a comprobar fuentes y a reconocer las señales habituales de la desinformación sanitaria.'],
                ]],
            ],
            'Business' => [
                ['ponente' => 3, 'especialidad' => 'Emprendimiento', 'charlas' => [
                    ['Cómo validar una idea de negocio digital', 'Comprueba si tu idea tiene clientes antes de desarrollarla.', 'Definiremos la propuesta de valor, los primeros clientes y un producto mínimo viable para contrastar la idea.'],
                    ['El modelo Canvas paso a paso', 'Describe un negocio completo en una sola página.', 'Rellenaremos entre todos los nueve bloques del lienzo con un ejemplo de empresa tecnológica.'],
                    ['Alta como autónomo o crear una sociedad', 'Diferencias entre las formas jurídicas más habituales.', 'Compararemos trámites, responsabilidad, costes y fiscalidad básica para elegir con criterio.'],
                    ['Presenta tu proyecto en cinco minutos', 'Cómo preparar una presentación breve y convincente.', 'Trabajaremos la estructura del discurso, las diapositivas imprescindibles y las preguntas típicas de un inversor.'],
                    ['Errores frecuentes de una startup', 'Qué falla en muchos proyectos y cómo anticiparse.', 'Analizaremos problemas de mercado, de equipo y de caja, y las decisiones que permiten corregir a tiempo.'],
                ]],
                ['ponente' => 4, 'especialidad' => 'Marketing digital', 'charlas' => [
                    ['Marketing digital para startups', 'Estrategias de bajo coste para conseguir los primeros usuarios.', 'Trabajaremos el marketing de contenidos, las redes profesionales y cómo medir resultados sin gran presupuesto.'],
                    ['Posicionamiento en buscadores', 'Las bases del SEO para que tu web se encuentre.', 'Veremos palabras clave, estructura de la página, velocidad de carga y herramientas gratuitas de análisis.'],
                    ['Marca personal en redes profesionales', 'Cómo mostrar tu trabajo y abrir oportunidades.', 'Mejoraremos un perfil profesional y prepararemos un calendario sencillo de publicaciones.'],
                    ['Métricas que importan', 'Qué cifras ayudan a decidir y cuáles solo adornan.', 'Explicaremos la conversión, el coste de adquisición y la retención con ejemplos de campañas.'],
                    ['Campañas de correo que se leen', 'Cómo escribir correos útiles sin acabar en la carpeta de spam.', 'Hablaremos de consentimiento, segmentación, asuntos claros y medición de aperturas y clics.'],
                ]],
                ['ponente' => 5, 'especialidad' => 'Finanzas y gestión', 'charlas' => [
                    ['Financiación para emprendedores', 'Opciones para financiar un proyecto en sus primeras fases.', 'Repasaremos ayudas públicas, préstamos, aceleradoras, crowdfunding e inversores privados.'],
                    ['Presupuesto y previsión de tesorería', 'Cómo saber si habrá dinero para pagar a tiempo.', 'Elaboraremos un presupuesto anual y una previsión mensual de cobros y pagos.'],
                    ['Cómo poner precio a un servicio', 'Métodos para fijar precios que cubran costes.', 'Calcularemos costes, margen y punto de equilibrio, y compararemos modelos de pago único y suscripción.'],
                    ['Gestión ágil de proyectos', 'Organiza un equipo con tableros y entregas cortas.', 'Practicaremos la priorización de tareas, las reuniones breves y la revisión de resultados.'],
                    ['Facturación e impuestos básicos', 'Lo mínimo que hay que saber al empezar a facturar.', 'Veremos los datos obligatorios de una factura, el IVA, las retenciones y el calendario de declaraciones.'],
                ]],
            ],
            'Tech' => [
                ['ponente' => 6, 'especialidad' => 'Desarrollo web', 'charlas' => [
                    ['IA generativa en el desarrollo web', 'Cómo están cambiando los asistentes la forma de programar.', 'Veremos generación de componentes, pruebas y documentación, y cómo revisar el resultado antes de publicarlo.'],
                    ['Accesibilidad web: diseñar para todos', 'Cómo aplicar las pautas básicas de accesibilidad.', 'Repasaremos las pautas WCAG: contraste, teclado, formularios, textos alternativos y lectores de pantalla.'],
                    ['Diseño de API REST', 'Buenas prácticas para una API clara y fácil de usar.', 'Hablaremos de rutas, métodos, códigos de estado, validación y documentación con ejemplos.'],
                    ['Rendimiento en el navegador', 'Técnicas para que una web cargue más rápido.', 'Mediremos una página y mejoraremos imágenes, caché y carga de scripts.'],
                ]],
                ['ponente' => 7, 'especialidad' => 'Ciberseguridad', 'charlas' => [
                    ['Ciberseguridad básica para tus aplicaciones', 'Las vulnerabilidades web más comunes y cómo evitarlas.', 'Explicaremos la inyección SQL, el XSS y el robo de sesiones, con una lista de comprobaciones.'],
                    ['Contraseñas y doble factor', 'Cómo proteger las cuentas de los usuarios.', 'Veremos el almacenamiento seguro de contraseñas, los gestores y los distintos tipos de segundo factor.'],
                    ['Cómo detectar el phishing', 'Aprende a reconocer correos y webs fraudulentas.', 'Analizaremos ejemplos de engaños habituales y qué hacer si se ha facilitado información.'],
                    ['Copias de seguridad ante un ransomware', 'Cómo recuperar la actividad tras un secuestro de datos.', 'Diseñaremos una estrategia de copias, probaremos la restauración y prepararemos un plan de respuesta.'],
                ]],
                ['ponente' => 8, 'especialidad' => 'DevOps', 'charlas' => [
                    ['Del código a producción con Docker', 'Contenedores para que todo funcione igual en cualquier equipo.', 'Llevaremos una aplicación a Docker Compose con servidor web, base de datos, variables y volúmenes.'],
                    ['Integración y despliegue continuo', 'Automatiza las pruebas y la publicación de tu aplicación.', 'Construiremos un flujo sencillo que ejecute pruebas y despliegue al actualizar el repositorio.'],
                    ['Git en equipo', 'Ramas y revisiones para trabajar sin pisarse.', 'Practicaremos ramas, peticiones de cambios y resolución de conflictos.'],
                    ['Monitorizar un servidor', 'Cómo enterarse de los fallos antes que los usuarios.', 'Veremos registros, métricas básicas y avisos para detectar problemas a tiempo.'],
                ]],
                ['ponente' => 9, 'especialidad' => 'Bases de datos', 'charlas' => [
                    ['Diseño de bases de datos relacionales', 'Cómo organizar las tablas para evitar datos repetidos.', 'Repasaremos el modelo entidad-relación, las claves y la normalización con un caso práctico.'],
                    ['Consultas SQL más rápidas', 'Índices y buenas prácticas para mejorar el rendimiento.', 'Leeremos planes de ejecución y optimizaremos consultas lentas.'],
                    ['Transacciones y concurrencia', 'Qué ocurre cuando dos usuarios modifican lo mismo a la vez.', 'Explicaremos transacciones, bloqueos y niveles de aislamiento con un ejemplo de reservas.'],
                ]],
            ],
        ];

        // Prepara la lista de charlas de cada rama, alternando sus ponentes
        $pendientes = [];

        foreach ($ramas as $rama => $grupo) {
            for ($vuelta = 0; $vuelta < 5; $vuelta++) {
                foreach ($grupo as $datosPonente) {
                    if (isset($datosPonente['charlas'][$vuelta])) {
                        $pendientes[$rama][] = [
                            'ponente'      => $datosPonente['ponente'],
                            'especialidad' => $datosPonente['especialidad'],
                            'textos'       => $datosPonente['charlas'][$vuelta],
                        ];
                    }
                }
            }
        }

        $nombresRamas = array_keys($ramas);
        $filas = [];

        foreach ($dias as $numeroDia => $dia) {
            foreach ($horario as $posicion => [$sala, $hora, $duracion]) {
                // Las ramas se turnan: cada día salen 3 charlas de cada una
                $rama   = $nombresRamas[($posicion + $numeroDia) % 3];
                $charla = array_shift($pendientes[$rama]);
                [$titulo, $resumen, $contenido] = $charla['textos'];

                $inicio = CarbonImmutable::parse("$dia $hora");

                $filas[] = [
                    'titulo'               => $titulo,
                    'rama'                 => $rama,
                    'ponente_id'           => $ponentes[$charla['ponente']],
                    'especialidad_ponente' => $charla['especialidad'],
                    // Reparto rotatorio de supervisores
                    'supervisor_id'        => $supervisores[count($filas) % count($supervisores)],
                    'resumen_contenido'    => $resumen,
                    'contenido'            => $contenido,
                    // 'url_imagen'           => null,
                    'url_imagen' => '/img/charlas/' . strtolower($rama) . '-' . (count($filas) % 2 + 1) . '.png',
                    'estado'               => 'activa',
                    'sala_id'              => $salas[$sala],
                    'fecha_hora_charla'    => $inicio,
                    // La entrada se abre 15 minutos antes
                    'fecha_hora_entrada'   => $inicio->subMinutes(15),
                    'fecha_hora_fin'       => $inicio->addMinutes($duracion),
                    'created_at'           => now(),
                    'updated_at'           => now(),
                ];
            }
        }

        DB::table('charlas')->insert($filas);
    }
}
