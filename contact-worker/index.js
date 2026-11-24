const RECIPIENTS = ['brad@bradmines.com', 'fixairheatandcool@gmail.com']
const FROM = 'FixAIR Website <forms@bradmines.com>'
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const ALLOWED_ORIGINS = new Set([
  'https://www.fixairheatandcool.ca',
  'https://fixairheatandcool.ca',
  'http://localhost:5173',
  'http://localhost:3000',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:3000',
])

function isAllowedOrigin(origin) {
  if (!origin) return false
  if (ALLOWED_ORIGINS.has(origin)) return true
  try {
    const u = new URL(origin)
    if (u.protocol === 'https:' && u.hostname.endsWith('.up.railway.app')) return true
  } catch {
    return false
  }
  return false
}

function corsHeaders(origin) {
  const headers = {
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Accept',
    'Access-Control-Max-Age': '86400',
    'Cache-Control': 'no-store',
    Vary: 'Origin',
  }
  if (origin && isAllowedOrigin(origin)) {
    headers['Access-Control-Allow-Origin'] = origin
  }
  return headers
}

function json(body, status, origin) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...corsHeaders(origin) },
  })
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[c])
}

function honeypotFilled(data) {
  const values = [data.company, data.website, data.botcheck, data._gotcha]
  return values.some((v) => (typeof v === 'string' ? v.trim() !== '' : Boolean(v)))
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || ''

    if (request.method === 'OPTIONS') {
      if (!isAllowedOrigin(origin)) return new Response(null, { status: 403 })
      return new Response(null, { status: 204, headers: corsHeaders(origin) })
    }

    if (request.method !== 'POST') {
      return json({ error: 'Method not allowed' }, 405, origin)
    }

    if (origin && !isAllowedOrigin(origin)) {
      return json({ error: 'Forbidden' }, 403, origin)
    }

    if (!env.RESEND_API_KEY) {
      return json({ error: 'Not configured' }, 500, origin)
    }

    const length = Number(request.headers.get('Content-Length') || '0')
    if (length > 20000) {
      return json({ error: 'Payload too large' }, 413, origin)
    }

    let data
    try {
      data = await request.json()
    } catch {
      return json({ error: 'Invalid JSON' }, 400, origin)
    }
    if (!data || typeof data !== 'object') {
      return json({ error: 'Invalid JSON' }, 400, origin)
    }

    if (honeypotFilled(data)) {
      return json({ ok: true }, 200, origin)
    }

    const name = String(data.name || '').trim()
    const phone = String(data.phone || '').trim()
    const email = String(data.email || '').trim()
    const service = String(data.service || '').trim()
    const message = String(data.message || '').trim()
    const preferredContact = String(data.preferredContact || '').trim()

    if (!name || name.length > 200) {
      return json({ error: 'Please enter your name.' }, 400, origin)
    }
    if (email && !EMAIL_RE.test(email)) {
      return json({ error: 'Please enter a valid email address.' }, 400, origin)
    }
    if (!phone && !email) {
      return json({ error: 'Please enter a phone number or email address.' }, 400, origin)
    }
    if (phone.length > 80 || email.length > 200 || service.length > 200 || message.length > 5000) {
      return json({ error: 'Please shorten your message and try again.' }, 400, origin)
    }

    const subject = String(data._subject || `New website lead from ${name}`).slice(0, 200)
    const fields = [
      ['Name', name],
      ['Preferred contact', preferredContact || '-'],
      ['Phone', phone || '-'],
      ['Email', email || '-'],
      ['Service', service || '-'],
      ['Message', message || '-'],
    ]
    const text = ['New lead from the FixAIR website.', '', ...fields.map(([k, v]) => `${k}: ${v}`)].join('\n')
    const html = `<h2 style="font-family:sans-serif">New lead from the FixAIR website</h2>
<table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">
${fields.map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;vertical-align:top;color:#555"><strong>${escapeHtml(k)}</strong></td><td style="padding:6px 0;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`).join('')}
</table>`

    const payload = { from: FROM, to: RECIPIENTS, subject, text, html }
    if (email) payload.reply_to = email

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `fixair-lead/${crypto.randomUUID()}`,
      },
      body: JSON.stringify(payload),
    })

    if (!res.ok) {
      return json({ error: 'Submission failed' }, 502, origin)
    }
    return json({ ok: true }, 200, origin)
  },
}
