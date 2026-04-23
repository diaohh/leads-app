# Leads App

Aplicación frontend para gestionar leads de marketing: CRUD con filtros y paginación, dashboard de estadísticas y resumen ejecutivo generado con IA. Los datos viven en el navegador (repositorio mock con `localStorage`); el único componente server-side es un route handler que proxea la llamada al LLM para no exponer la API key.

## Stack

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript.
- **UI:** Mantine v9 para componentes (tabla, modales, datepicker, notificaciones, progress, etc.) + Tailwind v4 para layout puntual.
- **Estado de servidor:** TanStack Query v5 sobre un repositorio mock async-first con latencia simulada.
- **Estado de UI:** Zustand con persistencia en `localStorage` (filtros de la tabla).
- **Formularios:** React Hook Form + Zod (schema compartido entre form y repositorio).
- **Iconos:** `react-icons/fi` (Feather).
- **IA:** Google Gemini (tier gratis) con proveedor local determinístico como fallback.
- **Empaquetador / dev server:** Turbopack (nativo de Next 16).

## Requisitos

- Node.js ≥ 20
- pnpm (recomendado) — también funciona con npm/yarn/bun

## Primer arranque

```bash
pnpm install
cp .env.example .env.local   # (editar con tus valores)
pnpm dev
```

La app queda en `http://localhost:3000`. La ruta raíz redirige a `/leads`.

## Scripts

| Comando       | Qué hace                                                    |
| ------------- | ----------------------------------------------------------- |
| `pnpm dev`    | Arranca el dev server con Turbopack.                        |
| `pnpm build`  | Build de producción.                                        |
| `pnpm start`  | Sirve el build de producción.                               |
| `pnpm lint`   | Corre ESLint sobre todo el proyecto.                        |

## Variables de entorno

| Variable          | Ámbito   | Default               | Descripción                                                                               |
| ----------------- | -------- | --------------------- | ----------------------------------------------------------------------------------------- |
| `GEMINI_API_KEY`  | servidor | —                     | Clave de Google AI Studio. Se usa solo desde el route handler; nunca se envía al cliente. |
| `GEMINI_MODEL`    | servidor | `gemini-flash-latest` | Modelo de Gemini a invocar.                                                               |

**Importante:** `GEMINI_API_KEY` **no** debe llevar el prefijo `NEXT_PUBLIC_`; ese prefijo expondría la clave en el bundle del cliente. Si la clave falta al llegar una petición a `/api/summary`, el route handler responde 500 con un mensaje claro y la UI lo muestra como error.

`.env.local` está en `.gitignore`; `.env.example` sí se versiona con placeholders.

## Arquitectura

Estructura feature-sliced simplificada. La regla de dependencias es `app → features → lib`, y las features nunca se importan entre sí (si necesitan compartir, el código sube a `lib` o a una feature compartida).

```
src/
  app/                         Rutas del App Router y API route handlers
    layout.tsx                 Root layout (server)
    providers.tsx              QueryClient, Mantine, Dates, Notifications, AppShell
    page.tsx                   Redirect → /leads
    leads/page.tsx             Página de CRUD
    dashboard/page.tsx         Página de estadísticas
    ai-summary/page.tsx        Página de resumen con IA
    api/summary/route.ts       POST handler que llama a Gemini server-side
  components/
    layout/                    AppShellLayout + nav-items del sidebar
    ui/                        Primitivos reutilizables (FormField para RHF + Mantine)
  features/
    leads/                     Entidad y CRUD
      components/              Tabla, filtros, modales (crear/editar/detalle/eliminar)
      hooks/                   use-leads-page-modals
      mutations/               use-create-lead, use-update-lead, use-delete-lead
      queries/                 use-leads-query
      services/                Interface del repositorio + implementación mock
      store/                   Zustand con filtros persistidos
      schemas.ts               Zod (leadInputSchema)
      types.ts, constants.ts, utils.ts
    stats/                     Dashboard
      services/                computeLeadsStats (puro)
      queries/                 use-leads-stats-query (consume listAll())
      components/              Cards (total, promedio), breakdown, barra segmentada, recientes 7d
    ai-summary/                Resumen con IA
      services/                generate-summary (POST al route handler), prompt, schemas Zod, storage en localStorage
      queries/                 use-ai-summary (hidrata de storage, auto-genera si vacío)
      components/              Header, sections, loading/error, view
  lib/                         Helpers (delay, format, mantine-theme, query-client)
  mocks/                       Seed JSON de leads
```

## Features

