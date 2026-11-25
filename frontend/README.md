# Frontend · UI/UX

Next.js (App Router) + TypeScript + Tailwind CSS.

## Estructura

```
frontend/
├── public/images/            Logo e imágenes fijas
├── src/
│   ├── app/
│   │   ├── (publico)/        Sitio público
│   │   │   ├── animales/         Catálogo (page.tsx) y ficha ([id]/page.tsx)
│   │   │   ├── como-adoptar/     Proceso y preguntas frecuentes
│   │   │   ├── solicitud/        Formulario y confirmacion/
│   │   │   ├── seguimiento/      Consultar estado con código
│   │   │   ├── contacto/
│   │   │   └── privacidad/
│   │   └── admin/            Panel (acceso restringido, noindex)
│   │       ├── login/            Sin barra lateral
│   │       └── (panel)/          Rutas con barra lateral (la URL no incluye "(panel)")
│   │           ├── page.tsx          Resumen con alertas
│   │           ├── animales/         Lista, nuevo/ y edición ([id]/)
│   │           ├── solicitudes/      Bandeja y detalle ([id]/)
│   │           ├── reportes/         Indicadores del acta
│   │           ├── usuarios/         (pendiente)
│   │           └── configuracion/    (pendiente)
│   ├── components/
│   │   ├── ui/               Botones, inputs, badges (genéricos)
│   │   ├── layout/           Header, footer, navegación
│   │   ├── animales/         Tarjeta, filtros, galería
│   │   ├── solicitudes/      Formulario, estados
│   │   └── admin/            Tablas, sidebar, tarjetas de métricas
│   ├── lib/api/              Cliente de la API del backend
│   ├── hooks/
│   ├── types/                Tipos compartidos con la API
│   └── styles/tokens.css     Colores y medidas (ver docs/diseno)
└── tests/e2e/                Pruebas end to end (Playwright)
```

## Reglas

- Solo habla con la API (`NEXT_PUBLIC_API_URL`), nunca con la base de datos.
- Colores únicamente desde `styles/tokens.css`. Sin hex sueltos.
- Móvil primero. Contraste AA y navegación por teclado.
- Textos visibles en español.

## Puesta en marcha

Requisito: Node 20.19 o superior. Desde la carpeta `frontend/`:

```powershell
npm install
npm run dev
```

- Sitio: `http://localhost:3000`
- Panel: `http://localhost:3000/admin` (en modo demostración acepta cualquier correo y contraseña)

No necesita el backend: mientras no esté conectado, todo usa los datos de ejemplo de `src/lib/api/mock-*.ts`.

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo con recarga |
| `npm run build` | Compila para producción y detecta errores de tipos |
| `npm run start` | Sirve lo compilado con `build` |
| `npm run lint` | Revisa el código con ESLint |

Si el sitio sale sin colores o con estilos viejos, detén el servidor, borra la carpeta `.next/` y vuelve a ejecutar `npm run dev`.

## Conexión con la API

Next.js lee sus variables de `frontend/.env.local` (no del `.env` de la raíz). Crea ese archivo con las variables `NEXT_PUBLIC_*` de `.env.example`; también está en `.gitignore`.

Las páginas nunca llaman a la API directamente: piden sus datos a `src/lib/api/`. Para conectar con el backend solo cambia el interior de esas funciones. La guía completa, con cada endpoint y las diferencias que hay que resolver, está en [docs/contrato-api.md](../docs/contrato-api.md).

| Variable (`frontend/.env.local`) | Para qué |
|---|---|
| `NEXT_PUBLIC_API_URL` | Dirección de la API, en local `http://localhost:4000/api` |
| `NEXT_PUBLIC_USE_MOCKS` | `true` usa los datos de ejemplo; `false` usa la API (se agrega al conectar) |
| `NEXT_PUBLIC_SITE_NAME` | Nombre del sitio |
