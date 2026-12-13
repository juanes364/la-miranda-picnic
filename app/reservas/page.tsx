import ReservaForm from "@/components/ReservaForm"

export const metadata = {
  title: "Reservas | La Miranda Picnic",
  description:
    "Reserva una experiencia especial en el mirador de La Miranda Picnic: Puedo ser tu novio, reserva sencilla y reserva de grado.",
}

export default function ReservasPage() {
  return (
    <>
      <section className="mx-auto max-w-3xl px-4 pb-4 pt-12 text-center">
        <h1 className="font-display text-4xl font-bold text-rojo md:text-5xl">
          Reservas
        </h1>
        <div className="mx-auto mt-3 h-1 w-16 rounded bg-dorado" />
        <p className="mt-4 text-cafe-claro">
          Celebra un momento inolvidable con la mejor vista de la ciudad.
          Elige tu reserva y nosotros nos encargamos de la decoración.
        </p>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10">
        <ReservaForm />
      </div>
    </>
  )
}