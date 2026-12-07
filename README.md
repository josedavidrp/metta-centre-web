# Metta Centre Valencia — rediseño

Propuesta de rediseño de la web de Metta Centre Valencia (psicología clínica y mindfulness).

| Carpeta | Qué contiene |
|---|---|
| `web/` | El sitio (Astro). Instrucciones en [web/README.md](web/README.md). |
| `brandbook/` | Manual de marca (`index.html`). |
| `docs/` | Propuesta de rediseño. |
| `research/` | Investigación de UX, auditoría SEO y análisis de framework. |

## Demo

Cada push a `main` publica una demo estática en GitHub Pages (`.github/workflows/pages.yml`).
La demo no tiene servidor: los formularios no envían nada, lleva un aviso visible y no se indexa en buscadores.
En local: `cd web && DEMO_SITE=http://localhost DEMO_BASE=/metta-centre-web npm run build:demo`.
