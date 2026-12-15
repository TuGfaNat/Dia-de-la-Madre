export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://shironekolab3d.runa.laotrared.net"
).replace(/\/$/, "");

export const BRAND_NAME = "Shiro Neko Lab";

export const BRAND_DESCRIPTION =
  "Boutique artesanal de regalos, impresión 3D, cajas personalizadas y detalles únicos desde La Paz, Bolivia. Realizamos envíos seguros a toda Bolivia.";

export const SOCIAL_PROFILES = {
  instagram: {
    url: "https://www.instagram.com/shiro_neko_lab/",
    handle: "@shiro_neko_lab",
    label: "Instagram de Shiro Neko Lab",
  },
  tiktok: {
    url: "https://www.tiktok.com/@shiro.neko.lab",
    handle: "@shiro.neko.lab",
    label: "TikTok de Shiro Neko Lab",
  },
  facebook: {
    url:
      process.env.NEXT_PUBLIC_FACEBOOK_URL ||
      "https://www.facebook.com/profile.php?id=61581319133871",
    handle: "Facebook",
    label: "Facebook de Shiro Neko Lab",
  },
  whatsappGroup: "https://chat.whatsapp.com/BTVNKDqgsFgAiuxTtb8clI",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "59175767332",
  partner: {
    instagram: {
      url: "https://www.instagram.com/tugfanat/",
      handle: "@tugfanat",
      label: "Instagram de TuGfaNat",
    },
    tiktok: {
      url: "https://www.tiktok.com/@tugfanat",
      handle: "@tugfanat",
      label: "TikTok de TuGfaNat",
    },
  },
} as const;

export const BRAND_SAME_AS: string[] = [
  SOCIAL_PROFILES.instagram.url,
  SOCIAL_PROFILES.tiktok.url,
  SOCIAL_PROFILES.facebook.url,
];
