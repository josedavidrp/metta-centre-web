# Metta Centre Valencia — web

Sitio estático con [Astro](https://astro.build) sobre Cloudflare Workers. Todas las páginas se generan al compilar; sólo los dos endpoints de formulario (`/api/reserva/`, `/api/contacto/`) se ejecutan en el servidor.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/client (páginas) y dist/server (endpoints)
```

## Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Datos del negocio (teléfono, dirección, redes, menú) | `src/lib/sitio.ts` |
| Programas (MBCT, MSC, retiros…) | `src/content/programas/*.md` |
| Ediciones con fecha y precio | `src/content/ediciones/*.yaml` |
| Equipo | `src/content/equipo/*.md` |
| Colores, tipografía, botones | `src/styles/global.css` |
| Esquemas que validan el contenido | `src/content.config.ts` |
| Formularios: validación, spam y envío | `src/lib/formularios.ts`, `src/servidor/*.ts`, `src/components/Formulario.astro` |
| Textos legales | `src/content/legal/*.md` |

## Formularios

Reserva (en cada ficha de curso o retiro) y contacto. Envían un correo al buzón del centro con
[Brevo](https://developers.brevo.com/docs/send-a-transactional-email); el «responder a» es la persona que escribe.
No se guarda nada en base de datos ni se envía respuesta automática a quien escribe.

- Funcionan sin JavaScript (envío normal y redirección a una página de confirmación). Con JavaScript, los errores
  salen junto a cada campo.
- Spam: campo trampa oculto, comprobación de origen de Astro y, si se configuran sus claves, Cloudflare Turnstile.
  No hay límite de envíos por IP: si hiciera falta, se añade una regla de *rate limiting* en Cloudflare para `/api/*`.
- Si no hay edición abierta, el formulario pasa a «avísame» y sólo pide nombre y correo.

Variables (en local, copia `.dev.vars.example` a `.dev.vars`; en producción, `npx wrangler secret put NOMBRE`):

| Variable | Para qué |
|---|---|
| `BREVO_API_KEY` | Clave de la API de Brevo. |
| `FORM_FROM` | Remitente verificado en Brevo (un buzón del dominio). |
| `FORM_TO` | Buzón que recibe los formularios. Por defecto `info@mettavalencia.com`. |
| `TURNSTILE_SECRET`, `PUBLIC_TURNSTILE_SITEKEY` | Opcionales. Si están, se muestra y se exige Turnstile. |

En desarrollo, sin `BREVO_API_KEY`, el formulario se acepta y el mensaje sólo se escribe en la consola.
En producción, sin clave, responde con error: nunca se dice «recibido» sin haber enviado el correo.

## Publicar una edición nueva

Crea un archivo en `src/content/ediciones/`, por ejemplo `mbct-2027-10.yaml`:

```yaml
programa: mbct
inicio: 2027-10-04
fin: 2027-11-29
horario: Lunes, de 18:30 a 21:00
modalidad: Presencial o en línea
precio: 395
inscripcion: abierta   # abierta | cerrada | completa
```

La compilación falla si una edición abierta no tiene precio o si las fechas están invertidas.
Las ediciones terminadas dejan de mostrarse solas, pero **sólo al volver a compilar**:
hay que programar una compilación diaria en el hosting.

## Pendiente

- Formularios: crear cuenta de Brevo, verificar el remitente y cargar los secretos. El envío real no se ha probado.
- Textos legales: `aviso-legal` es el texto de 2018 del sitio anterior, sin la sección de cookies ni los formularios
  del plugin de WordPress. Nombra proveedores del hosting antiguo y no menciona Brevo ni Cloudflare: hay que
  revisarlo antes de publicar. Falta una política de cookies acorde al sitio nuevo.
  El NIF del titular está sustituido por `[NIF del titular]` y el correo personal por el del centro, para no
  republicarlos en un repositorio; el centro debe poner los datos definitivos.
- La página antigua «Condiciones generales de reserva» (2018) no se ha migrado: sus plazos de devolución contradicen
  la política de cancelación vigente. El centro debe decir cuál vale.
- El cuestionario largo de inscripción del sitio anterior (DNI, salud, tratamiento) no se ha replicado: son datos de
  salud y conviene que el centro decida cómo recogerlos.
- Poemas.
- Transcripción de las 91 meditaciones (WCAG 1.2.1): hoy sólo hay audio.
- Copiar los `.mp3` al hosting nuevo en sus mismas rutas `/wp-content/uploads/…`; la página los enlaza ahí (`sitio.medios`).
- Revisar titulares en mayúsculas y categorías de los artículos migrados (`src/content/blog/`).
  La migración se puede repetir con `research/migrar-contenido.py`, pero sobrescribe los cambios a mano.
- Redirecciones 301 desde las URLs de WordPress (`research/seo-audit.md`, sección 6.2).
- Números de colegiación en `src/content/equipo/*.md` (campo `colegiacion`).
- Horario de atención en `src/lib/sitio.ts` y en el JSON-LD de `src/layouts/Base.astro`.
- Fotografía propia del espacio.
