export const site = {
  name: "HF Architects",
  /** Public origin. Set NEXT_PUBLIC_SITE_URL when you move to a custom domain. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://hf-architects-site.web.app").replace(/\/$/, ""),
  ogImage: "/images/hero/bg-three.webp",
  locale: "en_US",
  addressParts: {
    street: "Fahed AlSalem St., Panasonic Tower, 4th Floor",
    area: "Qibla",
    city: "Kuwait City",
    country: "KW",
  },
  description:
    "HF Architects is a multidisciplinary design practice in Kuwait offering architectural, interior, landscape and graphic design services.",
  email: "info@hfarchitects.com",
  phone: "+965 2224 8711",
  address: "Kuwait, Qibla, Fahed AlSalem St., Panasonic Tower, 4th Floor",
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact Us", href: "/contact" },
];

/** Header uses Tabler icons, footer uses Font Awesome brands. */
export const headerSocial = [
  { label: "facebook", href: "#", icon: "fa-facebook" },
  { label: "instagram", href: "#", icon: "fa-instagram" },
  { label: "linkedin", href: "#", icon: "fa-linkedin" },
];

export const footerSocial = [
  { label: "facebook", href: "#", icon: "fa-facebook" },
  { label: "instagram", href: "#", icon: "fa-instagram" },
  { label: "linkedin", href: "#", icon: "fa-linkedin" },
];

export const mobileSocial = [
  { label: "Facebook", href: "#", icon: "fa-facebook" },
  { label: "Instagram", href: "#", icon: "fa-instagram" },
  { label: "LinkedIn", href: "#", icon: "fa-linkedin" },
];
