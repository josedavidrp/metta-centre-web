# Auditoría SEO local y técnico — mettavalencia.com

Fecha de la auditoría: 7 de diciembre de 2026. Sitio auditado: https://www.mettavalencia.com (WordPress + Yoast, tema Virtue Premium, Events Manager, LearnDash, Slider Revolution). Objetivo: decidir qué preservar, qué arreglar y qué oportunidades hay antes de rehacer la web con otro framework. No se ha modificado nada externo.

## Cómo leer este documento

Cada dato lleva una de estas etiquetas:

- **[MEDIDO]**: cifra obtenida con una herramienta en esta auditoría (curl, PageSpeed Insights, recuento de sitemaps).
- **[OBSERVADO]**: visto directamente en el HTML, en Google Maps o en una página de resultados, sin ser una métrica.
- **[INFERIDO]**: conclusión mía a partir de lo anterior; puede estar equivocada y conviene confirmarla.

Prioridades: **Crítico** (bloquea o pone en riesgo el tráfico en la migración), **Alto**, **Medio**, **Bajo**.

Limitaciones que afectan a todo el informe:

- No hay acceso a Search Console ni a Analytics. No sé qué URLs reciben clics, impresiones o enlaces externos. Todo el plan de redirecciones debe contrastarse con el informe de rendimiento de Search Console antes de ejecutarlo.
- Las posiciones en Google son una sola captura por consulta (7-dic-2026, google.com con `hl=es&gl=es`, desde el navegador integrado, que Google localizó en "Valencia"). No son un seguimiento de rankings: varían por ubicación exacta, dispositivo, historial y día.
- No doy volúmenes de búsqueda: no tengo una fuente fiable para ellos.
- La API pública de PageSpeed devolvió 429 (cuota agotada). Los datos de laboratorio se tomaron desde la interfaz web pagespeed.web.dev, misma herramienta (Lighthouse 13.6.0).

---

## 1. Resumen ejecutivo

### Los problemas más graves

| # | Problema | Evidencia | Prioridad |
|---|---|---|---|
| 1 | El sitio no declara qué negocio es: no hay ningún `LocalBusiness`/`Organization` en el JSON-LD, ni `Event`/`Course` en los cursos | Portada sólo emite `WebPage`, `ImageObject`, `BreadcrumbList`, `WebSite` [OBSERVADO] | Crítico |
| 2 | Portada sin H1, sin meta description y con título "Inicio - METTA CENTRE VALENCIA" | Así aparece en Google: posición 9 para "curso mindfulness valencia" con ese título [OBSERVADO] | Crítico |
| 3 | Índice inflado: 446 páginas de adjunto, 35 de localización, 19 de LearnDash, etiquetas, autores y categorías de testimonios, todas `index, follow` y en el sitemap | Recuento de sitemaps [MEDIDO]. Para "MSC mindfulness autocompasión valencia" Google muestra `/localizacion/metta-centre-3/` en vez de la página del curso [OBSERVADO] | Crítico |
| 4 | Las URLs que mejor posicionan son archivos de categoría con canonical erróneo y título "Categorías" | `/cursos/categorias/programa-mbct/` es nº 1 para "MBCT valencia" y su canonical apunta a `/eventos-mindfulness-valencia/categorias/` [OBSERVADO] | Crítico (para la migración) |
| 5 | Rendimiento móvil pobre por imágenes sin optimizar | LCP 7,7 s en portada y 17,3 s en la página de MBCT; una imagen PNG de 3,6 MB en el carrusel [MEDIDO] | Alto |
| 6 | Perfil de Google con sólo 8 reseñas (4,5) frente a competidores con 52–272 | Google Maps [OBSERVADO] | Alto |
| 7 | Sin señales E-E-A-T verificables: ninguna ficha del equipo muestra nº de colegiado; los artículos los firma "Amparo" con URL `/author/admin/` y un gravatar genérico | HTML de las 5 fichas y del JSON-LD de artículo [OBSERVADO] | Alto |
| 8 | NAP inconsistente fuera del sitio: Páginas Amarillas conserva una dirección antigua | Título de la ficha: "Metta Centre Valencia - València - Vicent barrera cambra, 6" [OBSERVADO] | Medio |
| 9 | Ediciones de curso con fecha en el slug o reutilizando slugs (`…-13a-edicion`, `/cursos/5340/`, `retiros-urbanos-3`) y 17 eventos antiguos indexados | Sitemap de eventos [MEDIDO] | Medio |
| 10 | 96 bloques `Review` JSON-LD inválidos (`itemReviewed.name` vacío) y una página de 419 KB de HTML con 312 imágenes | `/cursos/5340/` [MEDIDO] | Medio |

### Activos SEO a preservar

- **Posiciones actuales** (captura única, ver sección 4): nº 1 "MBCT valencia", nº 1 "introducción al mindfulness valencia", nº 2 "terapia cognitiva basada en mindfulness valencia", nº 3 "curso autocompasión valencia", nº 3 "meditación valencia" (con la página de meditaciones guiadas), nº 4 "retiro mindfulness valencia", nº 8 "curso meditación valencia", nº 9 "curso mindfulness valencia".
- **Citación en la Vista creada con IA de Google** para "mindfulness valencia": Metta aparece la primera entre los "Centros y cursos destacados", con MBCT y MSC mencionados [OBSERVADO].
- **84 artículos** con slugs en la raíz (2016–2026), `Article` JSON-LD y enlazado interno hacia cursos.
- **Biblioteca de meditaciones guiadas**: 280 referencias a `.mp3` en una sola página, todas de Amparo Pérez Das [MEDIDO]. Es el activo de contenido más diferencial.
- **Testimonios** de participantes por programa (MSC, MBCT, introducción, retiros).
- **Dominio con www, HTTPS y redirecciones correctas**, antigüedad desde 2016 y marca consolidada (nº 1 para "metta centre valencia").
- **Perfil de Google reclamado** con respuestas del propietario, categoría "Psicólogo" y atributos.

### Las 10 acciones prioritarias para la nueva web

1. Mapa de redirecciones 301 completo antes del lanzamiento, validado con Search Console, que incluya las URLs de categoría que hoy posicionan.
2. Una página permanente por programa (MBCT, MSC, Introducción, Mindfulness y Aceptación, Retiros, Sangha) con las ediciones como datos dentro, no como URLs nuevas cada vez.
3. `MedicalBusiness` JSON-LD en todo el sitio con NAP, geo, horario y `sameAs`; `Course` + `CourseInstance` en programas; `Person` en el equipo.
4. Títulos, descripciones y un único H1 por plantilla, empezando por la portada.
5. Eliminar del índice adjuntos, localizaciones, LearnDash, etiquetas, autores y páginas de utilidad (410 o `noindex`).
6. Imágenes en AVIF/WebP con `srcset`, dimensiones explícitas y la imagen LCP con `fetchpriority="high"`; sin carrusel en la portada.
7. Fichas del equipo con nº de colegiado, titulación, acreditaciones MBCT/MSC y enlaces verificables; autoría y revisión clínica visibles en cada artículo de salud.
8. Plan de reseñas en Google (pedirlas al terminar cada curso) y corrección del NAP en Páginas Amarillas y directorios.
9. Páginas de servicio nuevas donde hoy no hay presencia: psicología forense/peritajes, terapia por problema (ansiedad, duelo, trauma, adicciones), psicólogo en Benimaclet.
10. Página de meditaciones guiadas reestructurada: una URL por meditación o por colección, con `AudioObject`, transcripción o resumen y duración.

---

## 2. Auditoría técnica del sitio actual

### 2.1 HTTPS, redirecciones y servidor

| Comprobación | Resultado | Etiqueta |
|---|---|---|
| `http://mettavalencia.com/` | 301 → `https://mettavalencia.com/` → 301 → `https://www.mettavalencia.com/` (dos saltos) | [MEDIDO] |
| `http://www.mettavalencia.com/` | 301 → `https://www.mettavalencia.com/` | [MEDIDO] |
| Barra final | `/contacto` → 301 → `/contacto/` | [MEDIDO] |
| Mayúsculas | `/CONTACTO/` responde 200 (duplicado posible; el canonical lo mitiga) | [MEDIDO] |
| 404 | `/noexiste-xyz/` devuelve 404 real | [MEDIDO] |
| Servidor | LiteSpeed, Hostinger, PHP 8.2.36 (cabecera `x-powered-by` expuesta), HTTP/2 y HTTP/3 | [OBSERVADO] |
| HSTS | Ausente (lo señala también PageSpeed) | [OBSERVADO] |
| TTFB del HTML | 0,48–0,74 s en 37 peticiones con curl | [MEDIDO] |
| Compresión | HTML de portada 122.680 bytes, 28.668 transferidos | [MEDIDO] |

Para la nueva web: mantener `https://www.mettavalencia.com` como host canónico (cambiarlo añadiría una migración de dominio innecesaria), reducir a un solo salto la redirección desde `http://` sin www y añadir HSTS.

### 2.2 Caché

