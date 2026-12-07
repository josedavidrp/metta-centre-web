# Análisis de stack para la nueva web de METTA CENTRE VALENCIA

Fecha del análisis: 7 de diciembre de 2026.
Alcance: sólo investigación. No se ha creado ningún proyecto ni instalado nada.

Convenciones:

- Cada dato lleva su fuente entre corchetes, p. ej. [F1]; la lista completa está al final.
- "(no verificado)" marca lo que procede de conocimiento previo o de una sola fuente secundaria y no pude confirmar en documentación oficial durante esta sesión.
- Los datos de Core Web Vitals (CWV) son datos de campo (Chrome UX Report) agregados por HTTP Archive, mes de octubre de 2026 (el último publicado), consultados directamente en la API del Technology Report [F1].

---

## 1. Resumen ejecutivo

### Recomendación

| Capa | Elección | Versión verificada |
|---|---|---|
| Framework | **Astro**, salida estática (prerender) con el adaptador de Cloudflare sólo para formularios | 7.4.x (7.0 el 22-jun-2026; 7.4 el 15-oct-2026) [F2][F3] |
| Contenido | **Colecciones de contenido de Astro en git** (Markdown + YAML/JSON, esquemas Zod) | API `src/content.config.ts` + `glob()` [F4] |
| Editor para personal no técnico | **Pages CMS** (alojado, gratuito, invitación por email, no añade nada al sitio). Alternativa equivalente a evaluar en un spike de medio día: **Keystatic** | Pages CMS 2.1.8 [F20]; `@keystatic/astro` con soporte de Astro 7 [F18] |
| Estilos | **Tailwind CSS v4** (configuración CSS-first con `@theme`) + CSS nativo para transiciones y animaciones | 4.3.5 (6-nov-2026) [F30] |
| Transiciones de página | **View Transitions nativas entre documentos** (`@view-transition { navigation: auto }`), sin JS | Chrome/Edge 126+, Safari 18.2+, Firefox 162 (8-dic-2026) [F25][F26] |
| Animaciones de scroll | **CSS scroll-driven animations** (`animation-timeline: view()`), dentro de `@supports` y `prefers-reduced-motion` | Baseline "newly available" desde el 27-oct-2026 [F27] |
| Formularios | **Astro Actions** (`accept: 'form'` + Zod) ejecutadas en un Worker + **Cloudflare Turnstile** + email transaccional y newsletter con **Brevo** (UE) | [F5][F6d][F33] |
| Hosting | **Cloudflare Workers con static assets** (plan Free) | [F12][F13] |
| Analítica | **Cloudflare Web Analytics** (gratis, sin cookies); subir a Plausible si hacen falta objetivos/embudos | [F35] |

### Por qué

1. **Es el framework con mejor resultado real en CWV de todos los candidatos con muestra amplia.** En octubre de 2026 el 72,2 % de los orígenes móviles hechos con Astro aprueban los tres Core Web Vitals, frente al 53,0 % de toda la web, 49,0 % de WordPress, 48,5 % de SvelteKit, 37,2 % de Next.js, 32,9 % de Remix, 28,0 % de Nuxt y 36,5 % de los sitios con Slider Revolution (que es el punto de partida de este proyecto) [F1].
2. **El tipo de sitio coincide exactamente con el caso de uso de Astro**: ~130 páginas de contenido, casi todo estático, con dos o tres piezas dinámicas (formularios). Astro genera HTML sin JavaScript de framework por defecto y sólo hidrata lo que se marque como isla.
3. **La plataforma web ya cubre la prioridad 2 sin librerías**: las transiciones entre páginas y las animaciones ligadas al scroll son hoy CSS nativo en los tres motores (Firefox era el último y cerró ambos huecos entre octubre y diciembre de 2026) [F25][F26][F27]. Eso significa "experiencia fluida" con 0 kB de JS de animación.
4. **Coste real de hosting: 0 €/mes** con uso comercial permitido. En Cloudflare las peticiones a ficheros estáticos son gratuitas e ilimitadas y el plan Free incluye 100.000 peticiones/día de función, de sobra para los formularios [F12][F13]. Vercel Hobby prohíbe el uso comercial [F14]; Netlify Free lo permite pero pausa todos los sitios al agotar 300 créditos/mes [F14][F15].
5. **Alineación de proveedor**: el equipo de Astro pertenece a Cloudflare desde el 16-ene-2026 (el framework sigue siendo MIT y multiplataforma) [F10]. El adaptador de Cloudflare es el que mejor paridad dev/producción tiene desde Astro 6 [F3][F8].
6. **Contenido en ficheros = mínimo mantenimiento y cero dependencia**: sin base de datos, sin plugins que parchear, historial y copias de seguridad gratis en git. El editor visual es intercambiable porque el formato (Markdown/YAML) no cambia.

### Segundo mejor stack

- **Si falla la edición basada en git para el personal del centro**: mantener Astro y cambiar sólo el CMS a **Sanity** (plan gratuito: 20 usuarios, 10.000 documentos [F22]); el sitio sigue siendo estático y se reconstruye por webhook.
- **Si el proyecto deja de ser un sitio de contenido** (área de alumnos con login, pagos, panel de reservas en tiempo real): **SvelteKit 3** con prerender + adaptador de Cloudflare. Es el segundo framework en CWV reales (48,5 %) [F1] y permite combinar páginas prerenderizadas con aplicación.

---

## 2. Matriz comparativa de frameworks

### 2.1 Datos de campo (HTTP Archive / CrUX, octubre de 2026, móvil) [F1]

"Aprueba CWV" = porcentaje de orígenes con LCP, INP y CLS buenos a la vez. Calculado como `good_number / tested` a partir de la API del Technology Report.

| Tecnología | Aprueba CWV (móvil) | LCP bueno | INP bueno | CLS bueno | Aprueba CWV (escritorio) | JS mediano por página (móvil) | Peso total mediano | Orígenes (móvil) |
|---|---|---|---|---|---|---|---|---|
| Eleventy | 84,3 % | 90,1 % | 89,3 % | 96,6 % | 88,6 % | 179 kB | 0,71 MB | 172 (muestra muy pequeña) |
| **Astro** | **72,2 %** | 82,5 % | 84,6 % | 93,8 % | 83,7 % | 390 kB | 1,29 MB | 53.101 |
| Toda la web | 53,0 % | 66,1 % | 78,9 % | 83,4 % | 61,1 % | 736 kB | 2,55 MB | 8.294.416 |
| WordPress (todo) | 49,0 % | 56,3 % | 90,0 % | 87,6 % | 54,0 % | 689 kB | 2,73 MB | 2.513.839 |
| SvelteKit | 48,5 % | 65,0 % | 71,8 % | 81,2 % | 62,7 % | 446 kB | 1,52 MB | 10.439 |
| Next.js | 37,2 % | 55,1 % | 60,1 % | 75,1 % | 58,4 % | 781 kB | 2,05 MB | 414.664 |
| WordPress + Elementor | 37,1 % | 42,1 % | 87,5 % | 89,0 % | 43,6 % | 746 kB | 2,97 MB | 828.921 |
| **Sitios con Slider Revolution** (situación actual) | **36,5 %** | 42,6 % | 91,0 % | 83,7 % | 36,7 % | 947 kB | 3,64 MB | 267.073 |
| Remix | 32,9 % | 44,0 % | 72,4 % | 73,8 % | 52,9 % | 1.047 kB | 2,39 MB | 4.322 |
| Nuxt | 28,0 % | 45,8 % | 63,0 % | 60,3 % | 41,2 % | 1.087 kB | 3,03 MB | 94.506 |
| React Router | 24,9 % | 38,7 % | 53,9 % | 65,1 % | 40,4 % | 967 kB | 2,63 MB | 199.263 |
| TanStack Start | 21,0 % | 28,3 % | 52,3 % | 83,5 % | 40,4 % | 446 kB | 1,58 MB | 22.165 |

Lectura correcta de la tabla:

