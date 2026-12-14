import Link from "next/link"
import Image from "next/image"
import Ubicacion from "@/components/Ubicacion"

const FOTOS: string[] = [
  "/images/mirador/mirador-1.jpeg",
  "/images/mirador/mirador-2.jpeg",
  "/images/mirador/mirador-3.jpeg",
  "/images/mirador/mirador-4.jpeg",
  "/images/mirador/mirador-5.jpeg",
  "/images/mirador/mirador-6.jpeg",
]

const HERO_FOTO = "/images/mirador/hero.jpeg"

const HISTORIA = [
  "La Miranda Picnic nació de una herencia y de un sueño familiar. Después de abrir La Herencia Café Bar, descubrimos que la finca que nos dejó el abuelo Antonio Miranda guardaba un mirador desde donde se contempla toda la ciudad. Allí comenzó la idea de construir algo propio, y por eso este lugar lleva su apellido.",
  "Lo levantamos poco a poco, con esfuerzo e ilusión: primero la cocina, los baños y los kioscos, y después abrimos con lo que teníamos. Hoy cada rincón es obra de la familia, y sus recetas son el corazón de nuestra cocina. El día que abrimos, el lugar estaba lleno, y desde entonces seguimos creyendo, incluso en los días difíciles.",
  "Queremos que cada persona que nos visite encuentre un espacio para compartir, celebrar y crear recuerdos inolvidables. Porque La Miranda no se construyó solo con ladrillos y cemento: se construyó con sueños, con fe y con el amor de una familia.",
]

const DEDICATORIA = [
  "Abuelo, quizás nunca imaginaste que aquella finca se convertiría en el sueño de nuestras vidas.",
  "Hoy tu nombre sigue vivo aquí, en cada rincón de La Miranda.",
  "Gracias por dejarnos una herencia que se convirtió en nuestro hogar de sueños.",
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-cafe text-crema">
        {HERO_FOTO && (
          <Image
            src={HERO_FOTO}
            alt="Vista del mirador de La Miranda Picnic"
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover"
          />
        )}
        {/* Capa oscura para que resalte el texto: sube o baja el número (/50, /60, /70) */}
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-cafe/70 via-cafe/60 to-cafe/80" />

        <div className="mx-auto max-w-6xl px-4 py-24 text-center md:py-40">
          <p className="text-sm uppercase tracking-[0.3em] text-dorado">
            Dosquebradas 
          </p>
          <h1 className="mt-4 font-display text-5xl font-bold drop-shadow-lg md:text-7xl">
            La Miranda Picnic
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-crema/95 drop-shadow md:text-xl">
            Bocado a bocado, sorbo a sorbo: un lugar con encanto natural.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/menu"
              className="rounded-full bg-dorado px-8 py-3 font-medium text-cafe transition hover:bg-crema"
            >
              Ver menú
            </Link>
            <Link
              href="/reservas"
              className="rounded-full border border-crema px-8 py-3 font-medium transition hover:bg-crema/10"
            >
              Reservar mesa
            </Link>
          </div>
        </div>
      </section>

      {/* Historia */}
      <section className="mx-auto max-w-3xl px-4 py-16">
        <h2 className="text-center font-display text-3xl font-bold text-rojo">
          Nuestra historia
        </h2>
        <p className="mt-2 text-center font-display italic text-dorado-oscuro">
          Una herencia, un sueño y una familia que nunca dejó de creer
        </p>
        <div className="mx-auto mt-3 h-1 w-16 rounded bg-dorado" />

        <div className="mt-8 space-y-4 leading-relaxed text-cafe-claro">
          {HISTORIA.map((parrafo) => (
            <p key={parrafo}>{parrafo}</p>
          ))}
        </div>

        {/* Dedicatoria al abuelo */}
        <blockquote className="mt-12 rounded-2xl border-l-4 border-dorado bg-arena/60 px-6 py-8 text-center md:px-10">
          <p className="text-xs uppercase tracking-[0.3em] text-dorado-oscuro">
            En memoria del abuelo Antonio Miranda
          </p>
          <div className="mt-5 space-y-3 font-display text-lg italic leading-relaxed text-cafe md:text-xl">
            {DEDICATORIA.map((frase) => (
              <p key={frase}>{frase}</p>
            ))}
          </div>
          <p className="mt-5 text-xl" aria-hidden="true">
            ❤️
          </p>
        </blockquote>
      </section>

            {/* Galería */}
      <section className="bg-arena">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-center font-display text-3xl font-bold text-rojo">
            El mirador
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded bg-dorado" />
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
            {FOTOS.length > 0
              ? FOTOS.map((src) => (
                  <div
                    key={src}
                    className="relative h-48 overflow-hidden rounded-xl shadow-sm md:h-64"
                  >
                    <Image
                      src={src}
                      alt="Vista del mirador de La Miranda Picnic"
                      fill
                      sizes="(min-width: 768px) 33vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                ))
              : Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="flex h-48 items-center justify-center rounded-xl bg-linear-to-br from-crema to-dorado/40 text-sm text-cafe-claro md:h-64"
                  >
                    Foto {i + 1}
                  </div>
                ))}
          </div>
        </div>
      </section>

      <Ubicacion />
    </>
  )
}