import { motion } from 'framer-motion'
import { ParallaxImage, RevealMask } from './MotionPrimitives'

export function CraftsmanshipGallery() {
  return (
    <section id="craft" className="bg-[#111214] text-[#f3f1ec] py-24 sm:py-32">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <div className="grid lg:grid-cols-12 gap-6 mb-16 pb-10 border-b border-white/[0.09]">
          <div className="lg:col-span-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8d8a84]">
              03 / Craftsmanship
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
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7 }}
              className="text-[15px] text-[#9b9891] leading-[1.75] font-light"
            >
              Every Truetemp installation is built with pride, even inside a crawlspace or
              mechanical closet. Leveled condenser pads, clean copper brazing, neat line-set
              covers, and full pressure testing before handover.
            </motion.p>
          </div>
        </div>

        {/* Two-Column Scroll-Parallax Architectural Plates */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10">
          <figure className="lg:col-span-7 space-y-4 group">
            <ParallaxImage
              src="/images/outdoor-unit.jpg"
              alt="Matte anthracite inverter heat pump neatly installed on a poured concrete pad next to dark cedar siding"
              className="bg-[#1a1c20] aspect-[4/3]"
            />
            <figcaption className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-white/[0.08] group-hover:border-[var(--accent)]/60 transition-colors duration-500">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9a9892]">
                PLATE A / EXTERIOR CONDENSER &amp; CLEAN LINE-SET ROUTING
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)] transition-colors duration-500">
                MAPLE VALLEY, WA
              </span>
            </figcaption>
          </figure>

          <figure className="lg:col-span-5 flex flex-col justify-between space-y-6 group">
            <div className="space-y-4">
              <ParallaxImage
                src="/images/hvac-craft.jpg"
                alt="Brushed stainless steel ductwork and precision copper manifold inside a modern mechanical room"
                className="bg-[#1a1c20] aspect-[4/3]"
              />
              <figcaption className="pt-2 border-t border-white/[0.08] group-hover:border-[var(--accent)]/60 transition-colors duration-500 font-mono text-[10px] uppercase tracking-[0.16em] text-[#9a9892]">
                PLATE B / SEALED SHEET-METAL DUCTWORK &amp; COPPER MANIFOLD
              </figcaption>
            </div>

            {/* Verified Commitment Metrics with hover copper underline */}
            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/[0.09]">
              <div className="group/stat relative pt-1">
                <div className="font-mono text-2xl sm:text-3xl font-normal text-[#f3f1ec] group-hover/stat:text-[var(--accent)] transition-colors duration-300">
                  $0
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8d8a84] mt-1.5">
                  Free On-Site Estimates
                </div>
              </div>
              <div className="group/stat relative pt-1">
                <div className="font-mono text-2xl sm:text-3xl font-normal text-[#f3f1ec] group-hover/stat:text-[var(--accent)] transition-colors duration-300">
                  WA L&amp;I
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8d8a84] mt-1.5">
                  Licensed #TRUETHL755NA
                </div>
              </div>
            </div>
          </figure>
        </div>
      </div>
    </section>
  )
}