- **HTML**: sin `Cache-Control`. Cada respuesta fija dos cookies `gdpr[...]`, lo que impide cachearla en CDN o proxy [OBSERVADO]. No hay caché de página activa [INFERIDO a partir del TTFB y de la ausencia de cabeceras de caché].
- **Estáticos** (JS de WordPress, imágenes de `/uploads/`): `Cache-Control: public, max-age=604800` (7 días) [MEDIDO]. PageSpeed estima 788 KiB de ahorro con vidas de caché más largas.
- **CSS de Autoptimize**: `max-age=30672000, immutable`, pero servido como `.php` y sin `content-encoding` en la respuesta observada (169.388 bytes) [MEDIDO].

### 2.3 Rendimiento

**Datos de campo (CrUX)**: PageSpeed Insights muestra "No hay datos" para la portada y para la página de MBCT [OBSERVADO]. El sitio no alcanza el tráfico mínimo de Chrome para tener LCP/CLS/INP de usuarios reales. No se puede afirmar nada sobre INP real.

**Datos de laboratorio** (Lighthouse 13.6.0, Moto G Power emulado, 4G lenta, 7-dic-2026) [MEDIDO]:

| Métrica | Portada | `/cursos/mbct-…-8-sesiones-presencial/` |
|---|---|---|
| Rendimiento | 59 | 61 |
| Accesibilidad | 79 | 95 |
| Prácticas recomendadas | 100 | 100 |
| SEO | 85 | 92 |
| FCP | 4,2 s | 4,2 s |
| LCP | 7,7 s | 17,3 s |
| TBT | 150 ms | 190 ms |
| CLS | 0,04 | 0,023 |
| Speed Index | 7,3 s | 4,5 s |
| Peso total | 6.943 KiB | no capturado |
| Recursos bloqueantes | 3.910 ms de ahorro estimado | 4.420 ms |
| Imágenes | 153 KiB de ahorro | 2.593 KiB de ahorro |
| JS sin usar | 684 KiB | 628 KiB |
| CSS sin usar | 186 KiB | 190 KiB |

No se consiguió completar el análisis de `/cursos/mindfulness-y-autocompasion-13a-edicion/` (la herramienta se quedó cargando); la página de MBCT es la página de curso medida.

**Recursos de la portada** (recuento sobre el HTML) [MEDIDO]:

- 50 scripts externos, de los cuales 30 en el `<head>` y sólo 2 con `defer`/`async`. Incluyen jQuery, jQuery Migrate, Underscore, Backbone, 15 módulos de jQuery UI, Moment, Events Manager, FullCalendar, Slider Revolution, LearnDash, Contact Form 7 y el cliente REST de WP Data Access, cargados en todas las páginas.
- 32 scripts en línea, 4 hojas de estilo (una de Google Fonts con 3 familias), `gtag` cargado dos veces más Google Tag Manager.
- 34 etiquetas `<img>`; 19 sin `alt` o con `alt` vacío; el logotipo sin `width`/`height`.
- Suma de transferencia de los subrecursos referenciados en el HTML: 14,7 MB (13,6 MB de imágenes). Es una cota superior: cuenta los originales del carrusel y no lo que un navegador móvil elegiría por `srcset`. La cifra de carga real es la de PageSpeed (6,9 MB).
- Imágenes más pesadas: `Diseno-sin-titulo-2022-07-22T130515.713.png` 3,65 MB; `pikwizard-…jpg` 0,99 MB; dos `WhatsApp-Image-…jpeg` de 0,76 y 0,68 MB. Ninguna en WebP/AVIF.

Causa de fondo [INFERIDO]: un carrusel en la portada que carga originales sin redimensionar y una pila de plugins que inyecta sus scripts globalmente. Ambas desaparecen con el cambio de framework si la nueva web sirve HTML estático o renderizado en servidor con imágenes procesadas en build.

### 2.4 Títulos, descripciones y H1

Muestra de 37 URLs propias analizadas [MEDIDO]:

- **Meta description**: sólo 7 de 37 la tienen. Faltan en portada, cursos, MBCT, MSC, psicología forense, psiquiatría, equipo, retiros, contacto, meditaciones guiadas y recursos.
- **Patrón de título**: `{Título del post} - METTA CENTRE VALENCIA` en casi todo. Sin palabra clave local salvo donde el título de la página ya la lleva.
- **H1**:
  - Portada: ninguno (11 H2).
  - `/recursos/` y `/recursos/meditaciones-guiadas/`: ninguno.
  - Páginas de evento (`/cursos/…`): H1 duplicado (dos veces el mismo texto).
  - `/eventos-mindfulness-valencia/`: H1 "CURSOS", sin H2.
  - `/author/admin/`: H1 vacío.

| URL | Title actual | Problema |
|---|---|---|
| `/` | Inicio - METTA CENTRE VALENCIA | Sin palabra clave ni propuesta |
| `/cursos-mindfulness-valencia/` | Actividades de Mindfulness en Valencia - METTA CENTRE VALENCIA | "Actividades" en vez de "Cursos"; H2 con errata ("Valenci") |
| `/psicologia-forense/` | Psicología Forense - METTA CENTRE VALENCIA | Sin "Valencia", "perito" ni "informe pericial" |
| `/psiquiatria/` | Psiquiatría - METTA CENTRE VALENCIA | Ídem; además ya no figura en el menú |
| `/retiros-mindfulness/` | Retiros Mindfulness - METTA CENTRE VALENCIA | Posiciona nº 4 aun así |
| `/cursos/categorias/programa-mbct/` | Categorías - METTA CENTRE VALENCIA | Título genérico en la URL nº 1 para "MBCT valencia" |
| `/cursos/5340/` | MBCT: Terapia cognitiva basada en mindfulness (8 sesiones) - … | Slug numérico; edición antigua indexada |
| `/terapia-cognitiva-basada-mindfulness/` | MBCT. Nuevo curso de Mindfulness. - … | Artículo de 2016 que compite con la página del programa |
| `/eventos-mindfulness-valencia/retiros-mindfulness/` | Retiro Mindfulness en Silencio. | Duplica el tema de `/retiros-mindfulness/` |

### 2.5 Canonicals, idioma y hreflang

- Canonical autorreferente correcto en páginas, entradas y eventos [OBSERVADO].
- **Error**: los archivos de categoría de eventos (`/cursos/categorias/programa-mbct/` y, previsiblemente, los otros cinco) declaran `canonical = /eventos-mindfulness-valencia/categorias/` y no emiten `BreadcrumbList` [OBSERVADO en programa-mbct; INFERIDO para el resto]. Google ignora ese canonical y posiciona la URL igualmente, pero es una señal contradictoria.
- `<html lang="es">`, `og:locale es_ES`, sin `hreflang` [OBSERVADO]. Correcto para un sitio monolingüe. Si en el futuro hay versión en valenciano, usar `es-ES`/`ca-ES` con `x-default`.
- `og:type` es `article` en páginas de servicio y falta `og:image` en varias (cursos, psiquiatría, retiros, contacto).

### 2.6 Indexación de contenido sin valor

Recuento de `sitemap_index.xml` [MEDIDO]:

| Sitemap | URLs | Estado robots | Qué es | Acción en la nueva web |
|---|---|---|---|---|
| post | 84 | index | Artículos | Conservar slugs |
| page | 31 | index | Páginas | Conservar las de valor (ver 6.1) |
| event | 17 | index | Ediciones de curso, incluidas de 2022–2024 | Consolidar en páginas de programa |
| attachment | 446 | index | Una página por imagen subida, con títulos como "metta centre valencia mindfulness coaching psicologia clinica 26" | 410 |
| location | 35 | index | Events Manager: 8 copias de "Metta Centre Valencia", 5 de "Mas de Madalena", una con el texto "Borrador" visible | 301 a contacto las de Metta; 410 el resto |
| sfwd-courses/lessons/topic/quiz | 2 + 9 + 8 + 2 | index | LearnDash, sin cambios desde mayo de 2022 | 301 la del curso MSC; 410 el resto |
| category | 12 | index | Incluye "Uncategorized", "Galería", "CAIS", "instructor-a" | Reducir a 4–5 categorías reales |
| post_tag | 12 | index | Etiquetas con 1–2 entradas | 410 |
| event-tags | 4 | index | | 410 |
| event-categories | 6 | index | Las que hoy posicionan por programa | 301 a la página de programa |
| easy-testimonial-category | 8 | index | Listados de testimonios | 301 al programa correspondiente |
| author | 2 | index | `/author/admin/` y `/author/e4johna/` | 301 a la ficha del equipo |

Además [OBSERVADO]:

