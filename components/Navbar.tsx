"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { LOGO } from "@/lib/info"

const links = [
  { href: "/", label: "Inicio" },
  { href: "/menu", label: "Menú" },
  { href: "/eventos", label: "Eventos" },
  { href: "/#ubicacion", label: "Ubicación" },
]

export default function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-dorado/40 bg-crema/95 backdrop-blur">
       <nav className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src={LOGO}
            alt="Logo de La Miranda Picnic"
            width={128}
            height={128}
            priority
            className="h-14 w-14 rounded-full object-cover shadow-md md:h-16 md:w-16"
          />
          <span className="font-display text-xl font-bold text-rojo sm:text-3xl">
            La Miranda <span className="text-dorado-oscuro">Picnic</span>
          </span>
        </Link>

        {/* Menú en pantallas grandes */}
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-cafe transition hover:text-rojo"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/reservas"
              className="rounded-full bg-rojo px-5 py-2 text-sm font-medium text-crema transition hover:bg-rojo-oscuro"
            >
              Reservar
            </Link>
          </li>
        </ul>

        {/* Botón hamburguesa en celular */}
        <button
          className="flex flex-col gap-1.5 md:hidden"
          onClick={() => setMenuAbierto(!menuAbierto)}
          aria-label="Abrir menú"
        >
          <span className="h-0.5 w-6 bg-cafe"></span>
          <span className="h-0.5 w-6 bg-cafe"></span>
          <span className="h-0.5 w-6 bg-cafe"></span>
        </button>
      </nav>

      {/* Menú desplegable en celular */}
      {menuAbierto && (
        <ul className="flex flex-col gap-4 px-4 pb-4 md:hidden">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setMenuAbierto(false)}
                className="block py-1 text-cafe"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/reservas"
              onClick={() => setMenuAbierto(false)}
              className="inline-block rounded-full bg-rojo px-5 py-2 text-sm font-medium text-crema"
            >
              Reservar
            </Link>
          </li>
        </ul>
      )}
    </header>
  )
}