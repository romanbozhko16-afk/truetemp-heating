import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { COMPANY, REVIEWS } from '../data/company'
import { KineticArrow, RevealMask } from './MotionPrimitives'

function FiveStars() {
  return (
    <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star
          key={i}
          className="w-3 h-3 fill-[var(--accent)] text-[var(--accent)] transition-colors duration-500"
        />
      ))}
    </div>
  )
}

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="chapter-section bg-[#111214] text-[#f3f1ec] py-24 sm:py-32 border-t border-white/[0.08]"
    >
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-8 mb-16 pb-10 border-b border-white/[0.09] items-end">
          <div className="lg:col-span-3 space-y-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent-light)] transition-colors duration-500 block">
              07 / Client Reviews
            </span>
            <div className="flex items-center gap-3 pt-1">
              <span className="font-mono text-2xl text-[#f3f1ec] leading-none">
                {COMPANY.googleRating}
              </span>
              <div className="space-y-1">
                <FiveStars />
                <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#8d8a84]">
                  {COMPANY.googleReviewCount} Google Reviews
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-9 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <RevealMask>
              <h2 className="text-3xl sm:text-5xl font-normal tracking-[-0.03em] leading-[1.06] text-[#f3f1ec]">
                Trusted by Homeowners{' '}
                <span className="font-serif italic text-[#c8c4bc]">Across King County.</span>
              </h2>
            </RevealMask>

            <a
              href={COMPANY.googleMaps}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#f3f1ec] border-b border-white/30 hover:border-[var(--accent)] hover:text-[var(--accent-light)] pb-1.5 transition-colors shrink-0 self-start lg:self-end"
            >
              <span>Read All {COMPANY.googleReviewCount} Reviews on Google</span>
              <KineticArrow className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Row 1: Two Featured Editorial Reviews */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 mb-8 lg:mb-10">
          {REVIEWS.slice(0, 2).map((review, idx) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`${
                idx === 0 ? 'lg:col-span-7' : 'lg:col-span-5'
              } group relative bg-[#16181c] border border-white/[0.08] hover:border-[var(--accent)]/50 p-8 sm:p-10 flex flex-col justify-between gap-8 transition-colors duration-500`}
            >
              <span className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] bg-[var(--accent)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />

              <div className="space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <FiveStars />
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8d8a84]">
                    {review.serviceTag}
                  </span>
                </div>

                <blockquote
                  className={`${
                    idx === 0
                      ? 'font-serif italic text-2xl sm:text-[1.75rem] leading-[1.38] text-[#f3f1ec]'
                      : 'text-[16px] sm:text-[17px] leading-[1.72] text-[#e5e1d9] font-light'
                  }`}
                >
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <div className="flex items-center justify-between gap-4 pt-5 border-t border-white/[0.08]">
                <div className="text-sm font-medium text-[#f3f1ec]">{review.author}</div>
                <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7c7a74]">
                  {review.badge}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Row 2: Three Architectural Review Columns */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
          {REVIEWS.slice(2).map((review, idx) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative border-t border-white/[0.12] pt-7 flex flex-col justify-between gap-7"
            >
              <span className="pointer-events-none absolute top-[-1px] left-0 h-[1.5px] w-full bg-[var(--accent)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />

              <div className="space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <FiveStars />
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7c7a74]">
                    {review.serviceTag}
                  </span>
                </div>

                <blockquote className="text-[14.5px] sm:text-[15px] text-[#ccc8c0] leading-[1.75] font-light">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/[0.06]">
                <div className="text-sm font-medium text-[#f3f1ec] group-hover:text-[var(--accent-light)] transition-colors">
                  {review.author}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6d6b66]">
                  {review.badge}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
