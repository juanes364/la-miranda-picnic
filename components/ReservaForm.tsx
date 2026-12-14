"use client"

import { useState } from "react"
import Image from "next/image"
import {
  TIPOS_RESERVA,
  HORA_MIN,
  HORA_MAX,
  MAX_PERSONAS,
  formatoPrecio,
  formatoFecha,
  formatoHora,
  esDiaDescanso,
  MENSAJE_DIA_DESCANSO,
} from "@/lib/reservas"
import { WHATSAPP } from "@/lib/info"

type Estado = "editando" | "enviando" | "enviado"

const campo =
  "w-full rounded-lg border border-dorado/50 bg-white px-3 py-2 text-cafe focus:border-rojo focus:outline-none focus:ring-1 focus:ring-rojo"

export default function ReservaForm() {
  const [tipoId, setTipoId] = useState(TIPOS_RESERVA[0].id)
  const [opcion, setOpcion] = useState(
    TIPOS_RESERVA[0].opciones?.valores[0] ?? ""
  )
  const [estado, setEstado] = useState<Estado>("editando")
  const [error, setError] = useState("")
  const [mensajeWhatsApp, setMensajeWhatsApp] = useState("")
  const [avisoFecha, setAvisoFecha] = useState("")

  const tipo = TIPOS_RESERVA.find((t) => t.id === tipoId)!
  const hoy = new Date().toLocaleDateString("en-CA")

  function elegirTipo(id: string) {
    setTipoId(id)
    const t = TIPOS_RESERVA.find((x) => x.id === id)
    setOpcion(t?.opciones?.valores[0] ?? "")
  }

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError("")
    const form = new FormData(e.currentTarget)
    const datos = {
      tipoId,
      opcion,
      nombre: String(form.get("nombre") ?? "").trim(),
      telefono: String(form.get("telefono") ?? "").trim(),
      fecha: String(form.get("fecha") ?? ""),
      hora: String(form.get("hora") ?? ""),
      personas: Number(form.get("personas")),
      notas: String(form.get("notas") ?? "").trim(),
    }

    setEstado("enviando")
    try {
      const res = await fetch("/api/reservas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
      })
      const json = await res.json().catch(() => ({}))

      if (!res.ok) {
        setError(json.error ?? "No pudimos guardar tu reserva. Intenta de nuevo.")
        setEstado("editando")
        return
      }

      setMensajeWhatsApp(
        [
          "Hola, acabo de reservar en la web de La Miranda Picnic:",
          `• Reserva: ${tipo.nombre}${opcion ? ` (${opcion})` : ""}`,
          `• Fecha: ${formatoFecha(datos.fecha)}`,
          `• Hora: ${formatoHora(datos.hora)}`,
          `• Personas: ${datos.personas}`,
          `• A nombre de: ${datos.nombre}`,
        ].join("\n")
      )
      setEstado("enviado")
    } catch {
      setError("Sin conexión. Revisa tu internet e intenta de nuevo.")
      setEstado("editando")
    }
  }

  if (estado === "enviado") {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-dorado/40 bg-white/70 p-8 text-center shadow-sm">
        <p className="text-4xl" aria-hidden="true">
          🎉
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold text-rojo">
          ¡Reserva recibida!
        </h2>
        <p className="mt-3 text-cafe-claro">
          Quedó <strong>pendiente de confirmación</strong>. Para que la
          confirmemos más rápido, envíanos el resumen por WhatsApp.
        </p>
        <a
          href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensajeWhatsApp)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block rounded-full bg-[#25D366] px-8 py-3 font-medium text-white transition hover:opacity-90"
        >
          Enviar resumen por WhatsApp
        </a>
        <div>
          <button
            type="button"
            onClick={() => setEstado("editando")}
            className="mt-4 text-sm text-cafe-claro underline"
          >
            Hacer otra reserva
          </button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={enviar} className="space-y-12">
      {/* 1. Elegir tipo de reserva */}
      <fieldset>
        <legend className="font-display text-2xl font-bold text-rojo">
          1. Elige tu reserva
        </legend>
          <div className="mx-auto mt-6 grid max-w-4xl gap-6 md:grid-cols-2">
          {TIPOS_RESERVA.map((t) => {
            const seleccionado = t.id === tipoId
            return (
              <label
                key={t.id}
                className={`cursor-pointer overflow-hidden rounded-2xl border-2 bg-white/70 transition ${
                  seleccionado
                    ? "border-rojo shadow-lg"
                    : "border-dorado/30 hover:border-dorado"
                }`}
              >
                <input
                  type="radio"
                  name="tipo"
                  value={t.id}
                  checked={seleccionado}
                  onChange={() => elegirTipo(t.id)}
                  className="sr-only"
                />
                <div className="relative h-44 bg-linear-to-br from-crema to-dorado/40">
                  {t.foto && (
                    <Image
                      src={t.foto}
                      alt={t.nombre}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover"
                    />
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl font-bold text-rojo">
                    {t.nombre}
                  </h3>
                  <p className="mt-1 text-2xl font-semibold text-cafe">
                    {formatoPrecio(t.precio)}
                  </p>
                  <p className="mt-2 text-sm text-cafe-claro">{t.descripcion}</p>
                  <ul className="mt-3 space-y-1 text-sm text-cafe">
                    {t.incluye.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-dorado-oscuro">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <span
                    className={`mt-4 inline-block rounded-full px-4 py-1.5 text-sm font-medium ${
                      seleccionado
                        ? "bg-rojo text-crema"
                        : "border border-dorado text-cafe"
                    }`}
                  >
                    {seleccionado ? "Seleccionada ✓" : "Elegir"}
                  </span>
                </div>
              </label>
            )
          })}
        </div>
      </fieldset>

      {/* 2. Datos */}
      <fieldset>
        <legend className="font-display text-2xl font-bold text-rojo">
          2. Cuéntanos los detalles
        </legend>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div>
            <label htmlFor="nombre" className="mb-1 block text-sm font-medium">
              Nombre completo
            </label>
            <input
              id="nombre"
              name="nombre"
              required
              maxLength={100}
              autoComplete="name"
              className={campo}
            />
          </div>
          <div>
            <label htmlFor="telefono" className="mb-1 block text-sm font-medium">
              Teléfono / WhatsApp
            </label>
            <input
              id="telefono"
              name="telefono"
              type="tel"
              required
              inputMode="tel"
              placeholder="300 123 4567"
              autoComplete="tel"
              className={campo}
            />
          </div>
          <div>
            <label htmlFor="fecha" className="mb-1 block text-sm font-medium">
              Fecha
            </label>
            <input
              id="fecha"
              name="fecha"
              type="date"
              required
              min={hoy}
              suppressHydrationWarning
              onChange={(e) => {
                const cerrado = esDiaDescanso(e.target.value)
                e.target.setCustomValidity(cerrado ? MENSAJE_DIA_DESCANSO : "")
                setAvisoFecha(cerrado ? MENSAJE_DIA_DESCANSO : "")
              }}
              className={campo}
            />
            {avisoFecha && (
              <p role="alert" className="mt-1 text-xs font-medium text-rojo">
                {avisoFecha}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="hora" className="mb-1 block text-sm font-medium">
              Hora
            </label>
            <input
              id="hora"
              name="hora"
              type="time"
              required
              min={HORA_MIN}
              max={HORA_MAX}
              className={campo}
            />
            <p className="mt-1 text-xs text-cafe-claro">
              Reservas entre {formatoHora(HORA_MIN)} y {formatoHora(HORA_MAX)}.
            </p>
          </div>
          <div>
            <label htmlFor="personas" className="mb-1 block text-sm font-medium">
              Número de personas
            </label>
            <input
              id="personas"
              name="personas"
              type="number"
              required
              min={1}
              max={MAX_PERSONAS}
              defaultValue={2}
              className={campo}
            />
          </div>
          {tipo.opciones && (
            <div>
              <label htmlFor="opcion" className="mb-1 block text-sm font-medium">
                {tipo.opciones.etiqueta}
              </label>
              <select
                id="opcion"
                value={opcion}
                onChange={(e) => setOpcion(e.target.value)}
                className={campo}
              >
                {tipo.opciones.valores.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div className="md:col-span-2">
            <label htmlFor="notas" className="mb-1 block text-sm font-medium">
              Notas (opcional)
            </label>
            <textarea
              id="notas"
              name="notas"
              rows={3}
              maxLength={500}
              placeholder="Nombre para el letrero, alguna alergia, detalles de la sorpresa..."
              className={campo}
            />
          </div>
        </div>
      </fieldset>

      {error && (
        <p
          role="alert"
          className="rounded-lg border border-rojo/40 bg-rojo/10 px-4 py-3 text-sm text-rojo-oscuro"
        >
          {error}
        </p>
      )}

      <div className="flex flex-col items-center gap-3">
        <p className="text-cafe">
          Total de la reserva:{" "}
          <strong className="text-2xl text-rojo">
            {formatoPrecio(tipo.precio)}
          </strong>
        </p>
        <button
          type="submit"
          disabled={estado === "enviando"}
          className="rounded-full bg-rojo px-10 py-3 font-medium text-crema transition hover:bg-rojo-oscuro disabled:opacity-60"
        >
          {estado === "enviando" ? "Enviando..." : "Reservar"}
        </button>
        <p className="text-xs text-cafe-claro">
          Tu reserva quedará pendiente hasta que el restaurante la confirme.
        </p>
      </div>
    </form>
  )
}