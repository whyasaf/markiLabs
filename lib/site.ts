export const SITE = {
  name: "Marki Labs",
  url: "https://markilabs.com",
  email: "hello@markilabs.com",
  whatsapp: "https://wa.me/905367857457",
  whatsappLabel: "+90 536 785 74 57",
  /** Resmî hesaplar: Google'ın markayı tanıması için yapılandırılmış veride (sameAs) de kullanılır */
  social: {
    linkedin: "https://www.linkedin.com/company/markilabs/",
    instagram: "https://www.instagram.com/marki.labs/",
  },
};

/** Üst menü: etiketler sözlükten (nav.<key>), adresler iç adres (localePath ile dile çevrilir) */
export const NAV = [
  { key: "projects", href: "/#isler" },
  { key: "services", href: "/hizmetler" },
  { key: "about", href: "/hakkimizda" },
] as const;

