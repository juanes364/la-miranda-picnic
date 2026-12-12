"use client"

import { useState } from "react"
import Link from "next/link"

const links = [
  { href: "/", label: "Inicio" },
  { href: "/menu", label: "Menú" },
  { href: "/reservas", label: "Reservas" },
  { href: "/eventos", label: "Eventos" },
]

export default function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false)

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-semibold text-stone-800">
          La Miranda Picnic
        </Link>

        {/* Menú en pantallas grandes */}
        <ul className="hidden md:flex gap-8 text-stone-700">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="hover:text-stone-900 transition">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Botón hamburguesa en celular */}
        <button
          className="md:hidden flex flex-col gap-1.5"
          onClick={() => setMenuAbierto(!menuAbierto)}
          aria-label="Abrir menú"
        >
          <span className="w-6 h-0.5 bg-stone-800"></span>
          <span className="w-6 h-0.5 bg-stone-800"></span>
          <span className="w-6 h-0.5 bg-stone-800"></span>
        </button>
      </nav>

      {/* Menú desplegable en celular */}
      {menuAbierto && (
        <ul className="md:hidden flex flex-col gap-4 px-4 pb-4 text-stone-700">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setMenuAbierto(false)}
                className="block py-1"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}