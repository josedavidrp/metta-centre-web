import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/** Un programa es permanente (MBCT, MSC…). Sus fechas viven en `ediciones`. */
const programas = defineCollection({
  loader: glob({ base: "./src/content/programas", pattern: "*.md" }),
  schema: z.object({
    titulo: z.string(),
    /** Sigla o nombre oficial que acompaña al título llano: "MBCT", "MSC". */
    sigla: z.string().optional(),
    nombreOficial: z.string().optional(),
    tipo: z.enum(["curso", "grupo", "retiro"]),
    orden: z.number(),
    resumen: z.string(),
    duracion: z.string(),
    experienciaPrevia: z.string(),
    paraQuien: z.array(z.string()),
    sesiones: z.array(z.string()).default([]),
    acreditacion: z.string().optional(),
    /** Para actividades sin convocatoria, como el grupo semanal. */
    permanente: z
      .object({ horario: z.string(), precio: z.string(), modalidad: z.string() })
      .optional(),
    docentes: z.array(reference("equipo")),
    testimonios: z
      .array(z.object({ texto: z.string(), autor: z.string() }))
      .default([]),
    faq: z.array(z.object({ p: z.string(), r: z.string() })).default([]),
    seo: z.object({ title: z.string(), description: z.string() }),
  }),
});

/** Una edición es una convocatoria con fechas y precio de un programa. */
const ediciones = defineCollection({
  loader: glob({ base: "./src/content/ediciones", pattern: "*.yaml" }),
  schema: z.object({
    programa: reference("programas"),
    nombre: z.string().optional(),
    inicio: z.coerce.date(),
    fin: z.coerce.date(),
    horario: z.string(),
    modalidad: z.string().optional(),
    lugar: z.string().default("Metta Centre, Valencia"),
    /** Sin precio no se puede abrir la inscripción (ver refine). */
    precio: z.number().positive().optional(),
    precioReducido: z
      .object({ importe: z.number().positive(), condicion: z.string() })
      .optional(),
    reserva: z.number().positive().optional(),
    incluye: z.string().optional(),
    inscripcion: z.enum(["abierta", "cerrada", "completa"]),
    fechasSueltas: z
      .array(z.object({ fecha: z.coerce.date(), tema: z.string() }))
      .default([]),
  })
    .refine((e) => e.inscripcion !== "abierta" || e.precio !== undefined, {
      message: "Una edición con inscripción abierta necesita precio.",
      path: ["precio"],
    })
    .refine((e) => e.fin >= e.inicio, {
      message: "La fecha de fin es anterior a la de inicio.",
      path: ["fin"],
    }),
});

const equipo = defineCollection({
  loader: glob({ base: "./src/content/equipo", pattern: "*.md" }),
  schema: ({ image }) =>
    z.object({
      nombre: z.string(),
      cargo: z.string(),
      especialidad: z.string().optional(),
      /** Pendiente de que el centro lo facilite. */
      colegiacion: z.string().optional(),
      foto: image(),
      orden: z.number(),
      sanitario: z.boolean().default(true),
    }),
});

/** Artículos, noticias y álbumes migrados de WordPress. El nombre del archivo es el slug original. */
const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "*.md" }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      descripcion: z.string(),
      fecha: z.coerce.date(),
      actualizado: z.coerce.date().optional(),
      tipo: z.enum(["articulo", "noticia", "galeria"]),
      temas: z.array(z.string()).default([]),
      portada: image().optional(),
      autor: reference("equipo").optional(),
    }),
});

/** Textos legales migrados del sitio anterior. Pendientes de revisión antes de publicar. */
const legal = defineCollection({
  loader: glob({ base: "./src/content/legal", pattern: "*.md" }),
  schema: z.object({ titulo: z.string(), descripcion: z.string() }),
});

export const collections = { programas, ediciones, equipo, blog, legal };
