const CANONICAL_SITE_URL = "https://www.vapeshopinlucknow.com";

function resolveSiteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return CANONICAL_SITE_URL;

  const normalized = raw.replace(/\/+$/, "");
  if (
    normalized === "https://vapeshopinlucknow.com" ||
    normalized === "http://vapeshopinlucknow.com" ||
    normalized === "http://www.vapeshopinlucknow.com"
  ) {
    return CANONICAL_SITE_URL;
  }

  return normalized;
}

export const SITE_URL = resolveSiteUrl();
export const SITE_DOMAIN = "vapeshopinlucknow.com";
export const SITE_NAME = "Vape Shop Lucknow";
export const SITE_TAGLINE = "100% Authentic Vapes, Pods & 30–45 Min Express Delivery";
export const WHATSAPP_NUMBER = "918816838978";
export const WHATSAPP_E164 = "+91-8816838978";
export const DISPLAY_PHONE = "+91 88168 38978";

export const EMBED_SITE_SLUG = "vape-shop-lucknow-najir";
export const EMBED_SCRIPT_URL =
  "https://analog-mediumvioletred-starling-21.hostingersite.com/embed.js";
export const SITE_NUMBER_API_URL =
  "https://analog-mediumvioletred-starling-21.hostingersite.com/api/public/sites/vape-shop-lucknow-najir";

export const DEFAULT_CONTACT = {
  phone: DISPLAY_PHONE,
  tel: "+918816838978",
  whatsapp: DISPLAY_PHONE,
  whatsappDigits: WHATSAPP_NUMBER,
};

export function normalizeSiteContact(data) {
  if (!data || typeof data !== "object") return DEFAULT_CONTACT;
  const phone = data.phone || DEFAULT_CONTACT.phone;
  const tel =
    data.tel || phone.replace(/[^\d+]/g, "") || DEFAULT_CONTACT.tel;
  const whatsapp = data.whatsapp || phone || DEFAULT_CONTACT.whatsapp;
  const whatsappDigits =
    data.whatsappDigits ||
    whatsapp.replace(/\D/g, "") ||
    DEFAULT_CONTACT.whatsappDigits;

  return {
    phone,
    tel,
    whatsapp,
    whatsappDigits,
  };
}

export function buildWhatsAppUrl(whatsappDigits, text) {
  const digits = whatsappDigits || DEFAULT_CONTACT.whatsappDigits;
  return `https://wa.me/${digits}${
    text ? `?text=${encodeURIComponent(text)}` : ""
  }`;
}

export function absoluteUrl(path = "/") {
  if (!path || path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
