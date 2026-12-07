# Investigación de UX para el rediseño de Metta Centre Valencia

Fecha: 7 de diciembre de 2026. Sitio analizado: https://www.mettavalencia.com

## Cómo leer este documento

- Cada hallazgo tiene cuatro partes: **afirmación**, **evidencia**, **fuente** e **implicación para Metta**.
- Todas las cifras proceden de páginas leídas durante esta investigación (extracción del contenido, no memoria). Lo que no pude confirmar en la fuente lleva la marca **(no verificado)**.
- Niveles de evidencia que uso:
  - **Estudio**: dato cuantitativo o hallazgo de un estudio con usuarios.
  - **Guía**: recomendación de una organización de referencia (NN/g, GOV.UK, NHS, W3C) basada en su investigación, sin cifra asociada.
  - **Norma**: criterio de WCAG 2.2.
- Casi toda la evidencia viene de estudios en inglés (EE. UU./Reino Unido) y de sectores distintos (comercio electrónico, corporativo, universidades). La transferencia a un centro de psicología en Valencia es razonable pero es una inferencia; conviene validar con 5-8 pruebas de usuario propias.
- Las observaciones del sitio actual vienen de descargar la portada y seis páginas internas con `curl` el 7-12-2026 y analizar el HTML. No vi el sitio renderizado: lo que dependa de JavaScript (comportamiento del slider, mapa) está marcado como no comprobado.

---

## 0. Qué hay hoy en el sitio (observado)

| Página | Observación |
|---|---|
| Portada | WordPress con tema Virtue Premium, Slider Revolution 6.8.1, SiteOrigin Panels, Events Manager, plugin GDPR. 50 scripts externos, 34 imágenes (19 sin `alt` o con `alt` vacío). Sin `<h1>`. |
| Portada | Lo primero es un slider de 5 cursos; cada diapositiva lleva título, rango de fechas y botón "INSCRIPCIÓN". No hay frase que diga qué es Metta ni para quién. |
| Portada | El primer texto descriptivo usa siglas: "protocolos oficiales de MBCT ... y MSC". |
| Portada | Formulario de newsletter incrustado (email + casilla de privacidad), no modal. Bien. |
| Menú | Mindfulness (6 hijos), Retiros (1 hijo), Psicología (2), Equipo, Blog, Recursos (4), Contacto. Etiquetas con siglas y "sangha". El menú está duplicado en el HTML (versión escritorio y móvil). |
| Cabecera | Teléfono con enlace `tel:` y email. WhatsApp sólo aparece en la página de Contacto. |
| Curso MBCT dic. 2026 | Muestra "Precio: 0,00€". Dos `<h1>`. El botón "Solicitar inscripción" baja a un ancla donde dice que las inscripciones están cerradas, aunque la portada lo anuncia con "INSCRIPCIÓN". |
| Curso MBCT | Texto largo en bloques (curso, dirigido a, objetivos, calendario, docente). Pago por transferencia y envío de justificante por email. "Plazas limitadas" sin número. |
| Listado de cursos | Sólo título y rango de fechas. Sin precio, modalidad, nivel, horario ni plazas. |
| Psicología clínica | Lista de trastornos; no vi precio, duración de sesión, ni cómo es la primera cita. |
| Contacto | Dirección, teléfono, WhatsApp, email y formulario de 4 campos + casilla. No detecté mapa incrustado ni horario en el HTML. La dirección incluye instrucciones de portero automático (útil). |
| Meditaciones guiadas | Una sola página de 189 KB con siete listas de reproducción y decenas de pistas de 9 a 30 min. No detecté transcripciones ni descripciones por pista. |
| Equipo | Cinco personas con nombre, titulación y especialidad. |
| Cookies | Banner con "Estoy de acuerdo" y "Preferencias de privacidad". No hay botón de rechazo en la primera capa. El panel dice que al seguir navegando se almacenan cookies (consentimiento implícito). |
| Todas | Aviso oculto de "navegador desactualizado" en el HTML; sin enlace de "saltar al contenido". |

---

## 1. Webs de pequeños negocios y servicios locales

### 1.1 Ocultar el precio es uno de los errores que más frustran
- **Evidencia (estudio/guía)**: NN/g lo incluye en su lista de diez errores principales. El precio es el dato más concreto que la gente usa para entender una oferta; sin él, se sienten perdidos. También señala el error de omitir precios en los listados.
- **Fuente**: NN/g, "Top 10 Mistakes in Web Design". https://www.nngroup.com/articles/top-10-mistakes-web-design/
- **Implicación para Metta**: precio visible en cada ficha de curso y en cada tarjeta del listado. Corregir de inmediato el "0,00€" del MBCT. En psicología clínica, publicar tarifa por sesión (o rango) y duración.

### 1.2 La información básica omitida descarta al negocio en segundos
- **Evidencia (estudio)**: en el estudio de NN/g sobre confianza, los sitios que omitían información básica quedaban descartados casi al instante; una participante tardó 35 segundos en descartar una web de limpieza. La transparencia incluye contacto visible, qué incluye el precio y cargos adicionales.
- **Fuente**: NN/g, "Trustworthiness in Web Design: 4 Credibility Factors" (2016). https://www.nngroup.com/articles/trustworthy-design/
- **Implicación para Metta**: en cada servicio, decir qué incluye el precio (materiales, retiro, audios), la política de cancelación y la forma de pago, antes de pedir datos.

### 1.3 La mayoría prefiere hablar con una persona; esconder el teléfono genera sospecha
- **Evidencia (estudio)**: en el estudio de NN/g, la mayoría de participantes dijo preferir el teléfono para resolver dudas; email o chat cuando no era urgente. Recomiendan indicar horario y plazo de respuesta por canal; la expectativa habitual para email o formulario es de 24 horas.
- **Fuente**: NN/g, "'Contact Us' Page Guidelines". https://www.nngroup.com/articles/contact-us-pages/
- **Implicación para Metta**: mantener teléfono en cabecera con `tel:`. Añadir horario de atención junto al número y la promesa de respuesta ("respondemos en 24 h laborables"). Importante en un centro pequeño donde quien atiende puede estar en sesión.

### 1.4 La dirección debe abrir el mapa y mostrar horario
- **Evidencia (guía)**: NN/g recomienda enlazar la dirección a una aplicación de mapas y mostrar horario. Añade que mostrar la dirección ayuda a aparecer en búsquedas locales.
- **Fuente**: NN/g, "'Contact Us' Page Guidelines" (misma URL).
- **Implicación para Metta**: dirección como enlace a Google/Apple Maps, mapa estático o incrustado tras consentimiento, foto del portal, instrucciones del portero (ya existen), transporte público y aparcamiento.

### 1.5 Los usuarios buscan "Contacto" con ese nombre
- **Evidencia (estudio)**: NN/g observó usuarios que recorrían cabecera y pie buscando un enlace de contacto y acababan en Google cuando no lo encontraban con esa etiqueta.
- **Fuente**: NN/g, "Customer-Service Information on Websites: The Hub-and-Spoke Model". https://www.nngroup.com/articles/customer-service-model/
- **Implicación para Metta**: conservar "Contacto" en el menú principal y repetir datos en el pie.

### 1.6 "Quiénes somos": autenticidad, fotos reales y varios canales
- **Evidencia (estudio)**: en la tercera ronda del estudio de NN/g (más de 70 usuarios y 100 sitios en total entre las tres rondas), los usuarios se mostraron más escépticos que antes. Mejoraban la percepción: contar la historia, fotografía realista, reseñas no sesgadas y varios canales para hablar con una persona. La empeoraban: foto de stock, muros de texto, navegación compleja, letra pequeña o con poco contraste, tono de venta agresivo. Muchos salían del sitio a Google Reviews y redes para contrastar.
- **Fuentes**: NN/g, "'About Us' Information on Corporate Websites". https://www.nngroup.com/articles/about-us-information-on-websites/ ; informe: https://www.nngroup.com/reports/about-us-presenting-company-information/
- **Implicación para Metta**: página de equipo con fotos reales, biografía corta, número de colegiado y formación verificable. Enlazar la ficha de Google con sus reseñas en lugar de mostrar sólo testimonios escogidos.

