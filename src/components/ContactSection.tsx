import { useState, useEffect } from 'react'
import { Copy, Check } from 'lucide-react'
import { COMPANY } from '../data/company'
import { MagneticButton, KineticRightArrow, RevealMask } from './MotionPrimitives'
import { submitLead } from '../utils/submitLead'

interface ContactSectionProps {
  prefillService: string
  prefillSummary: string
}

export function ContactSection({ prefillService, prefillSummary }: ContactSectionProps) {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [service, setService] = useState(prefillService || 'Heat Pump Installation')
  const [message, setMessage] = useState(prefillSummary || '')
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [copiedPhone, setCopiedPhone] = useState(false)

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY.phoneDisplay)
      setCopiedPhone(true)
      setTimeout(() => setCopiedPhone(false), 2000)
    } catch {
      // Fallback ignored if clipboard blocked
    }
  }

  useEffect(() => {
    if (prefillService) setService(prefillService)
  }, [prefillService])

  useEffect(() => {
    if (prefillSummary) setMessage(prefillSummary)
  }, [prefillSummary])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitting(true)
    setErrorMsg(null)

    const formData = new FormData(e.currentTarget)
    const botField = String(formData.get('bot-field') || '')

    const result = await submitLead({
      formName: 'contact-estimate',
      subject: `New Free Estimate: ${service} (${firstName} ${lastName})`,
      name: `${firstName} ${lastName}`.trim(),
      firstName,
      lastName,
      phone,
      email,
      service,
      message,
      botField,
    })

    setSubmitting(false)
    if (result.ok) {
      setSubmitted(true)
    } else {
      setErrorMsg(result.error || 'Could not send right now. Please call (206) 510-5497.')
    }
  }

  const inputClass =
    'w-full bg-transparent border-b border-white/20 py-3.5 text-[15px] text-[#f3f1ec] placeholder:text-[#5c5a55] focus:outline-none focus:border-[var(--accent)] transition-colors duration-300'

  return (
    <section id="contact" className="chapter-section bg-[#0a0b0d] text-[#f3f1ec] py-24 sm:py-32">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left Editorial Contact Header */}
          <div className="lg:col-span-5 space-y-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8d8a84]">
              08 / Contact Us
            </span>

            <RevealMask>
              <h2 className="text-4xl sm:text-5xl font-normal tracking-[-0.03em] leading-[1.05] text-[#f3f1ec]">
                Ready to Breathe{' '}
                <span className="font-serif italic text-[#c8c4bc]">Easy Again?</span>
              </h2>
            </RevealMask>

            <p className="text-[15px] text-[#9b9891] leading-[1.75] font-light max-w-md">
              Schedule an appointment online or give us a call to discuss your HVAC needs. Free
              estimates across Maple Valley, King County, and Pierce County.
            </p>

            <div className="pt-6 border-t border-white/[0.09] space-y-5">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7c7a74]">
                  Direct Line
                </div>
                <div className="flex items-center gap-4 mt-1">
                  <a
                    href={COMPANY.phoneHref}
                    className="inline-block font-mono text-2xl text-[#f3f1ec] hover:text-[var(--accent-light)] transition-colors"
                  >
                    {COMPANY.phoneDisplay}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    className="cursor-pointer inline-flex items-center gap-1.5 px-2.5 py-1 border border-white/15 hover:border-[var(--accent)] font-mono text-[10px] uppercase tracking-[0.12em] text-[#b3aba2] hover:text-[#f3f1ec] transition-colors"
                    aria-label="Copy phone number"
                  >
                    {copiedPhone ? (
                      <>
                        <Check className="w-3 h-3 text-[var(--accent-light)]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-2">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7c7a74]">
                    Office Address
                  </div>
                  <div className="text-xs text-[#c8c4bc] mt-1 leading-relaxed">
                    {COMPANY.addressLine1}
                    <br />
                    {COMPANY.addressLine2}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7c7a74]">
                    Operating Hours
                  </div>
                  <div className="text-xs text-[#c8c4bc] mt-1 leading-relaxed">
                    {COMPANY.hours}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Minimal Architectural Form */}
          <div className="lg:col-span-7 border-t border-white/[0.1] pt-10 lg:border-t-0 lg:pt-0">
            {submitted ? (
              <div className="border border-white/15 p-10 sm:p-14 space-y-6">
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent-light)]">
                  Appointment Request Received
                </div>
                <h3 className="text-3xl font-normal tracking-[-0.02em] text-[#f3f1ec]">
                  Thank you, {firstName || 'neighbor'}.
                </h3>
                <p className="text-[15px] text-[#9b9891] leading-relaxed max-w-md font-light">
                  Our Maple Valley team has received your inquiry regarding{' '}
                  <span className="text-[#f3f1ec]">{service}</span> and will follow up promptly to
                  confirm your appointment.
                </p>
                <div className="pt-4 flex flex-wrap items-center gap-5">
                  <a
                    href={COMPANY.phoneHref}
                    className="font-mono text-xs uppercase tracking-[0.12em] text-[#f3f1ec] border-b border-white/40 pb-1 hover:text-[var(--accent-light)] hover:border-[var(--accent-light)] transition-colors"
                  >
                    Need immediate help? Call {COMPANY.phoneDisplay}
                  </a>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="cursor-pointer font-mono text-xs uppercase tracking-[0.12em] text-[#8d8a84] hover:text-white transition-colors"
                  >
                    Send Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form
                name="contact-estimate"
                method="POST"
                onSubmit={handleSubmit}
                className="space-y-8"
              >
                <input type="hidden" name="form-name" value="contact-estimate" />
                <input
                  type="hidden"
                  name="subject"
                  value="New Free Estimate Inquiry - Truetemp Heating LLC"
                />
                <p className="hidden">
                  <label>
                    Do not fill this out: <input name="bot-field" />
                  </label>
                </p>

                <div className="grid sm:grid-cols-2 gap-8">
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#8d8a84] mb-1">
                      First Name *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Alex"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#8d8a84] mb-1">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      required
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Morgan"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-8">
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#8d8a84] mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(206) 555-0192"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#8d8a84] mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@example.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#8d8a84] mb-1">
                    Service Needed
                  </label>
                  <select
                    name="service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full bg-[#0a0b0d] border-b border-white/20 py-3.5 text-[15px] text-[#f3f1ec] focus:outline-none focus:border-[var(--accent)] transition-colors"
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
                  <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#8d8a84] mb-1">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="City, approximate square footage, current heating/cooling system, or preferred day..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {errorMsg && (
                  <p className="text-xs font-mono text-red-400 border-l-2 border-red-400 pl-3">
                    {errorMsg}
                  </p>
                )}

                <div className="pt-2">
                  <MagneticButton
                    type="submit"
                    variant="light"
                    className="w-full sm:w-auto px-9 py-4 text-[12px] font-medium uppercase tracking-[0.14em]"
                  >
                    <span>{submitting ? 'Sending...' : 'Request Free Estimate'}</span>
                    <KineticRightArrow className="w-4 h-4" />
                  </MagneticButton>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
