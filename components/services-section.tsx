import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Brain, Eye, TrendingUp, Shield, Cpu, Database } from "lucide-react"

const services = [
  {
    icon: TrendingUp,
    title: "Modelos Predictivos",
    description: "Algoritmos para prediccion de mercados, flujo de leads en CRM y analisis de tendencias empresariales.",
  },
  {
    icon: Eye,
    title: "Vision Artificial",
    description: "Sistemas de reconocimiento de imagenes para defensa, logistica y control de calidad industrial.",
  },
  {
    icon: Brain,
    title: "IA Personalizada",
    description: "Desarrollo de inteligencia artificial a medida para cualquier necesidad de su organizacion.",
  },
  {
    icon: Shield,
    title: "Seguridad IAL2",
    description: "Cada IA creada nace con identidad legal y tecnica blindada bajo validacion IAL2.",
  },
  {
    icon: Database,
    title: "Procesamiento Big Data",
    description: "Capacidad de procesar cualquier set de datos para generar respuestas binarias exactas.",
  },
  {
    icon: Cpu,
    title: "Integracion Zoho",
    description: "El pedido entra como Requerimiento de Algoritmo y el sistema devuelve la estructura logica.",
  },
]

export function ServicesSection() {
  return (
    <section id="servicios" className="border-t border-border px-4 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-wider text-accent">Servicios</p>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Versatilidad Total en IA
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Desde Silicon Valley hasta su empresa, ofrecemos soluciones de inteligencia artificial 
            para cada necesidad empresarial.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.title} className="border-border bg-card transition-colors hover:border-accent/50">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                  <service.icon className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="text-foreground">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground">{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