### Leads (`/leads`)
Tabla con búsqueda debounced, filtros por fuente y rango de fechas, paginación, y modales para crear/editar/ver/eliminar. Los filtros viven en Zustand con persistencia local; las mutaciones invalidan `["leads"]` como prefijo para refrescar la tabla y el dashboard simultáneamente.

### Dashboard (`/dashboard`)
Estadísticas globales calculadas in-memory sobre todos los leads: total, presupuesto promedio (sobre leads con dato), distribución por fuente (cards + barra segmentada con `Progress.Root`), y lista scrolleable de los leads de los últimos 7 días.

### Resumen con IA (`/ai-summary`)
Resumen ejecutivo dividido en tres secciones (análisis general, fuente principal, recomendaciones). Al entrar, si no hay resumen cacheado, se genera automáticamente. Botón "Regenerar" para forzar una nueva llamada. El resultado se persiste en `localStorage`.

## Persistencia

Todo vive en `localStorage` bajo claves versionadas (`:v1:`):

| Key                         | Dueño                  | Propósito                                       |
| --------------------------- | ---------------------- | ----------------------------------------------- |
| `leads-app:v1:leads`        | repositorio mock       | Seed + mutaciones CRUD                          |
| `leads-app:v1:filters`      | Zustand                | Filtros de la tabla (no incluye paginación)     |
| `leads-app:v1:ai-summary`   | storage de ai-summary  | Último resumen generado + timestamp + modelo    |

## Integración con IA

Flujo end-to-end:

```
UI (cliente)
  → generateSummary(input)
  → POST /api/summary (Next.js route handler, server)
  → fetch https://generativelanguage.googleapis.com/v1beta/models/<model>:generateContent
  → respuesta JSON validada con Zod
  → devuelve { summary, model } al cliente
  → cacheado en localStorage con timestamp
```

El prompt enviado contiene **sólo agregados** (total, distribución por fuente, presupuesto promedio) — nunca nombres, emails ni datos individuales de leads. La respuesta se fuerza a JSON estructurado usando `responseMimeType: "application/json"` + `responseSchema` de Gemini, y se re-valida con Zod server-side antes de devolverla al cliente.

## Convenciones

- **Feature-sliced simplificado:** cada feature encapsula sus componentes, hooks, queries/mutations, services y types. Las páginas de `app/` son finas (sólo composición).
- **Dirección de dependencias:** `app → features → lib`. Sin imports entre features hermanas.
- **Server/client components:** todo lo que usa hooks de React o Mantine es `"use client"`. Los route handlers y `layout.tsx` quedan como server components.
- **Formularios:** React Hook Form controla el estado; Zod valida; Mantine provee inputs vía `Controller` o `FormField`. El mismo schema Zod valida también al entrar al repositorio (defensa en profundidad).
- **Estado:** TanStack Query para lo que viene del repositorio, Zustand para UI persistente. No se mezclan.
- **Iconos:** Feather (`react-icons/fi`) de forma exclusiva.
- **Idioma:** strings en español (UI y mensajes de error).

## ADRs

- **ADR-001** — Repositorio mock async-first con latencia simulada: permite ejercitar estados loading/error y cambiar a fetch real sin tocar features.
- **ADR-002** — Zustand para UI persistente, TanStack Query para datos: no se mezcla cache de servidor con estado de UI.
- **ADR-003** — Mantine + Tailwind (no shadcn): Mantine trae Drawer, DatePicker, Table, Notifications listos; Tailwind para utilidades de layout.
- **ADR-004** — React Hook Form + Zod (no `@mantine/form`): schema reutilizable y lógica de validación desacoplada de la UI.
- **ADR-005** — Feature-sliced design simplificado: estructura por features con dirección de dependencias explícita.
- **ADR-006** — IA vía route handler + Gemini: el frontend llama a `/api/summary`; la clave vive server-side, el prompt se construye a partir de los stats agregados y la respuesta se fuerza a JSON estructurado con `responseSchema`.
- **ADR-007** — Persistencia en `localStorage` detrás del repositorio: los componentes no tocan storage directamente; el refresh del navegador no pierde datos.
- **ADR-008** — Testing con Vitest + Testing Library (pendiente): cobertura mínima prevista sobre schemas, repositorio, stats y formulario.

## Roadmap

- Tests con Vitest + Testing Library (ADR-008).
- Migración opcional a Firestore manteniendo la misma `LeadsRepository` interface.
- Streaming de la respuesta del LLM (Server-Sent Events) para secciones progresivas.
