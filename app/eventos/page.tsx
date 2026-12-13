import Link from "next/link"
import { WHATSAPP } from "@/lib/info"

export const metadata = {
  title: "Eventos y bodas | La Miranda Picnic",
  description:
    "Celebra propuestas, cumpleaños, grados, bodas y reuniones en el mirador de La Miranda Picnic.",
}

const TIPOS_EVENTO = [
  {
    icono: "💍",
    titulo: "Propuestas y sorpresas",
    texto:
      "Pide el sí frente al mirador, con letrero LED, globos, velas eléctricas y pétalos.",
  },
  {
    icono: "🎂",
    titulo: "Cumpleaños",
    texto: "Una mesa decorada con globos y letrero de «Feliz cumpleaños».",
  },
  {
    icono: "🎓",
    titulo: "Grados",
    texto:
      "Festeja tu logro con letrero de «Mi graduación», globos y velones eléctricos.",
  },
  {
    icono: "🥂",
    titulo: "Reuniones y celebraciones",
    texto:
      "Un lugar con encanto natural para compartir con familia y amigos. Escríbenos y coordinamos los detalles.",
  },
]

// ---------------------------------------------------------------
// BODAS: lo marcado como EJEMPLO debe confirmarse con la administradora
// ---------------------------------------------------------------
const BODAS_INTRO =
  "El mirador de La Miranda Picnic, con vista a toda la ciudad, es un escenario único para celebrar tu boda en medio de la naturaleza." // EJEMPLO: ajusta el texto

const BODAS_ESPACIO = [
  "Mirador con vista a toda la ciudad",
  "Kioscos para tus invitados",
  "Cocina propia",
  "Baños",
]

const BODAS_PASOS = [
  {
    titulo: "Escríbenos",
    texto:
      "Cuéntanos la fecha que tienes en mente y el número aproximado de invitados.",
  },
  {
    titulo: "Recibe tu cotización",
    texto: "Te confirmamos la disponibilidad y te enviamos una propuesta a tu medida.",
  },
  {
    titulo: "Separa tu fecha",
    texto: "Coordinamos los detalles y reservamos el espacio para tu celebración.",
  },
] // EJEMPLO: confirma estos pasos con la administradora

const mensajeEvento = encodeURIComponent(
  "Hola, quisiera información para organizar un evento en La Miranda Picnic."
)

const mensajeBoda = encodeURIComponent(
  "Hola, quisiera cotizar el alquiler del espacio para una boda en La Miranda Picnic.\nFecha aproximada: \nNúmero de invitados: "
)

export default function EventosPage() {
  return (
    <>
      <section className="mx-auto max-w-3xl px-4 pb-6 pt-12 text-center">
        <h1 className="font-display text-4xl font-bold text-rojo md:text-5xl">
          Eventos
        </h1>
        <div className="mx-auto mt-3 h-1 w-16 rounded bg-dorado" />
        <p className="mt-4 text-cafe-claro">
          Los momentos importantes se celebran mejor con la mejor vista de la
          ciudad.
        </p>
      </section>

      {/* Tipos de evento */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TIPOS_EVENTO.map((e) => (
            <div
              key={e.titulo}
              className="rounded-2xl border border-dorado/30 bg-white/60 p-6 text-center shadow-sm"
            >
              <p className="text-4xl" aria-hidden="true">
                {e.icono}
              </p>
              <h2 className="mt-3 font-display text-xl font-bold text-rojo">
                {e.titulo}
              </h2>
              <p className="mt-2 text-sm text-cafe-claro">{e.texto}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            href="/reservas"
            className="rounded-full bg-rojo px-8 py-3 text-center font-medium text-crema transition hover:bg-rojo-oscuro"
          >
            Ver reservas decoradas
          </Link>
          <a
            href={`https://wa.me/${WHATSAPP}?text=${mensajeEvento}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-rojo px-8 py-3 text-center font-medium text-rojo transition hover:bg-rojo/10"
          >
            Organizar un evento por WhatsApp
          </a>
        </div>
      </section>

      {/* Bodas */}
      <section id="bodas" className="scroll-mt-20 bg-cafe text-crema">
        <div className="mx-auto max-w-5xl px-4 py-16">
          <p className="text-center text-sm uppercase tracking-[0.3em] text-dorado">
            Alquiler del espacio
          </p>
          <h2 className="mt-2 text-center font-display text-3xl font-bold md:text-4xl">
            Tu boda en el mirador 💍
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded bg-dorado" />
          <p className="mx-auto mt-6 max-w-2xl text-center text-arena">
            {BODAS_INTRO}
          </p>

          <div className="mt-12 grid gap-10 md:grid-cols-2">
            <div>
              <h3 className="font-display text-xl font-bold text-dorado">
                El espacio cuenta con
              </h3>
              <ul className="mt-4 space-y-2">
                {BODAS_ESPACIO.map((item) => (
                  <li key={item} className="flex gap-2 text-arena">
                    <span className="text-dorado">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xl font-bold text-dorado">
                Cómo alquilarlo
              </h3>
              <ol className="mt-4 space-y-4">
                {BODAS_PASOS.map((paso, i) => (
                  <li key={paso.titulo} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-dorado font-bold text-cafe">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-semibold">{paso.titulo}</p>
                      <p className="text-sm text-arena">{paso.texto}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="mt-12 text-center">
            <a
              href={`https://wa.me/${WHATSAPP}?text=${mensajeBoda}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full bg-dorado px-8 py-3 font-medium text-cafe transition hover:bg-crema"
            >
              Cotizar mi boda por WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  )
}