export interface Ingeniero {
  id: number;
  nombre: string;
  ap_paterno: string;
  ap_materno: string;
  correo: string;
  contrasena: string;
  fecha_registro: Date;
  fecha_modificacion: Date;
  id_proyecto: number;
  id_perfil: number;
  estatus: number;
  telefono: string;
  id_pais: number;
}