### 1.7 Clic para llamar
- **Evidencia (débil, fuente secundaria)**: un estudio Google/Ipsos de 2013 citado por Search Engine Watch indica que el 70 % de quienes buscan en móvil han llamado a un negocio desde los resultados. No leí el informe original, es antiguo y lo encargó Google.
- **Fuente**: Search Engine Watch. https://searchenginewatch.com/sew/study/2296626/google-70-of-mobile-searchers-call-a-business-directly-from-search-results-study
- **Implicación para Metta**: mantener `tel:` (ya está). No basar decisiones de diseño en esta cifra.

---

## 2. Credibilidad y confianza, con foco en salud mental

### 2.1 El aspecto visual es lo primero que la gente usa para juzgar credibilidad
- **Evidencia (estudio)**: en el estudio de Stanford (Fogg et al.), el 46,1 % de 2.440 comentarios sobre credibilidad aludían al aspecto del diseño; le seguían estructura de la información (28,5 %) y foco de la información (25,1 %). En sitios de salud, el aspecto aparecía en el 41,8 % y subía el peso del foco (33,0 %), la utilidad (20,5 %) y la exactitud (18,7 %). Ojo: es porcentaje de comentarios, no de personas.
- **Fuentes**: Fogg et al., "How Do People Evaluate a Web Site's Credibility?" (2002). https://credibility.stanford.edu/pdf/How_Do_People_Evaluate_a_Web_Site%27s_Credibility_v37.pdf ; cifras de salud vistas en las diapositivas del autor: https://www.slideshare.net/bjfogg/web-credibility-bj-fogg-stanford-university/
- **Implicación para Metta**: un WordPress de aspecto anticuado resta credibilidad antes de que nadie lea las credenciales. El rediseño visual es una cuestión de confianza clínica.

### 2.2 En salud, se rechaza contenido bueno por mal diseño; luego se exige contenido creíble y personalizado
- **Evidencia (estudio)**: estudio longitudinal de Sillence et al. con mujeres que buscaban información sobre terapia hormonal. Apoya un modelo en tres fases: criba rápida heurística (descartan portales y webs comerciales, y a veces contenido de calidad por mal diseño), análisis del contenido buscando credibilidad y relevancia personal, e integración con consejo de familia y médicos.
- **Fuente**: Sillence, Briggs, Harris y Fishwick, *Social Science & Medicine* 64(9), 2007. https://pubmed.ncbi.nlm.nih.gov/17328998
- **Nota**: la cifra, muy citada, de que el 94 % de los motivos de rechazo eran de diseño procede de otro artículo del mismo grupo (CHI 2004) que no leí **(no verificado)**.
- **Implicación para Metta**: dos barreras a superar. Primera: aspecto limpio, sin tono comercial. Segunda: contenido que hable de la situación concreta del visitante ("si le das muchas vueltas a las cosas", "si has tenido una depresión") y no sólo del protocolo.

### 2.3 Los cuatro factores de confianza son estables desde 1999
- **Evidencia (estudio)**: NN/g confirmó que siguen pesando calidad del diseño, transparencia inicial, contenido completo y actualizado, y conexión con el resto de la web.
- **Fuente**: NN/g, "Trustworthiness in Web Design" (URL en 1.2).
- **Implicación para Metta**: retirar o archivar cursos pasados, fechar las entradas, y enlazar a entidades externas que avalen (colegio profesional, asociación de mindfulness, universidades que certifican). Evitar inconsistencias como anunciar inscripción en un curso cerrado.

### 2.4 Fotos de personas reales se miran; las de stock se ignoran
- **Evidencia (estudio, seguimiento ocular)**: NN/g documentó que las fotos decorativas se ignoran y las de personas reales se examinan. En una página de equipo, un usuario dedicó un 10 % más de tiempo a los retratos que a las biografías, que ocupaban un 316 % más de espacio.
- **Fuente**: NN/g, "Photos as Web Content" (2010). https://www.nngroup.com/articles/photos-as-web-content/
- **Implicación para Metta**: invertir en una sesión fotográfica del equipo, la sala y un grupo real (con consentimiento). Evitar piedras apiladas y siluetas al atardecer.

### 2.5 Testimonios y prueba social
- **Evidencia (guía)**: NN/g describe la prueba social como reductora de incertidumbre, y en su estudio de "About Us" los usuarios valoraban reseñas no sesgadas y acudían a sitios de terceros.
- **Fuentes**: NN/g, "Social Proof in the User Experience". https://www.nngroup.com/articles/social-proof-ux/ ; y 1.6.
- **Implicación para Metta**: testimonios sólo de cursos (no de pacientes de terapia), con nombre o inicial y edición del curso. Complementar con datos verificables: años de actividad, número de ediciones (la web ya menciona una 13.ª edición del MSC). **Comprobar antes la normativa española de publicidad sanitaria y el código deontológico del colegio sobre testimonios; no lo investigué.**

### 2.6 Diseñar para personas con ansiedad: previsibilidad y pasos siguientes claros
- **Evidencia (guía basada en investigación)**: el póster del Home Office británico recomienda dar tiempo suficiente, explicar qué pasará al completar un servicio, dejar clara la información importante y facilitar el acceso a ayuda; y desaconseja dejar al usuario con dudas sobre plazos o consecuencias. No pude abrir el póster original; leí su transcripción en un artículo de TPGi.
- **Fuentes**: Home Office, repositorio de pósteres. https://github.com/UKHomeOffice/posters ; transcripción: https://vispero.com/resources/a-web-of-anxiety-accessibility-for-people-with-anxiety-and-panic-disorders-part-2
- **Implicación para Metta**: junto a cada botón de inscripción o contacto, una línea que diga qué ocurre después ("te llamamos en 24 h; no pagas nada ahora"). Sin temporizadores ni cuentas atrás.

### 2.7 La incertidumbre aumenta la carga cognitiva
- **Evidencia (guía)**: NN/g indica que no saber qué viene después obliga a gastar esfuerzo mental en especular, y que la transparencia hace el proceso predecible y menos estresante. Recomienda eliminar todo lo que obligue a leer, recordar o decidir sin necesidad.
- **Fuentes**: NN/g, "4 Principles to Reduce Cognitive Load in Forms". https://www.nngroup.com/articles/4-principles-reduce-cognitive-load/ ; "Minimize Cognitive Load to Maximize Usability". https://www.nngroup.com/articles/minimize-cognitive-load/
- **Implicación para Metta**: pocas opciones por pantalla, una acción principal por página, y explicar el proceso de primera cita paso a paso.

### 2.8 Diseño informado por el trauma: marco razonable, evidencia digital escasa
- **Evidencia (revisión)**: una revisión de alcance de 118 estudios (2000-2023) concluye que las intervenciones digitales no aplican de forma explícita ni metódica el enfoque informado por el trauma. Los principios de referencia (SAMHSA) son seguridad, confianza y transparencia, apoyo entre iguales, colaboración, y capacidad de elección.
- **Fuente**: Eggleston et al., *Digital Health*, 2025. https://journals.sagepub.com/doi/10.1177/20552076251360925
- **Implicación para Metta**: usar los principios como lista de comprobación (nada inesperado, control del usuario, lenguaje no culpabilizador), sabiendo que no hay cifras de impacto.