- Es correlación, no causalidad. Cada población mezcla tipos de sitio distintos: Next.js, React Router y TanStack Start incluyen muchas aplicaciones y tiendas; Astro y Eleventy son mayoritariamente sitios de contenido. Para este proyecto eso juega a favor de la comparación, porque METTA es precisamente un sitio de contenido.
- La categoría "React Router" de HTTP Archive detecta la librería en cualquier modo (también SPAs antiguas), no sólo el modo framework v7/v8.
- El "JS mediano" es el JavaScript total que descarga la página mediana real (incluye terceros: analítica, mapas, vídeos), no el mínimo del framework. El mínimo de Astro es 0 kB de JS de framework en una página sin islas; el de Next.js, Nuxt, SvelteKit, React Router y TanStack Start es su runtime + hidratación.
- La debilidad de WordPress no es INP (90 % bueno) sino LCP (56 %) y TTFB (sólo el 23,6 % de orígenes WordPress tienen TTFB bueno; 19,1 % con Slider Revolution) [F1]. Un sitio estático en CDN ataca justo ese problema.
- Dato complementario: State of JS 2025 (publicado en febrero de 2026) sitúa a Astro como n.º 1 en satisfacción entre meta-frameworks por tercer año, con 39 puntos de ventaja sobre Next.js [F11].

### 2.2 Puntuación por prioridad (1 = malo, 5 = excelente) para ESTE sitio

Pesos aplicados: P1 ×6, P2 ×5, P3 ×4, P4 ×3, P5 ×2, P6 ×1 (orden de prioridades del encargo). Las puntuaciones son juicio propio apoyado en los datos de 2.1 y en la documentación citada; no son una medición.

| Candidato (versión) | P1 SEO/CWV | P2 UX fluida | P3 Edición | P4 Coste/mant. | P5 Formularios | P6 Datos estruct. | Total ponderado (máx. 105) |
|---|---|---|---|---|---|---|---|
| **Astro 7.4** | 5 | 5 | 4 | 5 | 4 | 5 | **99** |
| Eleventy 3.1.8 (v4 "Build Awesome" en alfa) | 5 | 4 | 3 | 4 | 2 | 4 | 82 |
| SvelteKit 3.4 | 4 | 5 | 4 | 4 | 5 | 4 | 91 |
| Next.js 16.5 | 3 | 4 | 4 | 2 | 5 | 5 | 75 |
| Nuxt 4.6 | 3 | 4 | 4 | 3 | 4 | 4 | 75 |
| React Router 8.5 (modo framework) | 3 | 4 | 3 | 3 | 5 | 3 | 72 |
| TanStack Start 1.17x | 2 | 4 | 3 | 3 | 5 | 3 | 66 |
| WordPress modernizado (tema de bloques, sin Slider Revolution) | 3 | 2 | 5 | 2 | 4 | 4 | 66 |
| WordPress headless + front estático | 4 | 4 | 5 | 1 | 3 | 4 | 77 |

Notas sobre versiones: Astro 7.4 [F2]; Next.js 16.5 del 2-dic-2026 [F9]; SvelteKit 3.4.0 como `latest` en npm y 3.0 publicado el 1-oct-2026 [F36]; Eleventy 3.1.8 estable y Build Awesome 4.0.0-alpha.12 [F37]; TanStack Start `@tanstack/react-start` 1.170.1 [F38]; Nuxt 4.6.4 y React Router 8.5.1 proceden de una única fuente secundaria [F39] (no verificado en fuente oficial).

---

## 3. Análisis por candidato (para este sitio)

### 3.1 Astro 7 (recomendado)

Novedades relevantes verificadas:

- Astro 6.0 (10-mar-2026): servidor de desarrollo sobre la Environment API de Vite, que ejecuta el runtime real de producción (workerd en Cloudflare); Zod 4; `astro/zod` [F3].
- Astro 7.0 (22-jun-2026): Vite 8 con Rolldown; compilador de `.astro` reescrito en Rust; Markdown/MDX procesado por defecto con Sätteri (Rust; GFM, tipografía inteligente e IDs de encabezado integrados); renderizado en cola; route caching estable; `src/fetch.ts` (Advanced Routing). Builds entre un 15 % y un 61 % más rápidos en sus pruebas [F2].
- 7.1 a 7.4: más directivas CSP, control de URLs de paginación, builds estáticos incrementales (experimental), `--timings`, prerenderizado en paralelo (experimental) [F2].

A favor:

- HTML estático por defecto; 0 kB de JS de framework si no hay islas. Mejor CWV de campo entre los candidatos con muestra amplia [F1].
- Colecciones de contenido con esquemas Zod y `reference()` entre colecciones: modelo natural para curso → ediciones → docentes [F4].
- `astro:assets`: `<Picture formats={['avif','webp']}>` y comportamiento responsivo de imágenes en build [F7].
- API de fuentes en la configuración (`fonts` + `fontProviders` + `<Font preload />`) con generación automática de fuentes de reserva ajustadas por métricas para evitar CLS [F6b].
- Actions con validación Zod de `FormData` y uso desde un `<form>` HTML sin JS [F5].
- i18n de rutas integrado (`i18n.locales`, `prefixDefaultLocale`) y `@astrojs/sitemap` con opción `i18n` para hreflang [F7b][F7c].
- Redirecciones declarativas en `astro.config` que el adaptador convierte en configuración del host [F7d].

En contra / puntos de atención:

- Tres majors en 18 meses (5 → 6 → 7). Las guías de actualización son buenas y existe `npx @astrojs/upgrade`, pero hay que presupuestar una actualización mayor al año [F2].
- El compilador Rust de v7 es estricto con HTML mal cerrado y `compressHTML` pasa a `'jsx'` por defecto (colapsa espacios como JSX): afecta al maquetar, no a un proyecto nuevo bien escrito [F2b].
- Las Actions requieren adaptador y ruta bajo demanda (error `ActionsWithoutServerOutputError` si no) [F5]. Implica que el despliegue es "estático + un Worker pequeño", no un directorio de ficheros puro.
- Las integraciones de terceros pueden ir por detrás de los majors (Keystatic tardó meses en dar soporte a Astro 6) [F19].

### 3.2 Next.js 16.5

- Estado: Cache Components activados por defecto en proyectos nuevos desde 16.4; PPR/prefetch parcial; Turbopack por defecto [F9][F9b].
- Para este sitio el problema es estructural: aunque todo se prerenderice, cada página envía el runtime de React y el payload RSC e hidrata. Resultado de campo: 37,2 % aprueba CWV en móvil, con INP bueno sólo en el 60,1 % [F1].
- `output: 'export'` (el modo que permitiría hosting estático barato) no admite Server Actions, redirects, headers, ISR, optimización de imágenes con el loader por defecto ni Cache Components [F9c]. Es decir, para tener formularios con server actions hay que desplegar con servidor.
- Hosting: el destino natural es Vercel, cuyo plan Hobby no permite uso comercial; Pro cuesta 20 USD/mes por puesto [F14]. En Cloudflare funciona vía OpenNext o vinext (beta) [F12].
- Mantenimiento: en 2026 ha tenido varias tandas de avisos de seguridad (la de noviembre corrigió siete, uno alto; hubo además un RCE crítico en `use cache`) [F9b]. Para un negocio local con un solo desarrollador es superficie de ataque y trabajo que no aporta nada a un sitio de contenido.
- Cuándo sí: si el sitio fuese una aplicación React con mucha interactividad. No es el caso.

### 3.3 SvelteKit 3

- 3.0 salió el 1-oct-2026 como versión de limpieza (configuración dentro de Vite, `#lib`, `$app/state`, mínimos Node 22.17/Vite 8) [F36].
- A favor: runtime pequeño, prerender por página, form actions con mejora progresiva de primera clase, transiciones nativas fáciles. Segundo mejor CWV de campo (48,5 %) [F1].
- En contra para este sitio: sigue hidratando cada página (no hay "cero JS" salvo `csr = false` por ruta); no trae capa de contenido tipada equivalente a las colecciones (hay que montarla con mdsvex o un loader propio); ecosistema de CMS con editor visual más reducido. SvelteKit 3 ya no soporta `platform` de Cloudflare tal como estaba ni el runtime edge de Vercel, lo que obliga a revisar adaptadores [F36].
- Cuándo sí: es la alternativa de reserva si el proyecto evoluciona hacia aplicación.

### 3.4 Nuxt 4