- `/eventos-mindfulness-valencia/mis-reservas/`, `/ubicaciones/`, `/categorias/`, `/etiquetas/`, `/formulario-de-inscripcion/` e `/instrucciones-de-zoom/` son indexables y están en el sitemap.
- La búsqueda interna (`/?s=`) sí lleva `noindex, follow`.
- `/wp-json/wp/v2/users` devuelve 403 (bien); `/wp-login.php` responde 200.
- `robots.txt` no bloquea nada y declara el sitemap.
- Existe `/llms.txt` generado por **All in One SEO v4.9.0**, aunque el HTML lo gestiona Yoast. Hay dos plugins de SEO activos o restos de uno [INFERIDO]. El archivo enlaza a `/sitemap.xml`, que redirige a `/sitemap_index.xml`.
- El CV de la directora está indexado como PDF: `/wp-content/uploads/2019/09/Curriculum-Vitae-amparo-1.pdf`.
- El aviso legal publica el NIF personal de la titular y una dirección personal de Gmail como contacto. Recomiendo sustituir el correo por `info@mettavalencia.com`; el NIF es exigible por la LSSI al ser autónoma, pero conviene que la página legal lleve `noindex`.

### 2.7 Datos estructurados existentes

Extraídos del HTML [OBSERVADO] y validados a ojo:

| Página | Tipos presentes | Valoración |
|---|---|---|
| Portada | `WebPage`, `ImageObject`, `BreadcrumbList` (un solo elemento "Portada"), `WebSite` + `SearchAction` | Válido pero vacío de negocio. `WebSite.description` es `""`. No hay `Organization` ni `publisher`: en Yoast no se ha configurado "Representación del sitio" |
| Páginas y cursos | `WebPage`, `BreadcrumbList`, `WebSite` | Sin `Event`, `Course` ni `Service` |
| Artículos | `Article`, `Person`, `WebPage`, `BreadcrumbList`, `WebSite` | `author.name: "Amparo"`, `url: /author/admin/`, imagen de gravatar, `sameAs` sólo a la propia web. Sin `publisher` |
| Cursos con testimonios | Un bloque `Review` por testimonio (15 en MSC, 14 en Introducción, 96 en `/cursos/5340/`, 28 en la categoría MBCT) | Inválido: `itemReviewed: {"name": ""}` sin `@type`; `@context` con `http://`; uno de los bloques no es JSON válido (carácter de control). Además son reseñas publicadas por el propio negocio sobre sí mismo: Google no muestra estrellas para ese caso en `LocalBusiness`/`Organization` |

Fragmento real del problema:

```json
{ "@context": "http://schema.org/", "@type": "Review",
  "itemReviewed": { "name": "" },
  "reviewRating": { "@type": "Rating", "ratingValue": 5 },
  "name": "Participante MSC 2018",
  "author": { "@type": "Person", "name": "Participante MSC 2018" } }
```

### 2.8 Otros hallazgos on-page

- La página de MBCT muestra "Precio: 0,00€" [OBSERVADO]. Si el curso no es gratuito, es un dato erróneo visible para usuarios y para cualquier sistema que extraiga el precio.
- Todas las páginas incluyen el texto "You are using an outdated browser…" en el HTML.
- Enlace social de YouTube con `?view_as=subscriber` y un enlace a las políticas de YouTube en el pie.
- Menú actual sin "Psiquiatría", aunque `/psiquiatria/` sigue publicada y el Perfil de Google se llama "…Psicología y Psiquiatría". **A confirmar con el centro**: si el servicio sigue activo.

---

## 3. SEO local

### 3.1 NAP en el propio sitio

| Lugar | Nombre | Dirección | Teléfono |
|---|---|---|---|
| Pie (todas las páginas) | METTA CENTRE VALENCIA | C/ La Guardia Civil,23 Esc.3 Pta 1- Valencia (1º portero: 301, 2º portero: 01) | 630 173 362 |
| `/contacto/` | Metta Centre | C/ La guardia Civil, 23, esc 3, pta 01. 46020, Valencia | 630 173 362 |
| Páginas de curso | — | C/ La Guardia Civil, 23. esc, 3, pta 01. Valencia | — |
| `/localizacion/metta-centre-valencia-8/` | Metta Centre Valencia | C/ La Guardia Civil, 23, esc 3 pta 01 Valencia **Borrador** Comunitat Valenciana | — |
| Aviso legal | Metta Centre Valencia (nombre comercial) | Calle la Guardia Civil nº 23,3,1, 46020 Valencia | — |

[OBSERVADO] El teléfono y el correo son consistentes. La dirección tiene cinco grafías distintas, el código postal sólo aparece en contacto y aviso legal, y no hay ningún marcado `PostalAddress`. `tel:630173362` sin prefijo +34.

Formato recomendado, igual en web, JSON-LD y directorios: **Metta Centre Valencia · Carrer de la Guàrdia Civil, 23, Esc. 3, Pta. 1 · 46020 València · +34 630 173 362**. Usar la grafía de la calle que muestra Google Maps facilita que coincida con el Perfil.

### 3.2 Perfil de Empresa de Google

Visto directamente en Google Maps el 7-dic-2026 [OBSERVADO]. Fiabilidad alta para nombre, categoría, valoración, dirección y teléfono; el horario completo no se abrió en Maps y procede de un agregador.

| Campo | Valor |
|---|---|
| Nombre | METTA CENTRE - CENTRO VALENCIANO DE MINDFULNESS. Psicología y Psiquiatría |
| Categoría mostrada | "Psicólogo" en la ficha; "Centro de meditación" en el listado de resultados de "mindfulness valencia" (probable categoría secundaria) |
| Valoración | 4,5 con 8 reseñas |
| Dirección | Carrer de la Guàrdia Civil, 23, Esc. 3, Piso 1, Puerta 01, Benimaclet, 46020 València |
| Teléfono | 630 17 33 62 |
| Web | mettavalencia.com |
| Coordenadas (de la URL de Maps) | 39.4810302, -0.3559894 |
| Atributos | Amigable con la comunidad LGBTQ+; se identifica como de propietarias mujeres |
| Horario (vía trustlocal.es, que replica Google) | L 9–20, M 9–20, X 9–17, J 9–20, V 9–15, S–D cerrado |
| Respuestas del propietario | Sí, incluida una reseña negativa de hace 4 meses |

Observaciones:

- El nombre incluye descriptores ("CENTRO VALENCIANO DE MINDFULNESS. Psicología y Psiquiatría"). Las directrices de Google piden el nombre real del negocio; un nombre con palabras clave añadidas se expone a ediciones de terceros o a suspensión. Es decisión del centro, pero el nombre debería coincidir con el rótulo y con la web [INFERIDO sobre el riesgo].
- **Discrepancia de horario**: Instagram indica "Att al cliente: L–V 9h a 14h. M y J de 17h a 19h" [OBSERVADO en el resultado de búsqueda]. Hay que fijar un horario único.
- 8 reseñas es el punto más débil. En el listado de "mindfulness valencia" de Maps: Instituto Mithila 5,0 (102), Centro Semilla 5,0 (103), Equilibrio Sonoro 4,9 (163), KMC Valencia 4,8 (52), Centro Budista 4,5 (92); en "curso mindfulness valencia": Psicoforma 5,0 (104), Instituto Valenciano de Terapias Naturales 4,9 (272). GlobalC, el competidor más directo, tiene sólo 5,0 (2) [OBSERVADO].
- Para la consulta "mindfulness valencia", Metta no apareció en el paquete local de 3 de la búsqueda web (Tem Formación, Instituto Mithila, Miriam Guillart), pero sí la primera en el bloque "Sitios web relacionados" y 4ª orgánica en Maps tras dos anuncios [OBSERVADO].

### 3.3 Directorios y perfiles

| Fuente | Presencia | Datos | Etiqueta |
|---|---|---|---|
| Páginas Amarillas | Sí | **"Metta Centre Valencia - València - Vicent barrera cambra, 6"**: dirección distinta de la actual | [OBSERVADO en el título de la ficha] |
| Doctoralia | No hay ficha del centro ni de la directora. Sí de Marta López Such, con "Consulta privada" en Carrer de la Guàrdia Civil, 23, sin el nombre Metta, 16 opiniones | | [OBSERVADO] |
| Top Doctors | No encontrado | | [OBSERVADO: sin resultados en la búsqueda] |
| COPCV | Existe un directorio "Webs de colegiad@s"; no pude ver el listado para confirmar si Metta figura | | No verificado |
| Docfav | Sí | "METTA CENTRE VALENCIA DE MINDFULNESS", Calle Guardia Civil, La, 23, 46020 | [OBSERVADO] |
| Cylex | Sí | "METTA CENTRE, Valencia - Psicólogos y Psicoanalistas"; no pude abrir la ficha | [OBSERVADO sólo el título] |
| Retiru, mejor.es, trustlocal, doctosan, negociosvalencia | Sí | Copias automáticas del Perfil de Google (4,5 / 8). Doctosan lo clasifica bajo `/dentista/` | [OBSERVADO] |
| Directorios oficiales MBCT / MSC | No encontré a Metta en msc-spanish.com ni en directorios MBCT con las búsquedas hechas | | No verificado; conviene comprobarlo a mano |
| Facebook | `/MindfulnessPsicologiayCoaching` — "Mindfulness, Psicología Clínica y Psiquiatría, Valencia" | La URL conserva "Coaching", que ya no es un servicio | [OBSERVADO] |
| Instagram | `@valenciamettacentre` — "Mindfulness y Psicología" | Teléfono y correo coherentes | [OBSERVADO] |
| YouTube | "Metta Centre Valencia", 383 suscriptores | | [OBSERVADO] |
| LinkedIn | `/company/metta-centre`, 12 seguidores | | [OBSERVADO] |

