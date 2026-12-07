import { defineConfig, envField, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";

import cloudflare from "@astrojs/cloudflare";

/**
 * Modo demo (GitHub Pages): sitio 100 % estático, sin adaptador ni endpoints, servido bajo
 * el prefijo del repositorio. Se activa con PUBLIC_DEMO=1; DEMO_SITE y DEMO_BASE los pone el workflow.
 */
const demo = process.env.PUBLIC_DEMO === "1";

/** Los endpoints de formulario sólo existen cuando hay servidor (Cloudflare). */
const formularios = {
  name: "formularios",
  hooks: {
    "astro:config:setup": ({ injectRoute }) => {
      for (const nombre of ["reserva", "contacto"]) {
        injectRoute({ pattern: `/api/${nombre}`, entrypoint: `./src/servidor/${nombre}.ts`, prerender: false });
      }
    },
  },
};

export default defineConfig({
  site: demo ? process.env.DEMO_SITE : "https://www.mettavalencia.com",
  base: demo ? process.env.DEMO_BASE : undefined,
  trailingSlash: "always",
  integrations: [
    // Las páginas de confirmación y las legales no van al sitemap.
    ...(demo ? [] : [formularios]),
    sitemap({ filter: (pagina) => !/(recibid[ao]|no-enviado|aviso-legal|politica-de-cancelacion)\/$/.test(pagina) }),
  ],
  // Secretos de los formularios. En local van en .dev.vars; en producción, con `wrangler secret put`.
  env: {
    schema: {
      BREVO_API_KEY: envField.string({ context: "server", access: "secret", optional: true }),
      /** Remitente verificado en Brevo. */
      FORM_FROM: envField.string({ context: "server", access: "secret", optional: true }),
      /** Buzón del centro que recibe los formularios. */
      FORM_TO: envField.string({ context: "server", access: "secret", default: "info@mettavalencia.com" }),
      TURNSTILE_SECRET: envField.string({ context: "server", access: "secret", optional: true }),
      PUBLIC_TURNSTILE_SITEKEY: envField.string({ context: "client", access: "public", optional: true }),
    },
  },

  // Imágenes adaptables también en el Markdown del blog: srcset y sizes automáticos.
  image: { layout: "constrained" },

  fonts: [
    {
      name: "Fraunces",
      cssVariable: "--font-fraunces",
      provider: fontProviders.fontsource(),
      weights: [500, 600],
      styles: ["normal", "italic"],
      subsets: ["latin"],
      fallbacks: ["Georgia", "serif"],
    },
    {
      name: "Mulish",
      cssVariable: "--font-mulish",
      provider: fontProviders.fontsource(),
      weights: [400, 700],
      styles: ["normal", "italic"],
      subsets: ["latin"],
      fallbacks: ["system-ui", "sans-serif"],
    },
    {
      name: "IBM Plex Mono",
      cssVariable: "--font-plex-mono",
      provider: fontProviders.fontsource(),
      weights: [500],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["ui-monospace", "monospace"],
    },
  ],

  adapter: demo ? undefined : cloudflare(),
});