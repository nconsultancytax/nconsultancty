export const contact = {
  phone: '+91 9080896994',
  phoneHref: 'tel:+919080896994',
  whatsappNumber: '919080896994',
  email: 'nconsultancy.tax@gmail.com',
  emailHref: 'mailto:nconsultancy.tax@gmail.com',
  address: 'L-71, PCM Complex, Koottappalli Colony, Thiruchengodu, Namakkal – 637214, Tamil Nadu',
  mapsUrl: 'https://maps.app.goo.gl/sss917rKx2Zc5vqK6',
  mapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3714.5197156167683!2d77.8694359!3d11.3689907!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba9614362551ca3%3A0x4b1f0369d4ba8d98!2sN%20Accounts%2C%20Tax%20%26%20GST%20Consultancy!5e1!3m2!1sen!2sin!4v1772366054453!5m2!1sen!2sin',
  officeHours: {
    weekdays: 'Mon – Sat: 9:00 AM – 6:00 PM',
    weekend: 'Sun: WhatsApp only',
  },
}

/** Single source of truth for the live site URL (no www — www.naccountstax.in does not resolve). */
export const SITE_URL = 'https://naccountstax.in'

/**
 * Google Business Profile rating — keep in sync with the live profile.
 * Shown in the hero, stats strip and reviews section. NOT emitted as
 * structured data (Google ignores self-hosted LocalBusiness ratings).
 */
export const googleRating = {
  value: 4.8,
  count: 100,
}

/** Primary town + nearby areas we genuinely serve in person. Used in titles & schema. */
export const serviceArea = {
  city: 'Tiruchengode',
  district: 'Namakkal',
  state: 'Tamil Nadu',
  nearby: ['Tiruchengode', 'Namakkal', 'Komarapalayam', 'Rasipuram', 'Erode', 'Salem'],
}

/**
 * Social / profile links. Leave a value as '' to hide it.
 * Filled links appear in the footer and in schema `sameAs`,
 * which helps Google connect the website to the business entity.
 */
export const social = {
  instagram: '',
  linkedin: '',
  facebook: '',
  youtube: '',
  founderLinkedin: '',
}