Otra cuenta que puede confundirse: `@amparoperezpsicologia` en Instagram pertenece a otra psicóloga (teléfono y correo distintos). No es de Metta [INFERIDO por los datos de contacto].

Discrepancias de nombre detectadas: "METTA CENTRE VALENCIA" (web), "Metta Centre" (contacto, LinkedIn), "METTA CENTRE - CENTRO VALENCIANO DE MINDFULNESS. Psicología y Psiquiatría" (Google), "METTA CENTRE VALENCIA DE MINDFULNESS" (Docfav), "Mindfulness, Psicología Clínica y Psiquiatría" (Facebook).

### 3.4 Acciones locales

| Acción | Prioridad |
|---|---|
| Corregir la dirección en Páginas Amarillas y revisar Cylex y Docfav | Alto |
| Pedir reseñas en Google al cierre de cada edición de curso y a pacientes que lo deseen, con enlace directo; objetivo razonable: superar las 30–40 en un año | Alto |
| Unificar horario en Google, Instagram y web | Alto |
| Decidir el nombre del Perfil y alinearlo con la web | Medio |
| Crear ficha de centro en Doctoralia y vincular a los profesionales; solicitar alta en el directorio de webs del COPCV | Medio |
| Solicitar inclusión en los directorios oficiales de profesorado MSC y MBCT si las acreditaciones lo permiten | Medio |
| Añadir al Perfil los servicios (MBCT, MSC, terapia individual, peritajes), fotos del espacio y publicaciones por cada edición | Medio |

---

## 4. Palabras clave y SERP

Método: una consulta por término en google.com (`hl=es`, `gl=es`), 7-dic-2026, extrayendo los resultados orgánicos con título. La "posición" es el orden entre esos resultados orgánicos, sin contar anuncios, paquete local ni la Vista con IA. **Es una observación puntual, no un ranking medido.** Complementé con Tavily, que no refleja Google y sólo sirvió para descubrir competidores.

| Consulta | Metta (posición orgánica y URL) | Quién ocupa los primeros puestos | Tipo de página que posiciona | Vista IA |
|---|---|---|---|---|
| mindfulness valencia | No está en los 10 orgánicos. Sí en "Sitios web relacionados" y citada primera en la Vista con IA | clinicanyr.com/mindfulness, psicologiaymente.com (ranking), globalc.es, valenciamindfulness.com, codasaludmental.es, topdoctors.es | Página de servicio/curso; listados | Sí |
| curso mindfulness valencia | 9 — portada ("Inicio - METTA CENTRE VALENCIA") | psicologiaymente (ranking), clinicanyr, centroclinicoamado, globalc, grupopsicoactiva, jessicacabezapsicologa, UPV | Página de curso con "Valencia" en title y H1 | Sí |
| MBCT valencia | **1** — `/cursos/categorias/programa-mbct/`; 8 — portada | VIU, codasaludmental, UV, mbct-spain, procesoterapeutico, grupopsicoactiva | Página de programa | No |
| terapia cognitiva basada en mindfulness valencia | **2** — `/cursos/categorias/programa-mbct/` | peaceofmindvalencia, topdoctors, grupopsicoactiva, UV | Servicio | No |
| MSC mindfulness autocompasión valencia | 8 — **`/localizacion/metta-centre-3/`** (página de ubicación, no la del curso) | mindfulnessyautocompasion.com (4 resultados), globalc.es (2), compassionatemind.es | Página de edición con fecha y ciudad en el título | No |
| curso autocompasión valencia | **3** — `/cursos/categorias/programa-msc/` | mindfulnessyautocompasion.com, globalc.es | Programa / edición | No |
| retiro mindfulness valencia | **4** — `/retiros-mindfulness/` | inspyria.com (listado), eaplena.es, codasaludmental.es | Listado y página de retiro | No |
| introducción al mindfulness valencia | **1** — `/cursos/introduccion-al-mindfulness/` | grupopsicoactiva, UPV, amparopilesmindfulness | Curso | No |
| meditación valencia | **3** — `/recursos/meditaciones-guiadas/` | meditaenvalencia.org (Kadampa), budismo-valencia.com | Centro / clases | Sí |
| curso meditación valencia | 8 — `/cursos/categorias/grupo-de-practica-meditacion/` | budismo-valencia, meditaenvalencia, institutomithila, coworkingconsciente, centroclinicoamado | Clases / curso | Sí |
| psicólogo valencia | No aparece | doctoralia, topdoctors, snpsicologovalencia.es, aspsicologa.com, psicologiadiaadia.com, psicologo-valencia.es | Directorios y portadas de consulta con dominio de palabra clave | Sí |
| psicología clínica valencia | No aparece (pese a tener `/psicologia-clinica-valencia/`) | topdoctors, doctoralia, Quirónsalud, snpsicologovalencia, clinicagravity, Vithas | Directorios, hospitales, clínicas | Sí |
| psicólogo benimaclet | No aparece | doctoralia/benimaclet, psicologiaymente (ranking), daviniasanchez.es, ismaeljimenezpsicologo.es, entropiapsicologiaynutricion.com, movimientopsicologos.es | Portadas y páginas "Psicólogo en Benimaclet" | Sí |
| psicólogo forense valencia | No aparece | psicologiaymente (ranking), clinicamiralles.com, topdoctors, daviniasanchez.es, scipiopsicologiaforense.es, coralarino.es | Página de servicio dedicada con FAQ y proceso | Sí |
| perito psicólogo valencia | No aparece | psicologiaymente, clinicamiralles, daviniasanchez, topdoctors, scipio, albiachpsicologos | Página "Peritaje psicológico en Valencia" | No |
| meditaciones guiadas mindfulness (sin localidad) | No aparece | YouTube, Spotify, kensho.life, cultivarlamente.com | Listas de reproducción y colecciones | Sí |
| metta centre valencia | 1 — portada | Instagram, YouTube, covalenciawebs, retiru, docfav | Marca | No |

Lectura [INFERIDO]:

- **Nicho fuerte**: programas con nombre propio (MBCT, MSC, introducción, retiros). Metta compite bien incluso con páginas técnicamente deficientes; con páginas de programa limpias es razonable aspirar a mantener o mejorar.
- **Hueco claro**: "mindfulness valencia" y "curso mindfulness valencia". Quienes ganan tienen una página cuyo title y H1 dicen literalmente "Curso de Mindfulness en Valencia". Metta tiene `/cursos-mindfulness-valencia/` (buena URL) con title "Actividades de…".
- **Psicología general**: dominada por directorios y por clínicas con mucha autoridad. No es realista competir por "psicólogo valencia" a corto plazo; sí por "psicólogo Benimaclet" y por combinaciones de enfoque ("terapia basada en mindfulness", "terapia centrada en la compasión valencia", "EMDR", "duelo").
- **Forense**: los que posicionan tienen página dedicada con tipos de informe, proceso, FAQ y nombre de la perito. La página actual de Metta es una lista sin estructura. Con Rosa Montolio como especialista hay base para una página competitiva.
- **Canibalización real**: para MSC, Google elige una página de ubicación; para MBCT, una de categoría, mientras existen además `/cursos/5340/`, `/cursos/mbct-…-8-sesiones/`, `/cursos/mbct-…-presencial/`, `/eventos-mindfulness-valencia/mindfulness-autocompasion-msc/`, `/ld-cursos/mindfulness-y-autocompasion-msc/` y el artículo `/terapia-cognitiva-basada-mindfulness/`.

---

## 5. Competidores

Datos de on-page extraídos con curl [OBSERVADO]; reseñas de Google Maps [OBSERVADO].

