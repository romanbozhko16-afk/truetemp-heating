import { motion } from 'framer-motion'
import { Minus, Plus, Flame, Snowflake } from 'lucide-react'
import {
  ArchitecturalHeatPump3D,
  type ThermalMode,
  type CameraPreset,
} from './ArchitecturalHeatPump3D'
import { COMPANY } from '../data/company'
import {
  MagneticButton,
  KineticRightArrow,
  AnimatedNumber,
  RevealMask,
} from './MotionPrimitives'

interface HeroSectionProps {
  mode: ThermalMode
  setMode: (mode: ThermalMode) => void
  targetTemp: number
  setTargetTemp: (fn: (prev: number) => number) => void
  preset: CameraPreset
  setPreset: (preset: CameraPreset) => void
  onOpenEstimate: (prefillService?: string) => void
}

const CAMERA_VIEWS: { id: CameraPreset; num: string; label: string }[] = [
  { id: 'exterior', num: '01', label: 'Exterior' },
  { id: 'cutaway', num: '02', label: 'Cutaway' },
  { id: 'copper', num: '03', label: 'Copper Core' },
  { id: 'airflow', num: '04', label: 'Airflow' },
]

export function HeroSection({
  mode,
  setMode,
  targetTemp,
  setTargetTemp,
  preset,
  setPreset,
  onOpenEstimate,
}: HeroSectionProps) {
  const isHeat = mode === 'heat'
  const cfm = Math.round(880 + Math.abs(targetTemp - 69) * 56)
  const dba = Number((48.6 + Math.abs(targetTemp - 69) * 0.42).toFixed(1))

  const switchMode = (next: ThermalMode) => {
    setMode(next)
    setTargetTemp(() => (next === 'heat' ? 72 : 66))
  }

  return (
    <section className="relative min-h-screen bg-[#0a0b0d] text-[#f3f1ec] flex flex-col justify-between pt-24 lg:pt-28 overflow-hidden">
      {/* Subtle physical studio radial light behind 3D subject */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-1000"
        style={{
          background: isHeat
            ? 'radial-gradient(ellipse 62% 58% at 68% 46%, rgba(197,125,75,0.065) 0%, rgba(10,11,13,0) 70%)'
            : 'radial-gradient(ellipse 62% 58% at 68% 46%, rgba(142,202,230,0.065) 0%, rgba(10,11,13,0) 70%)',
        }}
      />

      {/* Main Editorial + 3D Stage */}
      <div className="relative z-10 max-w-[1400px] mx-auto w-full px-6 sm:px-10 flex-1 grid lg:grid-cols-12 gap-8 lg:gap-4 items-center py-6 lg:py-0">
        {/* Left Editorial Column */}
        <div className="lg:col-span-5 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8d8a84]"
          >
            <span>{COMPANY.license}</span>
            <span className="text-white/20">/</span>
            <span>Maple Valley &amp; King County</span>
          </motion.div>

          <div className="space-y-1">
            <RevealMask>
              <h1 className="text-[2.85rem] sm:text-[3.75rem] xl:text-[4.4rem] font-normal tracking-[-0.035em] leading-[1.03] text-[#f3f1ec]">
                Your Comfort,
              </h1>
            </RevealMask>
            <RevealMask delay={0.1}>
              <div className="text-[2.85rem] sm:text-[3.75rem] xl:text-[4.4rem] font-serif italic font-normal tracking-[-0.02em] leading-[1.05] text-[#ded9cf]">
                Engineered to Last.
              </div>
            </RevealMask>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-[15px] sm:text-[16px] text-[#9b9891] leading-[1.75] max-w-md font-light"
          >
            Reliable heat pumps, air conditioning, and custom ductwork crafted for Pacific
            Northwest homes. Licensed installation, diagnostics, preventative maintenance, and
            free on-site estimates.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <MagneticButton
              onClick={() => onOpenEstimate('Heat Pump Installation')}
              variant="light"
              className="px-7 py-4 text-[12px] font-medium uppercase tracking-[0.12em]"
            >
              <span>Schedule Free Estimate</span>
              <KineticRightArrow className="w-4 h-4" />
            </MagneticButton>

            <MagneticButton
              href={COMPANY.phoneHref}
              variant="outline-light"
              className="px-6 py-4 font-mono text-[12px] tracking-[0.06em]"
            >
              <span>{COMPANY.phoneDisplay}</span>
            </MagneticButton>
          </motion.div>

          {/* Subtle factual line from original brand */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="pt-4 border-t border-white/[0.08] font-mono text-[10px] uppercase tracking-[0.16em] text-[#75726c]"
          >
            Heat Pumps · A/C · Ductwork · Install, Service &amp; Free Estimates
          </motion.div>
        </div>

        {/* Right Studio 3D Showcase Column */}
        <div className="lg:col-span-7 relative h-[460px] sm:h-[540px] lg:h-[640px] w-full">
          {/* Minimal Live Telemetry Top-Right */}
          <div className="absolute top-3 right-0 z-20 pointer-events-none text-right hidden sm:block">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7a7872]">
              Interactive 3D Study / Drag to Rotate
            </div>
            <div className="font-mono text-[11px] text-[#c8c4bc] mt-1 flex items-center justify-end gap-2">
              <AnimatedNumber value={cfm} suffix=" CFM" />
              <span className="text-white/25">/</span>
              <AnimatedNumber value={dba} decimals={1} suffix=" dBA" />
              <span className="text-white/25">/</span>
              <span className={isHeat ? 'text-[#d99058]' : 'text-[#8ecae6]'}>
                {isHeat ? 'HEATING' : 'COOLING'}
              </span>
            </div>
          </div>

          <ArchitecturalHeatPump3D mode={mode} targetTemp={targetTemp} preset={preset} />
        </div>
      </div>

      {/* Bottom Swiss Architectural Control Strip with Spring Sliding Tabs */}
      <div className="relative z-20 border-t border-white/[0.09] bg-[#0a0b0d]/95">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 py-4 flex flex-wrap items-center justify-between gap-5">
          {/* 4 Camera Presets with shared-layout spring pill */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {CAMERA_VIEWS.map((view) => {
              const active = preset === view.id
              return (
                <button
                  key={view.id}
                  onClick={() => setPreset(view.id)}
                  className={`relative cursor-pointer px-3.5 py-2 text-[11px] font-mono uppercase tracking-[0.12em] transition-colors border ${
                    active
                      ? 'text-[#0a0b0d] border-[#f3f1ec]'
                      : 'text-[#8d8a84] border-white/[0.08] hover:text-[#f3f1ec] hover:border-white/25'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeCameraTab"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 bg-[#f3f1ec]"
                    />
                  )}
                  <span className="relative z-10">
                    <span className="opacity-55 mr-1.5">{view.num}</span>
                    {view.label}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Tactile Thermal Mode + Setpoint Controls */}
          <div className="flex items-center gap-5 sm:gap-7">
            <div className="relative flex items-center border border-white/[0.12] p-0.5">
              <button
                onClick={() => switchMode('heat')}
                className={`relative cursor-pointer px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors flex items-center gap-1.5 ${
                  isHeat ? 'text-[#d99058]' : 'text-[#7c7a74] hover:text-[#f3f1ec]'
                }`}
              >
                {isHeat && (
                  <motion.span
                    layoutId="activeThermalMode"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-[#1e1815]"
                  />
                )}
                <Flame
                  className={`relative z-10 w-3 h-3 transition-transform duration-300 ${
                    isHeat ? 'scale-110' : 'opacity-60'
                  }`}
                />
                <span className="relative z-10">Heat</span>
              </button>

              <button
                onClick={() => switchMode('cool')}
                className={`relative cursor-pointer px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors flex items-center gap-1.5 ${
                  !isHeat ? 'text-[#8ecae6]' : 'text-[#7c7a74] hover:text-[#f3f1ec]'
                }`}
              >
                {!isHeat && (
                  <motion.span
                    layoutId="activeThermalMode"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-[#131a1f]"
                  />
                )}
                <Snowflake
                  className={`relative z-10 w-3 h-3 transition-transform duration-500 ${
                    !isHeat ? 'rotate-45 scale-110' : 'opacity-60'
                  }`}
                />
                <span className="relative z-10">Cool</span>
              </button>
            </div>

            <div className="flex items-center gap-2.5">
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => setTargetTemp((t) => Math.max(60, t - 1))}
                className="cursor-pointer w-8 h-8 border border-white/15 hover:border-white/50 flex items-center justify-center text-[#d6d3cb] hover:text-white transition-colors"
                aria-label="Decrease temperature"
              >
                <Minus className="w-3.5 h-3.5" />
              </motion.button>
              <div className="font-mono text-base tracking-[0.04em] text-[#f3f1ec] min-w-[46px] text-center">
                <AnimatedNumber value={targetTemp} suffix="°F" />
              </div>
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => setTargetTemp((t) => Math.min(78, t + 1))}
                className="cursor-pointer w-8 h-8 border border-white/15 hover:border-white/50 flex items-center justify-center text-[#d6d3cb] hover:text-white transition-colors"
                aria-label="Increase temperature"
              >
                <Plus className="w-3.5 h-3.5" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
