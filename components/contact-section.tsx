"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Send } from "lucide-react"

export function ContactSection() {
  const [formState, setFormState] = useState({
    nombre: "",
    email: "",
    empresa: "",
    requerimiento: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setFormState({ nombre: "", email: "", empresa: "", requerimiento: "" })
  }

  return (
    <section id="contacto" className="border-t border-border px-4 py-24">
      <div className="mx-auto max-w-3xl">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-wider text-accent">Contacto</p>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Solicitar Algoritmo
          </h2>
          <p className="text-muted-foreground">
            Describa su necesidad tecnologica y nuestro motor de creacion generara la solucion perfecta.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="nombre" className="mb-2 block text-sm font-medium text-foreground">
                Nombre
              </label>
              <Input
                id="nombre"
                placeholder="Su nombre"
                value={formState.nombre}
                onChange={(e) => setFormState({ ...formState, nombre: e.target.value })}
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-foreground">
                Email
              </label>
              <Input
                id="email"
                type="email"
                placeholder="correo@empresa.com"
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="empresa" className="mb-2 block text-sm font-medium text-foreground">
              Empresa
            </label>
            <Input
              id="empresa"
              placeholder="Nombre de su organizacion"
              value={formState.empresa}
              onChange={(e) => setFormState({ ...formState, empresa: e.target.value })}
            />
          </div>

          <div>
            <label htmlFor="requerimiento" className="mb-2 block text-sm font-medium text-foreground">
              Requerimiento de Algoritmo
            </label>
            <Textarea
              id="requerimiento"
              placeholder="Describa la solucion de IA que necesita. Ej: Necesito una IA que prediga el flujo de leads en Zoho CRM para el sector tech..."
              rows={5}
              value={formState.requerimiento}
              onChange={(e) => setFormState({ ...formState, requerimiento: e.target.value })}
              required
            />
          </div>

          <Button type="submit" size="lg" className="w-full gap-2" disabled={submitted}>
            {submitted ? (
              "Requerimiento Enviado"
            ) : (
              <>
                Enviar Requerimiento
                <Send className="h-4 w-4" />
              </>
            )}
          </Button>
        </form>
      </div>
    </section>
  )
}