| Competidor | Qué es | Qué hace bien | Debilidades |
|---|---|---|---|
| **GlobalC** (globalc.es, Campanar) | Psicología clínica + MSC/mindfulness. El rival más directo | Title "Mindfulness, Autocompasion y Psicologia clinica - Valencia"; H1 claro; JSON-LD `Organization` + `LocalBusiness`; una URL por edición con ciudad y fecha en el título ("Curso Intensivo MSC Valencia - Abril 2026"); profesorado con credenciales (Teacher Trainer MSC); página propia del retiro anual. Apoyado por mindfulnessyautocompasion.com, que ocupa 4 de 10 resultados para MSC | Squarespace, descriptions pobres; sólo 2 reseñas en Google |
| **Clínica NYR** (clinicanyr.com/mindfulness) | Clínica de neurociencias con curso de mindfulness | Nº 1–2 para "mindfulness valencia" y "curso mindfulness valencia". Title "Curso de Mindfulness en Valencia【2026】- También online"; description con llamada a la acción; precio visible (280 €), formato, sesión gratuita de introducción, docente con nombre; 4,8 (221) en Google | TTFB de 5,1 s en mi prueba; 43 hojas de estilo |
| **CODA Salud Mental** (codasaludmental.es) | Centro de salud mental | La mejor base técnica: 38 KB de HTML, 1 script, JSON-LD `MedicalBusiness` + `FAQPage`; arquitectura `/servicios/mindfulness/` y `/actividades/retiros/`; aparece en mindfulness, MBCT y retiros | Sólo 450 palabras en la página |
| **Centro Clínico Amado** | Clínica con cursos MBPM (Respira Vida) | Title "Cursos de Mindfulness en Valencia - Plazas abiertas…"; H2 "Próximo curso presencial en 2027", "Beneficios respaldados por la evidencia", "Profesorado", "Opiniones de los participantes", vídeo; precio (360 €) y certificado | 34 scripts, 33 CSS |
| **Grupo Psicoactiva** | Centro de psicología con cursos | Páginas por combinación servicio+ciudad ("Psicólogos Mindfulness clínico Valencia"); aparece en 5 de las consultas | H1 genérico "CURSOS Y FORMACIONES" |
| **Clínica Miralles** (forense) | Clínica psicológica | Página `/psicologia-juridica-forense-valencia/` con 1.500 palabras, nombres de las peritos, tipos de informe por área del derecho, horas de trabajo que implica; JSON-LD `Service` | — |
| **Consciencia Centro** | Psicología + mindfulness | Nº de colegiada visible junto al nombre ("Colegiada nº CV15806") y nº de registro de centro sanitario ("Centro sanitario nº 43690"); JSON-LD `LocalBusiness`; calle en el title | Wix, 1 MB de HTML |
| **Centro Budista / KMC / Instituto Mithila** | Centros de meditación | Dominan "meditación valencia"; agenda semanal clara, clases abiertas sin reserva, muchas reseñas | No son competencia clínica |

Patrones que repiten los que ganan [INFERIDO]:

1. Servicio + "Valencia" en title y H1 de una página dedicada.
2. Ediciones con fecha, precio, formato y docente visibles sin tener que abrir un formulario.
3. `LocalBusiness`/`MedicalBusiness` y, en los mejores, `FAQPage` o `Service`.
4. Credenciales verificables junto al nombre del profesional.
5. Volumen de reseñas en Google muy superior al de Metta.

---

## 6. Plan para la nueva web

### 6.1 Arquitectura de URLs

Principios: mantener `https://www.mettavalencia.com`, barra final, minúsculas, sin fechas ni números de edición en el slug, una URL estable por programa.

```
/                                         Portada
/cursos-mindfulness-valencia/             Hub de cursos (se conserva)
/cursos/introduccion-al-mindfulness/      Programa (se conserva: hoy nº 1)
/cursos/mbct/                             Programa MBCT (nueva; recibe 301)
/cursos/msc-mindfulness-autocompasion/    Programa MSC (nueva; recibe 301)
/cursos/mindfulness-y-aceptacion/         Programa (nueva; recibe 301)
/cursos/sangha/                           Grupo de práctica (se conserva)
/retiros-mindfulness/                     Hub de retiros (se conserva: hoy nº 4)
/retiros-mindfulness/urbanos/             Retiros urbanos
/retiros-mindfulness/silencio/            Retiro residencial
/agenda/                                  Calendario de próximas ediciones
/psicologia-clinica-valencia/             Servicio (se conserva)
/psicologia-clinica-valencia/ansiedad/    Subpáginas por problema (nuevas, según capacidad real)
/psicologia-forense/                      Servicio (se conserva; nuevo title y contenido)
/psiquiatria/                             Sólo si el servicio sigue activo
/equipo-profesional/                      Equipo (se conserva)
/equipo-profesional/{nombre}/             Fichas (se conservan las 5)
/recursos/meditaciones-guiadas/           Colección (se conserva: hoy nº 3)
/recursos/meditaciones-guiadas/{slug}/    Una por meditación o por serie (nuevas)
/recursos/poemas/                         Se conserva
/blog/                                    Índice (nueva; hoy /blog/ da 404)
/{slug-del-post}/                         Los 84 artículos, sin cambiar el slug
/contacto/                                Se conserva
/aviso-legal/ /politica-de-cookies/ …     Legales, con noindex
```

Sobre las ediciones: recomiendo que cada edición sea un bloque de datos dentro de la página del programa (fechas, horario, modalidad, precio, plazas) y no una URL nueva. Evita slugs del tipo `…-13a-edicion`, acumula enlaces y antigüedad en una sola URL y elimina los eventos caducados indexados. Si el sistema de inscripción necesita una URL por edición, que sea `/cursos/mbct/2026-12/` con canonical al programa cuando la edición termine.

Sobre los artículos: mantener los slugs en la raíz es lo más seguro. Moverlos a `/blog/{slug}/` obligaría a 84 redirecciones sin beneficio.

### 6.2 Mapa de redirecciones

**301 (contenido con equivalente)**

| Origen | Destino |
|---|---|
| `/cursos/categorias/programa-mbct/` | `/cursos/mbct/` |
| `/cursos/mbct-terapia-cognitiva-basada-en-mindfulness-8-sesiones-presencial/`, `/cursos/mbct-terapia-cognitiva-basada-en-mindfulness-8-sesiones/`, `/cursos/5340/` | `/cursos/mbct/` |
| `/cursos/etiquetas/mbct/`, `/cursos/etiquetas/terapia-cognitiva-basada-en-mindfulness/` | `/cursos/mbct/` |
| `/testimonial-category/mbct-terapia-cognitiva-basada-en-mindfulness/` | `/cursos/mbct/` |
| `/cursos/categorias/programa-msc/`, `/cursos/mindfulness-y-autocompasion-13a-edicion/` | `/cursos/msc-mindfulness-autocompasion/` |
| `/eventos-mindfulness-valencia/mindfulness-autocompasion-msc/`, `/ld-cursos/mindfulness-y-autocompasion-msc/`, `/testimonial-category/msc/` | `/cursos/msc-mindfulness-autocompasion/` |
| `/cursos/categorias/introduccion-mindfulness/`, `/cursos/iniciacion-al-mindfulness-tardes-27a-edicion/`, `/testimonial-category/introduccion/` | `/cursos/introduccion-al-mindfulness/` |
| `/cursos/categorias/mindfulness-y-aceptacion/`, `/cursos/mindfulness-y-aceptacion-abril-2027/` | `/cursos/mindfulness-y-aceptacion/` |
| `/cursos/categorias/grupo-de-practica-meditacion/`, `/cursos-mindfulness-valencia/sangha-grupo-practica-semanal/` | `/cursos/sangha/` |
| `/cursos/categorias/retiros-de-meditacion/`, `/eventos-mindfulness-valencia/retiros-mindfulness/`, `/cursos/retiro-de-mindfulness/`, `/testimonial-category/retiro-de-mindfulness-en-silencio/` | `/retiros-mindfulness/` (o `/silencio/`) |
| `/cursos/retiros-urbanos/`, `/cursos/retiros-urbanos-3/`, `/cursos/retiros-urbanos-los-cuatro-inconmesurables/` | `/retiros-mindfulness/urbanos/` |
| `/eventos-mindfulness-valencia/`, `/cursos/` | `/agenda/` o `/cursos-mindfulness-valencia/` |
| `/cursos/regulacion-emocional-basada-en-mindfulness/`, `/cursos/cambio-consciente-…/`, `/cursos/aventura-consciente-ventadelmoro/`, `/cursos/regala-mindfulness/` | Programa equivalente si sigue ofreciéndose; si no, `/cursos-mindfulness-valencia/` |
| `/author/admin/` | `/equipo-profesional/amparo-perez-das/` |
| `/author/e4johna/` | `/equipo-profesional/` |
| `/categoria/blog/` | `/blog/` |
| `/categoria/blog/mindfulness/`, `/compasion/`, `/emociones/`, `/amabilidad/`, `/practicas-informales/` | `/blog/categoria/{slug}/` si se mantienen categorías; si no, `/blog/` |
| `/categoria/noticias/`, `/categoria/galeria/`, `/categoria/uncategorized/`, `/categoria/felicidad/`, `/categoria/cais/`, `/categoria/instructor-a/` | `/blog/` |
| `/localizacion/metta-centre*`, `/localizacion/c-la-guardia-civil-23-*` (16 URLs), `/localizacion/` | `/contacto/` |
| `/mas-informacion-sobre-las-cookies/` | `/politica-de-cookies/` |
| `/sitemap_index.xml` | Sitemap nuevo, si cambia de nombre |

**410 (sin equivalente)**

- Las 446 páginas de adjunto. Excepción: las que Search Console muestre con clics o enlaces, que irían con 301 a su entrada.
- Localizaciones de sedes ajenas (Casa Betania, Mas de Madalena, Montiel, etc.: 19 URLs).
- Lecciones, temas y cuestionarios de LearnDash (19 URLs) y `/ld-cursos/`.
- Etiquetas de entradas (12) y de eventos (`/cursos/etiquetas/mindfulness/`, `/amparo-perez-das/`).
- `/testimonial-category/aventura-consciente/`, `/cais/`, `/crianza-consciente/`, `/donaciones/`.
- `/eventos-mindfulness-valencia/ubicaciones/`, `/categorias/`, `/etiquetas/`, `/mis-reservas/`.
- `/wp-login.php`, `/wp-json/*`, `/feed/`, `/?s=`, `/xmlrpc.php`.

