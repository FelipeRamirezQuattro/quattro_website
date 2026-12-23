// Single source for public contact details.
// Sources (checked 2026-11-23): https://1826pfs.com (Paige Financial Services)
// and https://quattroapps.com (Quattro software line).

export const pfs = {
  name: "Paige Financial Services",
  site: "https://1826pfs.com",
  email: "contact@1826pfs.com",
  phones: [
    { label: "Odessa office", display: "(877) 785-1826", tel: "+18777851826" },
    { label: "Andrews office", display: "(432) 523-7878", tel: "+14325237878" },
    { label: "Central TX", display: "(877) 229-3829", tel: "+18772293829" },
  ],
  addresses: [
    {
      label: "Odessa",
      street: "2817 John Ben Shepperd Parkway C-102",
      city: "Odessa",
      region: "TX",
      postalCode: "79762",
    },
    {
      label: "Andrews",
      street: "705 W Broadway",
      city: "Andrews",
      region: "TX",
      postalCode: "79714",
    },
  ],
  linkedin: "https://www.linkedin.com/company/paige-financial-services/",
  // Account taken from the Instagram link on 1826pfs.com
  instagram: "https://www.instagram.com/tax_help_pfs/",
};

export const quattro = {
  name: "Quattro Software",
  phone: { label: "Software & technical", display: "(432) 363-4009", tel: "+14323634009" },
  email: "info@quattroapps.com",
  support: "https://support.quattroapps.app/",
  facebook: "https://www.facebook.com/quattroapps",
  youtube: "https://www.youtube.com/@QuattroSoftware",
  linkedin: "https://www.linkedin.com/company/quattro-apps/",
};

// Primary number shown in the top bar, footer header and chatbot fallback.
export const primaryPhone = pfs.phones[0];

export const mapsUrl = (a: (typeof pfs.addresses)[number]) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${a.street}, ${a.city}, ${a.region} ${a.postalCode}`,
  )}`;
