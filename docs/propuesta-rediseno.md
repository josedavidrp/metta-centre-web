# Metta Centre Valencia — Propuesta de rediseño web

Fecha: 7 de diciembre de 2026 · Estado: borrador para validar antes de construir.

Este documento resume las decisiones. El detalle y las fuentes están en:

| Informe | Contenido |
|---|---|
| [research/crawl/](../research/crawl/) | Inventario del sitio actual: 689 URLs, contenido en Markdown, imágenes, identidad, ficha del negocio |
| [research/ux-research.md](../research/ux-research.md) | Evidencia de usabilidad (NN/g, Baymard, GOV.UK, WCAG): 31 recomendaciones, 5 proto-personas |
| [research/seo-audit.md](../research/seo-audit.md) | Auditoría técnica y local, competidores, mapa de redirecciones, JSON-LD |
| [research/framework-analysis.md](../research/framework-analysis.md) | Comparativa de frameworks, CMS y hosting con datos de octubre de 2026 |
| [brandbook/index.html](../brandbook/index.html) | Identidad: logo, color, tipografía, voz, fotografía, movimiento |

---

## 1. Diagnóstico en una pantalla

**Lo que funciona y hay que proteger**

- Posiciones observadas en Google (una captura, no seguimiento): nº 1 en «MBCT valencia» e «introducción al mindfulness valencia», nº 3 en «meditación valencia», nº 4 en «retiro mindfulness valencia».
- Primera fuente citada en la Vista con IA de Google para «mindfulness valencia».
- 84 artículos, una colección grande de meditaciones guiadas, 97 testimonios, y acreditaciones reales (Bangor para MBCT, Center for MSC).
- Un tono de voz cálido y un logo con personalidad.

**Lo que falla**

| Problema | Medida |
|---|---|
| Rendimiento móvil | Lighthouse 59; LCP 7,7 s en portada y 17,3 s en la ficha de MBCT (un PNG de 3,6 MB); 6,9 MB y 50 scripts |
| Portada sin H1 ni descripción | En Google aparece como «Inicio - METTA CENTRE VALENCIA» |
| Sin datos estructurados de negocio | Ni `LocalBusiness` ni `Event` ni `Course` |
| Índice inflado | 446 páginas de adjunto, 35 de localización y 21 de LearnDash indexables; Google muestra una página de localización en lugar del curso MSC |
| Información que resta confianza | «Precio: 0,00€» en MBCT; botón «INSCRIPCIÓN» en cursos cerrados; dos enlaces de portada dan 404 |
| No aparece para psicología | Sin presencia en «psicólogo valencia», «psicólogo forense valencia» ni «perito psicólogo» |
| Credenciales invisibles | Ningún número de colegiado en todo el sitio; artículos firmados por «admin» |
| Perfil de Google débil | 8 reseñas frente a 52–272 de los competidores |

---

## 2. Stack recomendado

**Astro en estático, sobre Cloudflare, con el contenido en archivos y un editor visual encima.**

| Capa | Elección | Motivo |
|---|---|---|
| Framework | Astro (salida estática; funciones sólo para formularios) | 72 % de sitios Astro aprueban Core Web Vitals en móvil, frente a 49 % de WordPress y 37 % de Next.js (HTTP Archive, octubre de 2026). Envía HTML sin JavaScript salvo donde se pida |
| Contenido | Colecciones en git (Markdown + YAML con esquema), `cursos` separados de `ediciones` | Crear una edición nueva es añadir fechas y precio, no una página; el esquema impide publicar una edición sin precio |
| Editor para el centro | Pages CMS o Keystatic (prueba de medio día con ambos) | Formularios visuales sobre los mismos archivos; sin base de datos ni cuota |
| Estilos | Tailwind v4 con los tokens del brandbook | |
| Animación | View Transitions nativas y animaciones CSS ligadas al scroll | Sin librerías; ambas ya tienen soporte amplio a finales de 2026 |
| Formularios | Astro Actions + Turnstile + Brevo | Validación en servidor, correo desde la UE, sin plugin |
| Hosting | Cloudflare (plan gratuito) | Permite uso comercial; Vercel Hobby no |
| Analítica | Cloudflare Web Analytics | Sin cookies, lo que simplifica el banner de consentimiento |

**Por qué no Next.js**: es una aplicación React para un sitio que es contenido. Más JavaScript, peor tasa de Core Web Vitals en datos de campo, y su exportación estática no admite Server Actions ni redirecciones. Tendría sentido si el sitio evolucionara a un área de alumnos con pagos; en ese caso la alternativa sería SvelteKit.

