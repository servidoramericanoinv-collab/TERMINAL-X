import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/30 px-4 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-accent">
                <span className="text-sm font-bold text-accent-foreground">X</span>
              </div>
              <span className="font-semibold text-foreground">Neural Factory X</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Omnipotencia Algoritmica. Inteligencia a la Carta para empresas que buscan el futuro.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-foreground">Servicios</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-foreground">Modelos Predictivos</Link></li>
              <li><Link href="#" className="hover:text-foreground">Vision Artificial</Link></li>
              <li><Link href="#" className="hover:text-foreground">IA Personalizada</Link></li>
              <li><Link href="#" className="hover:text-foreground">Procesamiento Big Data</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-foreground">Empresa</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-foreground">Acerca de</Link></li>
              <li><Link href="#" className="hover:text-foreground">Documentacion</Link></li>
              <li><Link href="#" className="hover:text-foreground">Integraciones</Link></li>
              <li><Link href="#" className="hover:text-foreground">Contacto</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-foreground">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-foreground">Terminos de Servicio</Link></li>
              <li><Link href="#" className="hover:text-foreground">Politica de Privacidad</Link></li>
              <li><Link href="#" className="hover:text-foreground">Validacion IAL2</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>Terminal X 911 TAO - Motor de Generacion Activo</p>
          <p className="mt-1">Fuerza y Honor</p>
        </div>
      </div>
    </footer>
  )
}
