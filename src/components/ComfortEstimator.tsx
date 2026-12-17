import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import {
  MagneticButton,
  KineticRightArrow,
  AnimatedNumber,
  RevealMask,
} from './MotionPrimitives'

interface ComfortEstimatorProps {
  onLockEstimate: (summary: string, serviceTitle: string) => void
}

type CurrentSystem = 'electric' | 'gas' | 'old-hp' | 'no-ac'
type UpgradeGoal = 'heat-pump' | 'ac' | 'ductwork'

const SQFT_MIN = 900
const SQFT_MAX = 4500
const SQFT_PRESETS = [1400, 2200, 3200, 4200]

export function ComfortEstimator({ onLockEstimate }: ComfortEstimatorProps) {
  const [sqft, setSqft] = useState(2200)
  const [currentSystem, setCurrentSystem] = useState<CurrentSystem>('electric')
  const [goal, setGoal] = useState<UpgradeGoal>('heat-pump')

  const sliderPercent = ((sqft - SQFT_MIN) / (SQFT_MAX - SQFT_MIN)) * 100

  const calc = useMemo(() => {
    const rawTons = Math.max(1.5, Math.min(5.0, Math.round((sqft / 620) * 2) / 2))
    const btu = Math.round(rawTons * 12000)

    let savingsLow = 450
    let savingsHigh = 850
    if (goal === 'heat-pump') {
      if (currentSystem === 'electric') {
        savingsLow = Math.round(sqft * 0.42)
        savingsHigh = Math.round(sqft * 0.68)
      } else if (currentSystem === 'gas') {
        savingsLow = Math.round(sqft * 0.24)
        savingsHigh = Math.round(sqft * 0.42)
      } else {
        savingsLow = Math.round(sqft * 0.28)
        savingsHigh = Math.round(sqft * 0.48)
      }
    } else if (goal === 'ac') {
      savingsLow = Math.round(sqft * 0.14)
      savingsHigh = Math.round(sqft * 0.25)
    } else {
      savingsLow = Math.round(sqft * 0.18)
      savingsHigh = Math.round(sqft * 0.32)
    }

    const incentive =
      goal === 'heat-pump'
        ? 'Eligible for Federal 25C clean-energy tax credits and Puget Sound Energy / WA utility rebates.'
        : goal === 'ac'
          ? 'High-SEER2 inverter models deliver quieter summer cooling with lower peak electric draw.'
          : 'Sealing and balancing existing ductwork reduces energy loss and eliminates uneven room temperatures.'

    const serviceTitle =
      goal === 'heat-pump'
        ? 'Heat Pump Installation'
        : goal === 'ac'
          ? 'Air Conditioning'
          : 'Ductwork & Indoor Air Quality'

    const shortGoalLabel =
      goal === 'heat-pump'
        ? 'Inverter Heat Pump'
        : goal === 'ac'
          ? 'Air Conditioning'
          : 'Ductwork & IAQ'

    const systemTier =
      sqft <= 1700
        ? 'Compact Residence Inverter'
        : sqft <= 3000
          ? 'Whole-Home Variable Inverter'
          : 'High-Capacity Multi-Zone System'

    return { rawTons, btu, savingsLow, savingsHigh, incentive, serviceTitle, shortGoalLabel, systemTier }
  }, [sqft, currentSystem, goal])

  const handleLock = () => {
    const summary = `${sqft.toLocaleString()} sq ft home. Preliminary ~${calc.rawTons} Ton (${calc.btu.toLocaleString()} BTU/hr) ${calc.serviceTitle} (Current setup: ${currentSystem}).`
    onLockEstimate(summary, calc.serviceTitle)
  }

  return (
    <section
      id="estimator"
      className="chapter-section relative bg-[var(--est-bg)] text-[#f3f1ec] py-24 sm:py-32 border-t border-[var(--est-border-soft)] overflow-hidden transition-colors duration-700"
    >
      {/* Subtle architectural warm-bronze / cool-arctic ambiance */}
      <div
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 22% 35%, var(--est-glow) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 sm:px-10">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-6 mb-14">
          <div className="lg:col-span-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent-light)] transition-colors duration-500">
              04 / Sizing Estimator
            </span>
          </div>
          <div className="lg:col-span-9 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <RevealMask>
              <h2 className="text-3xl sm:text-5xl font-normal tracking-[-0.03em] leading-[1.06] text-[#f3f1ec]">
                Preliminary Load{' '}
                <span className="font-serif italic text-[#d8d3cc]">&amp; Savings Brief.</span>
              </h2>
            </RevealMask>
            <p className="text-sm text-[#ada69f] max-w-sm font-light leading-relaxed">
              Configure your home size and goals below to preview estimated capacity and annual
              savings in real time.
            </p>
          </div>
        </div>

        {/* Structured Control Panel + Alabaster Spec Sheet */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Adaptive Control Panel (Warm Walnut in HEAT / Deep Slate in COOL) */}
          <div className="lg:col-span-7 bg-[var(--est-panel)] border border-[var(--est-border)] p-6 sm:p-9 space-y-10 flex flex-col justify-between transition-colors duration-700">
            {/* Step 01: Conditioned Area Slider */}
            <div className="space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[var(--est-border-soft)] pb-4">
                <label className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent-light)] transition-colors duration-500">
                  01 / Conditioned Living Area
                </label>
                <div className="font-mono text-2xl sm:text-3xl text-[#f7f3ee]">
                  <AnimatedNumber value={sqft} />{' '}
                  <span className="text-xs uppercase text-[#a6a098]">sq ft</span>
                </div>
              </div>

              <div className="pt-1">
                <input
                  type="range"
                  min={SQFT_MIN}
                  max={SQFT_MAX}
                  step={100}
                  value={sqft}
                  onChange={(e) => setSqft(Number(e.target.value))}
                  className="editorial-range"
                  style={{
                    background: `linear-gradient(to right, var(--accent) 0%, var(--accent) ${sliderPercent}%, var(--est-track) ${sliderPercent}%, var(--est-track) 100%)`,
                  }}
                />
                <div className="flex justify-between font-mono text-[10px] text-[#948d86] uppercase tracking-[0.12em] mt-3">
                  <span>900 sq ft</span>
                  <span>2,700 sq ft</span>
                  <span>4,500 sq ft</span>
                </div>
              </div>

              {/* Quick size presets */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#8d867f] mr-1">
                  Quick Select:
                </span>
                {SQFT_PRESETS.map((presetSqft) => {
                  const isMatch = sqft === presetSqft
                  return (
                    <button
                      key={presetSqft}
                      type="button"
                      onClick={() => setSqft(presetSqft)}
                      className={`cursor-pointer px-2.5 py-1 font-mono text-[11px] border transition-colors duration-300 ${
                        isMatch
                          ? 'bg-[var(--accent-tint)] border-[var(--accent-light)] text-[#fffaf4]'
                          : 'bg-[var(--est-card)] border-[var(--est-border)] text-[#b8b1a9] hover:border-[var(--accent)] hover:text-[#f3f1ec]'
                      }`}
                    >
                      {presetSqft.toLocaleString()}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Step 02: Target System */}
            <div className="space-y-4">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent-light)] transition-colors duration-500">
                02 / Target System
              </div>
              <div className="grid sm:grid-cols-3 gap-3.5">
                {[
                  { id: 'heat-pump', label: 'Inverter Heat Pump', sub: 'Year-Round Heating & A/C' },
                  { id: 'ac', label: 'Air Conditioning', sub: 'Central or Ductless' },
                  { id: 'ductwork', label: 'Ductwork & IAQ', sub: 'Airflow & Air Quality' },
                ].map((opt) => {
                  const active = goal === opt.id
                  return (
                    <motion.button
                      key={opt.id}
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.985 }}
                      onClick={() => setGoal(opt.id as UpgradeGoal)}
                      style={
                        active
                          ? { boxShadow: '0 8px 28px var(--accent-deep-shadow)' }
                          : undefined
                      }
                      className={`cursor-pointer relative text-left p-5 border transition-all duration-300 ${
                        active
                          ? 'bg-[var(--accent-deep)] text-[#fffaf4] border-[var(--accent-light)]'
                          : 'bg-[var(--est-card)] text-[#e6dfd7] border-[var(--est-border)] hover:border-[var(--accent)] hover:bg-[var(--est-card-hover)]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="text-[14px] font-medium leading-snug">{opt.label}</div>
                        <span
                          className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 border transition-colors ${
                            active
                              ? 'bg-[#f3f1ec] border-[#f3f1ec] text-[var(--accent-deep)]'
                              : 'border-white/25 bg-transparent'
                          }`}
                        >
                          {active && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                        </span>
                      </div>
                      <div
                        className={`text-[11px] mt-2 font-mono ${
                          active ? 'text-[var(--accent-sub-on-deep)]' : 'text-[#9e968f]'
                        }`}
                      >
                        {opt.sub}
                      </div>
                    </motion.button>
                  )
                })}
              </div>
            </div>

            {/* Step 03: Existing Equipment */}
            <div className="space-y-4">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent-light)] transition-colors duration-500">
                03 / Existing Setup
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { id: 'electric', label: 'Electric / Baseboard' },
                  { id: 'gas', label: 'Gas Furnace' },
                  { id: 'old-hp', label: 'Aging Heat Pump' },
                  { id: 'no-ac', label: 'No A/C Currently' },
                ].map((opt) => {
                  const active = currentSystem === opt.id
                  return (
                    <motion.button
                      key={opt.id}
                      type="button"
                      whileHover={{ y: -1.5 }}
                      whileTap={{ scale: 0.985 }}
                      onClick={() => setCurrentSystem(opt.id as CurrentSystem)}
                      className={`cursor-pointer px-3.5 py-3.5 border text-left text-xs font-mono tracking-[0.03em] transition-all duration-300 flex items-center gap-2 ${
                        active
                          ? 'bg-[var(--accent-tint)] text-[#fffaf4] border-[var(--accent-light)]'
                          : 'bg-[var(--est-card)] text-[#c8c0b8] border-[var(--est-border)] hover:border-[var(--accent)] hover:text-[#f3f1ec]'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full shrink-0 transition-colors ${
                          active ? 'bg-[var(--accent-light)]' : 'bg-white/25'
                        }`}
                      />
                      <span className="leading-tight">{opt.label}</span>
                    </motion.button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Right Contrasting Warm Alabaster Specification Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 bg-[#f4f0e8] text-[#171412] border-t-[3px] border-[var(--accent)] p-8 sm:p-10 flex flex-col justify-between space-y-7 shadow-[0_24px_60px_rgba(0,0,0,0.45)] transition-colors duration-500"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-[#d5cbc0] pb-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-text-muted)] block transition-colors duration-500">
                    Preliminary Engineering Brief
                  </span>
                  <span className="text-sm font-medium text-[#171412] mt-1 block">
                    {calc.systemTier}
                  </span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-text-dark)] font-medium transition-colors duration-500">
                  {calc.shortGoalLabel}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-6 py-2">
                <div className="space-y-1">
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7a6d62]">
                    Est. Capacity
                  </div>
                  <div className="text-3xl sm:text-4xl font-normal tracking-[-0.03em] text-[#171412]">
                    <AnimatedNumber value={calc.rawTons} decimals={1} />{' '}
                    <span className="text-base text-[#7a6d62]">Tons</span>
                  </div>
                  <div className="font-mono text-[11px] text-[#6d6157]">
                    <AnimatedNumber value={calc.btu} suffix=" BTU/hr" />
                  </div>
                </div>

                <div className="space-y-1 border-l border-[#d5cbc0] pl-6">
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7a6d62]">
                    Est. Annual Savings
                  </div>
                  <div className="text-3xl sm:text-4xl font-normal tracking-[-0.03em] text-[var(--accent-text-dark)] transition-colors duration-500">
                    <AnimatedNumber value={calc.savingsLow} prefix="$" />
                    <span className="text-lg opacity-75">+</span>
                  </div>
                  <div className="font-mono text-[11px] text-[#6d6157]">
                    Up to <AnimatedNumber value={calc.savingsHigh} prefix="$" suffix="/yr*" />
                  </div>
                </div>
              </div>

              <div className="bg-[var(--accent-note-bg)] border-l-2 border-[var(--accent)] p-4 space-y-1 transition-colors duration-500">
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-text-dark)] transition-colors duration-500">
                  Efficiency &amp; Rebate Note
                </div>
                <p className="text-[13.5px] text-[#2c2520] leading-relaxed">{calc.incentive}</p>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <MagneticButton
                onClick={handleLock}
                variant="dark"
                className="w-full py-4 px-6 text-[12px] font-medium uppercase tracking-[0.12em] justify-between"
              >
                <span>Book Free On-Site Estimate</span>
                <KineticRightArrow className="w-4 h-4" />
              </MagneticButton>

              <p className="text-[11px] text-[#7a6d62] leading-relaxed font-light">
                *Planning estimate only. Final equipment sizing is confirmed free of charge during
                our on-site inspection of your home and ductwork.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
