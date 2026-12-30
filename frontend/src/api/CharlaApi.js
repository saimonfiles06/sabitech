import { Charla } from "../models/Charla.js";
import { ApiError, leerJson } from "./ApiError.js";

const API_BASE_URL = "/api/";
const CHARLAS_URL = `${API_BASE_URL}charlas`;
const CHARLAS_ADMIN_URL = `${API_BASE_URL}admin/charlas`;

export async function list(rama) {
  //Creamos la url como objeto para añadir los parametros luego
  const url = new URL(CHARLAS_URL, window.location.origin);

  // Si existe rama le añadimos el parametro a la url
  if (rama) {
    url.searchParams.set("rama", rama);
  }

  const respuesta = await fetch(url, {
    headers: { Accept: "application/json" },
  });
  const json = await leerJson(respuesta);
  if (!respuesta.ok) {
    throw new ApiError(
      respuesta.status,
      json.message ?? "Error del servidor.",
      json,
    );
  }
  return json.map(Charla.fromJSON);
}

/** Todas las charlas, de cualquier estado (solo administrador) */
export async function listAdmin(token) {
  const respuesta = await fetch(CHARLAS_ADMIN_URL, {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  const json = await leerJson(respuesta);
  if (!respuesta.ok) {
    throw new ApiError(
      respuesta.status,
      json.message ?? "Error del servidor.",
      json,
    );
  }
  return json.map(Charla.fromJSON);
}
/** Cancela una charla y sus reservas, y avisa por correo (solo administrador) */
export async function cancelar(id, token) {
  const respuesta = await fetch(`${CHARLAS_URL}/${id}/cancela`, {
    method: "PUT",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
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
