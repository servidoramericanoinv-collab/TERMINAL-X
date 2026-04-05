const steps = [
  {
    number: "01",
    title: "Requerimiento",
    description: "El cliente envia su necesidad tecnologica como un Requerimiento de Algoritmo a traves de nuestra plataforma.",
  },
  {
    number: "02",
    title: "Diseño Logico",
    description: "Nuestro motor de creacion diseña la logica binaria del algoritmo segun las especificaciones.",
  },
  {
    number: "03",
    title: "Validacion IAL2",
    description: "Cada IA creada pasa por validacion de identidad legal y tecnica para garantizar su integridad.",
  },
  {
    number: "04",
    title: "Entrega",
    description: "La solucion se entrega con veracidad absoluta y latencia minima, lista para implementacion.",
  },
]

export function ProcessSection() {
  return (
    <section id="proceso" className="border-t border-border px-4 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-wider text-accent">Proceso</p>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            De la Idea a la Implementacion
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Un proceso estructurado para convertir sus necesidades en soluciones de IA funcionales.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {index < steps.length - 1 && (
                <div className="absolute right-0 top-8 hidden h-px w-full bg-border lg:block" style={{ left: '50%' }} />
              )}
              <div className="relative z-10 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-accent bg-background">
                  <span className="text-xl font-bold text-accent">{step.number}</span>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