- Nuxt Content ofrece una capa de contenido en Markdown comparable, y `nuxt generate` produce estático. Pero el resultado de campo es el peor de los meta-frameworks grandes: 28,0 % aprueba CWV en móvil y 1,09 MB de JS mediano [F1].
- No hay ninguna razón específica de este proyecto (no hay equipo Vue ni código Vue previo) que compense esa diferencia.
- Versión 4.6.4 según fuente secundaria [F39]; estado de Nuxt 5 (no verificado).

### 3.5 React Router v7/v8 (antes Remix)

- Remix se fusionó en React Router (modo framework); la versión actual según fuente secundaria es 8.5.1 [F39] (no verificado en fuente oficial).
- Admite prerender, pero el modelo es SPA hidratada. Campo: Remix 32,9 %, React Router 24,9 % (categoría amplia) [F1].
- Bueno para formularios (actions/loaders), flojo para contenido: no trae capa de contenido ni pipeline de imágenes.
- No aporta nada frente a Astro en este sitio.

### 3.6 TanStack Start

- Estable en 1.x (`@tanstack/react-start` 1.170.1, publicaciones casi diarias) [F38]. Tipado excelente y server functions.
- Orientado a aplicaciones. Campo: 21,0 % aprueba CWV en móvil; LCP bueno sólo en el 28,3 % [F1].
- Soporte RSC aún en paquete 0.x (`react-start-rsc` 0.1.70) [F38]. Descartado para un sitio de contenido.

### 3.7 Eleventy / Build Awesome

- El más ligero de todos: 84,3 % aprueba CWV, 179 kB de JS mediano, aunque con sólo 172 orígenes detectados la cifra es orientativa [F1].
- Situación del proyecto: Eleventy 3.1.8 es la versión estable; la v4 se llamará Build Awesome (cambio de nombre anunciado el 3-mar-2026), sigue en alfa (4.0.0-alpha.12) y cambia el nombre del paquete [F37]. Empezar hoy un proyecto significa empezar en v3 con una migración de nombre a la vista.
- En contra para este sitio: no tiene componentes con estilos acotados, ni pipeline de imágenes ni fuentes ni formularios integrados al nivel de Astro; todo se compone con plugins. Las plantillas (Nunjucks/Liquid/WebC) son menos cómodas para un diseño con animaciones cuidadas. No hay parte de servidor: los formularios exigirían un Worker aparte escrito a mano.
- Cuándo sí: sitio 100 % estático sin formularios propios y con gusto por lo minimalista.

### 3.8 WordPress modernizado

- Qué sería: tema de bloques propio, eliminar Slider Revolution y el page builder, caché de página completa en CDN, imágenes AVIF/WebP.
- A favor: el personal ya conoce wp-admin; no hay migración de contenido; plugins de reservas y pagos disponibles.
- En contra: el problema medido de WordPress es servidor/LCP (TTFB bueno sólo en el 23,6 % de orígenes; 49,0 % aprueba CWV) [F1]; se puede llegar a buenos números, pero con trabajo continuo de caché y disciplina de plugins. Sigue habiendo PHP, base de datos, actualizaciones de seguridad y hosting de pago. Las transiciones y animaciones cuidadas chocan con el HTML que generan bloques y plugins.
- Cuándo sí: si el centro no acepta ningún cambio en la forma de editar, o si necesita cobrar cursos online con un plugin ya existente.

### 3.9 WordPress headless

- WordPress como CMS (REST o WPGraphQL) y Astro como front estático. Astro documenta este uso [F4b].
- A favor: editor conocido + front rápido.
- En contra: lo peor de ambos mundos en mantenimiento y coste (hay que seguir pagando, parcheando y protegiendo WordPress, más el front). Previsualización y bloques de Gutenberg requieren trabajo adicional. Para ~130 entradas y 1-2 editores es desproporcionado.
- Cuándo sí: como fase de transición si se quiere lanzar el front nuevo antes de migrar el contenido.

---

## 4. Comparativa de CMS

Criterios: que una persona no técnica pueda crear una nueva edición de un curso y publicar un artículo sin tocar git; plan gratuito suficiente; previsualización; compatibilidad con salida estática.