### 2.9 Tono y lenguaje en contenido de salud
- **Evidencia (guía)**: el NHS apunta a una edad lectora de 9 a 11 años, frases de hasta 20 palabras, párrafos de hasta 3 frases, voz activa, subtítulos y listas. No describe a las personas como enfermas mentales; habla de problemas de salud mental.
- **Fuentes**: NHS digital service manual, "How we write". https://service-manual.nhs.uk/content/how-we-write ; "Disabilities and conditions". https://service-manual.nhs.uk/content/inclusive-content/disabilities-and-conditions
- **Implicación para Metta**: reescribir psicología clínica partiendo de lo que siente la persona, no de la lista diagnóstica ("Trastornos del Estado de Ánimo (Depresión, Distimia...)"). Las cifras de edad lectora son para inglés; en español usar como orientación.

### 2.10 Ausencia detectada: ruta de crisis
- **Evidencia**: no encontré un estudio específico. Es coherente con 2.6 (acceso fácil a ayuda).
- **Implicación para Metta**: una línea discreta y permanente en psicología y contacto: "Si estás en crisis ahora, llama al 024 o al 112". Recomendación de criterio profesional, no respaldada por cita. **(no verificado)**

---

## 3. Portada

### 3.1 Los carruseles que avanzan solos se ignoran y molestan
- **Evidencia (estudio)**: en una prueba de NN/g, una usuaria no encontró una oferta que ocupaba el panel principal de la portada; el panel rotaba cada 5 segundos y ella dijo que no le daba tiempo a leer. Causas: parece publicidad (ceguera a banners) y quita el control.
- **Fuente**: NN/g, "Auto-Forwarding Carousels, Accordions Annoy Users & Reduce Visibility". https://www.nngroup.com/articles/auto-forwarding/
- **Implicación para Metta**: eliminar Slider Revolution. Sustituir por un bloque fijo con propuesta de valor y, debajo, lista estática de próximos cursos.

### 3.2 No se puede contar con que se vea lo que hay en un carrusel
- **Evidencia (estudio/guía)**: NN/g advierte que, en pantallas grandes y pequeñas, la gente pasa de largo estas imágenes grandes y se pierde el contenido, sobre todo el de las diapositivas que no son la primera.
- **Fuente**: NN/g, "Carousel Usability". https://www.nngroup.com/articles/designing-effective-carousels/
- **Implicación para Metta**: hoy cuatro de los cinco cursos del slider dependen de que alguien espere o pulse. Mostrarlos todos a la vez en lista.

### 3.3 El contenido en movimiento de más de 5 segundos necesita pausa
- **Evidencia (norma)**: WCAG 2.2.2 (nivel A) exige un mecanismo de pausa, parada u ocultación para movimiento que empieza solo, dura más de 5 segundos y convive con otro contenido.
- **Fuente**: W3C, "Understanding SC 2.2.2". https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html
- **Implicación para Metta**: un slider automático sin botón de pausa incumple nivel A. No comprobé si el actual avanza solo ni si tiene pausa.

### 3.4 Hay 10 segundos para comunicar la propuesta de valor
- **Evidencia (estudio)**: NN/g, sobre datos de permanencia de Liu, White y Dumais, indica que muchos usuarios abandonan en 10-20 segundos y que los primeros 10 son críticos.
- **Fuente**: NN/g, "How Long Do Users Stay on Web Pages?" (2011). https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/
- **Implicación para Metta**: primera pantalla con un `<h1>` en lenguaje llano (qué es, para quién, dónde) y dos caminos: "Ver próximos cursos" y "Pedir cita de psicología".

### 3.5 La portada debe decir quién eres y qué haces
- **Evidencia (guía)**: principio 2 de NN/g para portadas; no comunicar el propósito de un vistazo provoca abandono. También recomienda evitar vídeo con reproducción automática.
- **Fuente**: NN/g, "Homepage Design: 5 Fundamental Principles". https://www.nngroup.com/articles/homepage-design-principles/
- **Implicación para Metta**: la portada actual no tiene `<h1>` ni frase de identidad. Añadirla y enseñar ejemplos reales (próximo curso con fecha y precio, una meditación).

### 3.6 La atención cae después del primer pantallazo, pero la gente hace scroll
- **Evidencia (estudio, seguimiento ocular)**: NN/g midió que cerca del 74 % del tiempo de visualización se concentra en los dos primeros pantallazos; dentro del primero, más del 65 % en la mitad superior.
- **Fuente**: NN/g, "Scrolling and Attention" (datos de 2018). https://www.nngroup.com/articles/scrolling-and-attention/
- **Implicación para Metta**: propuesta de valor, las dos acciones y los próximos cursos dentro de los dos primeros pantallazos en móvil. Blog y newsletter pueden ir más abajo.

### 3.7 Los botones deben parecer botones
- **Evidencia (guía)**: NN/g recomienda conservar señales visuales de botón y no dar aspecto de botón a lo que no lo es.
- **Fuente**: NN/g, "Beyond Blue Links". https://www.nngroup.com/articles/clickable-elements/
- **Implicación para Metta**: un único estilo de botón principal; etiquetas con verbo y objeto ("Reservar plaza", "Pedir cita") en lugar de "INSCRIPCIÓN" en mayúsculas.

---

## 4. Navegación y arquitectura de información

### 4.1 Ocultar la navegación empeora todas las métricas
- **Evidencia (estudio cuantitativo)**: NN/g midió que con navegación oculta la descubribilidad cae más de un 20 %, la dificultad percibida sube un 21 %, y las tareas se alargan (al menos un 39 % más lentas en escritorio y un 15 % en móvil frente a la navegación combinada). En móvil, la navegación oculta se usó en el 57 % de los casos y la combinada en el 86 %.
- **Fuente**: NN/g, "Hamburger Menus and Hidden Navigation Hurt UX Metrics". https://www.nngroup.com/articles/hamburger-menus/
- **Implicación para Metta**: en escritorio, menú siempre visible. En móvil, navegación combinada: 3-4 destinos visibles (Cursos, Psicología, Contacto) y el resto tras el icono con la palabra "Menú".

### 4.2 Mega-menús mejor que desplegables cuando hay muchas opciones
- **Evidencia (guía basada en pruebas)**: NN/g afirma que los mega-menús funcionan en pruebas porque muestran todo de un vistazo y permiten agrupar; los desplegables normales obligan a recordar.
- **Fuente**: NN/g, "Mega Menus Work Well for Site Navigation". https://www.nngroup.com/articles/mega-menus-work-well/
- **Implicación para Metta**: con unos 15 destinos no hace falta un mega-menú grande. Basta un panel por sección con subtítulo explicativo por elemento, que se abra con clic o toque y no sólo al pasar el ratón.

### 4.3 Las etiquetas con jerga o inventadas se saltan
- **Evidencia (estudio/guía)**: NN/g observa en pruebas que los usuarios se saltan categorías con poco "rastro de información" aunque lleven a lo que buscan. Recomienda palabras comunes y, si hay que usar un término raro, explicarlo junto al menú.
- **Fuentes**: NN/g, "5 Tips for Avoiding Confusing Category Names". https://www.nngroup.com/articles/category-names-suck/ ; "Menu-Design Checklist". https://www.nngroup.com/articles/menu-design/ ; "Bad Intranet Navigation Labels". https://www.nngroup.com/articles/fixing-bad-intranet-navigation/
- **Implicación para Metta**: beneficio primero, sigla después. "Mindfulness para prevenir recaídas en depresión (MBCT)", "Mindfulness y autocompasión (MSC)", "Grupo de meditación semanal" en vez de "sangha". Las siglas se conservan porque antiguos alumnos y profesionales las buscan.

### 4.4 Organizar por audiencia suele fallar
- **Evidencia (estudio/guía)**: NN/g enumera cinco problemas habituales de la navegación por audiencia; si se usa, recomienda mostrar pronto las subcategorías.
- **Fuente**: NN/g, "Audience-Based Navigation: 5 Reasons to Avoid It". https://www.nngroup.com/articles/audience-based-navigation/
- **Implicación para Metta**: estructura por servicio o tarea (Cursos y retiros / Psicología / Recursos gratuitos / Equipo / Contacto). Excepción razonable: una entrada "Para instituciones" y otra "Peritajes" porque son públicos que se reconocen a sí mismos sin ambigüedad.

