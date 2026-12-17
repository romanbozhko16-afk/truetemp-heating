import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import { COMPANY } from '../data/company'
import { MagneticButton } from './MotionPrimitives'

interface NavbarProps {
  onOpenEstimate: (prefillService?: string) => void
}

const NAV_LINKS = [
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Services', href: '#services' },
  { label: 'Craft', href: '#craft' },
  { label: 'Estimator', href: '#estimator' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar({ onOpenEstimate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0a0b0d]/92 backdrop-blur-md border-b border-white/[0.08] py-3.5 shadow-[0_12px_36px_rgba(0,0,0,0.35)]'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 flex items-center justify-between gap-6">
        {/* Brand Mark + Architectural Wordmark */}
        <a href="#" className="flex items-center gap-3.5 group">
          <img
            src="/images/logo-mark.png"
            alt="Truetemp Heating LLC"
            className="h-8 w-auto object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 drop-shadow-[0_2px_10px_rgba(217,144,88,0.22)]"
          />
          <div className="flex flex-col leading-none">
            <span className="text-[15px] font-semibold tracking-[0.22em] text-[#f3f1ec] uppercase">
              Truetemp
            </span>
            <span className="font-mono text-[9px] tracking-[0.18em] uppercase text-[var(--accent)] transition-colors duration-500 mt-1">
              Quality Comes First
            </span>
          </div>
          <span className="hidden sm:inline-block h-5 w-px bg-white/15 ml-1" />
          <span className="hidden sm:inline-block font-mono text-[10px] tracking-[0.16em] uppercase text-[#9a9892] group-hover:text-[#d6d3cb] transition-colors">
            Maple Valley, WA
          </span>
        </a>

        {/* Minimal Navigation with kinetic text-roll & line sweep */}
        <nav className="hidden lg:flex items-center gap-9 text-[12px] tracking-[0.12em] uppercase text-[#a3a19b]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 overflow-hidden hover:text-[#f3f1ec] transition-colors"
            >
              <span className="block relative overflow-hidden h-[18px] leading-[18px]">
                <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                  {link.label}
                </span>
                <span
                  aria-hidden="true"
                  className="block text-[#f3f1ec] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
                >
                  {link.label}
                </span>
              </span>
              <span className="absolute left-0 bottom-0 h-px w-full bg-[var(--accent)] origin-right scale-x-0 group-hover:origin-left group-hover:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]" />
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-6">
          <a
            href={COMPANY.phoneHref}
            className="group inline-flex items-center gap-2 font-mono text-[12px] tracking-[0.06em] text-[#d6d3cb] hover:text-white transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[var(--accent)] transition-all duration-300 group-hover:rotate-12 group-hover:scale-110" />
            <span>{COMPANY.phoneDisplay}</span>
          </a>
          <MagneticButton
            onClick={() => onOpenEstimate('Heat Pump Installation')}
            variant="light"
            className="px-5 py-2.5 text-[11px] font-medium tracking-[0.12em] uppercase"
          >
            <span>Free Estimate</span>
          </MagneticButton>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="lg:hidden p-2 text-[#f3f1ec] border border-white/15 hover:border-white/40 transition-colors"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-[#0a0b0d] border-b border-white/10"
          >
            <div className="px-6 py-6 space-y-5">
              <div className="flex flex-col gap-4">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-sm uppercase tracking-[0.14em] text-[#d6d3cb] hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
              <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex items-center gap-2 font-mono text-sm text-[#f3f1ec] py-2"
                >
                  <Phone className="w-4 h-4 text-[var(--accent)]" />
                  {COMPANY.phoneDisplay}
                </a>
                <button
                  onClick={() => {
                    setMobileOpen(false)
                    onOpenEstimate('Heat Pump Installation')
                  }}
                  className="w-full py-3.5 bg-[#f3f1ec] text-[#0a0b0d] text-xs font-medium uppercase tracking-[0.12em]"
                >
                  Request Free Estimate
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
