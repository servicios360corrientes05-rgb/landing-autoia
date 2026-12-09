import LandingCliente from "@/app/LandingCliente";
import { leerSitio } from "@/lib/sitio";

/* La página de Concesionarias toma sus textos del editor de Páginas Web de la
   Torre de control. Se arma en cada visita, así lo que se publica se ve al toque. */
export const dynamic = "force-dynamic";

export default function Page() {
  return <LandingCliente sitio={leerSitio()} />;
}
