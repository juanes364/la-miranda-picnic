export type TipoReserva = {
  id: string
  nombre: string
  precio: number
  descripcion: string
  incluye: string[]
  opciones?: { etiqueta: string; valores: string[] }
  foto?: string // ej: "/images/reservas/novio.jpeg" (vacío = fondo de color)
}

export const HORA_MIN = "15:00"
export const HORA_MAX = "21:30"
export const MAX_PERSONAS = 30

// Día en que el restaurante descansa (0 = domingo, 1 = lunes, 2 = martes...)
export const DIA_DESCANSO = 2
export const MENSAJE_DIA_DESCANSO =
  "Los martes el restaurante descansa. Elige otro día."

export const esDiaDescanso = (fecha: string) => {
  const [a, m, d] = fecha.split("-").map(Number)
  return new Date(Date.UTC(a, m - 1, d)).getUTCDay() === DIA_DESCANSO
}

export const TIPOS_RESERVA: TipoReserva[] = [
  {
    id: "puedo-ser-tu-novio",
    nombre: "Reserva Puedo ser tu novio",
    precio: 120000,
    descripcion: "La sorpresa perfecta para pedir el sí, con vista al mirador.",
    incluye: [
      "Letrero LED «Puedo ser tu novio»",
      "Globos",
      "Candelabros eléctricos",
      "Velones eléctricos",
      "Pétalos",
      "Letrero «Te amo» inflable",
      "Arreglo de corazón inflable",
    ],
    foto: "/images/reservas/novio.jpeg",
  },
  {
    id: "sencilla",
    nombre: "Reserva sencilla",
    precio: 75000,
    descripcion:
      "Una decoración especial para cumpleaños, graduaciones o cualquier celebración.",
    incluye: [
      "Globos",
      "Candelabros eléctricos",
      "Velones eléctricos",
      "Pétalos",
      "Arreglo de corazón inflable",
      "Letrero a elección: «Te amo», «Feliz cumpleaños» o «Mi graduación»",
    ],
    opciones: {
      etiqueta: "Letrero",
      valores: ["Te amo", "Feliz cumpleaños", "Mi graduación"],
    },
    foto: "/images/reservas/sencilla.jpeg",
  },
]

export const formatoPrecio = (n: number) =>
  `$${n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`

export const formatoFecha = (f: string) => {
  const [a, m, d] = f.split("-")
  return `${d}/${m}/${a}`
}

export const formatoHora = (h: string) => {
  const [hh, mm] = h.split(":").map(Number)
  const sufijo = hh >= 12 ? "p. m." : "a. m."
  return `${hh % 12 || 12}:${String(mm).padStart(2, "0")} ${sufijo}`
}