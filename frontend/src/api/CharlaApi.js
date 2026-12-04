import { Charla } from "../models/Charla.js";
import { ApiError } from "./ApiError.js";

const API_BASE_URL = "/api/";
const CHARLAS_URL = `${API_BASE_URL}charlas`;

export async function list(rama) {
  //Creamos la url como objeto para añadir los parametros luego
  const url = new URL(CHARLAS_URL, window.location.origin);

  // Si existe rama le añadimos el parametro a la url
  if (rama){
    url.searchParams.set("rama", rama);
  }

  const response = await fetch(url);
  const json = await response.json();
  if (!response.ok) {
    throw new ApiError(response.status, json.message);
  }

  return json.map(Charla.fromJSON);
}