### 4.5 Migas de pan: útiles para quien llega desde Google, innecesarias en jerarquías planas
- **Evidencia (guía)**: NN/g indica que ayudan sobre todo a quien entra por un enlace externo; con 1-2 niveles no hacen falta; en móvil no deben ocupar varias líneas ni ser diminutas.
- **Fuente**: NN/g, "Breadcrumbs: 11 Design Guidelines". https://www.nngroup.com/articles/breadcrumbs/
- **Implicación para Metta**: migas sólo en fichas de curso y artículos; en móvil, un único enlace al nivel superior ("‹ Cursos").

### 4.6 Indicar dónde está el usuario
- **Evidencia (guía)**: los buscadores dejan a la gente en cualquier página; hay que señalar la ubicación.
- **Fuente**: NN/g, "Navigation: You Are Here" (2015). https://www.nngroup.com/articles/navigation-you-are-here/
- **Implicación para Metta**: resaltar la sección activa en el menú y usar un único `<h1>` por página.

---

## 5. Páginas de curso, servicio y eventos con fecha

### 5.1 Fechas límite, coste y proceso son lo que más cuesta encontrar
- **Evidencia (estudio, sector análogo)**: en la investigación de NN/g con webs universitarias, los futuros alumnos se quejaban con frecuencia de lo difícil que era encontrar la fecha límite. Recomienda mostrarla de forma destacada y describir el proceso paso a paso.
- **Fuente**: NN/g, "University Websites: Top 10 Design Guidelines". https://www.nngroup.com/articles/university-sites/
- **Implicación para Metta**: bloque de datos clave al inicio de cada ficha: fechas, día y hora, n.º de sesiones, modalidad, lugar, precio, docente, plazas, fecha límite. Debajo, "Cómo inscribirte" en 3 pasos. Analogía universidad-centro pequeño: inferencia.

### 5.2 Listados con datos suficientes para elegir
- **Evidencia (guía)**: NN/g señala que omitir el precio en listados impide distinguir opciones (1.1).
- **Implicación para Metta**: cada tarjeta del listado con fecha de inicio, día y hora, modalidad, precio, nivel ("sin experiencia previa") y estado ("abierto", "últimas plazas", "completo: lista de espera"). Ordenar por fecha y ocultar los cerrados.

### 5.3 Tabla comparativa para elegir entre pocos cursos
- **Evidencia (guía)**: NN/g recomienda tablas comparativas cuando se elige entre opciones similares con varios atributos, hasta 5 elementos.
- **Fuente**: NN/g, "Comparison Tables for Products, Services, and Features". https://www.nngroup.com/articles/comparison-tables/
- **Implicación para Metta**: página "¿Qué curso es para mí?" que compare Introducción, MBCT, MSC, Mindfulness y Aceptación y Profundización: para quién, requisitos, duración, dedicación en casa, precio.

### 5.4 Escasez: sólo si es real
- **Evidencia (guía)**: NN/g advierte que el mayor riesgo de la escasez es perder confianza si el usuario sospecha que no es real. Usar animación para crear miedo a perder algo lo clasifica como patrón engañoso.
- **Fuentes**: NN/g, "Scarcity Principle in UI Design". https://www.nngroup.com/articles/scarcity-principle-ux/ ; "The Role of Animation and Motion in UX". https://www.nngroup.com/articles/animation-purpose-ux/
- **Implicación para Metta**: sustituir "Plazas limitadas" por el dato real ("Quedan 4 de 16 plazas"). Sin cuentas atrás ni avisos parpadeantes; el público es vulnerable.

### 5.5 Preguntas frecuentes de preventa
- **Evidencia (guía)**: NN/g defiende que las preguntas frecuentes siguen siendo útiles cuando responden con franqueza las dudas previas a la compra y reconocen limitaciones.
- **Fuente**: NN/g, "FAQs Still Deliver Great Value". https://www.nngroup.com/articles/faqs-deliver-value/
- **Implicación para Metta**: en cada ficha: "¿Y si falto a una sesión?", "¿Es terapia?", "¿Puedo hacerlo si estoy en tratamiento?", "¿Qué pasa si se cancela?", "¿Hay factura?". Lo esencial (precio, fechas) fuera de acordeones (7.4).

### 5.6 Calendario frente a lista
- **Evidencia**: no encontré estudios en las fuentes admitidas que comparen vista de calendario con lista para pocos eventos. **Evidencia débil.**
- **Implicación para Metta**: con 5-8 eventos, lista cronológica; el plugin de calendario cargado hoy probablemente sobra. Opinión, no hallazgo.

---

## 6. Formularios de inscripción, reserva y contacto

### 6.1 Seguir las pautas de formularios casi duplica los envíos correctos a la primera
- **Evidencia (estudio)**: NN/g cita un estudio de Seckler y colegas (CHI): 78 % de envíos sin errores al primer intento en formularios conformes frente a 42 % en los que no.
- **Fuente**: NN/g, "Website Forms Usability: Top 10 Recommendations". https://www.nngroup.com/articles/web-form-design/
- **Implicación para Metta**: una columna, etiquetas encima, campos agrupados, tipos de campo adecuados (`email`, `tel`) y `autocomplete`.

### 6.2 Importa el número de campos más que el de pasos
- **Evidencia (estudio, comercio electrónico)**: Baymard concluye que el número de campos afecta a la usabilidad mucho más que el número de pasos, y recomienda un único campo de nombre.
- **Fuente**: Baymard, "Checkout Optimization: Minimize Form Fields". https://baymard.com/blog/checkout-flow-average-form-fields
- **Implicación para Metta**: inscripción con nombre completo, email, teléfono, curso preseleccionado y comentario opcional. Facturación después. Extrapolado de compras online.

### 6.3 Preguntar sólo lo necesario y explicar por qué
- **Evidencia (guía)**: GOV.UK pide saber por qué se hace cada pregunta, pedir cada dato una sola vez y aclarar su uso.
- **Fuente**: GOV.UK Design System, "Question pages". https://design-system.service.gov.uk/patterns/question-pages/
- **Implicación para Metta**: si se pregunta por salud (por ejemplo antes de un MBCT), explicar el motivo, hacerlo opcional u ofrecer hablarlo por teléfono. Son datos de categoría especial en el RGPD: revisar con asesoría legal.

### 6.4 Validación en línea, bien hecha
- **Evidencia (estudio/guía)**: NN/g recomienda validar al terminar cada campo, no antes, y mostrar el error junto al campo. Baymard añade, a partir de sus pruebas, retirar el mensaje en cuanto se corrige y no validar de forma prematura.
- **Fuentes**: NN/g, "10 Design Guidelines for Reporting Errors in Forms". https://www.nngroup.com/articles/errors-forms-design-guidelines/ ; Baymard, "Usability Testing of Inline Form Validation". https://baymard.com/blog/inline-form-validation
- **Implicación para Metta**: mensajes concretos y amables junto al campo, conservando lo escrito.

### 6.5 Etiquetas visibles; no usar el texto de ejemplo como etiqueta
- **Evidencia (guía)**: NN/g enumera siete problemas del texto de ejemplo dentro del campo, entre ellos que no se puede revisar lo escrito y que la accesibilidad falla.
- **Fuente**: NN/g, "Placeholders in Form Fields Are Harmful". https://www.nngroup.com/articles/form-design-placeholders/
- **Implicación para Metta**: etiquetas permanentes sobre cada campo. Relevante para mayores.

