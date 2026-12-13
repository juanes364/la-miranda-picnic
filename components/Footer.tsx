import Link from "next/link"
import {
  WHATSAPP,
  INSTAGRAM,
  FACEBOOK,
  DIRECCION,
  HORARIOS,
} from "@/lib/info"

export default function Footer() {
  return (
    <footer className="border-t-4 border-dorado bg-cafe text-arena">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <h3 className="font-display text-xl font-bold text-dorado">
            La Miranda Picnic
          </h3>
          <p className="mt-2 text-sm">
            Bocado a bocado, sorbo a sorbo: un lugar con encanto natural.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-dorado">Horarios</h4>
          <ul className="mt-2 space-y-1 text-sm">
            {HORARIOS.map((h) => (
              <li key={h.dias}>
                <span className="text-arena/70">{h.dias}:</span> {h.horas}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-dorado">Contacto</h4>
          <ul className="mt-2 space-y-1 text-sm">
            <li>{DIRECCION}</li>
            <li>
              <a
                href={`https://wa.me/${WHATSAPP}`}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-dorado"
              >
                WhatsApp
              </a>
            </li>
            <li>
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-dorado"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href={FACEBOOK}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-dorado"
              >
                Facebook
              </a>
            </li>
            <li>
              <Link href="/reservas" className="transition hover:text-dorado">
                Reservar una mesa
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-arena/20 py-4 text-center text-xs text-arena/60">
        © {new Date().getFullYear()} La Miranda Picnic. Todos los derechos reservados.
      </div>
    </footer>
  )
}