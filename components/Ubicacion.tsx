import { DIRECCION, HORARIOS, MAPA_EMBED, MAPA_LINK } from "@/lib/info"

export default function Ubicacion() {
  return (
    <section id="ubicacion" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16">
      <h2 className="text-center font-display text-3xl font-bold text-rojo">
        Cómo llegar
      </h2>
      <div className="mx-auto mt-3 h-1 w-16 rounded bg-dorado" />

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <div className="space-y-6">
          <div>
            <h3 className="font-semibold text-rojo">Dirección</h3>
            <p className="mt-1 text-cafe-claro">{DIRECCION}</p>
          </div>

          <div>
            <h3 className="font-semibold text-rojo">Horarios</h3>
            <ul className="mt-1 space-y-1 text-cafe-claro">
              {HORARIOS.map((h) => (
                <li key={h.dias}>
                  <span className="font-medium text-cafe">{h.dias}:</span>{" "}
                  {h.horas}
                </li>
              ))}
            </ul>
          </div>

          <a
            href={MAPA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-rojo px-8 py-3 font-medium text-crema transition hover:bg-rojo-oscuro"
          >
            Abrir en Google Maps
          </a>
        </div>

        <iframe
          src={MAPA_EMBED}
          title="Mapa de La Miranda Picnic"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="h-80 w-full rounded-2xl border border-dorado/30 md:h-full md:min-h-80"
        />
      </div>
    </section>
  )
}