### 6.6 Campos obligatorios: hay criterios distintos
- **Evidencia (guías en desacuerdo)**: NN/g recomienda marcar los obligatorios con asterisco. GOV.UK pide no usar asteriscos y marcar sólo los opcionales.
- **Fuentes**: NN/g, "Marking Required Fields in Forms" (2019). https://www.nngroup.com/articles/required-fields/ ; GOV.UK, "Question pages" (URL en 6.3).
- **Implicación para Metta**: dejar casi todo obligatorio, eliminar lo prescindible y escribir "(opcional)" o "(obligatorio)" con palabras. El formulario actual ya usa "(requerido)".

### 6.7 Confirmación: qué pasa ahora y cuándo
- **Evidencia (guía)**: GOV.UK exige que la página de confirmación incluya referencia, qué ocurre después y cuándo, datos de contacto y forma de guardar un justificante.
- **Fuente**: GOV.UK Design System, "Confirmation pages". https://design-system.service.gov.uk/patterns/confirmation-pages/
- **Implicación para Metta**: página y email de confirmación con resumen, IBAN e importe, plazo, qué llevar el primer día, enlace para añadir al calendario y teléfono.

### 6.8 No pedir dos veces el mismo dato
- **Evidencia (norma)**: WCAG 3.3.7 (nivel A, nuevo en 2.2).
- **Fuente**: W3C. https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html
- **Implicación para Metta**: al pulsar "Reservar plaza" desde una ficha, el curso llega preseleccionado.

### 6.9 WhatsApp, reserva en línea y pago en línea
- **Evidencia**: no encontré estudios en las fuentes admitidas sobre WhatsApp como canal ni sobre el efecto de la reserva con pago en línea frente a transferencia en servicios locales. **Evidencia débil.** Sí hay respaldo para ofrecer varios canales (1.3, 1.6).
- **Implicación para Metta**: ofrecer WhatsApp junto a teléfono y email en todas las páginas, y valorar pago con tarjeta o Bizum para eliminar el paso de enviar el justificante. Recomendación de criterio; medir tras implantarla.

---

## 7. Móvil

### 7.1 Zonas táctiles de 1 cm × 1 cm
- **Evidencia (estudio/guía)**: NN/g, sobre el estudio de Parhi, Karlson y Bederson, recomienda un mínimo físico de 1 cm × 1 cm con separación suficiente. WCAG 2.5.8 (AA) fija un mínimo de 24 × 24 píxeles CSS.
- **Fuentes**: NN/g, "Touch Targets on Touchscreens" (2019). https://www.nngroup.com/articles/touch-target-size/ ; W3C. https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- **Implicación para Metta**: apuntar a la recomendación de NN/g (más exigente) en botones, menú, controles de audio e iconos.

### 7.2 Cabecera fija: pequeña y sin tapar el foco
- **Evidencia (guía/norma)**: NN/g recomienda minimizar su altura y considerar cabeceras que se ocultan al bajar. WCAG 2.4.11 (AA) exige que el elemento con foco no quede totalmente tapado por contenido fijo.
- **Fuentes**: NN/g, "Sticky Headers: 5 Ways to Make Them Better". https://www.nngroup.com/articles/sticky-headers/ ; W3C, "What's New in WCAG 2.2". https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/
- **Implicación para Metta**: cabecera compacta. Barra inferior fija con la acción principal sólo en fichas de curso, comprobando que no tapa el foco ni el banner de cookies.

### 7.3 Barra de acción fija
- **Evidencia**: no encontré un estudio en las fuentes admitidas que mida su efecto. **Evidencia débil.**
- **Implicación para Metta**: hipótesis para probar.

### 7.4 Acordeones: útiles en móvil, no para lo que todos necesitan
- **Evidencia (guías)**: NN/g los considera de los elementos más útiles en móvil como índice de la página, con problemas cuando el contenido es largo. GOV.UK advierte que no todos los usuarios los notan y pide no usarlos para contenido que todos necesitan.
- **Fuentes**: NN/g, "Accordions on Mobile". https://www.nngroup.com/articles/mobile-accordions/ ; GOV.UK Design System, "Accordion". https://design-system.service.gov.uk/components/accordion/
- **Implicación para Metta**: acordeón para preguntas frecuentes, programa sesión a sesión y biografía larga. Nunca para precio, fechas, lugar o política de cancelación.

### 7.5 Rendimiento
- **Evidencia (guía)**: web.dev fija como buenos un LCP de 2,5 s o menos, INP de 200 ms o menos y CLS de 0,1 o menos, en el percentil 75. La cifra de un 24 % menos de abandono al cumplirlos se atribuye al blog de Chromium (2020), pero no pude leer el texto original **(no verificado en fuente primaria)**.
- **Fuentes**: web.dev, "Web Vitals". https://web.dev/articles/vitals ; Chromium Blog. https://blog.chromium.org/2020/05/the-science-behind-web-vitals.html
- **Implicación para Metta**: fijar esos umbrales como requisito. Quitar slider, jQuery y plugins de calendario y de animación reduce los 50 scripts actuales. No medí Core Web Vitals reales del sitio.

---

## 8. Contenido

### 8.1 La gente escanea
- **Evidencia (estudio)**: NN/g halló que el 79 % de los usuarios escaneaba y sólo el 16 % leía palabra por palabra. Reescribir un sitio mejoró la usabilidad medida un 58 % (versión concisa), un 47 % (escaneable) y un 124 % (combinando tres mejoras).
- **Fuente**: NN/g, "How Users Read on the Web" (1997). https://www.nngroup.com/articles/how-users-read-on-the-web/
- **Implicación para Metta**: en fichas de curso, mitad de texto, subtítulos informativos, listas y negritas en datos. El estudio es antiguo; NN/g mantiene la conclusión.

### 8.2 Pirámide invertida
- **Evidencia (guía)**: empezar por lo principal permite entender la página aunque se lea sólo el primer párrafo.
- **Fuente**: NN/g, "Inverted Pyramid: Writing for Comprehension". https://www.nngroup.com/articles/inverted-pyramid/
- **Implicación para Metta**: abrir cada ficha con una frase de para quién es y qué se consigue, y luego los datos. La acreditación universitaria va después.

### 8.3 El lenguaje llano también lo prefieren los expertos
- **Evidencia (estudio)**: en un estudio de NN/g con expertos de ciencia, tecnología y medicina, también ellos querían información breve y fácil de escanear.
- **Fuente**: NN/g, "Plain Language Is for Everyone, Even Experts" (2017). https://www.nngroup.com/articles/plain-language-experts/
- **Implicación para Metta**: aplica a psicología forense y a instituciones: qué informes se hacen, plazos, honorarios orientativos, ratificación en juicio, sin retórica.

### 8.4 Tamaño de letra y contraste
- **Evidencia (guía/norma)**: NN/g recomienda tamaño por defecto razonablemente grande y alto contraste sobre fondo liso. WCAG 1.4.3 (AA) exige 4,5:1 en texto normal y 3:1 en texto grande, y explica que el umbral compensa la pérdida de sensibilidad al contraste con la edad.
- **Fuentes**: NN/g, "Legibility, Readability, and Comprehension". https://www.nngroup.com/articles/legibility-readability-comprehension/ ; W3C. https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- **Implicación para Metta**: cuerpo de 18 px o más (cifra mía; NN/g no da un número), sin texto gris claro ni texto sobre fotos, y que el zoom funcione.

### 8.5 Longitud de línea
- **Evidencia (estudio/guía)**: Baymard sitúa el óptimo en 50-75 caracteres por línea; en sus pruebas, las líneas largas intimidan y se leen menos.
- **Fuente**: Baymard, "Readability: The Optimal Line Length" (2022). https://baymard.com/blog/line-length-readability
- **Implicación para Metta**: limitar el ancho del texto en fichas y artículos.

