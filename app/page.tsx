import Link from "next/link"

// 👇 Cuando tengas las fotos, ponlas en public/images/mirador/
// y agrega aquí sus rutas, por ejemplo: "/images/mirador/mirador-1.jpg"
const FOTOS: string[] = []

const HISTORIA = [
  "La Miranda Picnic nació como un espacio para compartir en familia, rodeado de naturaleza y con una vista privilegiada.",
  "Aquí puedes disfrutar de buena comida mientras el atardecer se asoma desde el mirador. Texto de ejemplo: reemplázalo por la historia real del restaurante.",
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-stone-800 to-amber-700 text-white">
        <div className="max-w-6xl mx-auto px-4 py-24 md:py-36 text-center">
          <h1 className="text-4xl md:text-6xl font-bold">La Miranda Picnic</h1>
          <p className="mt-4 text-lg md:text-xl text-stone-200">
            Comida, naturaleza y una vista inolvidable desde nuestro mirador.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/menu"
              className="bg-white text-stone-900 px-6 py-3 rounded-lg font-medium hover:bg-stone-100 transition"
            >
              Ver menú
            </Link>
            <Link
              href="/reservas"
              className="border border-white px-6 py-3 rounded-lg font-medium hover:bg-white/10 transition"
            >
              Reservar mesa
            </Link>
          </div>
        </div>
      </section>

      {/* Historia */}
      <section className="max-w-3xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-semibold text-stone-800 text-center">
          Nuestra historia
        </h2>
        <div className="mt-6 space-y-4 text-stone-600 leading-relaxed">
          {HISTORIA.map((parrafo) => (
            <p key={parrafo}>{parrafo}</p>
          ))}
        </div>
      </section>

      {/* Galería */}
      <section className="bg-stone-100">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="text-3xl font-semibold text-stone-800 text-center">
            El mirador
          </h2>
          <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-4">
            {FOTOS.length > 0
              ? FOTOS.map((src) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={src}
                    src={src}
                    alt="Vista del mirador de La Miranda Picnic"
                    className="w-full h-48 md:h-64 object-cover rounded-lg"
                  />
                ))
              : Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-48 md:h-64 rounded-lg bg-gradient-to-br from-stone-300 to-stone-400 flex items-center justify-center text-stone-500 text-sm"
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