import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface ChapterDef {
  id: string
  num: string
  label: string
  theme: 'dark' | 'light'
}

const CHAPTERS: ChapterDef[] = [
  { id: 'hero', num: '00', label: '3D Study', theme: 'dark' },
  { id: 'philosophy', num: '01', label: 'Philosophy', theme: 'light' },
  { id: 'services', num: '02', label: 'Services', theme: 'light' },
  { id: 'craft', num: '03', label: 'Craftsmanship', theme: 'dark' },
  { id: 'estimator', num: '04', label: 'Estimator', theme: 'dark' },
  { id: 'process', num: '05', label: 'Process & Area', theme: 'light' },
  { id: 'reviews', num: '07', label: 'Client Reviews', theme: 'dark' },
  { id: 'contact', num: '08', label: 'Contact', theme: 'dark' },
]

export function ChapterRail() {
  const [activeId, setActiveId] = useState<string>('hero')
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  useEffect(() => {
    const elements = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    )
    if (elements.length === 0) return

    const updateActive = () => {
      const midY = window.innerHeight * 0.38
      let current = CHAPTERS[0].id
      for (const el of elements) {
        const rect = el.getBoundingClientRect()
        if (rect.top <= midY) {
          current = el.id
        }
      }
      setActiveId(current)
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [])

  const activeChapter = CHAPTERS.find((c) => c.id === activeId) ?? CHAPTERS[0]
  const onLight = activeChapter.theme === 'light'

  const scrollToChapter = (id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <nav
      aria-label="Page chapters"
      className="fixed right-4 xl:right-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-end gap-3"
    >
      {CHAPTERS.map((chapter) => {
        const isActive = chapter.id === activeId
        const isHovered = chapter.id === hoveredId

        return (
          <button
            key={chapter.id}
            type="button"
            onClick={() => scrollToChapter(chapter.id)}
            onMouseEnter={() => setHoveredId(chapter.id)}
            onMouseLeave={() => setHoveredId(null)}
            className="cursor-pointer group flex items-center gap-3 py-1 pl-4"
            aria-label={`Jump to ${chapter.label}`}
          >
            {/* Floating chapter title on hover with subtle backdrop pill so it never clashes */}
            <motion.span
              initial={false}
              animate={{
                opacity: isHovered ? 1 : 0,
                x: isHovered ? 0 : 8,
              }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className={`font-mono text-[9.5px] uppercase tracking-[0.15em] whitespace-nowrap pointer-events-none px-2.5 py-1 border backdrop-blur-md transition-colors duration-300 ${
                onLight
                  ? 'bg-[#f3f1ec]/92 border-[#cbc5ba] text-[#111214]'
                  : 'bg-[#0a0b0d]/90 border-white/15 text-[#f3f1ec]'
              }`}
            >
              <span className={isActive ? 'text-[var(--accent)]' : 'opacity-55'}>
                {chapter.num}
              </span>{' '}
              / {chapter.label}
            </motion.span>

            {/* Architectural tick indicator */}
            <span
              className={`block h-[2px] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isActive
                  ? 'w-7 bg-[var(--accent)]'
                  : isHovered
                    ? onLight
                      ? 'w-5 bg-[#111214]/70'
                      : 'w-5 bg-white/75'
                    : onLight
                      ? 'w-2.5 bg-[#111214]/25'
                      : 'w-2.5 bg-white/25'
              }`}
            />
          </button>
        )
      })}
    </nav>
  )
}