### 8.6 Usuarios mayores
- **Evidencia (estudio cuantitativo)**: NN/g (2013): éxito del 55,3 % en mayores de 65 frente al 74,5 % en usuarios de 21 a 55; tiempo por tarea 7:49 frente a 5:28; errores 2,4 frente a 1,1. Estima un 35 % más de negocio con ese grupo si se igualara la experiencia. Entre los 25 y los 60, la capacidad de uso baja un 0,8 % al año. Los problemas recurrentes son letra pequeña, poco contraste, objetivos diminutos e interfaces que no perdonan errores.
- **Fuentes**: NN/g, "Usability for Senior Citizens: Improved, But Still Lacking". https://www.nngroup.com/articles/usability-seniors-improvements/ ; "Usability for Older Adults". https://www.nngroup.com/articles/usability-for-senior-citizens/ ; "Middle-Aged Users' Declining Web Performance". https://www.nngroup.com/articles/middle-aged-web-users/
- **Implicación para Metta**: el público de 30 a 65 ya está afectado. Texto grande, objetivos amplios, formularios tolerantes (teléfono con o sin espacios), sin gestos ocultos y con el teléfono como alternativa.

---

## 9. Animación y movimiento

### 9.1 La animación ayuda cuando informa
- **Evidencia (guía basada en pruebas)**: NN/g indica que la animación sutil sirve para dar respuesta y señalar cambios de estado; las animaciones de relleno durante transiciones suelen frustrar en las pruebas.
- **Fuente**: NN/g, "The Role of Animation and Motion in UX". https://www.nngroup.com/articles/animation-purpose-ux/
- **Implicación para Metta**: animar sólo estados (abrir acordeón, envío correcto, reproducción). Nada de entradas al hacer scroll ni parallax. El plugin de animación actual sobra.

### 9.2 Duración: 100-400 ms
- **Evidencia (guía)**: NN/g recomienda unos 100 ms para respuestas simples y 200-300 ms para cambios grandes; a partir de 500 ms resulta pesada.
- **Fuente**: NN/g, "Executing UX Animations: Duration and Motion Characteristics". https://www.nngroup.com/articles/animation-duration/
- **Implicación para Metta**: transiciones de 150-250 ms con aceleración suave. La serenidad de la marca se expresa con espacio y tipografía, no con fundidos lentos.

### 9.3 Respetar la preferencia de movimiento reducido
- **Evidencia (guía/norma)**: web.dev y W3C explican que parallax y animaciones de scroll pueden causar mareo, náuseas y migraña a personas con trastornos vestibulares. WCAG 2.3.3 (AAA) pide poder desactivar la animación provocada por interacción.
- **Fuentes**: web.dev. https://web.dev/articles/prefers-reduced-motion ; W3C. https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
- **Implicación para Metta**: con `prefers-reduced-motion: reduce`, desactivar todo movimiento no esencial.

### 9.4 Sin reproducción automática
- **Evidencia (estudio/norma)**: en el estudio de NN/g sobre publicidad, los vídeos con reproducción automática y los modales quedaron entre lo más odiado, y el audio automático seguía valorándose tan mal como en 2004. NN/g añade que la gente intenta silenciar o pausar de inmediato. WCAG 1.4.2 (A) exige control sobre audio automático de más de 3 segundos.
- **Fuentes**: NN/g, "The Most Hated Online Advertising Techniques" (2017). https://www.nngroup.com/articles/most-hated-advertising-techniques/ ; "Video Usability". https://www.nngroup.com/articles/video-usability/ ; W3C. https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html
- **Implicación para Metta**: ni vídeo de fondo ni audio que arranque solo. Las meditaciones empiezan cuando el usuario pulsa.

---

## 10. Cookies, ventanas emergentes y patrones engañosos

### 10.1 La gente detesta las ventanas emergentes
- **Evidencia (estudio)**: NN/g relata que un participante lanzó el teléfono sobre la mesa tras varias ventanas seguidas y abandonó. Un modal al llegar a un artículo reduce credibilidad. Alternativa: banda fina y descartable, o formulario en el pie.
- **Fuente**: NN/g, "Popups: 10 Problematic Trends and Alternatives". https://www.nngroup.com/articles/popups/
- **Implicación para Metta**: ningún modal de newsletter. Mantener el formulario incrustado y repetirlo al final de los artículos.

### 10.2 Cookies: no competir con otros avisos y dar opciones claras
- **Evidencia (estudio/guía)**: NN/g pide no acumular avisos al llegar y, si el aviso es grande, ofrecer opciones claras de inmediato. Desaconseja el modal para cookies.
- **Fuentes**: NN/g, "Cookie Permissions 101". https://www.nngroup.com/articles/cookie-permissions/ ; y 10.1.
- **Implicación para Metta**: banda inferior no bloqueante con "Rechazar" y "Aceptar" del mismo peso visual y enlace a ajustes.

### 10.3 Quitar "Rechazar" de la primera capa infla el consentimiento
- **Evidencia (estudio)**: Nouwens et al. analizaron 680 sitios británicos y sólo el 11,8 % cumplía requisitos mínimos derivados de la ley europea. En su experimento (40 participantes), quitar el botón de rechazo de la primera página aumentó el consentimiento 22-23 puntos porcentuales; el formato (banda o barrera) no influyó.
- **Fuente**: Nouwens et al., CHI 2020. https://arxiv.org/pdf/2001.02479
- **Implicación para Metta**: el banner actual (sin rechazo en primera capa y con consentimiento por seguir navegando) encaja en lo que el estudio señala como incumplimiento. Mejor aún: no cargar YouTube ni analítica con cookies hasta que se necesiten, y el aviso se reduce al mínimo. No revisé la guía vigente de la AEPD; confirmar con asesoría legal.

### 10.4 Patrones engañosos
- **Evidencia (guía/estudio citado)**: NN/g define y cataloga estos patrones (insistencia, culpabilización, urgencia falsa). Cita a Luguri y Strahilevitz: los patrones evidentes provocan enfado y los leves pasan desapercibidos, sobre todo en personas con menor nivel educativo.
- **Fuente**: NN/g, "Deceptive Patterns in UX". https://www.nngroup.com/articles/deceptive-patterns/
- **Implicación para Metta**: ni urgencia artificial, ni casillas premarcadas, ni textos de rechazo culpabilizadores. Es incompatible con el propósito del centro.

---

## 11. Accesibilidad (WCAG 2.2 AA)

Criterios más relevantes para este sitio, con lo observado.

| Criterio | Qué exige | Situación observada | Fuente |
|---|---|---|---|
| 1.1.1 Contenido no textual (A) | Alternativa textual en imágenes informativas | 19 de 34 imágenes de portada sin `alt` o con `alt` vacío (no comprobé cuáles son decorativas) | https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/ (índice general) |
| 1.2.1 Sólo audio grabado (A) | Alternativa (transcripción) | No detecté transcripciones en las meditaciones | https://www.w3.org/WAI/media/av/transcripts/ |
| 1.3.1 Información y relaciones (A) | Estructura de encabezados coherente | Portada sin `<h1>`; ficha de curso con dos | — |
| 1.4.2 Control del audio (A) | Sin audio automático de más de 3 s sin control | Audio con `preload="none"`; no vi reproducción automática | https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html |
| 1.4.3 Contraste mínimo (AA) | 4,5:1 (3:1 texto grande) | No medido | https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html |
| 2.2.2 Pausar, detener, ocultar (A) | Control de movimiento de más de 5 s | Slider presente; pausa no comprobada | https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html |
| 2.4.1 Evitar bloques (A) | Saltar al contenido | No detecté enlace de salto; el menú va duplicado | — |
| 2.4.11 Foco no oculto (AA, nuevo) | El foco no queda tapado por elementos fijos | Riesgo con banner de cookies y cabecera fija | https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/ |
| 2.5.8 Tamaño del objetivo (AA, nuevo) | 24 × 24 px CSS mínimo | No medido | https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html |
| 3.3.7 Entrada redundante (A, nuevo) | No pedir dos veces el mismo dato | Aplicar al flujo de inscripción | https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html |

Los criterios sin URL propia los cito de memoria de la norma **(no verificado en esta sesión)**; el resto los leí.

