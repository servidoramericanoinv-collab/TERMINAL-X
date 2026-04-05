"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-accent">
            <span className="text-sm font-bold text-accent-foreground">X</span>
          </div>
          <span className="text-lg font-semibold tracking-tight text-foreground">Neural Factory X</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link href="#servicios" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Servicios
          </Link>
          <Link href="#capacidades" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Capacidades
          </Link>
          <Link href="#proceso" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Proceso
          </Link>
          <Link href="#contacto" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Contacto
          </Link>
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <Button variant="ghost" size="sm">
            Iniciar Sesion
          </Button>
          <Button size="sm">
            Solicitar IA
          </Button>
        </div>

        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6 text-foreground" />
          ) : (
            <Menu className="h-6 w-6 text-foreground" />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-border bg-background px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-4">
            <Link href="#servicios" className="text-sm text-muted-foreground hover:text-foreground">
              Servicios
            </Link>
            <Link href="#capacidades" className="text-sm text-muted-foreground hover:text-foreground">
              Capacidades
            </Link>
            <Link href="#proceso" className="text-sm text-muted-foreground hover:text-foreground">
              Proceso
            </Link>
            <Link href="#contacto" className="text-sm text-muted-foreground hover:text-foreground">
              Contacto
            </Link>
            <div className="flex flex-col gap-2 pt-4">
              <Button variant="ghost" size="sm">
                Iniciar Sesion
              </Button>
              <Button size="sm">
                Solicitar IA
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
