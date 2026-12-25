// Single source for business identity (NAP). Owner-confirmed 25 Dec 2026 unless noted.
export const site = {
  name: 'Amar Medical Agency',
  nameHi: 'अमर मेडिकल एजेंसी',
  town: 'Barhalganj',
  townHi: 'बड़हलगंज',
  phone: {
    e164: '+918887527372',
    display: '88875\u00a027372', // nbsp keeps the number on one line
    whatsapp: true, // owner: "Work for both, call and WhatsApp"
    confirmedOn: '2026-12-25',
  },
  address: {
    line: 'College Tiraha, College Road',
    lineHi: 'कॉलेज तिराहा, कॉलेज रोड',
    locality: 'Barhalganj, Gorakhpur',
    localityHi: 'बड़हलगंज, गोरखपुर',
    region: 'Uttar Pradesh',
    pin: '273402',
  },
  /** Business (pharmacy) hours. Different from any doctor's OPD hours. */
  storeHours: null as string | null, // TODO: owner to supply
} as const;

export const telHref = `tel:${site.phone.e164}`;
export const waHref = `https://wa.me/${site.phone.e164.replace('+', '')}`;

/** Google Maps search link from a full address. Not a verified pin. */
export const mapsSearch = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
