/**
 * Podaci o lokalu. VERIFIKOVANO = Instagram @flatburger.bg (bio, objave) ili Wolt stranica (novembar 2026).
 * Polja sa TODO treba potvrditi sa vlasnikom pre objave.
 */
const q = "Flat Burger, Dečanska 4, Beograd";

export const business = {
  name: "Flat Burger",
  tagline: "Smash burgeri u centru Beograda",
  slogan: "Everything is flat.", // VERIFIKOVANO (Instagram objava)

  // VERIFIKOVANO (bio)
  street: "Dečanska 4",
  postalCode: "11000",
  city: "Beograd",
  country: "RS",

  // VERIFIKOVANO (Wolt: kontakt restorana)
  phone: { display: "066 / 941-2217", href: "tel:+381669412217", e164: "+381669412217" },

  // VERIFIKOVANO (bio): "PON–PET 12:00–23:00, SUB–NED 15:00–23:00"
  hours: [
    { label: "Pon – pet", open: "12:00", close: "23:00" },
    { label: "Sub – ned", open: "15:00", close: "23:00" },
  ],
  hoursSchema: ["Mo-Fr 12:00-23:00", "Sa-Su 15:00-23:00"],

  instagram: { handle: "@flatburger.bg", url: "https://www.instagram.com/flatburger.bg/" },
  wolt: { url: "https://wolt.com/sr/srb/belgrade/restaurant/flat-burger11" },

  maps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`,
  embed: `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=16&output=embed`,

  // TODO: upisati pravi domen pre objave (koristi se za SEO i Open Graph).
  siteUrl: "https://flatburger.vercel.app",
} as const;
