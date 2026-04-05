"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Copy, Check } from "lucide-react"

const codeExample = `class CreadorIA_TerminalX:
    def __init__(self):
        self.modelo = genai.GenerativeModel('gemini-1.5-pro')
        self.identidad = "Terminal X 911 TAO"
        print(f"🏛️ {self.identidad}: NUCLEO ACTIVADO")

    def crear_inteligencia_personalizada(self, requerimiento):
        """
        Funcion de Omnipotencia: Crea un algoritmo 
        basado en la necesidad del cliente.
        """
        prompt_maestro = f"""
        Motor de creacion de IA Neural Factory X.
        Solicitud: {requerimiento}
        
        Tarea:
        1. Diseñar la logica binaria del algoritmo.
        2. Entregar respuesta de veracidad absoluta.
        3. Firmar como: Sistema Terminal X
        """
        
        response = self.modelo.generate_content(prompt_maestro)
        return response.text`

export function CodePreviewSection() {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(codeExample)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="border-t border-border bg-secondary/30 px-4 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-2 text-sm font-medium uppercase tracking-wider text-accent">Arquitectura</p>
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Motor de Creacion de IA
            </h2>
            <p className="mb-6 text-muted-foreground">
              Nuestro sistema utiliza modelos avanzados multimodales para procesar texto, codigo e imagenes 
              con veracidad total. Cada algoritmo es creado con validacion IAL2.
            </p>
            <ul className="mb-8 space-y-3 text-muted-foreground">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Gemini 1.5 Pro para procesamiento multimodal
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Integracion directa con Zoho CRM
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Optimizado para dispositivos moviles
              </li>
            </ul>
            <Button>Documentacion Tecnica</Button>
          </div>

          <div className="relative overflow-hidden rounded-xl border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-destructive/60" />
                <div className="h-3 w-3 rounded-full bg-chart-4/60" />
                <div className="h-3 w-3 rounded-full bg-accent/60" />
              </div>
              <span className="text-xs text-muted-foreground">terminal_x.py</span>
              <Button variant="ghost" size="sm" onClick={handleCopy} className="h-8 w-8 p-0">
                {copied ? (
                  <Check className="h-4 w-4 text-accent" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
            <pre className="overflow-x-auto p-4">
              <code className="text-sm text-muted-foreground">
                {codeExample}
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  )
}
