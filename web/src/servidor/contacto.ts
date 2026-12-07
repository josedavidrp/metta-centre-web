import type { APIRoute } from "astro";
import {
  campo,
  enviarAlCentro,
  esRobot,
  leerFormulario,
  responderErrores,
  responderFallo,
  responderOk,
  superaTurnstile,
  validarPersona,
} from "../lib/formularios";

export const prerender = false;

const MOTIVOS: Record<string, string> = {
  cursos: "Cursos de mindfulness",
  retiros: "Retiros",
  psicologia: "Psicología: pedir cita o información",
  otro: "Otra consulta",
};
const DESTINO = "/mensaje-recibido/";

export const POST: APIRoute = async ({ request }) => {
  const datos = await leerFormulario(request);
  if (!datos) return responderFallo(request);
  // A los robots les decimos que sí y no enviamos nada.
  if (esRobot(datos)) return responderOk(request, DESTINO);

  const { nombre, email, telefono, errores } = validarPersona(datos);
  const motivo = campo(datos, "motivo", { max: 20 });
  const mensaje = campo(datos, "mensaje", { max: 4000, lineas: true });
  if (!(motivo in MOTIVOS)) errores.motivo = "Elige sobre qué nos escribes.";
  if (mensaje.length < 5) errores.mensaje = "Cuéntanos en qué podemos ayudarte.";
  if (Object.keys(errores).length > 0) return responderErrores(request, errores);

  if (!(await superaTurnstile(datos, request))) {
    return responderErrores(request, { formulario: "No hemos podido comprobar que no eres un robot. Vuelve a intentarlo." });
  }

  const enviado = await enviarAlCentro({
    asunto: `Contacto web · ${MOTIVOS[motivo]} · ${nombre}`,
    responderA: { email, name: nombre },
    texto: [
      `Motivo: ${MOTIVOS[motivo]}`,
      `Nombre: ${nombre}`,
      `Correo: ${email}`,
      `Teléfono: ${telefono || "no indicado"}`,
      "",
      mensaje,
      "",
      "— Enviado desde el formulario de contacto de la web. Responde a este correo para escribir a la persona.",
    ].join("\n"),
  });
  return enviado ? responderOk(request, DESTINO) : responderFallo(request);
};
