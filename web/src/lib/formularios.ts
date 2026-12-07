/**
 * Lógica común de los formularios (reserva y contacto): lectura y validación de
 * campos, filtro de spam y envío del correo al centro a través de Brevo.
 * Sólo se ejecuta en el servidor (endpoints de src/pages/api).
 */
import { BREVO_API_KEY, FORM_FROM, FORM_TO, TURNSTILE_SECRET } from "astro:env/server";
import { sitio } from "./sitio";

export type Errores = Record<string, string>;

const CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TELEFONO = /^\+?[\d\s().-]{9,20}$/;

/** Texto de un campo, recortado. Sin saltos de línea salvo que se pidan. */
export function campo(datos: FormData, nombre: string, { max = 200, lineas = false } = {}): string {
  const valor = datos.get(nombre);
  if (typeof valor !== "string") return "";
  const limpio = lineas ? valor.replace(/\r\n?/g, "\n") : valor.replace(/[\r\n]+/g, " ");
  return limpio.trim().slice(0, max);
}

export function validarPersona(datos: FormData, { telefonoObligatorio = false } = {}) {
  const errores: Errores = {};
  const nombre = campo(datos, "nombre", { max: 120 });
  const email = campo(datos, "email", { max: 160 });
  const telefono = campo(datos, "telefono", { max: 30 });

  if (nombre.length < 2) errores.nombre = "Escribe tu nombre.";
  if (!email) errores.email = "Escribe tu correo para que podamos responderte.";
  else if (!CORREO.test(email)) errores.email = "Revisa el correo: falta algo, por ejemplo la @ o el dominio.";
  if (telefono && !TELEFONO.test(telefono)) errores.telefono = "Revisa el teléfono: sólo números, al menos 9 cifras.";
  else if (!telefono && telefonoObligatorio) errores.telefono = "Escribe un teléfono de contacto.";
  if (datos.get("privacidad") !== "si") errores.privacidad = "Necesitamos tu permiso para usar estos datos y responderte.";

  return { nombre, email, telefono, errores };
}

/** El campo trampa está oculto para las personas; si llega relleno, es un robot. */
export function esRobot(datos: FormData): boolean {
  return campo(datos, "web") !== "";
}

/** Comprueba Turnstile sólo si está configurado. Devuelve false si la comprobación falla. */
export async function superaTurnstile(datos: FormData, request: Request): Promise<boolean> {
  if (!TURNSTILE_SECRET) return true;
  const token = campo(datos, "cf-turnstile-response", { max: 2048 });
  if (!token) return false;
  const cuerpo = new URLSearchParams({ secret: TURNSTILE_SECRET, response: token });
  const ip = request.headers.get("cf-connecting-ip");
  if (ip) cuerpo.set("remoteip", ip);
  try {
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: cuerpo });
    const resultado = (await r.json()) as { success?: boolean };
    return resultado.success === true;
  } catch {
    return false;
  }
}

interface Correo {
  asunto: string;
  texto: string;
  responderA: { email: string; name: string };
}

/**
 * Envía el formulario al buzón del centro. Devuelve false si no se pudo entregar a Brevo.
 * En desarrollo, sin clave, lo escribe en la consola y lo da por bueno para poder probar.
 * En producción, sin clave, falla: nunca decimos «recibido» sin haberlo enviado.
 */
export async function enviarAlCentro({ asunto, texto, responderA }: Correo): Promise<boolean> {
  if (!BREVO_API_KEY || !FORM_FROM) {
    if (import.meta.env.DEV) {
      console.log(`\n[formulario · sin Brevo, no se envía]\nPara: ${FORM_TO}\nAsunto: ${asunto}\n\n${texto}\n`);
      return true;
    }
    console.error("Formulario sin enviar: faltan BREVO_API_KEY o FORM_FROM.");
    return false;
  }
  try {
    const r = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": BREVO_API_KEY, "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({
        sender: { name: `Web ${sitio.nombreCorto}`, email: FORM_FROM },
        to: [{ email: FORM_TO }],
        replyTo: responderA,
        subject: asunto,
        textContent: texto,
      }),
    });
    if (!r.ok) console.error(`Brevo respondió ${r.status}`);
    return r.ok;
  } catch (error) {
    console.error("No se pudo contactar con Brevo", error instanceof Error ? error.message : error);
    return false;
  }
}

const quiereJson = (request: Request) => (request.headers.get("accept") ?? "").includes("application/json");

function redirigir(request: Request, ruta: string): Response {
  return new Response(null, { status: 303, headers: { location: new URL(ruta, request.url).href } });
}

/** Con JavaScript respondemos JSON (errores junto a cada campo); sin él, redirigimos a una página. */
export function responderOk(request: Request, destino: string): Response {
  return quiereJson(request) ? Response.json({ ok: true, destino }) : redirigir(request, destino);
}

export function responderErrores(request: Request, errores: Errores): Response {
  return quiereJson(request)
    ? Response.json({ ok: false, errores }, { status: 422 })
    : redirigir(request, "/no-enviado/");
}

export function responderFallo(request: Request): Response {
  return quiereJson(request) ? Response.json({ ok: false, fallo: true }, { status: 502 }) : redirigir(request, "/no-enviado/");
}

/** Lee el cuerpo del formulario; null si no es un formulario válido. */
export async function leerFormulario(request: Request): Promise<FormData | null> {
  try {
    return await request.formData();
  } catch {
    return null;
  }
}
