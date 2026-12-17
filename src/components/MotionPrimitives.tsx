import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
} from 'framer-motion'

/**
 * Hairline top scroll progress indicator with smooth spring physics.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      style={{ scaleX, backgroundColor: 'var(--accent)' }}
      className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[60] pointer-events-none transition-colors duration-500"
    />
  )
}

/**
 * Subtle, restrained architectural light beam following the pointer on desktop.
 * No hard circle borders or floating labels, just a soft warm ambient sheen
 * that gently focuses when hovering interactive surfaces.
 */
export function AmbientLightBeam() {
  const [visible, setVisible] = useState(false)
  const [focused, setFocused] = useState(false)

  const mouseX = useMotionValue(-400)
  const mouseY = useMotionValue(-400)

  const softX = useSpring(mouseX, { stiffness: 120, damping: 28, mass: 0.8 })
  const softY = useSpring(mouseY, { stiffness: 120, damping: 28, mass: 0.8 })

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia('(pointer: fine)').matches) {
      return
    }

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      if (!visible) setVisible(true)

      const target = e.target as HTMLElement | null
      const interactive = target?.closest(
        'a, button, input, select, textarea, [data-cursor], [role="button"]'
      )
      setFocused(Boolean(interactive))
    }

    const onLeave = () => setVisible(false)

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [mouseX, mouseY, visible])

  if (!visible) return null

  return (
    <motion.div
      style={{ x: softX, y: softY }}
      className="fixed top-0 left-0 z-[45] pointer-events-none hidden lg:block -translate-x-1/2 -translate-y-1/2"
    >
      {/* Wide, ultra-subtle warm ambient halo */}
      <motion.div
        animate={{
          opacity: focused ? 0.95 : 0.55,
          scale: focused ? 1.08 : 1,
        }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="w-[460px] h-[460px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, var(--beam-core) 0%, var(--beam-mid) 36%, transparent 70%)',
        }}
      />

      {/* Restrained angled light beam that subtly illuminates hovered controls */}
      <motion.div
        animate={{
          opacity: focused ? 0.85 : 0.25,
          scale: focused ? 1 : 0.86,
        }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[90px] -rotate-[28deg] blur-2xl"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, var(--beam-ray) 50%, transparent 100%)',
        }}
      />
    </motion.div>
  )
}

/**
 * Tactile Magnetic Button with kinetic text-roll & smooth sweep hover.
 */
interface MagneticButtonProps {
  children: React.ReactNode
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void
  href?: string
  variant?: 'light' | 'dark' | 'outline-light' | 'outline-dark'
  className?: string
  type?: 'button' | 'submit'
}

export function MagneticButton({
  children,
  onClick,
  href,
  variant = 'light',
  className = '',
  type = 'button',
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 })

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const dx = e.clientX - (rect.left + rect.width / 2)
    const dy = e.clientY - (rect.top + rect.height / 2)
    x.set(dx * 0.16)
    y.set(dy * 0.22)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
  }

  const sweepBg = {
    light: 'bg-[var(--accent)]',
    dark: 'bg-[var(--accent)]',
    'outline-light': 'bg-[var(--accent)]',
    'outline-dark': 'bg-[var(--accent)]',
  }[variant]

  const variantClasses = {
    light:
      'bg-[#f3f1ec] text-[#0a0b0d] border border-[#f3f1ec] hover:border-[var(--accent)] hover:text-[#f3f1ec]',
    dark:
      'bg-[#111214] text-[#f3f1ec] border border-[#111214] hover:border-[var(--accent)] hover:text-[#f3f1ec]',
    'outline-light':
      'bg-transparent text-[#f3f1ec] border border-white/20 hover:border-[var(--accent)] hover:text-[#f3f1ec]',
    'outline-dark':
      'bg-transparent text-[#111214] border border-[#111214]/25 hover:border-[var(--accent)] hover:text-[#f3f1ec]',
  }[variant]

  const innerContent = (
    <>
      <span
        className={`pointer-events-none absolute inset-0 ${sweepBg} translate-y-full group-hover:translate-y-0 transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)]`}
      />
      {/* Delicate diagonal light sheen sweeping across button on hover */}
      <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-24 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 group-hover:opacity-100 group-hover:translate-x-[420%] transition-all duration-700 ease-out" />
      <span className="relative z-10 flex items-center justify-center gap-3 w-full">
        {children}
      </span>
    </>
  )

  const isFullWidth = className.includes('w-full')

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={isFullWidth ? 'block w-full' : 'inline-block'}
    >
      {href ? (
        <a
          href={href}
          className={`group relative inline-flex items-center justify-center overflow-hidden transition-colors duration-300 ${variantClasses} ${className}`}
        >
          {innerContent}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          className={`cursor-pointer group relative inline-flex items-center justify-center overflow-hidden transition-colors duration-300 ${variantClasses} ${className}`}
        >
          {innerContent}
        </button>
      )}
    </motion.div>
  )
}

/**
 * Kinetic Arrow icon that flies out diagonally and re-enters on parent group hover.
 */
export function KineticArrow({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <span className={`relative inline-flex overflow-hidden ${className}`}>
      <svg
        viewBox="0 0 16 16"
        fill="none"
        className="w-full h-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full group-hover:-translate-y-full"
      >
        <path
          d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="square"
        />
      </svg>
      <svg
        viewBox="0 0 16 16"
        fill="none"
        className="w-full h-full absolute inset-0 -translate-x-full translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0"
      >
        <path
          d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="square"
        />
      </svg>
    </span>
  )
}

/**
 * Horizontal kinetic arrow for forward CTAs.
 */
export function KineticRightArrow({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <span className={`relative inline-flex overflow-hidden ${className}`}>
      <svg
        viewBox="0 0 16 16"
        fill="none"
        className="w-full h-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full"
      >
        <path
          d="M2.5 8H13M13 8L8.5 3.5M13 8L8.5 12.5"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="square"
        />
      </svg>
      <svg
        viewBox="0 0 16 16"
        fill="none"
        className="w-full h-full absolute inset-0 -translate-x-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0"
      >
        <path
          d="M2.5 8H13M13 8L8.5 3.5M13 8L8.5 12.5"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="square"
        />
      </svg>
    </span>
  )
}

/**
 * Editorial scroll-linked parallax image frame with gentle scale breathing on hover.
 */
interface ParallaxImageProps {
  src: string
  alt: string
  className?: string
  imgClassName?: string
}

export function ParallaxImage({
  src,
  alt,
  className = '',
  imgClassName = '',
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], ['-5%', '5%'])

  return (
    <div
      ref={ref}
      data-cursor="view"
      className={`group relative overflow-hidden ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        style={{ y, scale: 1.1 }}
        className={`w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.13] ${imgClassName}`}
      />
    </div>
  )
}

/**
 * Smooth animated number display (interpolates numeric transitions smoothly).
 */
export function AnimatedNumber({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
}: {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
}) {
  const [display, setDisplay] = useState(value)
  const prevRef = useRef(value)

  useEffect(() => {
    const start = prevRef.current
    const diff = value - start
    if (Math.abs(diff) < 0.001) return

    const duration = 380
    const startTime = performance.now()
    let raf = 0

    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setDisplay(start + diff * eased)
      if (t < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        prevRef.current = value
      }
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [value])

  const formatted =
    decimals > 0
      ? display.toFixed(decimals)
      : Math.round(display).toLocaleString()

  return (
    <span>
      {prefix}
      {formatted}
      {suffix}
    </span>
  )
}

/**
 * Safe masked editorial headline reveal on scroll.
 */
export function RevealMask({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '34%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{
          duration: 0.72,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  )
}
