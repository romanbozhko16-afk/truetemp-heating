import { motion } from 'framer-motion'
import { ParallaxImage, RevealMask } from './MotionPrimitives'

const PRINCIPLES = [
  {
    num: '01',
    title: 'Exact Load Sizing',
    body: 'Oversized equipment short-cycles and leaves rooms uneven, while undersized systems fall behind in freezing weather. Every installation starts with an honest on-site load check.',
  },
  {
    num: '02',
    title: 'Quiet Precision',
    body: 'From vibration-isolated condenser pads to balanced, mastic-sealed ductwork, we build systems that keep every room steady without drafts or mechanical noise.',
  },
  {
    num: '03',
    title: 'Local Accountability',
    body: 'No pushy franchise sales scripts. You work directly with licensed Maple Valley specialists who stand behind every weld, wire, and service call.',
  },
]

export function EditorialManifesto() {
  return (
    <section id="philosophy" className="chapter-section bg-[#f3f1ec] text-[#111214] py-24 sm:py-32">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        {/* Top Editorial Intro Row with clear headline matching every other section */}
        <div className="grid lg:grid-cols-12 gap-8 pb-16 border-b border-[#dad5cb]">
          <div className="lg:col-span-3 space-y-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent-text-dark)] transition-colors duration-500 block">
              01 / Philosophy
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7a756c] block">
              Quality Comes First
            </span>
          </div>

          <div className="lg:col-span-9 space-y-6">
            <RevealMask>
              <h2 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-normal tracking-[-0.03em] leading-[1.06] text-[#111214] max-w-4xl">
                Built for Quiet,{' '}
                <span className="font-serif italic text-[#5c5952]">Year-Round Comfort.</span>
              </h2>
            </RevealMask>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-[16px] sm:text-[18px] text-[#2c2a26] max-w-2xl leading-[1.7] font-normal"
            >
              The finest climate system is the one you feel, and never hear.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.7, delay: 0.18 }}
              className="text-[15px] sm:text-[16px] text-[#55524c] max-w-2xl leading-[1.75] font-light"
            >
              Pacific Northwest homes face damp winter freezes and increasingly hot summers.
              Lasting comfort depends on accurate sizing, clean ductwork, and reliable equipment
              installed with care.
            </motion.p>
          </div>
        </div>

        {/* Full-Width Scroll-Parallax Architectural Photograph */}
        <figure className="my-14 sm:my-16">
          <ParallaxImage
            src="/images/interior-diffuser.jpg"
            alt="Pacific Northwest modern timber and concrete living room with flush black linear slot air diffusers"
            className="w-full h-[320px] sm:h-[520px] lg:h-[640px] bg-[#e5e1d8]"
          />
          <figcaption className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-3.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6d6a63]">
            <span>FIG. 00 / FLUSH LINEAR AIRFLOW IN WESTERN RED CEDAR CEILING</span>
            <span>MAPLE VALLEY &amp; KING COUNTY STANDARD</span>
          </figcaption>
        </figure>

        {/* Three Engineering Principles with dynamic HEAT/COOL accent hover sweep */}
        <div className="grid md:grid-cols-3 gap-10 lg:gap-12 pt-4">
          {PRINCIPLES.map((item, idx) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.65, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative border-t border-[#d6d1c7] pt-6 space-y-3"
            >
              <span className="pointer-events-none absolute top-[-1px] left-0 h-[1.5px] w-full bg-[var(--accent)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />

              <div className="font-mono text-[11px] text-[#857f75] group-hover:text-[var(--accent-text-dark)] tracking-[0.14em] transition-colors duration-300">
                {item.num}
              </div>
              <h3 className="text-xl font-medium tracking-[-0.02em] text-[#111214] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5">
                {item.title}
              </h3>
              <p className="text-[14px] sm:text-[15px] text-[#55524c] leading-[1.7] font-light">
                {item.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
