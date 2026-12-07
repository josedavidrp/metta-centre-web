import { getCollection, type CollectionEntry } from "astro:content";

export type Edicion = CollectionEntry<"ediciones">;
export type Programa = CollectionEntry<"programas">;

/** Las fechas del YAML se leen como medianoche UTC; se formatean en UTC para no desplazarlas. */
const fmt = (opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("es-ES", { timeZone: "UTC", ...opts });

const mayuscula = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
export const fechaLarga = (d: Date) =>
  mayuscula(fmt({ weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(d));
export const fechaMedia = (d: Date) =>
  fmt({ day: "numeric", month: "long", year: "numeric" }).format(d);
export const fechaCorta = (d: Date) => fmt({ day: "numeric", month: "long" }).format(d);
export const iso = (d: Date) => d.toISOString().slice(0, 10);

export const euros = (n: number) =>
  new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(n);

export function rutaPrograma(p: Programa): string {
  return p.data.tipo === "retiro" ? `/retiros-mindfulness/${p.id}/` : `/cursos/${p.id}/`;
}

export type Estado = { clave: "abierta" | "cerrada" | "completa" | "en-curso"; texto: string };

/** Estado que se muestra al público. Nunca se anuncia como abierta una edición que no lo está. */
export function estadoDe(e: Edicion, hoy = new Date()): Estado {
  if (e.data.inscripcion === "completa") return { clave: "completa", texto: "Completo" };
  if (e.data.inscripcion === "cerrada") {
    return e.data.inicio <= hoy
      ? { clave: "en-curso", texto: "En curso" }
      : { clave: "cerrada", texto: "Inscripción cerrada" };
  }
  return { clave: "abierta", texto: "Inscripción abierta" };
}

/** Próxima fecha relevante: en series de fechas sueltas, la siguiente; si no, el inicio. */
export function proximaFecha(e: Edicion, hoy = new Date()): Date {
  const sig = e.data.fechasSueltas.map((f) => f.fecha).find((f) => f >= hoy);
  return sig ?? e.data.inicio;
}

/** Ediciones que aún no han terminado, por orden de próxima fecha. */
export async function edicionesVigentes(hoy = new Date()): Promise<Edicion[]> {
  const todas = await getCollection("ediciones");
  return todas
    .filter((e) => e.data.fin >= hoy)
    .sort((a, b) => proximaFecha(a, hoy).getTime() - proximaFecha(b, hoy).getTime());
}

export async function edicionesDe(programaId: string, hoy = new Date()): Promise<Edicion[]> {
  return (await edicionesVigentes(hoy)).filter((e) => e.data.programa.id === programaId);
}