**Una decisión abierta**: si el reproductor de meditaciones debe seguir sonando al cambiar de página, hay que usar el enrutador de cliente de Astro en lugar de las transiciones nativas. Recomiendo que no: una meditación se escucha en su página.

---

## 3. Arquitectura de información

### Menú principal

Hoy hay siete entradas con desplegables de siglas («MBCT», «MSC», «sangha»). La propuesta nombra por lo que la persona busca y deja la sigla en segundo plano.

| Entrada | Contiene | Cambio respecto a hoy |
|---|---|---|
| **Cursos de mindfulness** | Empezar desde cero · Prevenir recaídas en depresión (MBCT) · Mindfulness y autocompasión (MSC) · Mindfulness y aceptación · Grupo de meditación de los jueves · ¿Qué curso es para mí? | Etiquetas en lenguaje llano; página comparativa nueva |
| **Retiros** | Retiros urbanos · Retiros de silencio | Deja de ser un desplegable con un solo hijo |
| **Psicología** | Terapia para adultos, jóvenes y parejas · Peritajes psicológicos | «Psicología» hoy no lleva a ningún sitio |
| **Meditaciones** | Meditaciones guiadas (sube al primer nivel) | Es el recurso más usado por antiguos alumnos y hoy está enterrado en «Recursos» |
| **El centro** | Equipo · El espacio · Para instituciones · Blog · Poemas | Agrupa lo institucional; «Noticias» y «Galería» se funden en el blog |
| **Contacto** | Teléfono, WhatsApp, mapa, cómo llegar, horario | |

En escritorio, todo visible. En móvil, las cuatro primeras visibles y el resto en un menú: la navegación oculta se descubre un 20 % menos (NN/g).

Botón fijo de cabecera: **Próximos cursos**. En páginas de psicología cambia a **Pedir cita**.

### URLs

Se mantienen las que hoy posicionan y los 84 slugs de artículos. El cambio de fondo: **una página permanente por programa**, con las ediciones como datos dentro. Hoy cada edición crea una URL (`…-13a-edicion`) que caduca y se queda indexada. El mapa completo de redirecciones 301/410 está en la sección 6.2 de la auditoría SEO.

---

## 4. Plantillas clave

### Portada

| Bloque | Qué lleva | Respaldo |
|---|---|---|
| Primera pantalla | H1 que diga qué es, para quién y dónde. Dos acciones: «Ver próximos cursos» y «Pedir cita con una psicóloga». Sin carrusel | Los usuarios deciden en 10–20 s; los carruseles se ignoran (NN/g) |
| Próximas ediciones | 3–4 tarjetas con fecha, horario, formato, precio y estado real | El precio ausente es de los errores que más frustran (NN/g) |
| Dos caminos | «Aprender mindfulness» y «Hablar con una psicóloga», con una frase cada uno | |
| Quiénes somos | Retratos reales, nombre, titulación y número de colegiación | 46 % de los juicios de credibilidad aluden al aspecto; las fotos reales se miran, las de banco no (Stanford; NN/g) |
| Testimonios | Tres, por programa, con enlace al resto | |
| Meditación de muestra | Un audio que se pueda escuchar ya | Criterio propio; sin estudio que lo respalde |
| Cómo llegar | Dirección, timbre, mapa, teléfono, horario | Es lo primero que se busca en un negocio local (NN/g) |

### Página de programa (MBCT, MSC…)

1. Título en lenguaje llano con la sigla al lado.
2. **Bloque de datos clave**, antes de cualquier texto: próxima edición, horario, formato, precio, plazas, docente, botón.
3. Para quién es y para quién no.
4. Qué se hace, semana a semana (acordeón).
5. Quién lo imparte y con qué acreditación.
6. Testimonios de ese programa.
7. Preguntas frecuentes de preventa.
8. Formulario de reserva en la misma página.

Si no hay edición abierta: «Avísame de la próxima» en lugar de un botón de inscripción que no lleva a nada.

### Reserva de plaza

- Cuatro campos: nombre, correo, teléfono, comentario opcional. Curso y edición ya seleccionados.
- El cuestionario de salud previo de MBCT/MSC (unos 20 campos, datos de categoría especial) se envía **después**, por un canal aparte, no como barrera de entrada.
- Página de confirmación que diga qué pasa ahora: plazo de respuesta, cómo pagar, a quién escribir.
- Seguir las pautas de formularios sube los envíos correctos al primer intento del 42 % al 78 % (NN/g).

### Psicología clínica

