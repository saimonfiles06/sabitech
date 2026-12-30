export class Charla {
  constructor({
    id,
    titulo = "",
    rama = "",
    estado = "",
    ponente_id = null,
    nombre_ponente = "",
    apellidos_ponente = "",
    especialidad_ponente = "",
    supervisor_id = null,
    nombre_supervisor = "",
    apellidos_supervisor = "",
    resumen_contenido = "",
    contenido = "",
    url_imagen = "XtartLogo",
    sala_id = null,
    nombre_sala = "",
    fecha_hora_charla = "",
    // Hora a partir de la cual se puede entrar a la charla
    fecha_hora_entrada = "",
    fecha_hora_fin = "",
    aforo = null,
    plazas_ocupadas = null,
    plazas_libres = null,
  }) {
    this.id = id;
    this.titulo = titulo;
    this.rama = rama;
    this.estado = estado;
    this.ponente_id = ponente_id;
    this.nombre_ponente = nombre_ponente;
    this.apellidos_ponente = apellidos_ponente;
    this.especialidad_ponente = especialidad_ponente;
    this.supervisor_id = supervisor_id;
    this.nombre_supervisor = nombre_supervisor;
    this.apellidos_supervisor = apellidos_supervisor;
    this.resumen_contenido = resumen_contenido;
    this.contenido = contenido;
    this.url_imagen = url_imagen;
    this.sala_id = sala_id;
    this.nombre_sala = nombre_sala;
    this.fecha_hora_charla = fecha_hora_charla;
    this.fecha_hora_entrada = fecha_hora_entrada;
    this.fecha_hora_fin = fecha_hora_fin;
    this.aforo = aforo;
    this.plazas_ocupadas = plazas_ocupadas;
    this.plazas_libres = plazas_libres;
  }

  /** "Emily Johnson" */
  get ponenteCompleto() {
    return `${this.nombre_ponente} ${this.apellidos_ponente}`.trim();
  }

  /** Vacío si la charla no tiene supervisor */
  get supervisorCompleto() {
    return `${this.nombre_supervisor ?? ""} ${this.apellidos_supervisor ?? ""}`.trim();
  }

  /** Crea una Charla a partir del JSON de la API (los campos extra se ignoran). */
  static fromJSON(json) {
    return new Charla({
      id: json.id,
      titulo: json.titulo,
      rama: json.rama,
      estado: json.estado,
      ponente_id: json.ponente_id,
      nombre_ponente: json.nombre_ponente,
      apellidos_ponente: json.apellidos_ponente,
      especialidad_ponente: json.especialidad_ponente,
      supervisor_id: json.supervisor_id,
      nombre_supervisor: json.nombre_supervisor,
      apellidos_supervisor: json.apellidos_supervisor,
      resumen_contenido: json.resumen_contenido,
      contenido: json.contenido,
      // Si la charla no tiene imagen la API manda null: se usa el logo por defecto
      url_imagen: json.url_imagen ?? undefined,
      sala_id: json.sala_id,
      nombre_sala: json.nombre_sala,
      fecha_hora_charla: json.fecha_hora_charla,
      fecha_hora_entrada: json.fecha_hora_entrada,
      fecha_hora_fin: json.fecha_hora_fin,
      aforo: json.aforo,
      plazas_ocupadas: json.plazas_ocupadas,
      plazas_libres: json.plazas_libres,
    });
  }

  /** Objeto plano, para guardarlo en sessionStorage. */
  toJSON() {
    return {
      id: this.id,
      titulo: this.titulo,
      rama: this.rama,
      estado: this.estado,
      ponente_id: this.ponente_id,
      nombre_ponente: this.nombre_ponente,
      apellidos_ponente: this.apellidos_ponente,
      especialidad_ponente: this.especialidad_ponente,
      supervisor_id: this.supervisor_id,
      nombre_supervisor: this.nombre_supervisor,
      apellidos_supervisor: this.apellidos_supervisor,
      resumen_contenido: this.resumen_contenido,
      contenido: this.contenido,
      url_imagen: this.url_imagen,
      sala_id: this.sala_id,
      nombre_sala: this.nombre_sala,
      fecha_hora_charla: this.fecha_hora_charla,
      fecha_hora_entrada: this.fecha_hora_entrada,
      fecha_hora_fin: this.fecha_hora_fin,
      aforo: this.aforo,
      plazas_ocupadas: this.plazas_ocupadas,
      plazas_libres: this.plazas_libres,
    };
  }
}
