import Link from "next/link"
import Image from "next/image"

// Cuando tengas las fotos, ponlas en public/images/mirador/
// y agrega aquí sus rutas, por ejemplo: "/images/mirador/mirador-1.jpg"
const FOTOS: string[] = []

// Foto de fondo del hero, por ejemplo: "/images/mirador/hero.jpg"
// Déjala vacía ("") para usar solo el fondo café.
const HERO_FOTO = ""

const HISTORIA = [
  "La Miranda Picnic nació como un espacio para compartir en familia, rodeado de naturaleza y con una vista privilegiada.",
  "Aquí puedes disfrutar de buena comida mientras el atardecer se asoma desde el mirador. Texto de ejemplo: reemplázalo por la historia real del restaurante.",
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
        <div className="mx-auto mt-3 h-1 w-16 rounded bg-dorado" />
        <div className="mt-8 space-y-4 leading-relaxed text-cafe-claro">
          {HISTORIA.map((parrafo) => (
            <p key={parrafo}>{parrafo}</p>
          ))}
        </div>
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
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={src}
                    src={src}
                    alt="Vista del mirador de La Miranda Picnic"
                    className="h-48 w-full rounded-xl object-cover shadow-sm md:h-64"
                  />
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
    </>
  )
}