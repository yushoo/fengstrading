// Titles and descriptions for Google results and shared links, one per page.
export const SITE_URL = 'https://b2bead.com'

export const PAGES = {
  '/': {
    title: "Feng's Trading | Bead & Gemstone Store in Houston, TX",
    description: 'Family-run bead and gemstone importer and wholesaler in Houston since 2000, open to the public. Gemstone strands, pearls, jade, crystals and jewelry findings.',
  },
  '/about': {
    title: "About Our Family Business | Feng's Trading, Houston",
    description: "Meet the family behind Feng's Trading, a Houston bead and gemstone store serving hobbyists, jewelry makers and wholesale buyers since 2000.",
  },
  '/gallery': {
    title: "Gemstone Beads, Pearls & Jade Gallery | Feng's Trading",
    description: "Browse gemstone strands, pearls, jade, opal, turquoise, bracelets and charms carried at Feng's Trading in Houston, TX.",
  },
  '/shop': {
    title: "Gemstone Bracelets | Feng's Trading, Houston",
    description: "Gemstone bracelets from Feng's Trading in Houston, including amethyst, jade, tiger eye, amazonite and more.",
  },
  '/news': {
    title: "Gem Shows & News | Feng's Trading, Houston",
    description: "See where to find Feng's Trading at gem and bead shows, plus new shipments and store updates.",
  },
  '/contact': {
    title: "Contact, Hours & Location | Feng's Trading, Houston",
    description: "Visit Feng's Trading at 6610 Harwin Dr. #118, Houston, TX 77036. Open Mon–Fri 10am–5pm and Sat 11am–5pm. Call (713) 339-9632.",
  },
  '/builder': {
    title: "The Website Guy | Feng's Trading",
    description: "About the person who runs the Feng's Trading website.",
  },
}

// Store details in the format Google reads (schema.org). Update the hours here
// and on the Contact and Home pages together.
export const STORE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Store',
  name: "Feng's Trading",
  description: PAGES['/'].description,
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/share-preview.jpg`,
  logo: `${SITE_URL}/fengs_trading_logo.jpg`,
  telephone: '+1-713-339-9632',
  email: 'info@b2bead.com',
  foundingDate: '2000',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '6610 Harwin Dr. #118',
    addressLocality: 'Houston',
    addressRegion: 'TX',
    postalCode: '77036',
    addressCountry: 'US',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '10:00',
      closes: '17:00',
    },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '11:00', closes: '17:00' },
  ],
  sameAs: ['https://www.tiktok.com/@fengs.trading', 'https://www.facebook.com/fengs.trading'],
}
