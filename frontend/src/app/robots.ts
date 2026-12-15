import type { MetadataRoute } from "next";
import { SITE_URL } from "../lib/seo";

/**
 * Nota SEO: /admin no se bloquea aún en robots.txt de forma intencional porque
 * ya estaba indexada en Google. Si robots.txt impide el rastreo, Googlebot no
 * puede volver a leer la directiva `noindex` (meta robots + X-Robots-Tag) para
 * retirarla del índice. Una vez desindexada, puede añadirse '/admin' aquí si se desea.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