**Se mantienen con `noindex`**: aviso legal, cookies, condiciones de reserva, política de cancelación, formulario de inscripción, instrucciones de Zoom.

**Archivos**: conservar las rutas de `/wp-content/uploads/…` de los `.mp3` y de las imágenes enlazadas desde artículos, o redirigirlas una a una. Las 280 referencias a audio y cualquier enlace externo a ellas se romperían si no. Decidir si el PDF del CV debe seguir público.

### 6.3 Plantillas de title y description

Longitudes orientativas: title ≤ 60 caracteres, description 140–155. Marca al final y en formato "Metta Centre Valencia", no en mayúsculas.

| Tipo | Title | Description |
|---|---|---|
| Portada | Mindfulness y psicología en Valencia · Metta Centre | Centro de mindfulness y psicología clínica en Benimaclet (Valencia). Cursos MBCT y MSC, retiros y terapia con psicólogas colegiadas. Tel. 630 173 362. |
| Hub de cursos | Cursos de mindfulness en Valencia (presencial y online) · Metta Centre | Introducción al mindfulness, MBCT, MSC y grupo de práctica en Valencia. Consulta fechas, horarios y plazas de las próximas ediciones. |
| Programa | {Programa}: curso en Valencia · Metta Centre → "MBCT en Valencia: Terapia Cognitiva Basada en Mindfulness · Metta Centre" | Programa MBCT de 8 semanas en Valencia, presencial y online, con Amparo Pérez Das, psicóloga clínica. Próxima edición: {fecha de inicio}. |
| Retiros | Retiros de mindfulness en Valencia · Metta Centre | Retiros de silencio y retiros urbanos de mindfulness y compasión cerca de Valencia. Próximas fechas, programa e inscripción. |
| Servicio de psicología | {Servicio} en Valencia · Metta Centre → "Psicólogo forense en Valencia: informes periciales · Metta Centre" | Informes periciales psicológicos en Valencia: familia, penal, laboral y civil. Perito psicóloga colegiada, con ratificación en juicio. |
| Ficha de equipo | {Nombre}, {titulación} en Valencia · Metta Centre | {Nombre}, {titulación}, colegiada nº {nº}. Especializada en {áreas}. Consulta en Metta Centre, Valencia, y online. |
| Artículo | {Título del artículo} · Metta Centre | Resumen propio de 150 caracteres que responda a la pregunta del título; no el primer párrafo cortado |
| Meditación guiada | {Título}: meditación guiada de {min} min · Metta Centre | Meditación guiada de {tema} ({min} minutos) por Amparo Pérez Das, psicóloga clínica. Escúchala gratis. |
| Contacto | Contacto y cómo llegar · Metta Centre Valencia | C/ La Guardia Civil, 23, Benimaclet (46020 Valencia). Teléfono y WhatsApp 630 173 362. Horario, mapa y transporte. |

Un solo H1 por página, distinto del title pero con la misma intención: "Curso MBCT en Valencia: Terapia Cognitiva Basada en Mindfulness".

### 6.4 JSON-LD por tipo de página

Notas previas:

- Los valores entre llaves `{…}` son datos que no he podido verificar (nº de colegiado, precio, nº de registro sanitario, horario definitivo). No deben publicarse inventados.
- **Subtipo de negocio**: recomiendo `MedicalBusiness` (es subtipo de `LocalBusiness`). Si el centro está inscrito como centro sanitario en la Conselleria, `MedicalClinic` es más preciso. `HealthAndBeautyBusiness` no encaja con una actividad sanitaria regulada. Hasta donde sé, schema.org no tiene un tipo `Psychologist`; sí `Psychiatric` como subtipo de `MedicalBusiness`, apropiado sólo si se mantiene la psiquiatría. Conviene confirmarlo en schema.org al implementarlo.
- No marcar testimonios propios como `Review`/`AggregateRating` del negocio: Google no muestra estrellas para reseñas alojadas por el propio negocio sobre sí mismo. Los testimonios se muestran en HTML sin marcado.
- Validar con la Prueba de resultados enriquecidos y con validator.schema.org antes de publicar.

**Negocio (en todas las páginas, por referencia `@id`)**

```json
{
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  "@id": "https://www.mettavalencia.com/#organization",
  "name": "Metta Centre Valencia",
  "alternateName": "Metta Centre",
  "description": "Centro de mindfulness y psicología clínica en Valencia. Cursos MBCT y MSC, retiros de meditación y terapia psicológica.",
  "url": "https://www.mettavalencia.com/",
  "telephone": "+34630173362",
  "email": "info@mettavalencia.com",
  "logo": "https://www.mettavalencia.com/{ruta-logo}.png",
  "image": "https://www.mettavalencia.com/{foto-del-centro}.jpg",
  "foundingDate": "{año, a confirmar}",
  "founder": { "@id": "https://www.mettavalencia.com/equipo-profesional/amparo-perez-das/#person" },
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Carrer de la Guàrdia Civil, 23, Esc. 3, Pta. 1",
    "addressLocality": "València",
    "addressRegion": "Valencia",
    "postalCode": "46020",
    "addressCountry": "ES"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": 39.4810302, "longitude": -0.3559894 },
  "hasMap": "https://www.google.com/maps/place/?q=place_id:{place_id}",
  "areaServed": { "@type": "City", "name": "València" },
  "openingHoursSpecification": [
    { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Thursday"], "opens": "09:00", "closes": "20:00" },
    { "@type": "OpeningHoursSpecification", "dayOfWeek": "Wednesday", "opens": "09:00", "closes": "17:00" },
    { "@type": "OpeningHoursSpecification", "dayOfWeek": "Friday", "opens": "09:00", "closes": "15:00" }
  ],
  "medicalSpecialty": "{a confirmar: p. ej. Psychiatric sólo si hay psiquiatría}",
  "knowsAbout": ["Mindfulness", "Terapia Cognitiva Basada en Mindfulness (MBCT)", "Mindfulness y Autocompasión (MSC)", "Psicología clínica", "Psicología forense"],
  "sameAs": [
    "https://www.instagram.com/valenciamettacentre/",
    "https://www.facebook.com/MindfulnessPsicologiayCoaching",
    "https://www.youtube.com/channel/UCYZi95p7PPpucYRuXJUsy3A",
    "https://www.linkedin.com/company/metta-centre"
  ]
}
```

El horario del ejemplo es el que replica trustlocal.es desde Google y contradice el de Instagram: confirmar antes de publicar.

**Programa con ediciones (`Course` + `CourseInstance`)** — datos reales de la edición MBCT publicada

```json
{
  "@context": "https://schema.org",
  "@type": "Course",
  "@id": "https://www.mettavalencia.com/cursos/mbct/#course",
  "name": "MBCT: Terapia Cognitiva Basada en Mindfulness",
  "description": "Programa de 8 sesiones más una sesión de retiro que combina la terapia cognitivo-conductual con la práctica de la atención plena. Nivel fundacional del itinerario de formación de instructores MBCT.",
  "url": "https://www.mettavalencia.com/cursos/mbct/",
  "inLanguage": "es",
  "provider": { "@id": "https://www.mettavalencia.com/#organization" },
  "educationalCredentialAwarded": "Certificado de asistencia (con el 90 % de asistencia)",
  "offers": { "@type": "Offer", "category": "Paid", "price": "{precio}", "priceCurrency": "EUR" },
  "hasCourseInstance": [{
    "@type": "CourseInstance",
    "name": "MBCT – edición diciembre 2026",
    "courseMode": ["Onsite", "Online"],
    "startDate": "2026-12-14",
    "endDate": "2027-02-15",
    "courseSchedule": {
      "@type": "Schedule",
      "repeatFrequency": "P1W",
      "byDay": "https://schema.org/Monday",
      "startTime": "18:30",
      "endTime": "21:00",
      "repeatCount": 8
    },
    "instructor": { "@id": "https://www.mettavalencia.com/equipo-profesional/amparo-perez-das/#person" },
    "location": { "@id": "https://www.mettavalencia.com/#organization" }
  }]
}
```

**Retiro o actividad puntual (`Event`)**

```json
{
  "@context": "https://schema.org",
  "@type": "Event",
  "name": "Retiro de yoga y meditación – diciembre 2026",
  "startDate": "2026-12-11T{hora}+01:00",
  "endDate": "2026-12-13T{hora}+01:00",
  "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
  "eventStatus": "https://schema.org/EventScheduled",
  "location": {
    "@type": "Place",
    "name": "{nombre de la casa de retiros}",
    "address": { "@type": "PostalAddress", "addressLocality": "Tales", "addressRegion": "Castellón", "addressCountry": "ES" }
  },
  "organizer": { "@id": "https://www.mettavalencia.com/#organization" },
  "performer": { "@id": "https://www.mettavalencia.com/equipo-profesional/amparo-perez-das/#person" },
  "offers": { "@type": "Offer", "price": "{precio}", "priceCurrency": "EUR", "availability": "https://schema.org/InStock", "url": "https://www.mettavalencia.com/retiros-mindfulness/silencio/" },
  "image": "https://www.mettavalencia.com/{imagen}.jpg",
  "description": "{resumen}"
}
```

