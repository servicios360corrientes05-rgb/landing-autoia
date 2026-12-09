import { readFileSync } from "node:fs";
import { completarSitio, type Sitio } from "@/lib/sitioTipos";

/* Lo que guarda el editor de Páginas Web de la Torre de control. */
const ARCHIVO = "/opt/torre-config/paginas/concesionarias-web.json";

export function leerSitio(): Sitio {
  try {
    const crudo = JSON.parse(readFileSync(ARCHIVO, "utf8"));
    const datos = crudo?.publicado ?? crudo?.borrador ?? null;
    return completarSitio(datos);
  } catch {
    return completarSitio(null);
  }
}
