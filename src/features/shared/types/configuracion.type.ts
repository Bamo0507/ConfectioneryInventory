import type { MetodoPago } from "./orden.type";
import type { CategoriaProducto } from "./producto.type";

export interface ConfiguracionNegocio {
  nombre_negocio: string;
  nit: string;
  direccion: string;
  telefono: string;
  logo_url: string;
  texto_pie_recibo: string;
  metodos_pago_activos: MetodoPago[];
}

export interface CategoriaConfig {
  _id: string;
  nombre: CategoriaProducto;
  activa: boolean;
  orden: number;
}

export const DEFAULT_CONFIGURACION: ConfiguracionNegocio = {
  nombre_negocio: "Sakura Pastelería",
  nit: "12345678-9",
  direccion: "7a Avenida 12-23, Zona 10, Guatemala City",
  telefono: "+502 2367-8901",
  logo_url: "",
  texto_pie_recibo: "Gracias por tu visita! Siguenos en @pasteleriasakuragt",
  metodos_pago_activos: ["Efectivo", "Tarjeta", "Transferencia"],
};
