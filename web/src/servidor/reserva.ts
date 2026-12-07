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

export const POST: APIRoute = async ({ request }) => {
  const datos = await leerFormulario(request);
  if (!datos) return responderFallo(request);

  // «aviso» = no hay edición abierta y la persona sólo pide que la avisemos.
  const esAviso = campo(datos, "modo") === "aviso";
  const destino = esAviso ? "/aviso-recibido/" : "/reserva-recibida/";
  if (esRobot(datos)) return responderOk(request, destino);

  const { nombre, email, telefono, errores } = validarPersona(datos);
  // Programa y edición llegan como texto desde la ficha; se tratan como texto sin confianza.
  const programa = campo(datos, "programa", { max: 140 });
  const edicion = campo(datos, "edicion", { max: 200 });
  const fechas = datos
    .getAll("fechas")
    .filter((f): f is string => typeof f === "string")
    .slice(0, 20)
    .map((f) => f.replace(/[\r\n]+/g, " ").trim().slice(0, 120))
    .filter(Boolean);
  const comentario = campo(datos, "comentario", { max: 2000, lineas: true });
  if (!programa) errores.formulario = "No sabemos a qué curso te refieres. Recarga la página e inténtalo de nuevo.";
  if (Object.keys(errores).length > 0) return responderErrores(request, errores);

  if (!(await superaTurnstile(datos, request))) {
    return responderErrores(request, { formulario: "No hemos podido comprobar que no eres un robot. Vuelve a intentarlo." });
  }

  const enviado = await enviarAlCentro({
    asunto: `${esAviso ? "Avisar de próxima edición" : "Reserva de plaza"} · ${programa} · ${nombre}`,
    responderA: { email, name: nombre },
    texto: [
      esAviso ? "Pide que la avisemos cuando haya nueva edición." : "Solicitud de reserva de plaza.",
      "",
      `Programa: ${programa}`,
      ...(edicion ? [`Edición: ${edicion}`] : []),
      ...(fechas.length ? [`Días elegidos: ${fechas.join("; ")}`] : []),
      `Nombre: ${nombre}`,
      `Correo: ${email}`,
      `Teléfono: ${telefono || "no indicado"}`,
      ...(comentario ? ["", "Comentario:", comentario] : []),
      "",
      "— Enviado desde la web. La plaza no está confirmada: falta responder y recibir el pago.",
    ].join("\n"),
  });
  return enviado ? responderOk(request, destino) : responderFallo(request);
};
