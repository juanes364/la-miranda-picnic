import menu from "@/data/menu.json"

export const metadata = {
  title: "Menú | La Miranda Picnic",
  description:
    "Conoce el menú completo de La Miranda Picnic: platos fuertes, picadas, bebidas, cafés, cocteles y postres.",
}

type Item = { nombre: string; precio: number; descripcion?: string }
type Categoria = { id: string; nombre: string; subtitulo: string; items: Item[] }

const categorias = menu.categorias as Categoria[]

const formatoPrecio = (n: number) => `$${n.toLocaleString("es-CO")}`

export default function MenuPage() {
  return (
    <>
      <section className="max-w-5xl mx-auto px-4 pt-12 pb-6 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-stone-800">
          Nuestro menú
        </h1>
        <p className="mt-3 text-stone-600">
          Bocado a bocado, sorbo a sorbo: un lugar con encanto natural.
        </p>
      </section>

      {/* Barra de categorías (se desliza en celular) */}
      <nav className="sticky top-16 z-40 bg-white/95 backdrop-blur border-b border-stone-200">
        <ul className="max-w-5xl mx-auto flex gap-2 overflow-x-auto px-4 py-3">
          {categorias.map((c) => (
            <li key={c.id} className="shrink-0">
              <a
                href={`#${c.id}`}
                className="block rounded-full border border-stone-300 px-4 py-1.5 text-sm text-stone-700 hover:bg-stone-100 transition"
              >
                {c.nombre}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="max-w-5xl mx-auto px-4 py-10 space-y-12">
        {categorias.map((c) => (
          <section key={c.id} id={c.id} className="scroll-mt-36">
            <h2 className="text-2xl font-bold text-amber-700">{c.nombre}</h2>
            <p className="text-sm text-stone-500">{c.subtitulo}</p>

            <ul className="mt-4 grid md:grid-cols-2 gap-x-10">
              {c.items.map((item, i) => (
                <li key={`${item.nombre}-${i}`} className="py-3">
                  <div className="flex items-baseline gap-2">
                    <span className="font-medium text-stone-800">
                      {item.nombre}
                    </span>
                    <span className="flex-1 border-b border-dotted border-stone-300" />
                    <span className="font-semibold text-stone-900">
                      {formatoPrecio(item.precio)}
                    </span>
                  </div>
                  {item.descripcion && (
                    <p className="mt-0.5 text-sm text-stone-500">
                      {item.descripcion}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}

        <p className="text-center text-xs text-stone-400">
          Precios en pesos colombianos. Pueden cambiar sin previo aviso.
        </p>
      </div>
    </>
  )
}