| CMS | Tipo | Editor no técnico | Gratis | Previsualización | ¿Sitio sigue 100 % estático? | Observaciones verificadas |
|---|---|---|---|---|---|---|
| Markdown/MDX en git, sin UI | Ficheros | No | Sí | `astro dev` local | Sí | Base de todo lo demás. Sólo sirve para el desarrollador. |
| **Pages CMS** | Git (GitHub), app alojada | Sí: formularios, editor enriquecido, gestor de medios; **invitación por email sin cuenta de GitHub** | Sí (MIT; app alojada gratuita) | No | Sí; sólo añade `.pages.yml` al repo | Versión 2.1.8 (jun-2026), ritmo de publicación lento; sólo GitHub; roles y programación en hoja de ruta [F20] |
| **Keystatic** | Git (GitHub), UI dentro del sitio en `/keystatic` | Sí: formularios con campos de referencia, objetos y bloques; flujo por ramas/PR | Sí; Keystatic Cloud gratis hasta 3 usuarios por equipo (login sin cuenta de GitHub); Pro desde 10 USD/mes | Parcial (por rama/deploy de preview) | Sí para el sitio público; el panel necesita adaptador y React sólo en su ruta | Mantenimiento lento: el soporte de Astro 6 tardó meses (issue #1515); el de Astro 7 ya figura en el changelog [F18][F19][F21]. MDX con limitaciones (sin `import` ni HTML) [F21] |
| Sveltia CMS | Git (GitHub/GitLab/Gitea), SPA en `/admin` | Sí, buena UX e i18n de primera | Sí (MIT) | No | Sí | Beta 0.x de un solo mantenedor; 1.0 anunciada para "finales de 2026" (no verifiqué si ya salió); cada editor necesita cuenta en el host de git y hay que montar OAuth (p. ej. un Worker) [F23] |
| Decap CMS | Git | Sí, UI más antigua | Sí; backend alojado "Decap Turbo" de pago | Panel de preview básico | Sí | Sigue mantenido (3.17.3, 26-oct-2026); Git Gateway de Netlify está deprecado [F23][F20] |
| TinaCMS | Git + TinaCloud | Sí, edición visual sobre la página | Plan de equipo desde 24 USD/mes según fuente secundaria (plan gratuito: no verificado) | Sí (visual) | El modo visual está pensado para React; con Astro la integración es más limitada (no verificado) | [F23] |
| **Sanity** | SaaS (API) | Sí, el mejor editor estructurado; tiempo real | Sí: 20 usuarios, 10.000 documentos, 250.000 peticiones API/mes; datasets públicos y 2 roles | Sí (visual editing; requiere ruta de preview) | Sí (fetch en build + webhook de rebuild) | El contenido deja de estar en git; dependencia de proveedor; Growth 15 USD/usuario/mes [F22] |
| Storyblok | SaaS (API) | Sí, editor visual | Starter: 1 usuario (máx. 2) | Sí | Sí | Para más de 1-2 editores obliga a Growth (99 USD/mes) [F22] |
| Payload | Autoalojado (Node + BD) | Sí | Software MIT; Payload Cloud tiene pausadas las altas de proyectos nuevos según fuente secundaria | Sí | Sí con rebuild | Exige servidor y base de datos propios: contradice la prioridad 4 [F22] |
| Directus | Autoalojado o cloud | Sí | Autoalojado gratis (licencia BSL con umbral de ingresos); cloud de equipo desde 499 USD/mes | Sí | Sí con rebuild | Sobredimensionado y caro en cloud [F22] |
| EmDash (Cloudflare) | CMS integrado en Astro, con BD (D1) | Sí, panel tipo WordPress en `/_emdash/admin`; importador de WordPress | Software MIT; funciona en Workers Free para un sitio pequeño; plugins en sandbox requieren Workers Paid (5 USD/mes) | Sí, en vivo | **No**: necesita renderizado en servidor (contenido vía live collections) | 1.0 el 28-sep-2026; hecho por el equipo de Astro en Cloudflare; ecosistema de meses [F16][F17] |
| WordPress headless | Autoalojado | Sí (conocido) | No (hosting + mantenimiento) | Con trabajo | Sí con rebuild | Ver 3.9 |

### Elección de CMS y razonamiento

1. **Base: colecciones de Astro en git.** Es la opción que mejor cumple P1 y P4 y no ata a ningún proveedor.
2. **Editor: Pages CMS como primera opción.** Motivos: es gratuito sin límite de usuarios, el personal entra con una invitación por email, y está totalmente desacoplado del sitio (no hay dependencia que pueda romperse al actualizar Astro). Limitaciones asumidas: no hay previsualización de la página real ni flujo de revisión; para un equipo de 1-2 personas que edita cursos y artículos con plantilla fija es aceptable. La previsualización se suple con la URL de preview que Cloudflare genera por rama (no verificado para Workers Builds; en Pages son ilimitadas [F13]).
3. **Keystatic como alternativa inmediata** si en el spike el personal echa en falta campos de referencia más cómodos, flujo por ramas o panel dentro del propio dominio. Coste: añade React y rutas de servidor para el panel, y su mantenimiento es lento.
4. **Sanity como plan B** si la edición basada en git resulta frágil para el centro (por ejemplo, necesitan programar publicaciones o previsualizar en vivo).
5. **EmDash: vigilar, no adoptar todavía.** Es conceptualmente el sustituto natural de WordPress para un sitio Astro en Cloudflare y trae importador de WordPress, pero obliga a renderizar en servidor (contradice "HTML estático"), tiene dos meses desde la 1.0 y varias reseñas señalan que el panel aún está madurando [F16][F17]. Revisar en 6-12 meses.

Recomendación práctica: antes de comprometerse, dedicar medio día a configurar el modelo real de "curso + edición" en Pages CMS y en Keystatic y dejar que una persona del centro cree una edición en cada uno. El contenido resultante es el mismo fichero en ambos casos, así que la decisión es reversible.

---

## 5. Comparativa de hosting

| | Cloudflare Workers (static assets) / Pages | Vercel | Netlify |
|---|---|---|---|
| Plan gratuito: tráfico estático | Peticiones a estáticos gratuitas e ilimitadas, sin cargo por ancho de banda [F12][F13] | Hobby: 100 GB de transferencia y 1 M de peticiones/mes [F14] | Free: 300 créditos/mes (20 créditos por GB, unos 15 GB si todo fuera tráfico; 15 créditos por deploy de producción) [F14][F15] |
| Plan gratuito: funciones | 100.000 peticiones/día, 10 ms de CPU por petición; al agotarse, error 1027 hasta medianoche UTC [F12] | 1 M de invocaciones/mes [F14] | Con cargo a los mismos créditos [F15] |
| Uso comercial en el plan gratuito | Permitido (no hay cláusula de uso personal) [F13][F14] | **No**: Hobby es sólo personal y no comercial; Pro 20 USD/mes por puesto [F14] | Permitido [F14][F15] |
| Qué pasa al llegar al límite | Los estáticos siguen sirviéndose; sólo fallan las funciones [F12] | La función afectada queda bloqueada hasta 30 días [F14] | Se pausan todos los proyectos de la cuenta hasta el siguiente ciclo [F15] |
| Builds | Workers Builds: 3.000 min/mes; Pages: 500 builds/mes [F12] | 100 deploys/día [F15] | 15 créditos por deploy de producción (unos 20 al mes si no hay tráfico) [F15] |
| Formularios integrados | No (se hace con Worker + Turnstile) | No | Sí (Netlify Forms, gratis en planes por créditos) [F15] |
| Redirecciones | `_redirects`: 2.000 estáticas + 100 dinámicas (límite documentado para Pages) [F13] | En configuración | `_redirects` |
| Primer escalón de pago | Workers Paid 5 USD/mes (10 M de peticiones) [F12] | 20 USD/mes por puesto | Personal 9 USD/mes (1.000 créditos) [F15] |
| Presencia en España | Red propia con puntos de presencia en España (Madrid y Barcelona; no verificado en esta sesión) | Edge global (ubicaciones en España: no verificado) | Edge global (ubicaciones en España: no verificado) |
| Relación con Astro | Propietario del equipo de Astro desde ene-2026; adaptador oficial de primera clase [F10][F8] | Adaptador oficial | Adaptador oficial |

Notas:

- Cloudflare recomienda empezar los proyectos nuevos en Workers en lugar de Pages; Pages sigue funcionando pero las novedades van a Workers [F12][F13].
- Un Worker con dominio propio exige que la zona DNS use los nameservers de Cloudflare; Pages permite mantener el DNS en otro proveedor para subdominios [F13]. Hay que planificar el traslado del DNS del dominio del centro.
- Con el plan gratuito de Netlify, 300 créditos equivalen a 20 despliegues de producción al mes si no se consume nada más. Un centro que publica artículos y ediciones con cierta frecuencia puede agotarlo; en Cloudflare ese riesgo no existe.

Elección: **Cloudflare Workers (static assets), plan Free**.

---

## 6. Cómo se resolvería en el stack recomendado

Los fragmentos de código son ilustrativos y están basados en la documentación consultada; deben validarse en el primer spike.

### 6.1 Arquitectura

- `output: 'static'` (valor por defecto) con `@astrojs/cloudflare`. Todas las páginas se prerenderizan; sólo los endpoints de Actions se ejecutan bajo demanda en el Worker [F5][F8][F8b].
- Rebuild automático en cada commit (el editor del CMS hace commits) mediante Workers Builds.
- Un cron diario (GitHub Actions o Cron Trigger) relanza el build para que las ediciones pasadas dejen de mostrarse como "próximas" sin intervención manual.

### 6.2 Modelo de contenido (colecciones)

Fichero `src/content.config.ts`, con `defineCollection`, `glob()`/`file()` de `astro/loaders` y Zod desde `astro/zod` [F4].

| Colección | Formato | Campos principales |
|---|---|---|
| `cursos` | Markdown | título, slug, resumen, tipo (curso / taller / retiro / evento), modalidad (presencial / online / mixta), imagen (`image()`), docentes (`reference('equipo')`), FAQ (lista pregunta/respuesta), precio base, SEO |
| `ediciones` | YAML o JSON, un fichero por edición | curso (`reference('cursos')`), fecha de inicio y fin (`z.coerce.date()`), horario, sesiones, lugar, plazas totales, estado (abierta / lista de espera / completa / finalizada), precio, fecha límite de inscripción |
| `equipo` | Markdown | nombre, rol, n.º de colegiado si procede, foto, biografía, enlaces (`sameAs`) |
| `blog` | Markdown | título, fecha, fecha de actualización, autor (`reference('equipo')`), categorías, imagen, extracto, slug original de WordPress |
| `meditaciones` | Markdown | título, duración, fichero de audio, guía (`reference('equipo')`), transcripción |
| `poemas` | Markdown | título, autor, fuente |
| `galeria` | YAML | imagen, texto alternativo, álbum |
| `paginas` | Markdown | páginas editoriales sueltas (aviso legal, privacidad, etc.) |

Decisiones:

- **Separar curso y edición** es lo que hace barato "crear una nueva edición varias veces al año": el editor duplica un fichero pequeño con fechas y plazas; la descripción del curso no se toca. Cada edición alimenta además un `Event`/`CourseInstance` en JSON-LD.
- **Markdown simple, no MDX**, para todo lo que edite el personal. Los editores visuales git-based trabajan mejor con Markdown, y Astro 7 lo procesa con Sätteri (GFM y tipografía integrados) [F2]. MDX sólo en páginas que mantenga el desarrollador.
- **Audio**: los MP3 de meditaciones pueden servirse como estáticos (límite de 25 MiB por fichero y 20.000 ficheros en el plan Free [F12]). Si hay muchos o pesan más, usar Cloudflare R2 (10 GB gratis [F17]). No guardar audio pesado en git.

### 6.3 Transiciones entre páginas

Opción recomendada: **nativas entre documentos, sin JS**.

```css
@view-transition { navigation: auto; }

@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*),
  ::view-transition-old(*),
  ::view-transition-new(*) { animation: none !important; }
}
```

- Soporte: Chrome/Edge 126+, Safari 18.2+ y Firefox 162, cuya salida está prevista para el 8-dic-2026 con la función activada por defecto en todos los canales [F25][F26]. En navegadores sin soporte la navegación es normal: es mejora progresiva pura.
- Elementos compartidos (miniatura de curso que se convierte en cabecera) con `view-transition-name` en ambas páginas.
- La especificación no desactiva las transiciones con movimiento reducido por sí sola; hay que hacerlo en CSS como arriba [F25].
- Combinar con Speculation Rules (prerender al pasar el ratón) para que la navegación sea casi instantánea; una fuente secundaria mide unos 70 ms de LCP adicional en visitas repetidas con transiciones entre documentos y recomienda esa combinación para compensarlo [F25b] (no verificado en fuente primaria).

Cuándo usar `<ClientRouter />` de Astro en su lugar: sólo si se quiere un **reproductor de audio persistente** que siga sonando al navegar (requiere `transition:persist`, que es una función del router de cliente). La documentación de Astro indica que `<ClientRouter />` añade control y fallback pero obliga a reinicializar scripts tras cada navegación, y que su uso "será cada vez menos necesario" a medida que avanzan las APIs nativas; incluye soporte automático de `prefers-reduced-motion` [F6c]. Es una decisión de producto a tomar pronto, porque condiciona cómo se escriben los scripts.

### 6.4 Animaciones de scroll

```css
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .reveal {
      animation: reveal linear both;
      animation-timeline: view();
      animation-range: entry 0% entry 60%;
    }
  }
}
@keyframes reveal { from { opacity: 0; translate: 0 1.5rem; } }
```

- Soporte: Chrome/Edge 115+, Safari 26+, Firefox 159 (27-oct-2026). Baseline "newly available" desde esa fecha [F27]. Se ejecutan fuera del hilo principal, así que no perjudican INP.
- Detalles documentados: declarar `animation-timeline` después del shorthand `animation`; Firefox necesita `animation-duration` distinta de cero para aplicar la animación [F27].
- "Newly available" no es "widely available": quien use un navegador anterior ve el contenido sin animación, que es el comportamiento deseado.
- **Sin GSAP, Motion ni Lenis por defecto.** GSAP es gratuito también para uso comercial desde abril de 2025 (licencia propia "no charge" de Webflow, no MIT; la única restricción afecta a herramientas visuales que compitan con Webflow) [F28], así que la licencia no es un obstáculo, pero ScrollTrigger + núcleo son decenas de kB que este sitio no necesita. Reservar GSAP o Motion para una pieza concreta (una secuencia con pinning, por ejemplo) y cargarla sólo en esa página.
- Lenis (scroll suavizado por JS): no recomendado para un sitio cuyo objetivo n.º 1 es CWV y accesibilidad. Si se usara, desde la 1.3.26 respeta `prefers-reduced-motion` por defecto [F29].

### 6.5 Imágenes

- Originales en `src/assets/` o junto al contenido, referenciados con `image()` en el esquema para validar y obtener dimensiones [F7].
- `<Picture formats={['avif','webp']} />` con `widths`/`sizes` o el modo responsivo de `astro:assets` (disponible desde 5.10) [F7]. Dimensiones siempre presentes: CLS cero.
- Imagen LCP (cabecera): carga `eager` y `fetchpriority="high"`; el resto `lazy`. Sustituir el slider por una imagen estática o como mucho un carrusel CSS con scroll-snap: un slider JS en cabecera es la causa típica de mal LCP (los sitios con Slider Revolution tienen LCP bueno sólo en el 42,6 % de los casos [F1]).
- Todo el procesado ocurre en build; no hace falta servicio de imágenes en runtime.

### 6.6 Fuentes

- API de fuentes de Astro: `fonts: [{ provider: fontProviders.fontsource() | google() | local(), name, cssVariable, weights, subsets, fallbacks }]` en `astro.config` y `<Font cssVariable="--font-x" preload />` en el `<head>` [F6b].
- Astro genera fuentes de reserva optimizadas a partir de las métricas para minimizar el salto de maquetación [F6b].
- Limitar a 1-2 familias, pesos realmente usados, subconjunto `latin` (cubre español, valenciano e inglés), formato woff2.
- Servir las fuentes desde el propio dominio evita peticiones a Google Fonts (relevante para RGPD). Que la API descargue y autoaloje los ficheros de proveedores remotos es el comportamiento que describe la guía, pero no lo comprobé de forma explícita (no verificado).

### 6.7 Formularios (inscripción, contacto, newsletter)

Flujo de inscripción a una edición:

1. Página de la edición prerenderizada con `<form method="POST">` (nombre, email, teléfono, edición oculta, casilla de consentimiento, widget de Turnstile, campo honeypot).
2. Action `inscripcion` definida con `defineAction({ accept: 'form', input: z.object({...}), handler })` [F5]. En el handler:
   - validar el token de Turnstile contra el endpoint `siteverify` de Cloudflare (Astro tiene una receta "Verify a Captcha" en su documentación [F6d]);
   - opcional: guardar la inscripción en D1 y comprobar plazas;
   - enviar email al centro y confirmación a la persona mediante la API de Brevo;
   - devolver resultado tipado.
3. En cliente, un script mínimo llama a la action y muestra el resultado; sin JS, el formulario hace POST estándar. Para leer el resultado sin JS con `Astro.getActionResult()` la página receptora debe renderizarse bajo demanda (por ejemplo una ruta `/inscripcion/gracias` con `prerender = false`); la página del curso permanece estática [F5][F8b]. Verificar este detalle en el spike.

Plazas:

- Fase 1 (recomendada para lanzar): `plazas` y `estado` son campos editoriales; el centro marca "completa" o "lista de espera" desde el CMS. Simple y sin base de datos.
- Fase 2 (si se quiere contador real): inscripciones en D1 (plan gratuito: 5 M de lecturas y 100.000 escrituras al día [F17]) y un fragmento "quedan N plazas" como server island (`server:defer`) dentro de la página estática.

Email y newsletter:

| | Brevo | Resend |
|---|---|---|
| Plan gratuito | 300 emails/día, API transaccional y SMTP incluidos [F33] | 3.000 emails/mes, máx. 100/día [F33] |
| Newsletter | Sí, plataforma completa (listas, doble opt-in, bajas) | Broadcasts, hasta 1.000 contactos gratis [F33] |
| Sede y datos | Empresa francesa; datos alojados en la UE según fuente secundaria [F34] | Empresa estadounidense; región de envío en la UE (no verificado) |

Elección: **Brevo** para ambas cosas (un único encargado de tratamiento, en la UE, que cubre transaccional y newsletter). Resend es buena alternativa si sólo se quiere transaccional.

RGPD (lista de comprobación; no es asesoramiento jurídico):

- Primera capa informativa junto a cada formulario (responsable, finalidad, base jurídica, derechos, enlace a la política).
- Casilla de consentimiento no premarcada; consentimiento separado para la newsletter, con doble opt-in.
- Minimización: el formulario de un centro de psicología **no debe pedir motivo de consulta ni datos de salud** (categoría especial, art. 9 RGPD). Derivar eso a un canal privado.
- Contratos de encargado de tratamiento (DPA) con Cloudflare, Brevo y GitHub; registrar las transferencias internacionales.
- Turnstile sustituye a reCAPTCHA sin cookies de publicidad. Que sea gratuito y sin límite práctico para este volumen es lo habitual, pero no lo comprobé en esta sesión (no verificado).
- Plazo de conservación definido para las inscripciones.

Formulario propio frente a herramienta externa de reservas:

- Con ~17 cursos al año, inscripción por formulario y sin cobro online, el formulario propio es suficiente, es el más rápido y mantiene los datos bajo control.
- Pasar a una herramienta externa sólo cuando se necesite cobro online, lista de espera automática o recordatorios. En ese caso, enlazar a la página de reserva del proveedor en lugar de incrustar su widget (los iframes y scripts de terceros penalizan INP y pueden exigir banner de cookies). No evalué proveedores concretos de reservas (no verificado).

### 6.8 Datos estructurados (JSON-LD)

Un componente `<JsonLd>` por tipo, alimentado desde las colecciones, con un `@graph` e identificadores `@id` estables:

| Página | Tipos |
|---|---|
| Global / inicio / contacto | `LocalBusiness` o el subtipo más específico aplicable de `MedicalBusiness`/`HealthAndBeautyBusiness` (nombre, dirección, geo, teléfono, horario, `sameAs`, `areaServed`), `WebSite`, `Organization` |
| Curso | `Course` + un `CourseInstance` por edición (`courseMode`, `startDate`, `endDate`, `location`, `instructor`) |
| Edición / evento | `Event` (`eventAttendanceMode`, `eventStatus`, `offers`, `organizer`, `performer`) |
| Artículo | `BlogPosting` (`author` → `Person`, `datePublished`, `dateModified`, `image`) |
| Equipo | `Person` (`jobTitle`, `worksFor`, `sameAs`, credenciales) |
| Meditación | `AudioObject` (duración, transcripción) |
| Todas | `BreadcrumbList` |
| FAQ | `FAQPage` |

Advertencias:

- Google restringió en 2023 los resultados enriquecidos de FAQ a sitios gubernamentales y sanitarios de autoridad; marcar `FAQPage` sigue siendo válido y útil para buscadores con IA, pero no hay que esperar el desplegable en Google (no verificado en esta sesión).
- Elegir el subtipo exacto de negocio (psicología frente a centro de bienestar) y validar con Rich Results Test y Schema Markup Validator antes de publicar.
- El NAP (nombre, dirección, teléfono) del JSON-LD debe coincidir carácter a carácter con la ficha de Google Business Profile: es el factor que más pesa en SEO local.

### 6.9 Sitemap, robots, RSS y OG

- `@astrojs/sitemap` genera `sitemap-index.xml` y `sitemap-0.xml`; requiere `site` en la configuración y admite `i18n` para alternates [F7c].
- `robots.txt` estático con la URL del sitemap.
- RSS del blog con `@astrojs/rss` (la documentación de Astro tiene receta "Add an RSS feed" [F6d]).
- Imágenes Open Graph: generarlas en build con un endpoint estático por entrada (plantilla con título + marca) usando satori/resvg o una integración de la comunidad (no verificado qué integración es compatible con Astro 7). Alternativa de coste cero: una imagen OG diseñada por tipo de contenido y la imagen destacada en artículos.

### 6.10 i18n futura (valenciano / inglés)

- `i18n: { locales: ['es', 'ca', 'en'], defaultLocale: 'es', routing: { prefixDefaultLocale: false } }`: el español queda en la raíz (no cambia ninguna URL actual) y las demás lenguas bajo `/ca/` y `/en/` [F7b].
- Para el valenciano, usar el código de idioma `ca` en la URL y `ca-ES-valencia` o `ca-ES` en `hreflang`/`lang` (decisión editorial; no verificado cuál prefiere Google).
- Contenido: subcarpetas por idioma dentro de cada colección (`blog/es/...`, `blog/ca/...`) y un campo `translationKey` para enlazar traducciones y emitir `hreflang`.
- Preparar desde el día 1: textos de interfaz en un diccionario, `lang` en `<html>`, sin cadenas incrustadas en componentes. Así añadir un idioma no exige refactorizar.
- Astro permite configurar `fallback` para páginas no traducidas [F7b].

### 6.11 Redirecciones 301 desde WordPress

1. Inventario de URLs actuales: sitemap de WordPress + rastreo + Search Console (páginas con impresiones y enlaces entrantes). Ya existe una carpeta `research/crawl` en el proyecto que puede servir de base.
2. **Conservar los mismos slugs siempre que sea posible**: es la redirección más barata y segura.
3. Mapear el resto en `redirects` de `astro.config` (admite rutas dinámicas con los mismos parámetros y código de estado); con el adaptador, Astro escribe la configuración de redirecciones del host en lugar de páginas con meta refresh [F7d]. Límite documentado en Cloudflare Pages: 2.000 reglas estáticas + 100 dinámicas [F13]; que Workers static assets aplique exactamente el mismo límite no lo comprobé (no verificado).
4. Patrones típicos de WordPress a cubrir: `/category/*`, `/tag/*`, `/author/*`, `/feed/`, `/?p=ID`, `/wp-content/uploads/*` (imágenes enlazadas desde fuera e indexadas en Google Imágenes), paginación `/page/N/`, y barra final (fijar `trailingSlash` igual que hoy para no generar una redirección por cada URL).
5. Las URLs con query string (`/?p=123`) no se resuelven con `_redirects`; si tienen tráfico, tratarlas en el Worker.
6. Comprobación en CI: un script que recorra el inventario y falle si alguna URL antigua no responde 200 o 301 en un solo salto.
7. Tras el lanzamiento: enviar el sitemap nuevo, vigilar 404 en Search Console durante 4-8 semanas y mantener las redirecciones al menos un año.

### 6.12 Migración del contenido de WordPress

1. Exportar por la API REST (`/wp-json/wp/v2/posts`, `pages`, `media`, tipos personalizados de cursos si existen) o con el XML de exportación. Astro mantiene una guía de migración desde WordPress [F4b].
2. Convertir HTML a Markdown con un script propio (turndown o similar) y limpiar: shortcodes del page builder, marcado de Slider Revolution, estilos en línea, `div` anidados. Esta limpieza es la mayor parte del trabajo: el contenido de un page builder no se convierte limpio de forma automática.
3. Descargar los medios originales (no las miniaturas `-300x200`) y reescribir las rutas hacia `src/assets/`.
4. Generar frontmatter conforme a los esquemas (fecha, autor, categorías, slug original, imagen destacada, texto alternativo). El build falla si un fichero no cumple el esquema, lo que sirve de validación de la migración.
5. Cursos y eventos: probablemente convenga cargarlos a mano (son ~17 y hay que separarlos en curso + edición).
6. Revisión editorial por lotes de los 84 artículos: enlaces internos, encabezados, imágenes sin alt.
7. Mantener WordPress en modo sólo lectura en un subdominio privado hasta dar por cerrada la migración.

### 6.13 Analítica

| | Cloudflare Web Analytics | Plausible | Umami | GA4 |
|---|---|---|---|---|
| Precio | Gratis [F35] | Desde 9 USD/mes (10.000 páginas vistas); sin plan gratuito en cloud [F35] | Cloud Hobby gratis: 1 sitio, 100.000 eventos/mes, 6 meses de retención; autoalojado gratis [F35] | Gratis |
| Cookies | No [F35] | No [F35] | No [F35] | Sí |
| Banner de consentimiento | No lo requiere al no almacenar nada en el dispositivo (ver matiz) | Ídem | Ídem | Sí, obligatorio; la AEPD lo trata como analítica de terceros [F32] |
| Objetivos / conversiones | Muy básico | Sí | Sí | Sí |
| Datos | Cloudflare | UE | Según alojamiento | Google |

- Elección inicial: **Cloudflare Web Analytics** (ya se está en Cloudflare, coste cero, sin cookies) más Google Search Console para SEO.
- Subir a Plausible o Umami si se quiere medir conversiones de inscripción por curso.
- Matiz legal: las fuentes en español no coinciden del todo sobre el alcance de la exención de la AEPD para analítica (una afirma que la guía de enero de 2024 fija cuatro requisitos para eximir la medición de audiencia; otra, que en España no hay una exención general) [F32]. Las herramientas sin cookies quedan fuera del art. 22.2 LSSI por no almacenar ni leer nada en el terminal, pero hay que describirlas en la política de privacidad. Confirmarlo con quien lleve la protección de datos del centro.
- Evitar GA4: obliga a banner, pierde los datos de quien rechaza y añade JS de terceros.
- Cuidado con los incrustados (YouTube, Google Maps, Instagram): ponen cookies y reintroducen la necesidad de banner. Usar fachadas que carguen el tercero sólo al hacer clic, o un mapa estático con enlace.

### 6.14 Estilos: Tailwind v4 frente a CSS nativo

- Tailwind 4.3.5 (nov-2026): configuración en CSS con `@theme`, plugin de Vite (`@tailwindcss/vite`) [F30]. Hay temas publicados con Astro 7.4 + Tailwind 4.3, lo que indica compatibilidad con Vite 8 [F31].
- CSS nativo actual (anidamiento, `@layer`, container queries, `:has()`, `light-dark()`) está ampliamente disponible [F26b] y los estilos acotados de Astro cubren el encapsulado.
- Elección: **Tailwind v4 para maquetación y sistema de diseño** (tokens de marca en `@theme`, coherencia, velocidad para un solo desarrollador) y **CSS nativo en una hoja global pequeña** para lo que Tailwind no expresa bien: `@view-transition`, `view-transition-name`, keyframes y `animation-timeline`.
- Si el desarrollador prefiere no depender de Tailwind, CSS nativo con custom properties es perfectamente viable aquí y no cambia ninguna otra decisión del stack.

---

## 7. Riesgos y mitigaciones

| Riesgo | Probabilidad | Impacto | Mitigación |
|---|---|---|---|
| Ritmo de majors de Astro (uno cada 6-9 meses en 2025-2026) | Alta | Bajo-medio | Fijar versiones; una actualización mayor al año con `@astrojs/upgrade`; pocas integraciones de terceros |
| El editor git-based resulta incómodo para el personal | Media | Alto (P3) | Spike con usuarios reales antes de construir; plan B Sanity sin tocar el front |
| Pages CMS o Keystatic se quedan sin mantenimiento | Media | Bajo | El contenido son ficheros estándar; se cambia de editor sin migrar nada |
| Dependencia de Cloudflare (hosting, Turnstile, analítica, dueño de Astro) | Media | Medio | El sitio es HTML estático portable; las Actions son estándar de Astro y hay adaptadores para Netlify, Vercel y Node; Astro sigue siendo MIT |
| Pérdida de posicionamiento en la migración | Media | Alto (P1) | Conservar slugs, mapa 301 verificado en CI, mismo contenido el día 1, seguimiento en Search Console |
| Contenido de page builder difícil de limpiar | Alta | Medio | Presupuestar revisión manual de los 84 artículos y 31 páginas; migrar por lotes |
| Las transiciones nativas entre documentos son recientes en Firefox (162) y Safari | Media | Bajo | Mejora progresiva: sin soporte, navegación normal; probar en los tres motores |
| Entregabilidad del email de inscripciones | Media | Alto | Dominio autenticado (SPF, DKIM, DMARC), copia de cada inscripción en D1 o en una hoja, alerta si falla el envío |
| Límite de 10 ms de CPU por petición en Workers Free | Baja | Medio | Las Actions hacen sobre todo E/S (no cuenta como CPU); si se excede, Workers Paid a 5 USD/mes |
| Builds más lentos al crecer el número de imágenes | Baja | Bajo | Caché de assets entre builds; builds incrementales (experimental en 7.2) [F2] |
| Vulneración de RGPD por recoger datos de salud en formularios | Baja | Alto | Formularios mínimos, sin campos de texto libre sobre motivos clínicos |

### Alternativa de reserva

1. **Mismo front, otro CMS: Astro 7 + Sanity.** Elegirla si, tras el spike, el personal necesita previsualización en vivo, programación de publicaciones o más de 3 editores con roles. Coste: 0 € dentro del plan gratuito (20 usuarios, 10.000 documentos) [F22]; a cambio el contenido sale de git y aparece un proveedor más.
2. **Otro framework: SvelteKit 3 + adaptador de Cloudflare.** Elegirla si el alcance crece hacia aplicación: área privada de alumnos, pagos, reservas con disponibilidad en tiempo real, panel interno. Se pierde el "cero JS" y la capa de contenido integrada; se gana un modelo de aplicación más cómodo.
3. **Quedarse en WordPress modernizado.** Elegirla sólo si el centro no puede asumir ningún cambio en la forma de editar o depende de un plugin concreto (cobros, LMS). Exige hosting gestionado, caché de página completa y eliminar Slider Revolution y el page builder para aspirar a buenos CWV.

---

## 8. Lo que no pude verificar

- Versiones de Nuxt (4.6.4) y React Router (8.5.1): una sola fuente secundaria [F39]. Estado de Nuxt 5: sin datos.
- Si Sveltia CMS ha publicado ya su 1.0 (anunciada para "finales de 2026").
- Precios de Keystatic Cloud: la documentación oficial citada por varias fuentes indica gratis hasta 3 usuarios por equipo y Pro desde 10 USD/mes; una fuente secundaria publica una tabla distinta (Hobby/Solo/Team) [F21]. Confirmar en keystatic.com antes de decidir.
- Plan gratuito actual de TinaCMS y alcance real de su edición visual con Astro.
- Estado de Payload Cloud ("altas pausadas") procede de fuentes secundarias.
- Límites y gratuidad de Turnstile; ubicaciones exactas de los puntos de presencia de Cloudflare, Vercel y Netlify en España.
- Límite de reglas de `_redirects` en Workers static assets (el dato de 2.000 + 100 está documentado para Pages).
- Previews por rama en Workers Builds.
- Que la API de fuentes de Astro autoaloje los ficheros de proveedores remotos (muy probable por diseño, no comprobado de forma explícita).
- Integración concreta para generar imágenes OG compatible con Astro 7.
- Política actual de Google sobre resultados enriquecidos de FAQ y de Course.
- Código de idioma recomendado para valenciano en `hreflang`.
- Coste de LCP de las transiciones entre documentos (dato de una fuente secundaria).
- Herramientas externas de reservas: no se evaluó ninguna en concreto.
- Versión actual de WordPress y de Motion.
- No se ha medido el sitio actual de METTA (CrUX/PageSpeed del dominio); las cifras de "situación actual" son las de la población de sitios con Slider Revolution, no las del propio sitio.

---

## 9. Fuentes

Datos de rendimiento y encuestas

- [F1] HTTP Archive, Technology Report API (CWV y peso de página por tecnología, octubre de 2026), consultada el 7-dic-2026: https://cdn.httparchive.org/v1/cwv?technology=Astro&geo=ALL&rank=ALL&start=latest y https://cdn.httparchive.org/v1/page-weight?technology=Astro&geo=ALL&rank=ALL&start=latest (mismas URLs cambiando `technology` por Next.js, Nuxt.js, SvelteKit, Remix, React Router, TanStack Start, Eleventy, WordPress, Elementor, Slider Revolution, ALL). Informe: https://httparchive.org/reports/techreport/landing. Contraste con análisis de terceros de los mismos datos: https://deploi.ca/shopify/data/javascript-framework-core-web-vitals y https://www.octoagency.io/blog/core-web-vitals-statistics
- [F11] State of JavaScript 2025, meta-frameworks: https://2025.stateofjs.com/es-ES/libraries/meta-frameworks ; resumen en InfoQ: https://www.infoq.com/news/2026/03/state-of-js-survey-2025

Astro

- [F2] Astro 7.0 (22-jun-2026): https://astro.build/blog/astro-7 ; blog con 7.1 a 7.4: https://astro.build/blog ; Astro 7.1: https://astro.build/blog/astro-710
- [F2b] Guía de actualización a v7: https://docs.astro.build/en/guides/upgrade-to/v7
- [F3] Astro 6.0 (10-mar-2026): https://astro.build/blog/astro-6
- [F4] Colecciones de contenido: https://docs.astro.build/en/guides/content-collections/
- [F4b] Índice de guías de migración (incluye WordPress): https://docs.astro.build/en/guides/migrate-to-astro/
- [F5] Actions: https://docs.astro.build/en/guides/actions/ ; referencia `astro:actions`: https://docs.astro.build/en/reference/modules/astro-actions/ ; error sin salida de servidor: https://docs.astro.build/en/reference/errors/actions-without-server-output-error/
- [F6b] Fuentes: https://docs.astro.build/en/guides/fonts/ ; referencia de configuración: https://docs.astro.build/en/reference/configuration-reference/
- [F6c] View transitions y `<ClientRouter />`: https://docs.astro.build/en/guides/view-transitions/
- [F6d] Recetas (Verify a Captcha, RSS, formularios): https://docs.astro.build/en/recipes/
- [F7] Imágenes: https://docs.astro.build/en/guides/images/
- [F7b] i18n: https://docs.astro.build/en/guides/internationalization/
- [F7c] Sitemap: https://docs.astro.build/en/guides/integrations-guide/sitemap/
- [F7d] Rutas y redirecciones: https://docs.astro.build/en/guides/routing/
- [F8] Adaptador de Cloudflare: https://docs.astro.build/en/guides/integrations-guide/cloudflare/
- [F8b] Renderizado bajo demanda: https://docs.astro.build/en/guides/on-demand-rendering/
- [F10] Cloudflare adquiere Astro (16-ene-2026): https://www.cloudflare-cn.com/press/press-releases/2026/cloudflare-acquires-astro-to-accelerate-the-future-of-high-performance-web-development
- [F31] Novedades de Astro, noviembre de 2026: https://astro.build/blog/whats-new-november-2026 ; temas con Astro 7.4 + Tailwind 4.3: https://astro.build/themes/details/100-best-free-astro-themes-templates

Otros frameworks

- [F9] Next.js 16.5 (2-dic-2026): https://nextjs.org/blog/next-16-5
- [F9b] Avisos de seguridad de Next.js en 2026: https://www.sundargautam.com.np/blog/nextjs-security-release-november-2026 y https://fabwaseem.com/blog/nextjs-security-updates
- [F9c] Next.js, limitaciones de static export: https://github.com/vercel/next.js/blob/canary/docs/01-app/02-guides/static-exports.mdx
- [F36] SvelteKit 3: https://blog.openreplay.com/sveltekit-3-new-features ; versiones en npm: https://www.npmjs.com/package/@sveltejs/kit?activeTab=versions
- [F37] Eleventy pasa a ser Build Awesome: https://www.11ty.dev/blog/build-awesome ; historial de versiones: https://build.awesome.me/docs/versions
- [F38] TanStack Router/Start, releases: https://github.com/TanStack/router/releases
- [F39] Versiones de alternativas a Next.js (secundaria): https://techpilot.ai/alternatives-to-next-js

Hosting

- [F12] Cloudflare Pages frente a Workers, límites del plan Free: https://convika.com/compare/cloudflare-pages-vs-workers y https://convika.com/compare/cloudflare-workers-free-plan ; precios comparados: https://nizify.in/posts/cloudflare-pages-vs-vercel-workers-pricing ; documentación oficial: https://developers.cloudflare.com/workers/platform/limits/ y https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/
- [F13] Límites de Cloudflare Pages: https://formsubmit.app/blog/cloudflare-pages-free-plan-limits ; oficial: https://developers.cloudflare.com/pages/platform/limits/
- [F14] Vercel Hobby (no comercial) y comparativa: https://formsubmit.app/blog/vercel-free-plan-limits , https://www.sofast.host/blog/is-vercel-free ; oficial: https://vercel.com/docs/plans/hobby
- [F15] Netlify, plan por créditos: https://statpio.com/compare/netlify-vs-vercel , https://justinmckelvey.com/blog/vercel-vs-netlify ; oficial: https://www.netlify.com/pricing/

CMS

- [F16] EmDash: https://xcloud.host/what-is-emdash-cms , https://www.bitdoze.com/emdash-cms-review ; guía oficial en Cloudflare: https://developers.cloudflare.com/workers/framework-guides/web-apps/emdash
- [F17] EmDash en Workers Free/Paid y cuotas de D1/R2: https://www.bitdoze.com/deploy-emdash-cloudflare-workers , https://emdashhq.com/blog/emdash-hosting-alternatives , https://peachfinthemes.com/what-is-emdash
- [F18] Changelog de `@keystatic/astro` (soporte de Astro 7): https://github.com/Thinkmill/keystatic/blob/main/packages/astro/CHANGELOG.md
- [F19] Keystatic y Astro 6, issue #1515: https://github.com/Thinkmill/keystatic/issues/1515
- [F20] Comparativas de CMS para Astro (Pages CMS, Decap, Sveltia): https://hostsmith.net/blog/astro-cms , https://xocothemes.com/blog/best-cms-for-astro , https://www.bitdoze.com/best-headless-cms-for-astro , https://www.zerocms.io/resources/comparisons/astro-cms-comparison ; Pages CMS: https://pagescms.org
- [F21] Keystatic, precios y limitaciones: https://www.luckymedia.dev/insights/keystatic , https://outstatic.com/blog/keystatic-vs-outstatic , https://www.natecue.com/en/learn/tech/what-is-keystatic ; tabla discrepante: https://nayankyada.com/blog/keystatic-pricing-2026-free-tier-limits-cloud-costs-when-to-upgrade ; oficial: https://keystatic.com/docs/cloud y https://keystatic.com/docs/installation-astro ; guía de Astro: https://docs.astro.build/en/guides/cms/keystatic/
- [F22] Precios de CMS headless (Sanity, Storyblok, Payload, Directus): https://nayankyada.com/blog/headless-cms-pricing-comparison-2026-sanity-vs-contentful-vs-payload-vs-strapi , https://www.loudface.co/blog/headless-cms-pricing , https://www.flozic.ai/blog/best-headless-cms , https://dupple.com/learn/best-headless-cms
- [F23] Sveltia CMS y Decap: https://sveltiacms.app/docs/faq , https://busyless.space/headless-cms/git-based/sveltia-cms , https://hostsmith.net/blog/sveltia-cms-astro , https://sitepins.com/compare/sveltiacms-vs-tinacms

Plataforma web y animación

- [F25] View Transitions, estado por navegador: https://brainstormsandraves.com/css/view-transitions-2026 , https://blog.teliaz.com/2026/10/21/view-transitions-in-2026-same-document-cross-document-and-the-firefox-threshold , https://www.e-xiste.com/actualites/view-transitions-api-baseline-2026-firefox-cross-document
- [F25b] Coste de LCP de las transiciones entre documentos (secundaria): https://candidcreative.ca/kb/view-transitions-cross-doc-limited-no-firefox
- [F26] Firefox 162, notas para desarrolladores (transiciones entre documentos activadas por defecto): https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/162 ; Firefox 161: https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/161 ; fecha de salida: https://www.relacel.com/blog/firefox-162-view-transitions
- [F26b] Estado Baseline de funciones CSS (nov-2026): https://bootstrap.build/articles/web-design-trends-2027
- [F27] Scroll-driven animations en Baseline (Firefox 159, 27-oct-2026): https://www.infoq.com/news/2026/12/firefox-159-scroll-animations , https://souravsharma.in/blog/scroll-driven-animations-baseline , https://swrice.com/css-scroll-driven-animations
- [F28] Licencia de GSAP: https://www.ston.ae/gsap-license-wordpress , https://www.agence-synqro.fr/en/blog/gsap-animation-guide , https://artofstyleframe.com/blog/gsap-2026-free-license-whats-new ; oficial: https://gsap.com/community/standard-license/
- [F29] Lenis y `prefers-reduced-motion`: https://motion.dev/docs/lenis
- [F30] Tailwind CSS v4.3: https://tailwindcss.com/blog/tailwindcss-v4-3 ; versiones: https://versionlog.com/tailwind-css

Formularios, email, privacidad y analítica

- [F32] AEPD y cookies de analítica: https://adaptivetech.es/actualidad-digital/cookies-de-analitica-sin-consentimiento-que-exige-la-aepd , https://cookieconfirm.com/es/guias/ley-de-cookies , https://summummarketing.es/banner-cookies-aepd-2026-pymes
- [F33] Resend y Brevo, planes gratuitos: https://marketingshot.com/blog/brevo-vs-resend , https://aisend.app/compare/resend-vs-brevo , https://mailcandor.com/guides/brevo-free-tier ; oficiales: https://resend.com/pricing y https://www.brevo.com/pricing/
- [F34] Brevo, alojamiento de datos en la UE y certificaciones: https://mailtrap.io/blog/transactional-email-services
- [F35] Analítica sin cookies, precios: https://comparecrest.com/cookieless-google-analytics-alternatives , https://www.goorbit.io/compare/plausible-vs-umami , https://dev.to/octave_nkurunziza_afb0512/plausible-vs-fathom-vs-umami-which-one-costs-less-in-2026-d1c ; Plausible: https://plausible.io/privacy-friendly-web-analytics

Documentación consultada mediante Context7: `/withastro/docs` (guía de actualización a v7, Actions, API de fuentes) y `/vercel/next.js` (static exports).
