/**
 * Single source of truth for company and contact details.
 * Change a value here and it updates everywhere on the website.
 */
export const siteConfig = {
  name: "Fynux",
  tagline: "Mobile & full-stack software engineering",
  description:
    "Fynux designs and builds production-grade mobile apps, web platforms and backend systems for businesses worldwide.",

  email: "fynux.bussiness@gmail.com",
  phone: {
    /** Used in tel: links (no spaces) */
    value: "+94769214278",
    /** Shown to visitors */
    display: "+94 76 921 4278",
  },
  whatsappUrl: "https://wa.me/94769214278",
  location: "Remote — serving clients worldwide",
  responseTime: "We usually reply within 1 business day",

  /** Add a URL to show the icon in the footer. Empty values are hidden. */
  social: {
    facebook: "",
    instagram: "",
    linkedin: "",
  },
} as const;

export const mailtoUrl = `mailto:${siteConfig.email}`;
export const telUrl = `tel:${siteConfig.phone.value}`;