Fechas y lugar (11–13 de diciembre de 2026, Tales, Castellón) tomados de una publicación de Instagram del centro [OBSERVADO]; confirmar.

**Equipo (`Person`)**

```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://www.mettavalencia.com/equipo-profesional/amparo-perez-das/#person",
  "name": "Amparo Pérez Das",
  "jobTitle": "Psicóloga clínica y directora",
  "worksFor": { "@id": "https://www.mettavalencia.com/#organization" },
  "url": "https://www.mettavalencia.com/equipo-profesional/amparo-perez-das/",
  "image": "https://www.mettavalencia.com/{foto}.jpg",
  "alumniOf": { "@type": "CollegeOrUniversity", "name": "Universitat de València" },
  "hasCredential": [
    { "@type": "EducationalOccupationalCredential", "credentialCategory": "license", "name": "Psicóloga colegiada nº {CV-XXXXX}", "recognizedBy": { "@type": "Organization", "name": "Col·legi Oficial de Psicologia de la Comunitat Valenciana", "url": "https://www.cop-cv.org/" } },
    { "@type": "EducationalOccupationalCredential", "name": "Especialista en Psicología Clínica" },
    { "@type": "EducationalOccupationalCredential", "name": "{acreditación MBCT / MSC, a confirmar}" }
  ],
  "knowsAbout": ["Mindfulness", "MBCT", "Autocompasión (MSC)", "Conductas adictivas"],
  "sameAs": ["https://www.linkedin.com/in/{perfil}"]
}
```

Titulación y trayectoria tomadas de la ficha actual ("En el año 89 terminé mis estudios de Psicología en la Universidad de Valencia y más tarde obtuve la Especialidad en Clínica"). Repetir para Roque López Camps, Marta López Such y Rosa Montolio Pastor con sus datos.

**Artículo (`BlogPosting`)**

```json
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Mindfulness en Valencia: cómo empezar tu práctica",
  "datePublished": "2025-09-15T08:58:03+00:00",
  "dateModified": "{fecha de la última revisión}",
  "author": { "@id": "https://www.mettavalencia.com/equipo-profesional/amparo-perez-das/#person" },
  "reviewedBy": { "@id": "https://www.mettavalencia.com/equipo-profesional/amparo-perez-das/#person" },
  "publisher": { "@id": "https://www.mettavalencia.com/#organization" },
  "mainEntityOfPage": "https://www.mettavalencia.com/mindfulness-en-valencia-como-empezar-tu-practica/",
  "image": "https://www.mettavalencia.com/wp-content/uploads/2025/09/minfulness-en-valencia-como-empezar-tu-practica.jpg",
  "inLanguage": "es"
}
```

`reviewedBy` está definido para `WebPage`; si el validador lo rechaza en `BlogPosting`, moverlo al nodo `WebPage` de la misma página.

**Meditación guiada (`AudioObject`)**

```json
{
  "@context": "https://schema.org",
  "@type": "AudioObject",
  "name": "Meditación de la mañana",
  "description": "{resumen de 1–2 frases}",
  "contentUrl": "https://www.mettavalencia.com/wp-content/uploads/2021/04/Meditacion-de-la-manana.mp3",
  "encodingFormat": "audio/mpeg",
  "duration": "PT18M19S",
  "inLanguage": "es",
  "creator": { "@id": "https://www.mettavalencia.com/equipo-profesional/amparo-perez-das/#person" },
  "isPartOf": { "@type": "CreativeWorkSeries", "name": "Anclajes al momento presente" },
  "isAccessibleForFree": true,
  "transcript": "{transcripción, si se publica}"
}
```

`AudioObject` no genera un resultado enriquecido propio en Google; su valor es que el contenido sea interpretable por buscadores y asistentes.

**Migas (`BreadcrumbList`)**

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://www.mettavalencia.com/" },
    { "@type": "ListItem", "position": 2, "name": "Cursos de mindfulness", "item": "https://www.mettavalencia.com/cursos-mindfulness-valencia/" },
    { "@type": "ListItem", "position": 3, "name": "MBCT" }
  ]
}
```

**Preguntas frecuentes (`FAQPage`)**

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    { "@type": "Question", "name": "¿Necesito experiencia previa para hacer el MBCT?",
      "acceptedAnswer": { "@type": "Answer", "text": "No. El programa no requiere experiencia ni conocimientos previos en mindfulness, pero sí el compromiso de mantener una práctica diaria de meditación durante las ocho semanas." } },
    { "@type": "Question", "name": "¿El curso se puede seguir online?",
      "acceptedAnswer": { "@type": "Answer", "text": "Sí. La edición de diciembre de 2026 se imparte en formato presencial y online." } }
  ]
}
```

Las respuestas salen del texto actual de la página de MBCT. Google restringió hace tiempo el resultado enriquecido de FAQ a sitios gubernamentales y de salud de gran autoridad, así que no hay que esperar desplegables en la SERP; el marcado sigue siendo útil para que las respuestas se entiendan y se citen.

### 6.5 E-E-A-T para contenido de salud mental (YMYL)

Situación actual [OBSERVADO]: ninguna ficha muestra nº de colegiado; los artículos no enlazan a la ficha de la autora; varios son traducciones o adaptaciones de terceros ("Por Rick Hanson") sin indicar permiso ni fuente; no hay fecha de revisión; no hay aviso de crisis.

| Medida | Prioridad |
|---|---|
| Ficha de cada profesional con nº de colegiado (COPCV), titulación, habilitación sanitaria (PGS o especialista en clínica), acreditaciones de MBCT/MSC con la entidad que las emite, y enlace al perfil público que lo respalde | Alto |
| Si el centro tiene nº de registro de centro sanitario, mostrarlo en el pie y en contacto | Alto |
| Cada artículo de salud: autora con enlace a su ficha, "Revisado por {nombre}, colegiada nº …", fecha de publicación y de última revisión | Alto |
| Referencias a estudios con enlace (los artículos ya citan investigaciones como Krejtz et al., 2016, sin enlazar) | Medio |
| En traducciones y adaptaciones, indicar autor original, fuente y permiso; valorar `noindex` si son reproducciones casi literales | Medio |
| Aviso visible en páginas de psicología y artículos sobre ansiedad, depresión o conducta suicida: el contenido no sustituye la atención profesional; en una emergencia, 112 o línea 024 | Alto |
| Página "Sobre Metta Centre" con historia, enfoque terapéutico, colaboraciones (jornadas, medios como À Punt y Gestión Radio, instituciones) y fotos reales del espacio y del equipo | Medio |
| Revisar los artículos generados con plantilla SEO de 2025–2026 (introducciones que repiten la palabra clave) para que aporten experiencia clínica propia | Medio |
| Describir con precisión qué acredita cada curso. La página de MBCT afirma que es el nivel fundacional "acreditado por la Universidad de Bangor": enlazar la fuente que lo respalda | Medio |

### 6.6 Estrategia de contenido local

Sin páginas puerta: una sola sede, así que nada de páginas clonadas por barrio o municipio. Lo que sí tiene sentido:

- **Página de contacto como página de ubicación real**: cómo llegar a Benimaclet en metro, tranvía y EMT, aparcamiento, accesibilidad del edificio, instrucciones del portero (ya están en el pie), fotos de la entrada, mapa.
- **Una mención natural a Benimaclet y a la zona universitaria** en portada, contacto y psicología clínica. La consulta "psicólogo benimaclet" la ganan portadas que simplemente lo dicen en el title.
- **Páginas por servicio**, cada una con qué es, para quién, cómo es el proceso, quién lo atiende, modalidad, precio u horquilla, preguntas frecuentes y llamada a la acción:
  - Cursos: Introducción, MBCT, MSC, Mindfulness y Aceptación, Sangha, Retiros (silencio y urbanos), mindfulness para empresas e instituciones (hay casos reales: Sesame, IES La Vereda, residencias).
  - Psicología: terapia individual de adultos, jóvenes, pareja; por problema, sólo donde haya especialista (adicciones — Roque López; trauma y duelo — Marta López; ansiedad y depresión con enfoque de mindfulness y compasión).
  - Forense: informes periciales por ámbito (familia, penal, laboral, civil), proceso, plazos, ratificación, perito responsable (Rosa Montolio).
- **Contenido que sólo Metta puede escribir**: crónicas de retiros con el lugar concreto, resultados de programas en instituciones locales, entrevistas en medios valencianos. Ya existe en el blog; hay que enlazarlo desde las páginas de servicio.
- **Online**: indicar con claridad qué cursos y terapias se ofrecen a distancia; amplía el área sin crear páginas por ciudad.