### 11.1 Reproductor de audio accesible
- **Evidencia (guía)**: W3C WAI indica que el reproductor por defecto del navegador tiene funciones de accesibilidad limitadas y que un reproductor accesible necesita manejo por teclado, foco visible, etiquetas claras y contraste suficiente. Recomienda usar uno existente con buen soporte.
- **Fuente**: W3C WAI, "Media Players". https://www.w3.org/WAI/media/av/player/
- **Implicación para Metta**: reproductor con botones grandes y etiquetados, saltos de 15 s, velocidad, duración visible y descarga. Una página por meditación o lista filtrable por duración y tema.

### 11.2 Transcripciones
- **Evidencia (guía)**: W3C WAI explica que las transcripciones sirven a personas sordas y a quienes procesan mejor el texto.
- **Fuente**: W3C WAI, "Transcripts". https://www.w3.org/WAI/media/av/transcripts/
- **Implicación para Metta**: transcripción plegada bajo cada audio. En España la obligación legal de accesibilidad para una pyme privada depende de su tamaño y sector; no lo investigué.

---

## 12. Blog y recursos

### 12.1 Terminar cada artículo con contenido relacionado y una acción
- **Evidencia (guía basada en pruebas)**: NN/g recomienda cerrar siempre con enlaces relacionados o una llamada a la acción, pegados al final del texto. Los enlaces que parecen anuncios se ignoran.
- **Fuente**: NN/g, "Related Content Boosts Pageviews". https://www.nngroup.com/articles/related-content-pageviews/
- **Implicación para Metta**: al final de cada entrada, una tarjeta de texto: "Próximo curso de autocompasión: 22 de febrero · Ver curso", y 2-3 artículos relacionados.

### 12.2 Foto y nombre de quien escribe
- **Evidencia (guía)**: NN/g señala la foto del autor como pauta para blogs (2.4).
- **Implicación para Metta**: firma con foto, titulación y enlace a la ficha del equipo, y fecha de publicación y revisión. En contenido de salud refuerza 2.1-2.3.

### 12.3 Artículos largos
- **Evidencia (guía)**: NN/g recomienda resumen inicial, subtítulos informativos, listas y espacio en blanco.
- **Fuente**: NN/g, "Plain Language Is for Everyone" (URL en 8.3).
- **Implicación para Metta**: resumen de 2-3 líneas al inicio, línea de 50-75 caracteres, subtítulos cada pocos párrafos.

### 12.4 Meditaciones como puerta de entrada
- **Evidencia**: no encontré estudios sobre cómo un recurso gratuito de audio convierte en inscripciones en un negocio local. **Evidencia débil.** NN/g sí recomienda cerrar vídeo y audio con un siguiente paso.
- **Fuente**: NN/g, "Video Usability". https://www.nngroup.com/articles/video-usability/
- **Implicación para Metta**: bajo cada meditación, un enlace discreto al curso donde se enseña esa práctica.

---

## A. Recomendaciones priorizadas

Impacto estimado por mí combinando fuerza de la evidencia y gravedad del problema observado.

| # | Recomendación | Impacto | Fuente principal |
|---|---|---|---|
| 1 | Corregir "Precio: 0,00€" y mostrar precio real en fichas y listados | Alto | NN/g Top 10 Mistakes (1.1) |
| 2 | Eliminar el slider; primera pantalla fija con propuesta de valor y dos acciones | Alto | NN/g Auto-Forwarding; Carousel Usability (3.1, 3.2) |
| 3 | `<h1>` en lenguaje llano que diga qué es Metta, para quién y dónde | Alto | NN/g How Long Do Users Stay; Homepage Principles (3.4, 3.5) |
| 4 | Navegación visible en escritorio y combinada en móvil | Alto | NN/g Hamburger Menus (4.1) |
| 5 | Renombrar menú: beneficio primero, sigla entre paréntesis; fuera "sangha" | Alto | NN/g Category Names; Menu Checklist (4.3) |
| 6 | Bloque de datos clave al inicio de cada ficha de curso | Alto | NN/g University Sites (5.1) |
| 7 | No anunciar cursos cerrados con botón de inscripción; mostrar estado real | Alto | NN/g Trustworthy Design (2.3) |
| 8 | Rediseño visual sobrio, sin fotos de stock | Alto | Fogg et al.; Sillence et al. (2.1, 2.2) |
| 9 | Fotos reales del equipo y del espacio; biografías con credenciales verificables | Alto | NN/g Photos as Web Content; About Us (2.4, 1.6) |
| 10 | Formulario de inscripción corto, una columna, etiquetas visibles, curso preseleccionado | Alto | NN/g Web Forms; Baymard (6.1, 6.2, 6.5) |
| 11 | Confirmación con qué pasa ahora, plazo y datos de pago | Alto | GOV.UK Confirmation pages (6.7) |
| 12 | Banner de cookies con "Rechazar" equivalente; sin consentimiento implícito | Alto | Nouwens et al.; NN/g Cookie Permissions (10.2, 10.3) |
| 13 | Texto de 18 px o más, contraste 4,5:1, objetivos táctiles de 1 cm | Alto | NN/g Seniors; WCAG 1.4.3; NN/g Touch Targets (8.4, 8.6, 7.1) |
| 14 | Reescribir psicología clínica desde la experiencia de la persona; primera cita paso a paso | Alto | NHS How we write; NN/g Cognitive Load (2.9, 2.7) |
| 15 | Teléfono con horario y plazo de respuesta; varios canales en todas las páginas | Medio | NN/g Contact Us (1.3) |
| 16 | Dirección enlazada al mapa, horario, cómo llegar | Medio | NN/g Contact Us (1.4) |
| 17 | Página "¿Qué curso es para mí?" con tabla comparativa | Medio | NN/g Comparison Tables (5.3) |
| 18 | Listado de cursos con fecha, horario, modalidad, precio, nivel y estado | Medio | NN/g Top 10 Mistakes (5.2) |
| 19 | Plazas reales en vez de "plazas limitadas"; sin urgencia artificial | Medio | NN/g Scarcity; Deceptive Patterns (5.4, 10.4) |
| 20 | Línea de "qué ocurre después" junto a cada acción | Medio | Home Office, póster de ansiedad (2.6) |
| 21 | Preguntas frecuentes de preventa en acordeón; lo esencial fuera | Medio | NN/g FAQs; GOV.UK Accordion (5.5, 7.4) |
| 22 | Fichas a mitad de texto, escaneables, pirámide invertida | Medio | NN/g How Users Read; Inverted Pyramid (8.1, 8.2) |
| 23 | Sin modales de newsletter; formulario incrustado | Medio | NN/g Popups (10.1) |
| 24 | Movimiento mínimo (150-250 ms), sin parallax, con `prefers-reduced-motion` | Medio | NN/g Animation; web.dev (9.1-9.3) |
| 25 | Umbrales de Core Web Vitals como requisito; quitar scripts sobrantes | Medio | web.dev Web Vitals (7.5) |
| 26 | Meditaciones: reproductor accesible, filtro por duración y tema, transcripción | Medio | W3C WAI Media Players; Transcripts (11.1, 11.2) |
| 27 | Cierre de artículos con curso relacionado y lecturas; autoría con foto | Medio | NN/g Related Content (12.1, 12.2) |
| 28 | Entradas propias para "Peritajes" e "Instituciones", en lenguaje llano | Medio | NN/g Audience-Based Navigation; Plain Language (4.4, 8.3) |
| 29 | Un `<h1>` por página, enlace de salto, `alt` en imágenes informativas | Medio | WCAG (11) |
| 30 | Migas de pan sólo en fichas y artículos; una sola en móvil | Bajo | NN/g Breadcrumbs (4.5) |
| 31 | Línea de crisis (024 / 112) en psicología y contacto | Sin evidencia citada; criterio profesional | (2.10) |

---

## B. Proto-personas

