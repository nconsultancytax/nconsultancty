import { services, type Service } from '@data/services'
import { faqs } from '@data/faqs'
import { contact, serviceArea, SITE_URL } from '@data/contact'

// Plain-Markdown renderings of site content for AI agents.
// Built from the same data/files the HTML pages use, so they never drift.

const rawGuides = import.meta.glob('../pages/guides/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>

export interface Guide {
  slug: string
  title: string
  description: string
  updated: string
  body: string
}

function field(front: string, key: string): string {
  const m = front.match(new RegExp(`^${key}:\\s*"?(.*?)"?\\s*$`, 'm'))
  return m ? m[1] : ''
}

export const guides: Guide[] = Object.entries(rawGuides)
  .map(([path, raw]) => {
    const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
    const front = m ? m[1] : ''
    const body = (m ? m[2] : raw).trim()
    return {
      slug: path.split('/').pop()!.replace(/\.md$/, ''),
      title: field(front, 'title'),
      description: field(front, 'description'),
      updated: field(front, 'updated') || field(front, 'published'),
      body,
    }
  })
  .sort((a, b) => a.slug.localeCompare(b.slug))

export function guideMarkdown(g: Guide): string {
  return `# ${g.title}

> ${g.description}

Source: ${SITE_URL}/guides/${g.slug}/ · Last updated: ${g.updated}
Publisher: N Accounts & Tax Consultancy, ${serviceArea.city} · ${contact.phone} · ${contact.email}

${g.body}
`
}

export function serviceMarkdown(s: Service): string {
  return `# ${s.name}

> ${s.shortDesc}

Source: ${SITE_URL}/services/${s.slug}/
Provider: N Accounts & Tax Consultancy, ${serviceArea.city}, ${serviceArea.state} (in person and online across India)

${s.fullDesc}

## What is included

${s.inclusions.map((i) => `- ${i}`).join('\n')}

## Contact

${contact.phone} (call or WhatsApp) · ${contact.email}
${contact.address}
`
}

export function faqMarkdown(): string {
  return faqs.map((f) => `### ${f.question}\n\n${f.answer}`).join('\n\n')
}

export function fullSiteMarkdown(): string {
  return `# N Accounts & Tax Consultancy — full content

> Tax and accounting consultancy in ${serviceArea.city}, ${serviceArea.district}, ${serviceArea.state}. Serves clients in person and online across India.

Website: ${SITE_URL}
Phone / WhatsApp: ${contact.phone}
Email: ${contact.email}
Address: ${contact.address}
Hours: ${contact.officeHours.weekdays}; ${contact.officeHours.weekend}

---

# Services

${services.map((s) => serviceMarkdown(s).replace(/^# /, '## ').replace(/^## What/m, '### What').replace(/^## Contact[\s\S]*$/m, '')).join('\n---\n\n')}
---

# Frequently asked questions

${faqMarkdown()}

---

# Guides

${guides.map((g) => guideMarkdown(g).replace(/^# /, '## ')).join('\n---\n\n')}
`
}
