import type { APIRoute } from 'astro'
import { services } from '@data/services'
import { contact, serviceArea, SITE_URL } from '@data/contact'

// /llms.txt — a Markdown index of the site for AI tools (https://llmstxt.org).
// Service and guide links point to Markdown versions (.md); the HTML pages sit at the same path with a trailing slash.
// Generated at build time from the same data the pages use, so it never drifts.

const guideFiles = import.meta.glob('./guides/*.md', { eager: true }) as Record<
  string,
  { frontmatter: { title: string; description?: string } }
>

const guides = Object.entries(guideFiles).map(([path, mod]) => {
  const slug = path.replace('./guides/', '').replace('.md', '')
  return `- [${mod.frontmatter.title}](${SITE_URL}/guides/${slug}.md): ${mod.frontmatter.description ?? ''}`.trimEnd()
})

const serviceLines = services.map(
  (s) => `- [${s.name}](${SITE_URL}/services/${s.slug}.md): ${s.shortDesc}`
)

const body = `# N Accounts & Tax Consultancy

> Tax and accounting consultancy in ${serviceArea.city}, ${serviceArea.district}, ${serviceArea.state}. GST registration and filing, income tax returns, TDS/TCS, accounting, and business registration — in person and online across India.

Contact: ${contact.phone} (call or WhatsApp) · ${contact.email}
Address: ${contact.address}
Hours: ${contact.officeHours.weekdays}; ${contact.officeHours.weekend}

## Services

${serviceLines.join('\n')}

## Guides

${guides.join('\n')}

## Optional

- [Full site content in one file](${SITE_URL}/llms-full.txt): Services, FAQ and all guides as Markdown

## Other pages

- [About us](${SITE_URL}/about-us/): Who we are and how we work
- [FAQ](${SITE_URL}/faq/): Common questions on GST, ITR and registrations
- [Contact](${SITE_URL}/contact/): Phone, WhatsApp, email, map and enquiry form
- [Privacy policy](${SITE_URL}/privacy-policy/)
- [Terms of use](${SITE_URL}/terms-of-use/)
- [Disclaimer](${SITE_URL}/disclaimer/)
`

export const GET: APIRoute = () =>
  new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
