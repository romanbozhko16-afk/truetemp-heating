export const WEB3FORMS_ACCESS_KEY = '36ff027f-d9f6-4016-82bf-2a4fb5160d24'

export interface LeadPayload {
  formName: 'contact-estimate' | 'quick-estimate'
  subject: string
  name: string
  firstName?: string
  lastName?: string
  phone: string
  email?: string
  service: string
  message: string
  botField?: string
}

export async function submitLead(payload: LeadPayload): Promise<{ ok: boolean; error?: string }> {
  // Honeypot guard
  if (payload.botField) {
    return { ok: true }
  }

  // 1. Primary delivery: Web3Forms -> Owner's Email Inbox (Free, instant)
  const web3Body: Record<string, string | boolean> = {
    access_key: WEB3FORMS_ACCESS_KEY,
    from_name: 'Truetemp Heating LLC Website',
    subject: payload.subject,
    Name: payload.name,
    Phone: payload.phone,
    Service: payload.service,
    Details: payload.message || 'No additional notes provided.',
    Source: payload.formName === 'contact-estimate' ? 'Contact Section Form' : 'Quick Estimate Modal',
    botcheck: false,
  }

  if (payload.email) {
    web3Body.Email = payload.email
    web3Body.replyto = payload.email
  }

  const web3Promise = fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(web3Body),
  }).then(async (res) => {
    const json = await res.json().catch(() => ({}))
    return res.ok && json.success !== false
      ? { ok: true }
      : { ok: false, error: json.message || 'Unable to deliver email right now.' }
  })

  // 2. Secondary backup: Netlify Forms archive (best-effort, non-blocking)
  const netlifyParams = new URLSearchParams()
  netlifyParams.append('form-name', payload.formName)
  netlifyParams.append('subject', payload.subject)
  netlifyParams.append('bot-field', '')
  if (payload.formName === 'contact-estimate') {
    netlifyParams.append('firstName', payload.firstName || payload.name)
    netlifyParams.append('lastName', payload.lastName || '')
    netlifyParams.append('phone', payload.phone)
    netlifyParams.append('email', payload.email || '')
    netlifyParams.append('service', payload.service)
    netlifyParams.append('message', payload.message)
  } else {
    netlifyParams.append('name', payload.name)
    netlifyParams.append('phone', payload.phone)
    netlifyParams.append('service', payload.service)
    netlifyParams.append('notes', payload.message)
  }

  const netlifyPromise = fetch('/__forms.html', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: netlifyParams.toString(),
  }).catch(() => null)

  try {
    const [web3Result] = await Promise.all([web3Promise, netlifyPromise])
    return web3Result
  } catch {
    return {
      ok: false,
      error: 'Connection error. Please try again or call (206) 510-5497 directly.',
    }
  }
}
