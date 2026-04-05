import { Button } from "@/components/ui/button"
import { ArrowRight, Zap } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-16">
      {/* Background grid effect */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />
      
      {/* Gradient orb */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-2">
          <Zap className="h-4 w-4 text-accent" />
          <span className="text-sm text-muted-foreground">Motor de Generacion Activo</span>
        </div>

        <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
          Omnipotencia Algoritmica
          <span className="block text-accent">Inteligencia a la Carta</span>
        </h1>

        <p className="mx-auto mb-8 max-w-2xl text-pretty text-lg text-muted-foreground sm:text-xl">
          Procesamos cualquier set de datos para generar respuestas binarias exactas. 
          Desde modelos predictivos hasta sistemas de vision artificial.
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" className="gap-2">
            Solicitar Algoritmo
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button size="lg" variant="outline">
            Ver Capacidades
          </Button>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-8 border-t border-border pt-8 sm:grid-cols-4">
          <div>
            <p className="text-3xl font-bold text-foreground">$400K+</p>
            <p className="text-sm text-muted-foreground">Ordenes Ejecutadas</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-foreground">IAL2</p>
            <p className="text-sm text-muted-foreground">Validacion Legal</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-foreground">0ms</p>
            <p className="text-sm text-muted-foreground">Latencia Objetivo</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-foreground">24/7</p>
            <p className="text-sm text-muted-foreground">Disponibilidad</p>
          </div>
        </div>
      </div>
    </section>
  )
}
