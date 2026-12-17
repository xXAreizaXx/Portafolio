# Análisis de mercado y brechas (Paso 1)

> **Alcance y límites.** No tuve acceso a LinkedIn, GetOnBoard ni Indeed desde este entorno, así que las palabras clave salen de mi conocimiento general del mercado, **no de ofertas verificadas hoy**. Tampoco se adjuntó el CV (el campo `<cv>` del prompt seguía vacío): la columna "En el CV" se basa solo en el perfil del prompt. Revisa y completa esta tabla cuando pegues tu CV.

| #   | Habilidad / keyword                    | En el perfil | Evidencia                   | Acción recomendada                                          |
| --- | -------------------------------------- | ------------ | --------------------------- | ----------------------------------------------------------- |
| 1   | React                                  | Sí           | Fortaleza principal         | Añadir métrica de producto/rendimiento en un proyecto       |
| 2   | Next.js (App Router)                   | Sí           | Fortaleza principal         | Enlazar un repo o demo público                              |
| 3   | TypeScript                             | Sí           | Fortaleza principal         | Mencionar `strict` y tipado de contratos si aplica          |
| 4   | React Native / Expo                    | Sí           | Fortaleza principal         | Enlazar app o repo; indicar si hay publicación en stores    |
| 5   | Liderazgo técnico / mentoría           | Sí           | Team Leader en Riwi         | Completar nº de personas, procesos y resultados (`{{...}}`) |
| 6   | Arquitectura (Clean Architecture)      | Sí           | Declarada en el perfil      | Explicar en un proyecto cómo se aplicó y qué mejoró         |
| 7   | Node.js / NestJS                       | Parcial      | "En crecimiento"            | Mostrar un proyecto con backend propio                      |
| 8   | PostgreSQL / MongoDB                   | Parcial      | "En crecimiento"            | Indicar en qué proyecto se usaron                           |
| 9   | AWS / Cloud                            | Parcial      | Cloud Practitioner en curso | Publicar la certificación al obtenerla                      |
| 10  | IA aplicada (RAG, embeddings, agentes) | Sí           | Vigía, EdnaModa             | Describir arquitectura y resultado de un caso real          |
| 11  | Testing (Vitest/Jest, Testing Library) | **Sin dato** | No aparece en el perfil     | Confirmar y añadir con evidencia                            |
| 12  | CI/CD (GitHub Actions)                 | **Sin dato** | No aparece en el perfil     | Confirmar; este portafolio ya lo demuestra                  |
| 13  | Inglés (B2) / trabajo remoto           | Sí           | B2; disponible 100 % remoto | Mantener visible en el hero                                 |
| 14  | Rendimiento web y accesibilidad        | **Sin dato** | No aparece en el perfil     | Añadir un logro medible (Lighthouse, Core Web Vitals)       |
| 15  | Sistemas de diseño / UI (Tailwind)     | **Sin dato** | No aparece en el perfil     | Confirmar y añadir si aplica                                |

## Reescritura de experiencia (método XYZ)

Las viñetas de `src/content/experience/riwi.json` siguen el formato **verbo + qué hice + impacto** y dejan `{{métrica}}` donde el CV no aporta cifras. No se inventó ninguna cifra, empresa, fecha ni tecnología.
