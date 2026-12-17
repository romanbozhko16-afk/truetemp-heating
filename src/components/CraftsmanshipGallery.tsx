import { useState, useEffect, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react'
import { ParallaxImage, RevealMask } from './MotionPrimitives'

interface CraftPlate {
  id: string
  plate: string
  title: string
  tag: string
  src: string
  alt: string
  detail: string
}

const CRAFT_PLATES: CraftPlate[] = [
  {
    id: 'outdoor-condenser',
    plate: 'PLATE A',
    title: 'Exterior Inverter Condenser & Clean Line-Set Routing',
    tag: 'Maple Valley, WA',
    src: '/images/outdoor-unit.jpg',
    alt: 'Matte anthracite inverter heat pump condenser installed on a poured concrete pad with clean black line-set cover against dark cedar siding',
    detail:
      'Vibration-isolated side-discharge inverter condenser set dead-level on a poured concrete pad with continuous exterior line-set concealment.',
  },
  {
    id: 'air-handler',
    plate: 'PLATE B',
    title: 'Indoor Air Handler, MERV Filter & Mastic-Sealed Plenum',
    tag: 'Forced-Air & Heat Pump',
    src: '/images/air-handler-plenum.jpg',
    alt: 'American residential vertical air handler mounted on a galvanized return box with MERV filter cabinet, mastic-sealed supply plenum, insulated copper line-set, and PVC condensate P-trap',
    detail:
      'Custom cross-broken galvanized supply and return plenums sealed airtight with duct mastic, high-MERV media filtration, insulated line-set, and trapped condensate drain.',
  },
  {
    id: 'ductwork-trunk',
    plate: 'PLATE C',
    title: 'Galvanized Sheet-Metal Trunk Ductwork & Balancing Dampers',
    tag: 'Airflow Engineering',
    src: '/images/galvanized-ductwork.jpg',
    alt: 'Straight rectangular galvanized sheet-metal main trunk duct with mastic-sealed joints, round galvanized branch takeoffs with wing-nut balancing dampers, and galvanized straps along Douglas fir joists',
    detail:
      'Laser-straight galvanized main trunk with sealed transverse joints, individual branch takeoff balancing dampers, and quiet laminar air distribution.',
  },
  {
    id: 'diagnostics',
    plate: 'PLATE D',
    title: 'Digital Manifold Testing & System Commissioning',
    tag: 'Precision Calibration',
    src: '/images/hvac-diagnostics.jpg',
    alt: 'Digital HVAC refrigerant manifold gauge connected with red and blue hoses to the brass service valves of an outdoor residential inverter heat pump',
    detail:
      'Every install and repair is verified with digital refrigerant gauges for exact subcooling, superheat, and static pressure before handover.',
  },
  {
    id: 'mini-split',
    plate: 'PLATE E',
    title: 'Whisper-Quiet Ductless Mini-Split Climate Integration',
    tag: 'Multi-Zone Comfort',
    src: '/images/mini-split-interior.jpg',
    alt: 'Serene Pacific Northwest bedroom with white oak floors, evergreen forest views, and a sleek matte-white high-wall ductless inverter mini-split unit',
    detail:
      'Clean architectural wall-mounted ductless heat pump installations with concealed penetrations for targeted room-by-room heating and cooling.',
  },
]

export function CraftsmanshipGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + CRAFT_PLATES.length) % CRAFT_PLATES.length
    )
  }, [])

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % CRAFT_PLATES.length))
  }, [])

  useEffect(() => {
    if (activeIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null)
      if (e.key === 'ArrowLeft') handlePrev()
      if (e.key === 'ArrowRight') handleNext()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeIndex, handlePrev, handleNext])

  const activePlate = activeIndex !== null ? CRAFT_PLATES[activeIndex] : null

  return (
    <section id="craft" className="bg-[#111214] text-[#f3f1ec] py-24 sm:py-32">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <div className="grid lg:grid-cols-12 gap-6 mb-16 pb-10 border-b border-white/[0.09]">
          <div className="lg:col-span-3 space-y-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent-light)] transition-colors duration-500 block">
              03 / Craftsmanship
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#75726c] block">
              5 Field Standards / Click to Inspect
            </span>
          </div>
          <div className="lg:col-span-9 grid lg:grid-cols-2 gap-8 items-end">
            <RevealMask>
              <h2 className="text-3xl sm:text-5xl font-normal tracking-[-0.03em] leading-[1.06] text-[#f3f1ec]">
                What Happens Behind the Wall{' '}
                <span className="font-serif italic text-[#c8c4bc]">Matters Most.</span>
              </h2>
            </RevealMask>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.7 }}
              className="text-[15px] text-[#9b9891] leading-[1.75] font-light"
            >
              From exterior inverter condensers and garage air handlers to sealed galvanized
              ductwork and digital refrigerant commissioning, every Truetemp installation is built
              clean, level, and ready to inspect.
            </motion.p>
          </div>
        </div>

        {/* Row 1: Two Large Feature Plates (Plate A + Plate B) */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 mb-10 lg:mb-12">
          {CRAFT_PLATES.slice(0, 2).map((item, idx) => (
            <figure
              key={item.id}
              onClick={() => setActiveIndex(idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setActiveIndex(idx)
                }
              }}
              className={`${
                idx === 0 ? 'lg:col-span-7' : 'lg:col-span-5'
              } group cursor-pointer space-y-4`}
            >
              <div className="relative overflow-hidden bg-[#1a1c20] aspect-[4/3] lg:aspect-auto lg:h-[430px]">
                <ParallaxImage
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full"
                />
                <div className="pointer-events-none absolute top-4 right-4 z-10 w-9 h-9 bg-[#0a0b0d]/70 backdrop-blur-md border border-white/15 flex items-center justify-center text-[#f3f1ec] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Expand className="w-3.5 h-3.5" />
                </div>
              </div>
              <figcaption className="pt-2.5 border-t border-white/[0.08] group-hover:border-[var(--accent)]/70 transition-colors duration-500 space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#d6d3cb] group-hover:text-white transition-colors">
                    {item.plate} / {item.title}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-light)] transition-colors duration-500">
                    {item.tag}
                  </span>
                </div>
                <p className="text-xs text-[#8d8a84] leading-relaxed font-light max-w-xl">
                  {item.detail}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Row 2: Three Precision Detail Plates (Plate C + Plate D + Plate E) */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
          {CRAFT_PLATES.slice(2).map((item, idx) => {
            const plateIdx = idx + 2
            return (
              <motion.figure
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setActiveIndex(plateIdx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setActiveIndex(plateIdx)
                  }
                }}
                className="group cursor-pointer space-y-4"
              >
                <div className="relative overflow-hidden bg-[#1a1c20] aspect-[4/3] lg:aspect-auto lg:h-[430px]">
                  <ParallaxImage
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full"
                  />
                  <div className="pointer-events-none absolute top-3.5 right-3.5 z-10 w-8 h-8 bg-[#0a0b0d]/70 backdrop-blur-md border border-white/15 flex items-center justify-center text-[#f3f1ec] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Expand className="w-3.5 h-3.5" />
                  </div>
                </div>
                <figcaption className="pt-2.5 border-t border-white/[0.08] group-hover:border-[var(--accent)]/70 transition-colors duration-500 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-light)] transition-colors duration-500">
                      {item.plate}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7c7a74]">
                      {item.tag}
                    </span>
                  </div>
                  <div className="text-[14px] font-medium text-[#e8e4dc] group-hover:text-white transition-colors leading-snug">
                    {item.title}
                  </div>
                  <p className="text-xs text-[#8d8a84] leading-relaxed font-light">
                    {item.detail}
                  </p>
                </figcaption>
              </motion.figure>
            )
          })}
        </div>

        {/* Bottom Standards Summary Bar */}
        <div className="mt-14 pt-8 border-t border-white/[0.09] grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { value: '$0', label: 'Free On-Site Estimates' },
            { value: 'WA L&I', label: 'Licensed #TRUETHL755NA' },
            { value: 'Mastic', label: 'Airtight Duct Sealing' },
            { value: 'Digital', label: 'Verified Refrigerant Charge' },
          ].map((stat) => (
            <div key={stat.label} className="group/stat">
              <div className="font-mono text-2xl sm:text-3xl font-normal text-[#f3f1ec] group-hover/stat:text-[var(--accent-light)] transition-colors duration-300">
                {stat.value}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8d8a84] mt-1.5">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full-Screen Architectural Lightbox Modal */}
      <AnimatePresence>
        {activePlate && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-[110] bg-[#060708]/94 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl space-y-4"
            >
              {/* Top bar */}
              <div className="flex items-center justify-between gap-4">
                <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent-light)]">
                  {activePlate.plate} / {activeIndex + 1} of {CRAFT_PLATES.length}
                </div>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  className="cursor-pointer p-2 border border-white/15 hover:border-white/50 text-[#d6d3cb] hover:text-white transition-colors"
                  aria-label="Close full view"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Image stage with prev/next arrows */}
              <div className="relative bg-[#0f1012] border border-white/10 overflow-hidden">
                <img
                  src={activePlate.src}
                  alt={activePlate.alt}
                  className="w-full max-h-[70vh] object-contain mx-auto"
                />

                <button
                  type="button"
                  onClick={handlePrev}
                  className="cursor-pointer absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#0a0b0d]/80 hover:bg-[#0a0b0d] border border-white/15 hover:border-[var(--accent)] flex items-center justify-center text-[#f3f1ec] transition-colors"
                  aria-label="Previous plate"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#0a0b0d]/80 hover:bg-[#0a0b0d] border border-white/15 hover:border-[var(--accent)] flex items-center justify-center text-[#f3f1ec] transition-colors"
                  aria-label="Next plate"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Caption */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pt-1">
                <div>
                  <h3 className="text-lg font-medium text-[#f3f1ec]">{activePlate.title}</h3>
                  <p className="text-sm text-[#9b9891] font-light mt-1 max-w-2xl">
                    {activePlate.detail}
                  </p>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7c7a74] shrink-0">
                  {activePlate.tag}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
