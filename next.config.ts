import type { NextConfig } from "next";

// Intestazioni di sicurezza applicate a tutte le pagine.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      // Next.js inserisce script inline per l'idratazione.
      "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
      "style-src 'self' 'unsafe-inline'",
      // Le immagini prodotto arrivano dai server Amazon, come previsto dalle regole del programma.
      "img-src 'self' data: https://m.media-amazon.com https://images-eu.ssl-images-amazon.com https://www.googletagmanager.com https://*.google-analytics.com",
      "font-src 'self'",
      // Google Analytics: parte solo dopo il consenso (src/components/Consenso.tsx).
      "connect-src 'self' https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  trailingSlash: false,
  // I file prodotto vengono letti a runtime quando Next.js rigenera le pagine: vanno inclusi nel deploy.
  outputFileTracingIncludes: { "/**": ["./data/prodotti/**/*"] },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // Il reindirizzamento tra www.topdieci.click e topdieci.click lo gestisce Vercel (Settings > Domains):
  // farlo anche qui, in senso opposto a quello impostato su Vercel, crea un ciclo infinito di redirect.
};

export default nextConfig;