### 6.7 Búsqueda con IA (GEO)

Punto de partida: Google ya cita a Metta en la Vista con IA de "mindfulness valencia", con datos de la portada (MBCT desde diciembre de 2026, MSC en febrero de 2027) [OBSERVADO]. Lo que se publique en la portada y en las páginas de programa es lo que los asistentes repetirán, así que tiene que ser correcto y estar en HTML.

- Datos clave en HTML renderizado en servidor, sin depender de JavaScript: fechas, horario, modalidad, precio, docente, dirección.
- Cada página de programa empieza con un párrafo de 2–3 frases que se entienda fuera de contexto: qué es, cuánto dura, dónde, quién lo imparte, para quién.
- Preguntas frecuentes reales con respuestas cortas y autosuficientes.
- Corregir "Precio: 0,00€": un asistente lo citará tal cual.
- Coherencia de entidad: mismo nombre, dirección y teléfono en web, Google, redes y directorios; `sameAs` en el JSON-LD.
- No bloquear rastreadores de IA en `robots.txt` salvo decisión expresa del centro.
- `llms.txt`: opcional y de utilidad no demostrada; los grandes buscadores no han confirmado usarlo. El actual, generado por un plugin, lista artículos y apunta a un sitemap que redirige. Si se mantiene, que sea breve y curado a mano: quién es Metta, servicios con enlace, equipo, contacto. Prioridad baja.
- Presencia en fuentes que los asistentes consultan: Google Maps con más reseñas, Doctoralia, el ranking de psicologiaymente.com ("Los 4 mejores cursos de Mindfulness en Valencia" aparece en casi todas las consultas; Metta no pareció estar incluida en lo que vi del resultado, a comprobar), directorios oficiales de MBCT/MSC.

### 6.8 Enlazado interno

- Portada → 4–6 programas y 3 servicios con texto de enlace descriptivo ("Curso MBCT en Valencia"), no "INSCRIPCIÓN" o "Ver más".
- Hub de cursos → cada programa; cada programa → su docente, programas relacionados (Introducción → MBCT → MSC → retiros), artículos del tema y meditaciones de práctica.
- Cada artículo → un programa o servicio pertinente dentro del cuerpo, y la ficha de su autora. Los artículos antiguos sobre MBCT y autocompasión deben enlazar a la página de programa nueva.
- Fichas del equipo → servicios que atiende cada persona, sus artículos y sus meditaciones.
- Meditaciones guiadas → el curso del que forman parte.
- Migas visibles en todas las páginas interiores.
- Pie con NAP, horario y enlaces a servicios principales.
- Ninguna página importante a más de 2 clics de la portada; ningún huérfano (hoy `/psiquiatria/` lo es respecto al menú).

### 6.9 Requisitos técnicos de la nueva web

| Requisito | Prioridad |
|---|---|
| HTML completo en la respuesta del servidor (estático o SSR); nada de contenido que dependa de JS en cliente | Crítico |
| `title`, description, canonical absoluto, `og:*`, `lang="es"` por plantilla | Crítico |
| Sitemap XML sólo con URLs canónicas e indexables, con `lastmod` real | Crítico |
| Trailing slash coherente con el sitio actual y redirección de la variante contraria | Crítico |
| 404 real para lo inexistente y 410 para lo retirado; nunca 200 "blandos" | Alto |
| Imágenes AVIF/WebP, `srcset`/`sizes`, `width`/`height`, `loading="lazy"` bajo el pliegue, `fetchpriority="high"` en la LCP, `alt` descriptivo | Alto |
| Sin carrusel en la portada; una imagen principal ligera | Alto |
| Fuentes autoalojadas, 1–2 familias, `font-display: swap`, precarga de la principal | Medio |
| Analítica y consentimiento: un solo contenedor, cargado tras el consentimiento, sin duplicar `gtag` | Medio |
| Caché: HTML cacheable en CDN, estáticos con hash y `immutable` de un año | Medio |
| HSTS, quitar `x-powered-by`, una sola redirección desde `http://` sin www | Medio |
| Objetivos de laboratorio en móvil: LCP < 2,5 s, CLS < 0,1, TBT < 200 ms | Alto |
| Accesibilidad: etiquetas en formularios, jerarquía de encabezados, nombres en enlaces (lo que hoy falla en Lighthouse) | Medio |

### 6.10 Checklist de migración

**Antes**

- [ ] Exportar de Search Console (16 meses): páginas con clics e impresiones, consultas, enlaces externos por página de destino.
- [ ] Rastrear el sitio actual completo y guardar URL, estado, title, canonical e inlinks.
- [ ] Inventariar los enlaces externos que apuntan a adjuntos, PDF y `.mp3`.
- [ ] Completar el mapa de la sección 6.2 con cualquier URL que tenga clics o enlaces y no esté contemplada.
- [ ] Congelar slugs de los 84 artículos y de las páginas marcadas "se conserva".
- [ ] Migrar contenido, `alt` de imágenes, fechas de publicación y de modificación originales.
- [ ] Guardar medición base: posiciones de la sección 4, datos de PageSpeed de la 2.3, clics semanales.
- [ ] Entorno de pruebas con `noindex` y autenticación; comprobar que el `noindex` **no** pasa a producción.

**Lanzamiento**

- [ ] Redirecciones 301 en servidor o edge, de un solo salto, probadas con la lista completa de URLs antiguas.
- [ ] 410 para lo retirado.
- [ ] `robots.txt` y sitemap nuevos; enviar el sitemap en Search Console.
- [ ] Verificar canonicals, `noindex` sólo donde toca y JSON-LD en la Prueba de resultados enriquecidos.
- [ ] Mantener el etiquetado de analítica (GA4 `G-3W55Z8HE19`, GTM `GTM-MCSGNL5K`) o documentar el cambio para no perder la serie.
- [ ] Inspeccionar e indexar manualmente portada, hub de cursos y programas.
- [ ] Actualizar la URL del sitio en el Perfil de Google, redes y directorios si alguna enlaza a una página que cambia.

**Después (8 semanas)**

- [ ] Revisar a diario la primera semana los informes de Páginas e Indexación en Search Console: 404, redirecciones, "Rastreada: actualmente sin indexar".
- [ ] Comparar clics e impresiones por URL antigua frente a su destino.
- [ ] Repetir las consultas de la sección 4 a las 2, 4 y 8 semanas.
- [ ] Mantener las redirecciones al menos un año; en la práctica, indefinidamente.
- [ ] No cambiar a la vez dominio, estructura y contenido de las páginas que posicionan: en MBCT, MSC, Introducción y Retiros, conservar el texto esencial en la primera versión y mejorarlo después.

---

## 7. Prioridades consolidadas

| Prioridad | Acción |
|---|---|
| Crítico | Mapa de 301/410 validado con Search Console, incluidas las URLs de categoría de eventos |
| Crítico | Páginas de programa permanentes y fin de las URLs por edición |
| Crítico | `MedicalBusiness` + `Course`/`CourseInstance` + `Person` en JSON-LD |
| Crítico | Title, description y H1 por plantilla; portada la primera |
| Crítico | Sacar del índice adjuntos, localizaciones, LearnDash, etiquetas, autores y utilidades |
| Alto | Imágenes optimizadas y portada sin carrusel |
| Alto | Fichas de equipo con nº de colegiado y acreditaciones; autoría y revisión en artículos |
| Alto | Plan de reseñas en Google; horario unificado |
| Alto | Corregir la dirección en Páginas Amarillas |
| Alto | Página de psicología forense rehecha; hub de cursos con title "Cursos de mindfulness en Valencia" |
| Alto | Corregir "Precio: 0,00€" o mostrar el precio real |
| Medio | Meditaciones guiadas con URL propia y `AudioObject` |
| Medio | Páginas de terapia por problema y mención de Benimaclet |
| Medio | Ficha de centro en Doctoralia, directorio del COPCV, directorios MBCT/MSC |
| Medio | Retirar el marcado `Review` de testimonios propios |
| Medio | HSTS, caché de HTML, una sola redirección |
| Medio | Decidir sobre psiquiatría (página, menú y nombre en Google) |
| Bajo | `llms.txt` curado |
| Bajo | Limpiar el enlace de YouTube (`?view_as=subscriber`) y el texto "outdated browser" |

## 8. Lo que no se pudo verificar

- Datos de campo de Core Web Vitals: no existen en CrUX para este sitio.
- Tráfico, consultas reales y enlaces entrantes: requieren Search Console.
- PageSpeed de la página de MSC: el análisis no terminó.
- Horario completo en Google Maps: tomado de un agregador.
- Presencia en el listado de webs del COPCV, en Top Doctors y en los directorios oficiales de MBCT/MSC.
- Contenido de las fichas de Cylex y Docfav (no se pudieron abrir).
- Si el canonical erróneo afecta a las seis categorías de evento o sólo a la comprobada.
- Si el servicio de psiquiatría sigue activo y si los cursos tienen el precio que muestra la web.
- Volúmenes de búsqueda de cualquier término.
