import { motion } from 'framer-motion'
import { COMPANY, PROCESS_STEPS } from '../data/company'
import { KineticArrow, RevealMask } from './MotionPrimitives'

export function ProcessAndArea() {
  return (
    <section id="process" className="chapter-section bg-[#f3f1ec] text-[#111214] py-24 sm:py-32">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 space-y-24">
        {/* 4-Step Workflow with organic hover lines */}
        <div>
          <div className="grid lg:grid-cols-12 gap-6 mb-14">
            <div className="lg:col-span-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6d6a63]">
                05 / How We Work
              </span>
            </div>
            <div className="lg:col-span-9">
              <RevealMask>
                <h2 className="text-3xl sm:text-5xl font-normal tracking-[-0.03em] leading-[1.06] text-[#111214]">
                  Four Steps to{' '}
                  <span className="font-serif italic text-[#5c5952]">Reliable Comfort.</span>
                </h2>
              </RevealMask>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {PROCESS_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group relative border-t border-[#cbc5ba] pt-6 space-y-3"
              >
                <span className="pointer-events-none absolute top-[-1px] left-0 h-[1.5px] w-full bg-[var(--accent)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />
                <div className="font-mono text-xs text-[#7c776e] group-hover:text-[var(--accent-text-dark)] transition-colors">
                  {item.step}
                </div>
                <h3 className="text-lg font-medium tracking-[-0.02em] text-[#111214] transition-transform duration-300 group-hover:translate-x-1">
                  {item.title}
                </h3>
                <p className="text-[14px] text-[#55524c] leading-[1.7] font-light">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Service Territory & Official Credentials */}
        <div className="border-t border-[#cbc5ba] pt-16 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6d6a63]">
              06 / Service Area
            </span>
            <RevealMask>
              <h3 className="text-2xl sm:text-4xl font-normal tracking-[-0.025em] leading-tight text-[#111214] max-w-xl">
                Based in Maple Valley.{' '}
                <span className="font-serif italic text-[#5c5952]">
                  Serving King &amp; Pierce County.
                </span>
              </h3>
            </RevealMask>

            {/* Interactive city list with travel time hover reveal */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-2 pt-3 max-w-2xl">
              {COMPANY.serviceAreas.map(({ city, distance }) => (
                <div
                  key={city}
                  className="group flex items-center justify-between py-2.5 border-b border-[#d4cec3] hover:border-[var(--accent)] transition-colors duration-300"
                >
                  <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-[#2c2a26] transition-transform duration-300 group-hover:translate-x-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] scale-0 group-hover:scale-100 transition-transform duration-300" />
                    {city}
                  </span>
                  <span className="font-mono text-[10px] text-[#857f75] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {distance}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 grid sm:grid-cols-2 gap-x-8 gap-y-6 border-t lg:border-t-0 lg:border-l border-[#cbc5ba] pt-8 lg:pt-0 lg:pl-10">
            <div className="space-y-1">
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7c776e]">
                Office Address
              </div>
              <div className="text-sm text-[#111214]">{COMPANY.addressLine1}</div>
              <div className="text-sm text-[#55524c]">{COMPANY.addressLine2}</div>
            </div>

            <div className="space-y-1">
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7c776e]">
                Operating Hours
              </div>
              <div className="text-sm text-[#111214]">{COMPANY.hours}</div>
              <div className="text-xs text-[#6d6a63]">Install, Service &amp; Free Estimates</div>
            </div>

            <div className="space-y-1">
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7c776e]">
                Washington State License
              </div>
              <div className="font-mono text-xs text-[#111214]">{COMPANY.license}</div>
              <div className="font-mono text-xs text-[#6d6a63]">{COMPANY.ubi}</div>
            </div>

            <div className="space-y-1">
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7c776e]">
                Instagram
              </div>
              <a
                href={COMPANY.instagram}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1.5 text-sm text-[#111214] border-b border-[#111214] pb-0.5 hover:text-[var(--accent-text-dark)] hover:border-[var(--accent-text-dark)] transition-colors"
              >
                <span>{COMPANY.instagramHandle}</span>
                <KineticArrow className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