Son hipótesis construidas a partir del encargo, no de investigación con usuarios de Metta. Validar con entrevistas.

### 1. Marta, 41 — "No puedo más"
- **Situación**: ansiedad desde hace meses, busca "psicólogo ansiedad Valencia" en el móvil, de noche.
- **Tarea principal**: saber si aquí pueden ayudarla y cómo pedir una primera cita sin tener que llamar ahora.
- **En los primeros 10 segundos necesita ver**: que es un centro de psicología sanitaria con personas reales, que tratan ansiedad, y un botón "Pedir cita" con la aclaración de qué pasa después.
- **Después**: precio y duración de la sesión, quién la atendería, presencial u online.
- **Evidencia aplicable**: 2.1, 2.2, 2.6, 2.7, 1.1, 4.1.

### 2. Javier, 35 — "Quiero probar mindfulness, ¿dónde?"
- **Situación**: compara tres centros desde el portátil.
- **Tarea principal**: comparar cursos, fechas y precio, y decidir cuál le encaja.
- **En los primeros 10 segundos necesita ver**: próximos cursos con fecha de inicio y precio, y un enlace a "¿Qué curso es para mí?".
- **Después**: quién lo imparte, qué acreditación tiene, opiniones, si necesita experiencia.
- **Evidencia aplicable**: 1.1, 3.4, 5.1-5.3, 4.3, 1.6.

### 3. Carmen, 63 — antigua alumna
- **Situación**: hizo el MSC hace dos años; entra desde la tableta para escuchar una meditación y ver si hay retiro.
- **Tarea principal**: encontrar la meditación que usa y enterarse del próximo retiro o del grupo semanal.
- **En los primeros 10 segundos necesita ver**: "Meditaciones guiadas" y "Retiros" visibles en el menú, con letra grande.
- **Después**: reproductor con botones grandes, duración de cada audio, fecha y precio del retiro.
- **Evidencia aplicable**: 8.6, 7.1, 4.1, 11.1, 9.4.

### 4. Luis, 48 — abogado de familia
- **Situación**: necesita un perito psicólogo para un procedimiento de custodia; busca en horario de despacho.
- **Tarea principal**: confirmar que hacen periciales en su materia, quién firma, plazos y contacto directo.
- **En los primeros 10 segundos necesita ver**: "Psicología forense / Peritajes" en el menú y, al entrar, tipos de informe, nombre y número de colegiada de la perito, y teléfono.
- **Después**: experiencia en ratificación, honorarios orientativos, plazo de entrega.
- **Evidencia aplicable**: 8.3, 1.3, 1.2, 4.4.

### 5. Elena, 52 — responsable de formación de un hospital
- **Situación**: busca un programa de autocompasión para personal sanitario y tiene que justificar la elección.
- **Tarea principal**: obtener un resumen del programa, su aval y un contacto para pedir propuesta.
- **En los primeros 10 segundos necesita ver**: "Para instituciones" en el menú y una página con programa, duración, formato, experiencia previa y "Pedir propuesta".
- **Después**: documento descargable, credenciales del equipo, instituciones con las que han trabajado.
- **Evidencia aplicable**: 4.4, 8.3, 2.3, 1.6.

---

## C. Anti-patrones del sitio actual

| # | Anti-patrón observado | Evidencia que lo desaconseja |
|---|---|---|
| 1 | Slider de cursos como primer elemento de la portada (Slider Revolution) | Los carruseles se ignoran o se pasan de largo, y si avanzan solos impiden leer (NN/g, 3.1 y 3.2). Con movimiento automático sin pausa incumple WCAG 2.2.2 (3.3). |
| 2 | Portada sin frase de identidad ni `<h1>` | Hay 10 segundos para comunicar la propuesta de valor (NN/g, 3.4 y 3.5). |
| 3 | "Precio: 0,00€" en la ficha del MBCT; listados sin precio | Ocultar o errar el precio está entre los errores que más frustran (NN/g, 1.1); el contenido incorrecto mina la confianza (NN/g, 2.3). |
| 4 | Curso con inscripciones cerradas anunciado con botón "INSCRIPCIÓN" | Contenido actualizado y correcto es uno de los cuatro factores de confianza (NN/g, 2.3). |
| 5 | Etiquetas de menú con siglas y jerga (MBCT, MSC, "sangha") | Las etiquetas con poco rastro de información se saltan (NN/g, 4.3). |
| 6 | "Plazas limitadas" sin cifra | La escasez no verificable arriesga la credibilidad (NN/g, 5.4). |
| 7 | Inscripción que termina en transferencia y envío de justificante por email | Más pasos y campos empeoran la usabilidad (Baymard, 6.2); la incertidumbre sobre lo que viene eleva la carga cognitiva (NN/g, 2.7). Evidencia indirecta. |
| 8 | Banner de cookies sin "Rechazar" en primera capa y con consentimiento por seguir navegando | Quitar el rechazo de la primera capa infla el consentimiento 22-23 puntos y es el patrón de incumplimiento más común (Nouwens et al., 10.3). |
| 9 | Psicología clínica redactada como lista de diagnósticos | Lenguaje llano y centrado en la persona (NHS, 2.9); los pacientes buscan contenido en el que reconocerse (Sillence et al., 2.2). |
| 10 | Todas las meditaciones en una sola página, sin filtro ni transcripción | Alternativa textual para audio y reproductor accesible (W3C WAI, 11.1 y 11.2); objetivos pequeños y listas largas penalizan a mayores (NN/g, 8.6). |
| 11 | Listado de cursos sólo con título y rango de fechas | Faltan los datos que permiten distinguir opciones (NN/g, 1.1 y 5.1). |
| 12 | 19 de 34 imágenes de portada sin texto alternativo o con él vacío | WCAG 1.1.1 si son informativas (11). |
| 13 | Encabezados incoherentes (sin `<h1>` en portada, dos en la ficha) y sin enlace de salto | WCAG 1.3.1 y 2.4.1 (11). |
| 14 | 50 scripts externos en portada (slider, jQuery, calendario, animaciones) | Riesgo para LCP e INP (web.dev, 7.5). No medí el rendimiento real. |
| 15 | WhatsApp sólo en Contacto; sin horario ni plazo de respuesta | Varios canales visibles y disponibilidad declarada (NN/g, 1.3 y 1.6). |
| 16 | Contacto sin mapa ni enlace a mapas (según el HTML) | La dirección debe abrir una aplicación de mapas (NN/g, 1.4). |
| 17 | Menú con desplegables de un solo hijo ("Retiros" → "Retiros Mindfulness") y categorías solapadas (Blog, Noticias, Galería) | Categorías solapadas confunden (NN/g, 4.3). |

---

## D. Temas con evidencia débil o no encontrada

- **WhatsApp como canal** y **reserva o pago en línea frente a transferencia** en servicios locales: sin estudios en las fuentes admitidas.
- **Barra de acción fija en móvil**: sin estudio que mida su efecto.
- **Calendario frente a lista** para pocos eventos: sin estudio.
- **Clic para llamar**: sólo una cifra de 2013, encargada por Google y leída en fuente secundaria.
- **Diseño informado por el trauma**: principios sólidos en atención presencial; la revisión de 2025 confirma que falta evidencia en diseño digital.
- **Testimonios en salud mental**: sin estudio específico; además hay una cuestión legal y deontológica en España que no investigué.
- **Efecto del rendimiento en el abandono (24 %)**: no pude leer la fuente primaria.
- **Meditaciones gratuitas como vía de captación**: sin evidencia.
- **Cifra del 94 % de rechazo por diseño** (Sillence et al., 2004): no verificada.
- **Marco legal español** (AEPD y cookies, publicidad sanitaria, obligaciones de accesibilidad para pymes): fuera del alcance; consultar asesoría.
- **Contexto**: casi ningún estudio es con usuarios españoles ni con centros de psicología pequeños.
