/** Demo estática en GitHub Pages: sin servidor, sin indexar y con aviso visible. */
export const esDemo = import.meta.env.PUBLIC_DEMO === "1";

/** Datos del negocio. Única fuente para cabecera, pie, contacto y JSON-LD. */
export const sitio = {
  nombre: "Metta Centre Valencia",
  nombreCorto: "Metta Centre",
  descriptor: "Psicología clínica y mindfulness",
  url: "https://www.mettavalencia.com",
  telefono: "630 173 362",
  telefonoE164: "+34630173362",
  email: "info@mettavalencia.com",
  whatsapp: "https://wa.me/message/O2XIWRSGAZNGD1",
  direccion: {
    calle: "C/ La Guardia Civil, 23, esc. 3, pta. 1",
    cp: "46020",
    ciudad: "Valencia",
    barrio: "Benimaclet",
    timbre: "Primer portero: 301 · Segundo portero: 01",
    mapa: "https://goo.gl/maps/KF8xjP3ydDb7dq5x8",
  },
  redes: {
    instagram: "https://www.instagram.com/valenciamettacentre/",
    facebook: "https://www.facebook.com/MindfulnessPsicologiayCoaching",
    youtube: "https://www.youtube.com/channel/UCYZi95p7PPpucYRuXJUsy3A",
  },
  fundacion: 2015,
  /** Origen de los audios. Al lanzar, los .mp3 deben seguir en estas mismas rutas. */
  medios: "https://www.mettavalencia.com",
} as const;

export const navegacion = [
  { texto: "Cursos de mindfulness", href: "/cursos-mindfulness-valencia/" },
  { texto: "Retiros", href: "/retiros-mindfulness/" },
  { texto: "Psicología", href: "/psicologia-clinica-valencia/" },
  { texto: "Meditaciones", href: "/recursos/meditaciones-guiadas/" },
  { texto: "Equipo", href: "/equipo-profesional/" },
  { texto: "Blog", href: "/blog/" },
  { texto: "Contacto", href: "/contacto/" },
] as const;
