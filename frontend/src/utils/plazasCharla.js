// Por debajo de este porcentaje de plazas libres se avisa con "Últimas N plazas"
const PORCENTAJE_ULTIMAS_PLAZAS = 0.15;

/**
 * Estado de las plazas de una charla.
 * nivel: "libres" | "ultimas" | "completa" (sirve para elegir el color)
 */
export function estadoPlazas(charla) {
  const { plazas_libres, aforo } = charla;

  if (plazas_libres === 0) {
    return {
      completa: true,
      nivel: "completa",
      texto: "Sin plazas disponibles",
    };
  }

  if (plazas_libres <= aforo * PORCENTAJE_ULTIMAS_PLAZAS) {
    return {
      completa: false,
      nivel: "ultimas",
      texto: `Últimas ${plazas_libres} plazas`,
    };
  }

  return {
    completa: false,
    nivel: "libres",
    texto: `${plazas_libres} de ${aforo} libres`,
  };
}

/** Texto del botón de reserva según el estado de la charla. */
export function textoBotonReserva({ completa, reservando, yaReservada }) {
  if (yaReservada) return "Plaza reservada";
  if (reservando) return "Reservando...";
  if (completa) return "Completa";
  return "Reservar plaza";
}
