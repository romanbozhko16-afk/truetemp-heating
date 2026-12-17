import { useState } from 'react'
import { COMPANY } from './data/company'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { EditorialManifesto } from './components/EditorialManifesto'
import { ServicesSection } from './components/ServicesSection'
import { CraftsmanshipGallery } from './components/CraftsmanshipGallery'
import { ComfortEstimator } from './components/ComfortEstimator'
import { ProcessAndArea } from './components/ProcessAndArea'
import { ReviewsSection } from './components/ReviewsSection'
import { ContactSection } from './components/ContactSection'
import { EstimateModal } from './components/EstimateModal'
import { Footer } from './components/Footer'
import { ScrollProgressBar, AmbientLightBeam } from './components/MotionPrimitives'
import { ChapterRail } from './components/ChapterRail'
import type { ThermalMode, CameraPreset } from './components/ArchitecturalHeatPump3D'

export default function App() {
  const [mode, setMode] = useState<ThermalMode>('heat')
  const [targetTemp, setTargetTemp] = useState<number>(72)
  const [preset, setPreset] = useState<CameraPreset>('exterior')

  const [modalOpen, setModalOpen] = useState(false)
  const [selectedService, setSelectedService] = useState('Heat Pump Installation')
  const [estimateSummary, setEstimateSummary] = useState('')

  const handleOpenEstimate = (prefillService?: string) => {
    if (prefillService) setSelectedService(prefillService)
    setModalOpen(true)
  }

  const handleLockEstimator = (summary: string, serviceTitle: string) => {
    setEstimateSummary(summary)
    setSelectedService(serviceTitle)
    setModalOpen(true)
  }

  return (
    <div
      data-thermal={mode}
      className="min-h-screen bg-[#0a0b0d] text-[#f3f1ec] transition-colors duration-500"
    >
      <ScrollProgressBar />
      <AmbientLightBeam />
      <ChapterRail />
      <Navbar onOpenEstimate={handleOpenEstimate} />

      <main>
        <HeroSection
          mode={mode}
          setMode={setMode}
          targetTemp={targetTemp}
          setTargetTemp={setTargetTemp}
          preset={preset}
          setPreset={setPreset}
          onOpenEstimate={handleOpenEstimate}
        />
        <EditorialManifesto />
        <ServicesSection onSelectService={handleOpenEstimate} />
        <CraftsmanshipGallery />
        <ComfortEstimator onLockEstimate={handleLockEstimator} />
        <ProcessAndArea />
        <ReviewsSection />
        <ContactSection prefillService={selectedService} prefillSummary={estimateSummary} />
      </main>

      <Footer />

      {/* Mobile Sticky Architectural Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0a0b0d]/95 backdrop-blur-md border-t border-white/15 grid grid-cols-2">
        <a
          href={COMPANY.phoneHref}
          className="py-4 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-[#f3f1ec] border-r border-white/15"
        >
          Call {COMPANY.phoneDisplay}
        </a>
        <button
          onClick={() => handleOpenEstimate('Heat Pump Installation')}
          className="py-4 text-center font-mono text-[11px] uppercase tracking-[0.14em] bg-[#f3f1ec] text-[#0a0b0d] font-medium"
        >
          Free Estimate
        </button>
      </div>

      <EstimateModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        initialService={selectedService}
        initialSummary={estimateSummary}
      />
    </div>
  )
}
