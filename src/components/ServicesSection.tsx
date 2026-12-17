import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SERVICES } from '../data/company'
import { KineticArrow, RevealMask } from './MotionPrimitives'

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeId, setActiveId] = useState(SERVICES[0].id)
  const activeService = SERVICES.find((s) => s.id === activeId) ?? SERVICES[0]

  return (
    <section
      id="services"
      className="chapter-section bg-[#f3f1ec] text-[#111214] pb-28 sm:pb-36 border-t border-[#dad5cb]"
    >
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 pt-24 sm:pt-28">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-6 mb-16">
          <div className="lg:col-span-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6d6a63]">
              02 / Services
            </span>
          </div>
          <div className="lg:col-span-9 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <RevealMask>
              <h2 className="text-3xl sm:text-5xl font-normal tracking-[-0.03em] leading-[1.06] text-[#111214]">
                Complete Residential{' '}
                <span className="font-serif italic text-[#5c5952]">HVAC Care.</span>
              </h2>
            </RevealMask>
            <p className="text-[14px] sm:text-[15px] text-[#55524c] max-w-sm leading-relaxed font-light">
              Hover or select any service to inspect our equipment standards and technical details.
            </p>
          </div>
        </div>

        {/* Interactive Split Index + Editorial Spec Preview */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Interactive Index with sliding copper active rail */}
          <div className="lg:col-span-7 border-t border-[#cbc5ba]">
            {SERVICES.map((service) => {
              const isOpen = service.id === activeId
              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setActiveId(service.id)}
                  onClick={() => setActiveId(service.id)}
                  className={`group relative cursor-pointer border-b border-[#cbc5ba] transition-colors duration-300 ${
                    isOpen ? 'bg-[#ebe8e0]/80' : 'hover:bg-[#ebe8e0]/35'
                  }`}
                >
                  {/* Sliding active indicator rail */}
                  {isOpen && (
                    <motion.span
                      layoutId="activeServiceRail"
                      transition={{ type: 'spring', stiffness: 350, damping: 32 }}
                      className="absolute left-0 top-0 bottom-0 w-[2.5px] bg-[var(--accent)] transition-colors duration-500"
                    />
                  )}

                  <div className="py-7 px-4 sm:px-6 flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-5 sm:gap-8">
                      <span
                        className={`font-mono text-xs transition-colors duration-300 ${
                          isOpen ? 'text-[var(--accent-text-dark)]' : 'text-[#7c776e]'
                        }`}
                      >
                        {service.index}
                      </span>
                      <div className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1">
                        <h3 className="text-2xl sm:text-[1.75rem] font-normal tracking-[-0.025em] text-[#111214]">
                          {service.title}
                        </h3>
                        <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#757068] mt-1">
                          {service.category}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`font-mono text-base transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? 'text-[#111214] rotate-45' : 'text-[#8c877d] group-hover:text-[#111214]'
                      }`}
                    >
                      +
                    </span>
                  </div>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 sm:px-6 pb-7 pl-11 sm:pl-[4.5rem] space-y-5">
                          <p className="text-[15px] text-[#3f3d38] leading-[1.75] font-light max-w-xl">
                            {service.description}
                          </p>

                          {/* Mobile inline photograph & specs */}
                          <div className="lg:hidden space-y-4 pt-1">
                            <div className="overflow-hidden bg-[#dfdbd1] aspect-[16/10]">
                              <img
                                src={service.image}
                                alt={service.title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                              {service.specs.map((sp) => (
                                <div key={sp.label} className="border-t border-[#d4cec3] pt-2">
                                  <div className="font-mono text-[10px] uppercase text-[#757068]">
                                    {sp.label}
                                  </div>
                                  <div className="text-xs font-medium text-[#111214] mt-0.5">
                                    {sp.value}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation()
                              onSelectService(service.title)
                            }}
                            className="group/btn cursor-pointer inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[#111214] border-b border-[#111214] pb-1 hover:text-[var(--accent-text-dark)] hover:border-[var(--accent-text-dark)] transition-colors"
                          >
                            <span>Request Free Estimate</span>
                            <KineticArrow className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>

          {/* Right Sticky Editorial Photograph + Animated Spec Sheet (Desktop) */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div
              data-cursor="view"
              className="group relative overflow-hidden bg-[#dfdbd1] aspect-[4/3]"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeService.id}
                  src={activeService.image}
                  alt={activeService.title}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
              </AnimatePresence>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id + '-meta'}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                className="space-y-5"
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#6d6a63]">
                  {activeService.imageCaption}
                </div>

                {/* Technical Spec Table */}
                <div className="grid grid-cols-2 gap-x-6 gap-y-4 pt-4 border-t border-[#cbc5ba]">
                  {activeService.specs.map((spec) => (
                    <div key={spec.label} className="space-y-1">
                      <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7c776e]">
                        {spec.label}
                      </div>
                      <div className="text-[14px] font-medium text-[#111214]">{spec.value}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
