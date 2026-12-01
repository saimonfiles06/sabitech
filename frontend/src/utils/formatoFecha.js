/**
 * "2026-11-20 10:00:00"
 * Devuelve: "jueves, 20 de noviembre"
 */
export function formatearDia(texto) {
  if (!texto) return "";

  return new Date(texto.replace(" ", "T")).toLocaleDateString("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

/**
 * "2026-11-20 10:00:00"
 * Devuelve: "10:00"
 */
export function formatearHora(texto) {
  if (!texto) return "";

  return new Date(texto.replace(" ", "T")).toLocaleTimeString("es-ES", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

/**
 * "2026-12-01 09:30:00"
 * Devuelve: "1 dic, 09:30"
 */
export function formatearFecha(texto) {
  if (!texto) return "";

  return new Date(texto.replace(" ", "T")).toLocaleString("es-ES", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/**
 * "2026-11-20 10:00:00" (o "2026-11-20")
 * Devuelve: { numero: 20, diaSemana: "viernes", mesAnio: "noviembre 2026" }
 */
export function formatearPartesDia(texto) {
  if (!texto) return null;

  // Una fecha sin hora se interpretaría en UTC: se fija a medianoche local
  const iso = texto.replace(" ", "T");
  const fecha = new Date(iso.length === 10 ? `${iso}T00:00:00` : iso);

  return {
    numero: fecha.getDate(),
    diaSemana: fecha.toLocaleDateString("es-ES", { weekday: "long" }),
    mesAnio: `${fecha.toLocaleDateString("es-ES", { month: "long" })} ${fecha.getFullYear()}`,
  };
}
