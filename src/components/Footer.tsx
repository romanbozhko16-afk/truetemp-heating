import { COMPANY } from '../data/company'
import { KineticArrow } from './MotionPrimitives'

export function Footer() {
  return (
    <footer className="bg-[#0a0b0d] text-[#8d8a84] border-t border-white/[0.08] py-14 pb-24 md:pb-14">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 border-b border-white/[0.08]">
          <div className="space-y-4">
            <img
              src="/images/logo-full.png"
              alt="Truetemp Heating LLC - Quality Comes First"
              className="h-16 sm:h-20 w-auto object-contain"
            />
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#75726c]">
              {COMPANY.tagline} · {COMPANY.license} · {COMPANY.ubi}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 font-mono text-[11px] uppercase tracking-[0.12em]">
            <a
              href={COMPANY.phoneHref}
              className="text-[#d6d3cb] hover:text-[var(--accent-light)] transition-colors"
            >
              {COMPANY.phoneDisplay}
            </a>
            <span>
              {COMPANY.addressLine1}, {COMPANY.addressLine2}
            </span>
            <a
              href={COMPANY.googleMaps}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 text-[#d6d3cb] hover:text-[var(--accent-light)] transition-colors"
            >
              <span>Google {COMPANY.googleRating} ★ ({COMPANY.googleReviewCount})</span>
              <KineticArrow className="w-3.5 h-3.5" />
            </a>
            <a
              href={COMPANY.instagram}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 text-[#d6d3cb] hover:text-[var(--accent-light)] transition-colors"
            >
              <span>Instagram {COMPANY.instagramHandle}</span>
              <KineticArrow className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#5e5c57]">
          <span>© {new Date().getFullYear()} {COMPANY.name}. All Rights Reserved.</span>
          <span>{COMPANY.summaryLine}</span>
        </div>
      </div>
    </footer>
  )
}
