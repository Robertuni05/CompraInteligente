# CompraInteligente V2

Frontend para buscar productos y comparar precios entre tiendas peruanas mediante la API de Baruch.

Esta es la versión que se mantiene actualmente. En el workspace local está en `CompraInteligenteV2/CompraInteligente`; es independiente de la antigua carpeta `CompraInteligente`.

- Repositorio: [Robertuni05/CompraInteligente](https://github.com/Robertuni05/CompraInteligente).
- Backend: [Robertuni05/baruch-backend](https://github.com/Robertuni05/baruch-backend).
- Diseño original: [CompraInteligente v2 en Figma](https://www.figma.com/design/8RKFmPEMnOuClxS1D0XAbt/CompraInteligente-v2).

## Tecnologías

React 18, TypeScript, Vite 6, Tailwind CSS 4 y React Router 7. Incluye componentes de Radix UI y Material UI, e iconos de Lucide. `App.tsx` carga Google Analytics.

## Instalación y ejecución local

Requiere Node.js, pnpm y una API de Baruch accesible para consultar productos. El repositorio incluye `pnpm-lock.yaml` y `pnpm-workspace.yaml`.

Desde la carpeta que contiene `package.json`:

```powershell
pnpm install --frozen-lockfile
Copy-Item .env.example .env.local
pnpm dev --port 5173
```

Configura `.env.local` antes de iniciar Vite:

```dotenv
VITE_API_URL=http://localhost:8000
```

Usa la URL base de la API, sin `/api/products` y sin barra final. Si la variable no está definida, se usa `http://localhost:8000`. Reinicia Vite después de cambiarla. `.env` y `.env.local` están excluidos de Git.

Abre `http://localhost:5173`. La API permite este origen y `http://127.0.0.1:5173`. Si Vite cambia de puerto porque está ocupado, libera el 5173 o agrega el nuevo origen en el backend.

También existen los scripts `npm run dev` y `npm run build`; pnpm permite utilizar el archivo de bloqueo incluido.

## Funciones y rutas

| Ruta | Función |
|---|---|
| `/` | Inicio, buscador y acceso a categorías |
| `/categorias` | Subcategorías de Tecnología |
| `/categorias?q=laptop` | Resultados de búsqueda |
| `/productos/:id` | Comparación del producto con ID canónico numérico |

- El buscador solicita hasta 8 sugerencias al escribir al menos 3 caracteres, con una espera de 300 ms.
- La búsqueda completa solicita hasta 12 resultados y muestra el porcentaje de similitud del nombre.
- El detalle ordena las ofertas por precio online o, si falta, precio regular. Los precios ausentes quedan al final.
- La imagen del detalle procede de `image_url`; si falta o falla, se usa una imagen genérica.
- Los enlaces de compra abren las páginas de las tiendas. Hay estados de carga, error y ausencia de ofertas.

## Integración con Baruch

El cliente está en `src/app/api.ts` y usa `fetch`:

| Operación | Endpoint |
|---|---|
| Búsqueda y sugerencias | `GET /api/products/search?q=<texto>&limit=<cantidad>` |
| Detalle y comparación | `GET /api/products/{canonical_id}/compare` |

La búsqueda devuelve `id`, `name` y `score`. La comparación devuelve `canonical_id`, `name`, `image_url` y `listings`, con tienda, nombre comercial, precios, descuento, moneda y URL. La API exige al menos 2 caracteres en `q` y un límite entre 1 y 20.

## Estructura

```text
src/
├── main.tsx
├── app/
│   ├── App.tsx
│   ├── routes.ts
│   ├── api.ts
│   ├── pages/          # HomePage, CategoryPage y ProductPage
│   ├── shared/         # Buscador, cabecera, menú y datos de presentación
│   └── components/     # Componentes UI y utilidades de imágenes
├── imports/            # Imágenes del diseño
└── styles/
```

## Compilación y despliegue

```powershell
pnpm build
```

Vite genera los archivos estáticos en `dist/`. Configura en el alojamiento:

1. La carpeta raíz que contiene `package.json`.
2. Instalación con pnpm y compilación con `pnpm build`.
3. Directorio de publicación: `dist`.
4. `VITE_API_URL` con la URL HTTPS del backend durante la compilación. Cambiarla después exige recompilar.
5. Una reescritura de las rutas de la aplicación hacia `/index.html` para admitir enlaces directos y recargas.
6. El origen público del frontend en la configuración CORS del backend.

El `package.json` actual declara directamente `@rollup/rollup-win32-x64-msvc`. Antes de instalar o desplegar en Linux, revisa esa dependencia específica de Windows y adapta su declaración al entorno. No hay configuración de alojamiento versionada en este repositorio.

## Alcance actual y verificación

- Solo Tecnología tiene navegación de categoría conectada. Sus subcategorías realizan búsquedas por texto, sin un filtro de categoría en la API.
- Las tarjetas de resultados usan una imagen genérica y muestran similitud, no precio. La imagen real y los precios se consultan al abrir el producto.
- Ofertas, Top Ofertas y el formulario de correo todavía no tienen una operación conectada.
- `shared/data.ts` conserva datos del diseño; los resultados y comparaciones de las páginas actuales se consultan a la API.
- No hay paginación ni umbral mínimo de similitud en el cliente.
- `index.html` contiene `noindex, nofollow`; revisa esta decisión antes de habilitar la indexación pública.
- Solo existen los scripts `dev` y `build`: no hay scripts de pruebas, lint ni comprobación independiente de tipos. La compilación de Vite no sustituye esas verificaciones.

Para comprobar el flujo completo, inicia la API con su base de datos, busca un producto, abre una sugerencia y verifica los precios y enlaces. Una compilación correcta por sí sola no confirma la conexión con la API.
