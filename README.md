# Portafolio — Jorge Areiza

Portafolio personal minimalista y bilingüe (ES `/` · EN `/en/`), 100 % estático, hecho con **Astro + TypeScript estricto + Tailwind CSS v4** y desplegado en **GitHub Pages** con GitHub Actions.

## Requisitos

- Node.js ≥ 22 (ver `.nvmrc`)

## Instalación y scripts

```bash
npm install
npm run dev
```

| Script                       | Qué hace                                                       |
| ---------------------------- | -------------------------------------------------------------- |
| `npm run dev`                | Servidor local en `http://localhost:4321/Portafolio/`          |
| `npm run build`              | Build estático en `dist/`                                      |
| `npm run preview`            | Sirve `dist/` localmente                                       |
| `npm run lint`               | ESLint                                                         |
| `npm run format`             | Prettier (escribe)                                             |
| `npm run check`              | Tipos con `astro check`                                        |
| `npm test`                   | Tests unitarios y de componentes (Vitest)                      |
| `npm run test:smoke`         | Smoke test sobre `dist/` (ejecutar tras `build`)               |
| `npm run check:placeholders` | Lista los `{{...}}` pendientes (`-- --strict` falla si quedan) |
| `npm run verify`             | Todo lo anterior en orden, igual que CI                        |

Husky ejecuta `lint-staged` en cada commit y `commitlint` valida [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`…).

## Estructura

```
.github/workflows/deploy.yml   CI/CD: lint → tipos → test → build → smoke → deploy
public/                        favicon.svg, og-image.png (y cv.pdf, que añades tú)
src/components/{ui,sections}   Componentes Astro
src/content/                   Contenido editable (experience/, projects/, profile/)
src/content.config.ts          Esquemas Zod de las colecciones
src/i18n/                      es.json, en.json y utilidades
src/layouts/ · src/pages/      Layout y rutas (/ y /en/)
tests/{unit,smoke}/            Vitest
docs/analisis-mercado.md       Brechas de habilidades vs. perfil
```

## Cómo editar el contenido

Todo el texto vive en `src/content/` y `src/i18n/`; no hace falta tocar componentes.

- **Perfil, stack, liderazgo, certificaciones, enlaces:** `src/content/profile/profile.json`
- **Experiencia:** un JSON por empleo en `src/content/experience/`
- **Proyectos:** un JSON por proyecto en `src/content/projects/` (`repo` y `demo` son opcionales: si faltan, el botón no aparece)
- **Textos de interfaz:** `src/i18n/es.json` y `en.json` (un test verifica que tengan las mismas claves)
- Los textos bilingües son `{ "es": "...", "en": "..." }`. El esquema valida al compilar.

### Marcadores `{{...}}`

Lo que falta por completar está marcado como `{{...}}` y se ve resaltado en la página. Busca los pendientes con `npm run check:placeholders` y reemplázalos antes de publicar (`-- --strict` para exigirlo).

### CV

Copia tu PDF a `public/cv.pdf`. Los botones "Descargar CV" aparecen solos cuando el archivo existe, así nunca hay un enlace roto.

## Despliegue en GitHub Pages

1. Sube el repositorio a GitHub y haz push a `main`.
2. En GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. El workflow `deploy.yml` se ejecuta en cada push a `main` y publica en `https://xxareizaxx.github.io/Portafolio/`.
4. **Otro nombre de repo o dominio propio:** ajusta `site` y `base` en `astro.config.mjs`, o define las variables `SITE` y `BASE` (p. ej. `SITE=https://tudominio.com BASE=/`).

## Checklist antes de publicar

- [ ] `npm run check:placeholders -- --strict` sin pendientes
- [ ] `public/cv.pdf` añadido
- [ ] Enlaces de LinkedIn, correo y repos/demos de proyectos completos
- [ ] Métricas reales en experiencia y proyectos (sin inventar cifras)
- [ ] `npm run verify` en verde
- [ ] Lighthouse ≥ 95 en las 4 categorías (`npm run preview` y auditar en Chrome)
- [ ] Revisar `og-image.png` y la vista previa al compartir el enlace
- [ ] Probar modo claro/oscuro, `/en/`, teclado y móvil

## Mejoras sugeridas para una v2

1. Páginas de caso de estudio por proyecto (`/projects/<slug>`) con capturas y arquitectura.
2. Sección de escritura técnica (blog con Content Collections en MDX) para SEO y autoridad.
3. Generar `og-image` por idioma automáticamente en el build y medir con analítica sin cookies.
