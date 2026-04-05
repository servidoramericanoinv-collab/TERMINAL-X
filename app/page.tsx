import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { CapabilitiesSection } from "@/components/capabilities-section"
import { ProcessSection } from "@/components/process-section"
import { CodePreviewSection } from "@/components/code-preview-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <ServicesSection />
      <CapabilitiesSection />
      <ProcessSection />
      <CodePreviewSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
