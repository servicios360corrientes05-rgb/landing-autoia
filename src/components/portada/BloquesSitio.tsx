"use client";

// Las piezas que se editan desde la Torre de control (Páginas Web) para la
// página de venta de Concesionarias: el carrusel de tres placas, las tres
// tarjetas con foto y el video. Si una pieza viene vacía, no se dibuja y la
// página sigue igual que siempre.

import { useEffect, useMemo, useState } from "react";

export type CarruselDatos = Record<string, string>;
export type VideoDatos = Record<string, string>;
export type ImagenesDatos = Record<string, string>;
export type EstiloDatos = Record<string, string>;

function esFoto(valor: string | undefined): boolean {
  return typeof valor === "string" && /^(https?:\/\/|\/)/i.test(valor.trim());
}

function radioDe(valor: string | undefined): number {
  const n = Number(String(valor ?? "").replace(/[^0-9]/g, ""));
  return Number.isFinite(n) && n > 0 ? Math.min(40, n) : 16;
}

export function BloquesSitio({
  carrusel,
  video,
  imagenes,
  estilo,
}: {
  carrusel?: CarruselDatos;
  video?: VideoDatos;
  imagenes?: ImagenesDatos;
  estilo?: EstiloDatos;
}) {
  const c = carrusel ?? {};
  const v = video ?? {};
  const im = imagenes ?? {};
  const marca = /^#[0-9a-fA-F]{6}$/.test(String(estilo?.colorMarca ?? ""))
    ? String(estilo?.colorMarca)
    : "#2563EB";
  const acento = /^#[0-9a-fA-F]{6}$/.test(String(estilo?.colorAcento ?? ""))
    ? String(estilo?.colorAcento)
    : "#2496ED";
  const radio = radioDe(estilo?.redondeo);
  const quieto = estilo?.animaciones === "no";

  const placas = useMemo(() => {
    return [1, 2, 3]
      .map((n) => ({
        foto: c[`slide${n}Foto`] || "",
        titulo: c[`slide${n}Titulo`] || "",
        frase: c[`slide${n}Frase`] || "",
        boton: c[`slide${n}Boton`] || "",
        enlace: c[`slide${n}Enlace`] || "",
      }))
      .filter((p) => p.titulo || p.frase || esFoto(p.foto));
  }, [c]);

  const tarjetas = useMemo(() => {
    return [1, 2, 3]
      .map((n) => ({
        foto: im[`card${n}Foto`] || "",
        titulo: im[`card${n}Titulo`] || "",
        texto: im[`card${n}Texto`] || "",
      }))
      .filter((t) => t.titulo || t.texto || esFoto(t.foto));
  }, [im]);

  const [cual, setCual] = useState(0);
  useEffect(() => {
    if (quieto || placas.length < 2) return;
    const t = setInterval(() => setCual((x) => (x + 1) % placas.length), 6500);
    return () => clearInterval(t);
  }, [quieto, placas.length]);

  const p = placas.length ? placas[Math.min(cual, placas.length - 1)] ?? placas[0] : null;
  const enlaceVideo = String(v.enlace ?? "").trim();
  const youtube = enlaceVideo.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/i
  );

  return (
    <>
      {p && placas.length ? (
        <section className="px-4 sm:px-6 lg:px-8 pb-6 sm:pb-10 bg-white">
          <div
            className="max-w-7xl mx-auto bloques-carrusel"
            style={
              {
                position: "relative",
                minHeight: 340,
                borderRadius: radio,
                overflow: "hidden",
                backgroundImage: esFoto(p.foto)
                  ? `linear-gradient(90deg, rgba(9,13,21,0.9) 0%, rgba(9,13,21,0.68) 55%, rgba(9,13,21,0.3) 100%), url("${p.foto.trim()}")`
                  : `linear-gradient(125deg, ${marca} 0%, #0B1220 82%)`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                border: "1px solid rgba(15,23,42,0.12)",
                display: "flex",
                alignItems: "center",
                "--marca": marca,
                "--acento": acento,
              } as React.CSSProperties
            }
          >
            <div style={{ maxWidth: 660, padding: "clamp(24px, 4vw, 52px)" }}>
              <h2
                style={{
                  fontSize: "clamp(26px, 3.1vw, 38px)",
                  lineHeight: 1.3,
                  fontWeight: 600,
                  color: "#FFFFFF",
                  margin: 0,
                }}
              >
                {p.titulo}
              </h2>
              {p.frase ? (
                <p style={{ marginTop: 14, fontSize: 21, lineHeight: 1.6, color: "#E2E8F4" }}>
                  {p.frase}
                </p>
              ) : null}
              {p.boton ? (
                <a
                  href={p.enlace || "#como-funciona"}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    minHeight: 48,
                    marginTop: 20,
                    padding: "0 26px",
                    borderRadius: radio,
                    backgroundColor: marca,
                    color: "#FFFFFF",
                    fontSize: 17,
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                >
                  {p.boton}
                </a>
              ) : null}
            </div>
            {placas.length > 1 ? (
              <div style={{ position: "absolute", bottom: 12, right: 14, display: "flex", gap: 6 }}>
                {placas.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setCual(i)}
                    aria-label={`Ir a la placa ${i + 1}`}
                    aria-current={i === cual ? "true" : undefined}
                    style={{
                      width: 44,
                      height: 44,
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "none",
                      backgroundColor: "transparent",
                      padding: 0,
                      cursor: "pointer",
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        display: "block",
                        width: 14,
                        height: 14,
                        borderRadius: "50%",
                        border: "1px solid rgba(255,255,255,0.75)",
                        backgroundColor: i === cual ? "#FFFFFF" : "rgba(255,255,255,0.2)",
                      }}
                    />
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {tarjetas.length ? (
        <section className="px-4 sm:px-6 lg:px-8 pb-10 sm:pb-14 bg-white">
          <div
            className="max-w-7xl mx-auto"
            style={{ display: "grid", gap: 22, gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}
          >
            {tarjetas.map((t, i) => (
              <article
                key={i}
                className="bloques-tarjeta"
                style={{
                  borderRadius: radio,
                  border: "1px solid #E2E8F0",
                  backgroundColor: "#FFFFFF",
                  overflow: "hidden",
                  boxShadow: "0 1px 2px rgba(15,23,42,0.05)",
                }}
              >
                {esFoto(t.foto) ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={t.foto.trim()}
                    alt={t.titulo || "Foto de la sección"}
                    loading="lazy"
                    style={{ display: "block", width: "100%", height: 190, objectFit: "cover" }}
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    style={{
                      height: 6,
                      background: `linear-gradient(90deg, ${marca} 0%, ${acento} 100%)`,
                    }}
                  />
                )}
                <div style={{ padding: 22 }}>
                  {t.titulo ? (
                    <h3 style={{ margin: 0, fontSize: 21, lineHeight: 1.35, fontWeight: 600, color: "#0F172A" }}>
                      {t.titulo}
                    </h3>
                  ) : null}
                  {t.texto ? (
                    <p style={{ marginTop: 10, fontSize: 17, lineHeight: 1.6, color: "#475569" }}>{t.texto}</p>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {enlaceVideo ? (
        <section className="px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 bg-white">
          <div className="max-w-4xl mx-auto">
            {v.titulo ? (
              <h2
                style={{
                  fontSize: "clamp(24px, 2.7vw, 34px)",
                  lineHeight: 1.32,
                  fontWeight: 600,
                  color: "#0F172A",
                  margin: 0,
                }}
              >
                {v.titulo}
              </h2>
            ) : null}
            <div
              style={{
                position: "relative",
                marginTop: 18,
                paddingTop: "56.25%",
                borderRadius: radio,
                overflow: "hidden",
                border: "1px solid #E2E8F0",
                backgroundColor: "#0B1220",
              }}
            >
              {youtube ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${youtube[1]}`}
                  title={v.titulo || "Video"}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
                />
              ) : (
                <video
                  src={enlaceVideo}
                  controls
                  playsInline
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                />
              )}
            </div>
            {v.leyenda ? (
              <p style={{ marginTop: 14, fontSize: 21, lineHeight: 1.6, color: "#475569" }}>{v.leyenda}</p>
            ) : null}
            {v.botonTexto ? (
              <a
                href={v.botonEnlace || "#contacto"}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  minHeight: 48,
                  marginTop: 16,
                  padding: "0 26px",
                  borderRadius: radio,
                  backgroundColor: marca,
                  color: "#FFFFFF",
                  fontSize: 17,
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                {v.botonTexto}
              </a>
            ) : null}
          </div>
        </section>
      ) : null}
    </>
  );
}
