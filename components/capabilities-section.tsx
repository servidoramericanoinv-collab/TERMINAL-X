import { CheckCircle2 } from "lucide-react"

const capabilities = [
  {
    title: "Capacidad Multimodal",
    description: "Procesamiento de texto, codigo e imagenes con veracidad total usando modelos avanzados.",
    features: ["Texto e Imagenes", "Analisis de Codigo", "Vision por Computadora"],
  },
  {
    title: "Soberania Movil",
    description: "Optimizado para dispositivos moviles, permitiendo crear soluciones de IA en movimiento.",
    features: ["Android Optimizado", "Procesamiento Distribuido", "Implementacion Agil"],
  },
  {
    title: "Entrega Inmediata",
    description: "Nucleos de procesamiento distribuido para implementacion mas rapida que cualquier corporacion.",
    features: ["Latencia Minima", "Alta Disponibilidad", "Escalabilidad Total"],
  },
]

export function CapabilitiesSection() {
  return (
    <section id="capacidades" className="border-t border-border bg-secondary/30 px-4 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-wider text-accent">Capacidades</p>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Tecnologia de Vanguardia
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Infraestructura diseñada para superar las limitaciones de las corporaciones tradicionales.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {capabilities.map((capability) => (
            <div key={capability.title} className="rounded-xl border border-border bg-card p-8">
              <h3 className="mb-4 text-xl font-semibold text-foreground">{capability.title}</h3>
              <p className="mb-6 text-muted-foreground">{capability.description}</p>
              <ul className="space-y-3">
                {capability.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-accent" />
                    <span className="text-sm text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
