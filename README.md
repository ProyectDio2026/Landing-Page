# DIO Landing Page

Sitio comercial de DIO. Explica la arquitectura empresarial modular por suscripción: ERP, HCM, EAM, FSM y CRM, solos o en conjunto, con datos maestros compartidos.

La landing es un sitio de marketing independiente de los frontends operativos (`CRM-Front`, `HCM-Front`). Comparte la marca DIO.

## Tecnología

Angular 19 + Tailwind CSS 3, el mismo stack de `HCM-Front` y `CRM-Front`. Las páginas se **prerenderizan** al compilar (`outputMode: "static"`): cada ruta sale como HTML completo, bueno para SEO y para la primera carga. `serve.mjs` sirve esa compilación y recibe los leads.

Colores de la marca (tomados del logo): violeta `brand` (#6A35D9) y cian `accent` (#03BFD4), definidos en `tailwind.config.cjs`.

El botón «Ingresar» lleva al portal de login (`src/app/config.ts`, por defecto `http://localhost:3000/login`).

## Arranque

```bash
npm install
npm run build   # compila y prerenderiza en dist/landing/browser
npm start       # node serve.mjs → http://localhost:4173
```

Para desarrollar con recarga en vivo: deja `npm start` corriendo (para `/api/leads`) y en otra terminal `npm run dev` → http://localhost:4300.

Desde `Login`, `./scripts/dev-up.sh` también compila y levanta la landing junto con el resto del stack.

Rutas públicas:

| Ruta | Contenido |
|---|---|
| `/` | Landing principal |
| `/privacidad` o `/privacidad.html` | Política de tratamiento de datos |
| `/gracias` o `/gracias.html` | Confirmación de solicitud |
| cualquier otra | Página 404 |

## Leads

El configurador de suscripción envía el lead a `POST /api/leads`. El servidor valida nombre, correo, organización y autorización de datos, ignora el honeypot `sitio` y guarda cada solicitud en `data/leads.jsonl`. Hay un límite de envíos por IP.

Antes de publicar en producción, conecta ese destino a la bandeja comercial y completa razón social, NIT y correo en la política de privacidad.

## Pruebas

```bash
npm test
```

`npm test` compila la landing; luego el smoke test levanta el servidor, recorre las páginas públicas y envía un lead de prueba.

## Docker

```bash
docker compose up --build
```

La aplicación queda en http://localhost:4173.

## Despliegue en Netlify

`netlify.toml` ya trae todo: compila con `npm run build` y publica `dist/landing/browser`.

- El botón «Ingresar» apunta al portal en Render (`src/environments/environment.ts`). Para trabajar en local: `npm run build:local` o `npm run dev`, que apuntan a `http://localhost:3000`.
- El formulario de contacto lo atiende la función `netlify/functions/leads.mjs`, que guarda cada interesado en Supabase (tabla `landing.leads`, se crea sola). En Netlify define `LANDING_DATABASE_URL` (sin contraseña) y `LANDING_DATABASE_PASSWORD`.
