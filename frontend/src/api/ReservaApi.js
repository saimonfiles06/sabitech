import { Reserva } from "../models/Reserva.js";
import { ApiError, leerJson } from "./ApiError.js";
import { Charla } from "../models/Charla.js";

const API_BASE_URL = "/api/";
const RESERVAS_URL = `${API_BASE_URL}reservas`;

/**Todas las reservas (solo administrador) */
export async function list(token) {
  const respuesta = await fetch(RESERVAS_URL, {
    headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
  });
  const json = await leerJson(respuesta);
  if (!respuesta.ok) {
    throw new ApiError(
      respuesta.status,
      json.message ?? "Error del servidor.",
      json,
    );
  }
  return json.data.map(Reserva.fromJSON);
}

// Pide al servidor las reservas de un usuario (necesita el token de la sesión)
async function pedirReservasDeUsuario(idUsuario, token) {
  const respuesta = await fetch(
    `${API_BASE_URL}usuarios/${idUsuario}/reservas`,
    {
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    },
  );
  const json = await respuesta.json();
  if (!respuesta.ok) {
    throw new ApiError(respuesta.status, json.message);
  }
  return json;
}

/** Charlas reservadas por un usuario (necesita el token de la sesión) */
export async function listarDeUsuario(idUsuario, token) {
  const json = await pedirReservasDeUsuario(idUsuario, token);
  return json.map(Charla.fromJSON);
}

/**
 * Reservas de un usuario con su estado ("confirmada" o "cancelada") y la
 * hora a la que entró a la charla (null si no ha entrado).
 * Devuelve [{ id, estado, horaEntrada, charla }]
 */
export async function reservasDeUsuario(idUsuario, token) {
  const json = await pedirReservasDeUsuario(idUsuario, token);
  return json.map((fila) => ({
    id: fila.reserva_id,
    estado: fila.estado_reserva,
    horaEntrada: fila.hora_entrada,
    charla: Charla.fromJSON(fila),
  }));
}

/** Reserva una plaza en una charla para el usuario de la sesión (necesita el token) */
export async function reservar(idCharla, token) {
  const respuesta = await fetch(RESERVAS_URL, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ charla_id: idCharla }),
  });
  const json = await leerJson(respuesta);
  if (!respuesta.ok) {
    throw new ApiError(
      respuesta.status,
      json.message ?? "Error del servidor.",
      json,
    );
  }
  return json;
}
