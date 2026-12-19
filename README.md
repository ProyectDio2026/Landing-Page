# DIO Landing Page

Sitio comercial de DIO. Explica la arquitectura empresarial modular por suscripción: ERP, HCM, EAM y FSM, solos o en conjunto, con datos maestros compartidos.

La landing es un sitio de marketing independiente de los frontends operativos (`CRM-Front`, `HCM-Front`). Comparte la marca DIO.

## Arranque

```bash
node serve.mjs
```

También:

```bash
npm start
```

Abre http://localhost:4173.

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

El smoke test levanta el servidor, recorre las páginas públicas y envía un lead de prueba.

## Docker

```bash
docker compose up --build
```

La aplicación queda en http://localhost:4173.
