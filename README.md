# Leads App

Aplicación frontend para gestionar leads de marketing: CRUD con filtros y paginación, dashboard de estadísticas y resumen ejecutivo generado con IA. Los datos viven en el navegador (repositorio mock con `localStorage`); el único componente server-side es un route handler que proxea la llamada al LLM para no exponer la API key.

## Stack y por qué

- **Next.js 16 (App Router) + React 19 + TypeScript** — Next permite tener rutas, server components y route handlers en un mismo proyecto, lo que habilita proteger la API key de Gemini server-side sin montar un backend aparte.
- **Mantine v9** — cubre de fábrica los componentes complejos que pide la prueba (tabla con scroll sticky, modales, `DatePickerInput` con rango, notificaciones, `Progress.Root` segmentado, `AppShell` con sidebar responsivo). Todo accesible y consistente, sin armar cada pieza desde cero.
- **Tailwind v4** — utilidades de layout y espaciado puntuales donde Mantine no aplica, sin romper el sistema de estilos de Mantine.
- **TanStack Query v5** — maneja los estados loading/error/refetch que pide la prueba e invalida el cache de forma declarativa tras cada mutación (crear/editar/eliminar refresca tabla y dashboard automáticamente).
- **Zustand** — el store de filtros es un objeto plano persistido en `localStorage`; Zustand da esta capacidad con mínima ceremonia, sin providers ni reducers, separado del cache de servidor.
- **React Hook Form + Zod** — RHF mantiene los formularios performantes (renders controlados) y Zod define el schema de validación una sola vez, reutilizado en form y en la entrada del repositorio como defensa en profundidad.
- **dayjs** — formateo de fechas y fechas relativas ("hace 2 días") en español, con una huella muy pequeña.
- **react-icons** — set de iconos SVG consistente e importable por nombre.
- **Google Gemini (tier gratis)** — generación real del resumen ejecutivo con modelo `gemini-flash-latest`, suficientemente rápido (1-3 s).
- **Turbopack** — dev server nativo de Next 16; arranque y HMR rápidos sin configuración extra.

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

## Cómo probar la aplicación

Con el dev server corriendo (`pnpm dev`), abre `http://localhost:3000`. La ruta raíz redirige a `/leads`. La navegación entre secciones es por el sidebar de la izquierda (se colapsa en mobile con el burger del header).

### `/leads` — CRUD
- **Crear:** botón "Crear" arriba a la derecha → modal con nombre, email, teléfono, fuente, producto de interés y presupuesto. El nombre (mín. 2 caracteres), email y fuente son obligatorios; el resto opcional.
- **Ver detalle:** clic sobre la fila → modal de solo lectura.
- **Editar / Eliminar:** menú de acciones (⋮) al final de cada fila.
- **Filtrar:** buscador por nombre/email (con debounce de 300 ms), `MultiSelect` de fuente, rango de fechas de creación. "Limpiar" resetea todos los filtros.
- **Paginar:** 10 por página; el control aparece debajo de la tabla cuando hay resultados.
- Los filtros y los datos **persisten al refrescar** el navegador.

### `/dashboard` — estadísticas
Se muestra automáticamente sobre todos los leads (no depende de los filtros de la tabla):
- Total de leads y presupuesto promedio en la parte superior.
- Cards con el conteo por fuente.
- Barra segmentada con la distribución porcentual (tooltip al pasar el mouse sobre cada segmento).
- Lista scrolleable de los leads de los últimos 7 días.

Después de crear/editar/eliminar un lead en `/leads`, al volver a `/dashboard` las métricas se actualizan solas (TanStack Query invalida el cache).

### `/ai-summary` — resumen con IA
- Al entrar por primera vez, se dispara una llamada a Gemini y se muestran las 3 secciones (análisis general, fuente principal, recomendaciones).
- El resultado queda cacheado en `localStorage`: al recargar la página o volver a entrar, aparece instantáneo sin volver a llamar al modelo.
- El botón "Regenerar" (arriba a la derecha) fuerza una nueva llamada y actualiza el timestamp ("Generado hace X minutos").
- Si la API key no está configurada, verás un error claro en la UI en lugar de un fallo silencioso.

### Resetear el estado
Todos los datos viven en `localStorage`. Para volver al seed inicial: DevTools → Application → Local Storage → borrar las keys que empiezan con `leads-app:v1:`. Al recargar, la tabla se rellena con los leads de `src/mocks/leads.json`.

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

## Datos mock

La aplicación no se conecta a ningún backend: todas las operaciones sobre leads viven en el navegador detrás de un repositorio mock. La idea es que la UI se comporte exactamente igual que con una API real (async, con latencia, con estados loading/error, con invalidaciones de cache) para que migrar a un backend real sea un cambio localizado.

### Cómo funciona

**Semilla inicial** — `src/mocks/leads.json` trae 10 leads de ejemplo con distintas fuentes, fechas y presupuestos. En el primer render, el repositorio detecta que `localStorage` está vacío y vuelca ese JSON ahí; a partir de ese momento el seed deja de ser la fuente de verdad.

**Interface del repositorio** — `src/features/leads/services/leads.repository.ts` define un contrato (`list`, `listAll`, `getById`, `create`, `update`, `remove`) que consumen hooks y features. La implementación actual (`leads.repository.mock.ts`) lee/escribe en `localStorage`; el día que haya backend se swapea por una implementación HTTP sin tocar el resto del código.

**Latencia simulada** — cada método espera entre 200 y 400 ms (`simulatedLatency()` en `src/lib/delay.ts`) antes de resolver. Esto obliga a que la UI maneje correctamente los estados de carga que pide la prueba.

**Validación** — antes de persistir, los métodos `create`/`update` pasan el input por el schema de Zod (`leadInputSchema`), mismo schema que usa el formulario — así si algún día la UI cambia, el repositorio sigue rechazando datos inválidos.

### Claves de `localStorage`

Todo va bajo un namespace versionado (`leads-app:v1:*`) para poder romper el formato en el futuro sin chocar con datos viejos:

| Key                       | Dueño                  | Propósito                                    |
| ------------------------- | ---------------------- | -------------------------------------------- |
| `leads-app:v1:leads`      | repositorio mock       | Lista completa de leads tras el seed         |
| `leads-app:v1:filters`    | Zustand                | Filtros de la tabla (sin paginación)         |
| `leads-app:v1:ai-summary` | storage de ai-summary  | Último resumen generado + timestamp + modelo |

Para volver al seed limpio: borra estas claves desde DevTools → Application → Local Storage y recarga.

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
