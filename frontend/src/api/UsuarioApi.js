import { ApiError, leerJson } from "./ApiError.js";
import { User } from "../models/User.js";

const API_BASE_URL = "/api/";
const USUARIO_URL = `${API_BASE_URL}usuarios`;

// Cabeceras con el token (las rutas protegidas lo exigen)
function cabeceras(token) {
  return {
    Accept: "application/json",
    Authorization: `Bearer ${token}`,
  };
}

/** Lista de usuarios (solo administrador) */
export async function list(token) {
  const response = await fetch(USUARIO_URL, { headers: cabeceras(token) });
  const json = await leerJson(response);
  if (!response.ok) {
    throw new ApiError(response.status, json.message ?? "Error del servidor.", json);
  }
  return json.map(User.fromJSON);
}

/** Datos de un usuario (el propio o, si eres administrador, cualquiera) */
export async function obtenerPorId(id, token) {
  const response = await fetch(`${USUARIO_URL}/${id}`, {
    headers: cabeceras(token),
  });
  const json = await leerJson(response);
  if (!response.ok) {
    throw new ApiError(response.status, json.message ?? "Error del servidor.", json);
  }
  return User.fromJSON(json);
}
/** Cambia el rol de un usuario (solo administrador) */
export async function cambiarRol(id, rol, token) {
  const response = await fetch(`${USUARIO_URL}/${id}`, {
    method: "PUT",
    headers: { ...cabeceras(token), "Content-Type": "application/json" },
    body: JSON.stringify({ rol }),
  });
  const json = await leerJson(response);
  if (!response.ok) {
    throw new ApiError(response.status, json.message ?? "Error del servidor.", json);
  }
  return json;
}

/** Borra un usuario (solo administrador) */
export async function borrar(id, token) {
  const response = await fetch(`${USUARIO_URL}/${id}`, {
    method: "DELETE",
    headers: cabeceras(token),
  });
  const json = await leerJson(response);
  if (!response.ok) {
    throw new ApiError(response.status, json.message ?? "Error del servidor.", json);
  }
  return json;
}
/** Actualiza nombre, apellidos y/o correo de un usuario (el propio o, si eres administrador, cualquiera) */
export async function actualizar(id, datos, token) {
  const response = await fetch(`${USUARIO_URL}/${id}`, {
    method: "PUT",
    headers: { ...cabeceras(token), "Content-Type": "application/json" },
    body: JSON.stringify(datos),
  });
  const json = await leerJson(response);
  if (!response.ok) {
    throw new ApiError(response.status, json.message ?? "Error del servidor.", json);
  }
  return json;
}
