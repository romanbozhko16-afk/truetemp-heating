import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { COMPANY } from '../data/company'
import { MagneticButton, KineticRightArrow } from './MotionPrimitives'
import { submitLead } from '../utils/submitLead'

interface EstimateModalProps {
  open: boolean
  onClose: () => void
  initialService: string
  initialSummary: string
}

export function EstimateModal({
  open,
  onClose,
  initialService,
  initialSummary,
}: EstimateModalProps) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [service, setService] = useState(initialService || 'Heat Pump Installation')
  const [notes, setNotes] = useState(initialSummary || '')
  const [done, setDone] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  useEffect(() => {
    if (open) {
      setDone(false)
      setErrorMsg(null)
      if (initialService) setService(initialService)
      if (initialSummary) setNotes(initialSummary)
    }
  }, [open, initialService, initialSummary])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const fieldClass =
    'w-full bg-transparent border-b border-[#cbc5ba] py-3 text-[15px] text-[#111214] placeholder:text-[#9a948a] focus:outline-none focus:border-[var(--accent)] transition-colors'

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg bg-[#f3f1ec] text-[#111214] p-8 sm:p-11 shadow-[0_30px_90px_rgba(0,0,0,0.6)]"
          >
            <button
              onClick={onClose}
              className="cursor-pointer absolute top-6 right-6 p-2 text-[#6d6a63] hover:text-[#111214] hover:rotate-90 transition-all duration-300"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>

            {done ? (
              <div className="py-6 space-y-5">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-text-dark)]">
                  Estimate Scheduled
                </div>
                <h3 className="text-3xl font-normal tracking-[-0.02em] text-[#111214]">
                  Thank you, {name}.
                </h3>
                <p className="text-sm text-[#55524c] leading-relaxed font-light">
                  Truetemp Heating LLC will contact you promptly to arrange your free on-site
                  estimate for <strong className="font-medium text-[#111214]">{service}</strong>.
                </p>
                <button
                  onClick={onClose}
                  className="cursor-pointer px-7 py-3.5 bg-[#111214] hover:bg-[var(--accent)] text-[#f3f1ec] text-xs font-medium uppercase tracking-[0.12em] transition-colors"
                >
                  Return to Site
                </button>
              </div>
            ) : (
              <form
                name="quick-estimate"
                method="POST"
                onSubmit={async (e) => {
                  e.preventDefault()
                  setSubmitting(true)
                  setErrorMsg(null)
                  const formData = new FormData(e.currentTarget)
                  const botField = String(formData.get('bot-field') || '')

                  const result = await submitLead({
                    formName: 'quick-estimate',
                    subject: `New Quick Estimate: ${service} (${name})`,
                    name,
                    phone,
                    service,
                    message: notes,
                    botField,
                  })

                  setSubmitting(false)
                  if (result.ok) {
                    setDone(true)
                  } else {
                    setErrorMsg(result.error || 'Could not send right now. Please call (206) 510-5497.')
                  }
                }}
                className="space-y-6"
              >
                <input type="hidden" name="form-name" value="quick-estimate" />
                <input
                  type="hidden"
                  name="subject"
                  value="New Quick Appointment Request - Truetemp Heating LLC"
                />
                <p className="hidden">
                  <label>
                    Do not fill this out: <input name="bot-field" />
                  </label>
                </p>

                <div className="pr-8 flex items-center gap-4">
                  <img
                    src="/images/logo-mark.png"
                    alt="Truetemp Heating LLC"
                    className="h-11 w-auto object-contain shrink-0"
                  />
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#757068]">
                      Free On-Site Estimate
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-normal tracking-[-0.025em] text-[#111214] mt-0.5">
                      Create Your <span className="font-serif italic">Appointment.</span>
                    </h3>
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#757068]">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#757068]">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(206) 555-0192"
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#757068]">
                    Service
                  </label>
                  <select
                    name="service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full bg-[#f3f1ec] border-b border-[#cbc5ba] py-3 text-[15px] text-[#111214] focus:outline-none focus:border-[var(--accent)]"
                  >
                    <option value="Heat Pump Installation">Heat Pump Installation</option>
                    <option value="Air Conditioning">Air Conditioning</option>
                    <option value="Ductwork & Indoor Air Quality">
                      Ductwork &amp; Indoor Air Quality
                    </option>
                    <option value="Diagnostics & Repair">Diagnostics &amp; Repair</option>
                    <option value="Preventative Maintenance">Preventative Maintenance</option>
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#757068]">
                    Project Notes
                  </label>
                  <textarea
                    name="notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="City, square footage, or preferred callback window..."
                    className={`${fieldClass} resize-none`}
                  />
                </div>

                {errorMsg && (
                  <p className="text-xs font-mono text-red-700 border-l-2 border-red-600 pl-3">
                    {errorMsg}
                  </p>
                )}

                <div className="w-full">
                  <MagneticButton
                    type="submit"
                    variant="dark"
                    className="w-full py-4 px-6 text-xs font-medium uppercase tracking-[0.14em] justify-between"
                  >
                    <span>{submitting ? 'Sending...' : 'Confirm Request'}</span>
                    <KineticRightArrow className="w-4 h-4" />
                  </MagneticButton>
                </div>

                <div className="text-center">
                  <a
                    href={COMPANY.phoneHref}
                    className="font-mono text-[11px] text-[#6d6a63] hover:text-[#111214] transition-colors"
                  >
                    Direct Line: {COMPANY.phoneDisplay}
                  </a>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
