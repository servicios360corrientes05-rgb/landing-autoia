/* Redes sociales del negocio.
   Cada ferretería carga sus enlaces y prende las que quiere mostrar.
   El pie del tema web dibuja solo las que están prendidas y tienen enlace. */

export type ClaveRed = "whatsapp" | "instagram" | "facebook" | "tiktok";

export type DatosRedes = {
  whatsappUrl?: string | null;
  phone?: string | null;
  instagramUrl?: string | null;
  facebookUrl?: string | null;
  tiktokUrl?: string | null;
  redesActivas?: string | null;
};

export type RedParaMostrar = { clave: ClaveRed; nombre: string; href: string };

const NOMBRES: Record<ClaveRed, string> = {
  whatsapp: "WhatsApp",
  instagram: "Instagram",
  facebook: "Facebook",
  tiktok: "TikTok",
};

const ORDEN: ClaveRed[] = ["whatsapp", "instagram", "facebook", "tiktok"];

/* Deja el teléfono como lo pide el enlace de WhatsApp:
   si viene de una dirección wa.me se usa tal cual; si viene del campo teléfono
   y tiene 10 dígitos se le pone el 549 de Argentina adelante. */
export function telefonoParaWhatsApp(t: DatosRedes): string {
  const crudo = String(t.whatsappUrl || "");
  const enlace = crudo.match(/wa\.me\/(\d+)/);
  if (enlace) return enlace[1];
  let digitos = crudo.replace(/\D/g, "");
  if (!digitos) digitos = String(t.phone || "").replace(/\D/g, "");
  if (!digitos) return "";
  if (digitos.length === 10) digitos = `549${digitos}`;
  return digitos;
}

export function listaDeRedes(valor?: string | null): string[] {
  return String(valor || "")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
}

/* Devuelve solo las redes que se ven: las que tienen enlace y están prendidas.
   Si el negocio nunca tocó las llaves (lista vacía), se muestran todas las que
   tengan enlace, que es como se comportaba el pie viejo. */
export function redesDelNegocio(t: DatosRedes | null | undefined): RedParaMostrar[] {
  if (!t) return [];
  const wa = telefonoParaWhatsApp(t);
  const enlaces: Record<ClaveRed, string> = {
    whatsapp: wa ? `https://wa.me/${wa}` : "",
    instagram: String(t.instagramUrl || "").trim(),
    facebook: String(t.facebookUrl || "").trim(),
    tiktok: String(t.tiktokUrl || "").trim(),
  };
  const activas = listaDeRedes(t.redesActivas);
  return ORDEN.filter((clave) => enlaces[clave] && (activas.length === 0 || activas.includes(clave)))
    .map((clave) => ({ clave, nombre: NOMBRES[clave], href: enlaces[clave] }));
}
