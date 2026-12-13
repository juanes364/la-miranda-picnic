import { NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"
import {
  TIPOS_RESERVA,
  HORA_MIN,
  HORA_MAX,
  MAX_PERSONAS,
  esDiaDescanso,
  MENSAJE_DIA_DESCANSO,
} from "@/lib/reservas"

const error = (mensaje: string, status = 400) =>
  NextResponse.json({ error: mensaje }, { status })

export async function POST(req: Request) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return error("Solicitud inválida.")
  }

  const tipo = TIPOS_RESERVA.find((t) => t.id === body.tipoId)
  if (!tipo) return error("Elige un tipo de reserva válido.")

  const nombre = String(body.nombre ?? "").trim()
  const telefono = String(body.telefono ?? "").replace(/[\s()-]/g, "")
  const fecha = String(body.fecha ?? "")
  const hora = String(body.hora ?? "")
  const personas = Number(body.personas)
  const notas = String(body.notas ?? "").trim()
  const opcion = String(body.opcion ?? "")

  if (nombre.length < 2 || nombre.length > 100)
    return error("Escribe tu nombre completo.")
  if (!/^\+?\d{7,15}$/.test(telefono))
    return error("Escribe un número de teléfono válido.")
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha))
    return error("Elige una fecha válida.")

  const hoy = new Date().toLocaleDateString("en-CA", {
    timeZone: "America/Bogota",
  })
  if (fecha < hoy) return error("La fecha no puede ser anterior a hoy.")
      if (esDiaDescanso(fecha)) return error(MENSAJE_DIA_DESCANSO)

  if (!/^\d{2}:\d{2}$/.test(hora) || hora < HORA_MIN || hora > HORA_MAX)
    return error("Elige una hora dentro de nuestro horario de reservas.")
  if (!Number.isInteger(personas) || personas < 1 || personas > MAX_PERSONAS)
    return error(`El número de personas debe estar entre 1 y ${MAX_PERSONAS}.`)
  if (notas.length > 500) return error("Las notas son muy largas.")
  if (tipo.opciones && !tipo.opciones.valores.includes(opcion))
    return error(`Elige: ${tipo.opciones.etiqueta}.`)

  const { error: dbError } = await supabase.from("reservas").insert({
    tipo_reserva: tipo.nombre,
    opcion: tipo.opciones ? opcion : null,
    nombre,
    telefono,
    fecha,
    hora,
    personas,
    notas: notas || null,
    precio: tipo.precio,
  })

  if (dbError) {
    console.error("Error guardando reserva:", dbError)
    return error("No pudimos guardar tu reserva. Intenta de nuevo.", 500)
  }

  return NextResponse.json({ ok: true })
}