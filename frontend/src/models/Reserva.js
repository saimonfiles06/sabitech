/**
 * Reserva model
 */
export class Reserva {
  constructor({
    id,
    usuario_id,
    nombre_usuario = "",
    apellidos_usuario = "",
    charla_id,
    titulo_charla = "",
    nombre_sala = "",
    fecha_hora_charla = "",
    correo_enviado_en = "",
    created_at = "",
    updated_at = "",
    estado = "",
    //Hora de entrada a la charla,
    // se obtiene al momento de entrar a la charla
    hora_entrada = "",
  }) {
    this.id = id;
    this.usuario_id = usuario_id;
    this.nombre_usuario = nombre_usuario;
    this.apellidos_usuario = apellidos_usuario;
    this.charla_id = charla_id;
    this.titulo_charla = titulo_charla;
    this.nombre_sala = nombre_sala;
    this.fecha_hora_charla = fecha_hora_charla;
    this.created_at = created_at;
    this.updated_at = updated_at;
    this.correo_enviado_en = correo_enviado_en;
    this.estado = estado;
    this.hora_entrada = hora_entrada;
  }
  /**
   * Funciones API para el modelo Reserva
   */

  static fromJSON(json) {
    return new Reserva({
      id: json.id,
      usuario_id: json.usuario_id,
      nombre_usuario: json.nombre_usuario,
      apellidos_usuario: json.apellidos_usuario,
      charla_id: json.charla_id,
      titulo_charla: json.titulo_charla,
      nombre_sala: json.nombre_sala,
      fecha_hora_charla: json.fecha_hora_charla,
      created_at: json.created_at,
      updated_at: json.updated_at,
      correo_enviado_en: json.correo_enviado_en,
      estado: json.estado,
      hora_entrada: json.hora_entrada,
    });
  }

  /** Plain object, to save it in sessionStorage.
   * Creación de un objeto plano, para guardarlo en sessionStorage
   * 
      
   */
  toJSON() {
    return {
      id: this.id,
      usuario_id: this.usuario_id,
      nombre_usuario: this.nombre_usuario,
      apellidos_usuario: this.apellidos_usuario,
      charla_id: this.charla_id,
      titulo_charla: this.titulo_charla,
      nombre_sala: this.nombre_sala,
      fecha_hora_charla: this.fecha_hora_charla,
      created_at: this.created_at,
      updated_at: this.updated_at,
      correo_enviado_en: this.correo_enviado_en,
      estado: this.estado,
      hora_entrada: this.hora_entrada,
    };
  }
}
