import Link from "next/link"

const INFO = {
  whatsapp: "573218738923",
  instagram: "https://www.instagram.com/lamiranda.picnic",
  facebook: "https://www.facebook.com/share/1ABWyfrJZx/",
  direccion: "Km 8, sector Boquerón, Santa Rosa de Cabal - Dosquebradas",
  horarios: [
    { dias: "Lunes, miércoles, jueves y viernes", horas: "4:00 p. m. - 9:30 p. m." },
    { dias: "Sábados", horas: "4:00 p. m. - 10:30 p. m." },
    { dias: "Domingos", horas: "3:00 p. m. - 9:30 p. m." },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="max-w-6xl mx-auto px-4 py-10 grid gap-8 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-semibold text-white">La Miranda Picnic</h3>
          <p className="mt-2 text-sm">
            Disfruta de la comida y la vista desde nuestro mirador.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-white">Horarios</h4>
          <ul className="mt-2 space-y-1 text-sm">
            {INFO.horarios.map((h) => (
              <li key={h.dias}>
                <span className="text-stone-400">{h.dias}:</span> {h.horas}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white">Contacto</h4>
          <ul className="mt-2 space-y-1 text-sm">
            <li>{INFO.direccion}</li>
            <li>
              <a
                href={`https://wa.me/${INFO.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
              >
                WhatsApp
              </a>
            </li>
            <li>
              <a
                href={INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href={INFO.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
              >
                Facebook
              </a>
            </li>
            <li>
              <Link href="/reservas" className="hover:text-white transition">
                Reservar una mesa
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-stone-800 py-4 text-center text-xs text-stone-500">
        © {new Date().getFullYear()} La Miranda Picnic. Todos los derechos reservados.
      </div>
    </footer>
  )
}