Reescrita desde la persona («Si llevas tiempo con ansiedad…») y no como lista de diagnósticos. Con: cómo es una primera sesión, precio (80 € ya publicado), presencial u online, quién atiende, política de cancelación, y aviso de crisis (024 / 112).

### Peritajes psicológicos

Página propia y completa: tipos de informe, quién firma y su inscripción en el listado de forenses del colegio, proceso, plazos, contacto directo. Es un público distinto —abogados— que hoy no encuentra el sitio.

### Meditaciones guiadas

Una URL por meditación, con reproductor accesible, duración, tema y transcripción. Índice filtrable por duración y tema. Las rutas actuales de los `.mp3` se conservan.

---

## 5. Requisitos transversales

| Área | Requisito |
|---|---|
| Rendimiento | LCP < 2,5 s, INP < 200 ms, CLS < 0,1 en móvil. Imágenes AVIF/WebP con dimensiones. Fuentes autoalojadas |
| Accesibilidad | WCAG 2.2 AA. Texto base de 18 px, contraste ≥ 4,5:1, objetivos táctiles de 48 px, un H1 por página, enlace de salto |
| Movimiento | 150–250 ms, nada automático salvo la «respiración» del símbolo, todo desactivado con `prefers-reduced-motion` |
| SEO | `MedicalBusiness` global; `Course` + `CourseInstance`, `Event`, `Person`, `BlogPosting`, `AudioObject`; títulos y descripciones por plantilla; sitemap sin adjuntos ni utilidades |
| Confianza | Número de colegiación en cada ficha; autoría, revisión clínica y fecha en artículos |
| Privacidad | Banner con «Rechazar» al mismo nivel que «Aceptar», o sin banner si la analítica no usa cookies. Sin ventanas emergentes de newsletter |
| Contacto | Teléfono, WhatsApp y correo en todas las páginas, con horario y plazo de respuesta |

---

## 6. Qué necesito del centro

Bloquean el contenido, no el arranque del desarrollo.

1. **Logo en vectorial** y nombre de la tipografía original.
2. **Números de colegiación** de cada profesional.
3. **Horario de atención** (el de Google y el de Instagram no coinciden).
4. **Precio real** de MBCT e Introducción al Mindfulness.
5. **Psiquiatría**: ¿sigue activo el servicio? La página existe pero no nombra a ningún profesional.
6. **Mindfulness para niños y CAIS**: ¿se siguen ofreciendo? Sus enlaces de portada dan 404.
7. **Horario del grupo de los jueves**: dos páginas dicen cosas distintas.
8. **Acceso a Search Console** para validar el mapa de redirecciones con datos reales.
9. **Sesión de fotos** del espacio y retratos homogéneos.
10. **Áreas de participante protegidas con contraseña**: cómo se quieren mantener (materiales y audios de cursos pasados).
11. **Poemas**: son de terceros; revisar derechos antes de migrarlos.

Además, dos avisos que conviene trasladar ya: el aviso legal publica un NIF personal y un correo de Gmail, y una página de curso publica el IBAN completo.

---

## 7. Fases

| Fase | Entregable |
|---|---|
| 0. Validación | Visto bueno a esta propuesta y al brandbook; respuestas a la sección 6 |
| 1. Base | Proyecto Astro, tokens de diseño, cabecera, pie, plantillas de portada y programa con contenido real |
| 2. Contenido | Migración de páginas, 84 artículos, equipo, testimonios, meditaciones; reescritura de psicología y peritajes |
| 3. Funciones | Formularios de reserva y contacto, newsletter, editor para el centro |
| 4. SEO | JSON-LD, sitemap, redirecciones, metadatos |
| 5. Lanzamiento | Pruebas con 5–8 personas, auditoría de accesibilidad y rendimiento, cambio de DNS, seguimiento en Search Console |

---

## 8. Límites de este análisis

- Las posiciones en Google son una captura única; no hay volúmenes de búsqueda.
- No hay datos de campo de Core Web Vitals del sitio actual (CrUX no tiene muestra); las cifras son de laboratorio.
- Casi toda la evidencia de usabilidad procede de estudios con usuarios anglosajones. Las proto-personas son hipótesis.
- Sin estudios que respalden: WhatsApp frente a formulario, pago en línea frente a transferencia, barra de acción fija en móvil.
- No se ha investigado el marco legal español (AEPD y cookies, publicidad sanitaria).
- Las versiones de framework y los límites de hosting los verificó el subagente en documentación; conviene recomprobarlos al iniciar el proyecto.
