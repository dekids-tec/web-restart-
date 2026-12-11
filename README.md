# RESTART+ by Dekids

Página de RESTART+ construida con Next.js, App Router y TypeScript. Los recursos originales y el calendario se encuentran en `public/assets/`.

## Desarrollo local

Requiere Node.js 20.9 o posterior.

```bash
npm ci
npm run dev
```

Abre http://localhost:3000. Para validar tipos, arquitectura y compilación:

```bash
npm run check
npm run build
```

## Despliegue en Vercel

Importa este directorio como proyecto. Vercel detecta Next.js automáticamente y ejecuta `npm run build`; no se necesitan variables de entorno. Los enlaces de contacto abren WhatsApp y el calendario PDF se sirve desde el propio proyecto.

## Estructura

- `src/app/`: ruta y layout de Next.js.
- `src/features/restartLanding/`: contenido y CSS Module de la página, expuestos mediante `index.ts`.
- `src/styles/globals.css`: tokens y estilos base.
- `eslint-boundaries.mjs`: reglas de dependencia de la arquitectura.
- `scripts/new-feature.sh`: creación de nuevas features.
