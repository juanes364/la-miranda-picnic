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
      <section className="mx-auto max-w-5xl px-4 pb-6 pt-12 text-center">
        <h1 className="font-display text-4xl font-bold text-rojo md:text-5xl">
          Nuestro menú
        </h1>
        <div className="mx-auto mt-3 h-1 w-16 rounded bg-dorado" />
        <p className="mt-4 text-cafe-claro">
          Bocado a bocado, sorbo a sorbo: un lugar con encanto natural.
        </p>
      </section>

      {/* Barra de categorías (se desliza en celular) */}
      <nav className="sticky top-16 z-40 border-b border-dorado/30 bg-crema/95 backdrop-blur">
        <ul className="mx-auto flex max-w-5xl gap-2 overflow-x-auto px-4 py-3">
          {categorias.map((c) => (
            <li key={c.id} className="shrink-0">
              <a
                href={`#${c.id}`}
                className="block rounded-full border border-dorado px-4 py-1.5 text-sm text-cafe transition hover:bg-dorado"
              >
                {c.nombre}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto max-w-5xl space-y-10 px-4 py-10">
        {categorias.map((c) => (
          <section
            key={c.id}
            id={c.id}
            className="scroll-mt-36 rounded-2xl border border-dorado/30 bg-white/60 p-6 shadow-sm"
          >
            <h2 className="font-display text-3xl font-bold text-rojo">
              {c.nombre}
            </h2>
            <p className="text-sm text-cafe-claro">{c.subtitulo}</p>
            <div className="mt-3 h-0.5 w-12 rounded bg-dorado" />

            <ul className="mt-4 grid gap-x-10 md:grid-cols-2">
              {c.items.map((item, i) => (
                <li key={`${item.nombre}-${i}`} className="py-3">
                  <div className="flex items-baseline gap-2">
                    <span className="font-medium text-cafe">{item.nombre}</span>
                    <span className="flex-1 border-b border-dotted border-dorado/60" />
                    <span className="font-semibold text-rojo">
                      {formatoPrecio(item.precio)}
                    </span>
                  </div>
                  {item.descripcion && (
                    <p className="mt-0.5 text-sm text-cafe-claro">
                      {item.descripcion}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}

        <p className="text-center text-xs text-cafe-claro">
          Precios en pesos colombianos. Pueden cambiar sin previo aviso.
        </p>
      </div>
    </>
  )
}