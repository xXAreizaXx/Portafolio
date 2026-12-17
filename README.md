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

## Diseño e interacciones

Paleta "editor de código": fondo tipo terminal, verde fósforo como acento y azul / violeta / ámbar como colores de sintaxis. Los tokens están en `src/styles/global.css` (`:root`, `:root.dark`, `:root.hacker`).

| Interacción                       | Dónde / cómo                                                                   |
| --------------------------------- | ------------------------------------------------------------------------------ |
| Terminal que se "teclea" sola     | `ui/Terminal.astro` (solo CSS; texto en `i18n/*.json` → `hero.terminal`)       |
| Contadores animados               | `ui/Counter.astro` + `scripts/counters.ts` (valores numéricos en el contenido) |
| Paleta de comandos `Ctrl/⌘ + K`   | `scripts/palette.ts` (secciones, tema, idioma, copiar correo, CV, enlaces)     |
| Cambio de tema con círculo        | `scripts/theme.ts` (View Transitions; sin animación si hay reduced-motion)     |
| Tarjetas con inclinación 3D y luz | `scripts/pointer.ts` (`data-tilt`; solo con ratón, no en táctil)               |
| Cinta de tecnologías              | `ui/Marquee.astro` (se pausa con hover; estática con reduced-motion)           |
| Barra de progreso y scrollspy     | `scripts/scroll.ts`                                                            |
| Copiar correo con aviso           | `scripts/copy.ts`                                                              |
| Modo hacker (huevo de pascua)     | `↑↑↓↓←→←→ B A` o desde la paleta de comandos                                   |

Todo respeta `prefers-reduced-motion` y el contenido es visible sin JavaScript.

### Responsive y accesibilidad

Mobile-first con breakpoints `sm` / `md` / `lg`; menú de hamburguesa por debajo de `lg`, botones táctiles de 44 px y sin desbordamiento horizontal desde 320 px hasta pantallas grandes. HTML semántico: landmarks (`header`, `nav`, `main`, `footer`), `hgroup`, `time datetime`, `address`, `dl` para métricas y `aria-current` en la navegación. axe-core (WCAG 2.1 AA) sin violaciones en ES/EN y claro/oscuro.

## Estructura

```
.github/workflows/deploy.yml   CI/CD: lint → tipos → test → build → smoke → deploy
public/                        favicon.svg, og-image.png, cv-es.pdf, cv-en.pdf
src/components/{ui,sections}   Componentes Astro
src/content/                   Contenido editable (experience/, projects/, profile/)
src/content.config.ts          Esquemas Zod de las colecciones
src/i18n/                      es.json, en.json y utilidades
src/layouts/ · src/pages/      Layout y rutas (/ y /en/)
src/scripts/                   JS del cliente por módulo (tema, paleta, tilt…)
src/lib/                       Utilidades puras (métricas, paleta, JSON-LD…)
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

Si dejas algo por completar, escríbelo como `{{...}}`: se ve resaltado en la página y el smoke test falla si llega a producción. Busca los pendientes con `npm run check:placeholders` y reemplázalos antes de publicar (`-- --strict` para exigirlo).

### Proyectos (íconos y descripción, sin URLs ni imágenes)

Cada proyecto de `src/content/projects/*.json` lleva un `icon` (nombre de la lista en `src/lib/icons.ts`, basada en [Lucide](https://lucide.dev)) y una `description` bilingüe. `featured: true` muestra la tarjeta completa (rol, métricas, aportes); el resto aparece en "Más proyectos". `repo` y `demo` son opcionales: si algún día los tienes, añádelos y aparecerán los enlaces. Para un ícono nuevo, impórtalo en `src/lib/icons.ts`.

### CV por idioma

`public/cv-es.pdf` y `public/cv-en.pdf`. Cada versión del sitio enlaza el CV de su idioma, y el botón solo aparece si el archivo existe (nunca hay un enlace roto). Ojo: los PDF incluyen tu teléfono y correo.

### Añadir otro idioma

1. Crea `src/i18n/<código>.json` copiando `es.json` y agrega el código en `src/i18n/utils.ts`, `astro.config.mjs` (`i18n.locales`) y una página `src/pages/<código>/index.astro`.
2. Agrega la clave del idioma a cada texto `{ "es", "en" }` en `src/content/` (y amplía `bilingual` en `src/content.config.ts`; el build falla si falta alguna traducción).
3. Copia el CV a `public/cv-<código>.pdf`.

## Despliegue en GitHub Pages

1. Sube el repositorio a GitHub y haz push a `main`.
2. En GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. El workflow `deploy.yml` se ejecuta en cada push a `main` y publica en `https://xxareizaxx.github.io/Portafolio/`.
4. **Otro nombre de repo o dominio propio:** ajusta `site` y `base` en `astro.config.mjs`, o define las variables `SITE` y `BASE` (p. ej. `SITE=https://tudominio.com BASE=/`).

## Checklist antes de publicar

- [ ] `npm run check:placeholders -- --strict` sin pendientes
- [ ] `public/cv-es.pdf` y `public/cv-en.pdf` actualizados
- [ ] Métricas reales en experiencia y proyectos (sin inventar cifras)
- [ ] `npm run verify` en verde
- [ ] Lighthouse ≥ 95 en las 4 categorías (`npm run preview` y auditar en Chrome)
- [ ] Revisar `og-image.png` y la vista previa al compartir el enlace
- [ ] Probar modo claro/oscuro, `/en/`, teclado y móvil

## Mejoras sugeridas para una v2

1. Páginas de caso de estudio por proyecto (`/projects/<slug>`) con capturas y arquitectura.
2. Sección de escritura técnica (blog con Content Collections en MDX) para SEO y autoridad.
3. Generar `og-image` por idioma automáticamente en el build y medir con analítica sin cookies.
