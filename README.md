# CRM Innovacion — Frontend

Interfaz web del CRM (HTML + Bootstrap 5 + JavaScript). Consume la API del repo
**crm-backend**, que a su vez llama a los Stored Procedures de la base `Innovacion`.

```
ESTE FRONTEND  ->  API (crm-backend, http://localhost:3000)  ->  SQL Server (SPs)
```

## Paginas
- `login.html` — acceso (demostrativo).
- `dashboard.html` — indicadores (clientes, oportunidades, montos).
- `clientes.html` — CRUD de clientes.
- `oportunidades.html` — alta, cambio de etapa y cierre (Ganada/Perdida).
- `actividades.html` — alta de actividades (Llamada, Reunion, Tarea, Nota).
- `reportes.html` — los 3 informes del proyecto.

## Configuracion
La URL de la API se define en `api.js`:
```js
const API_BASE = 'http://localhost:3000';
```
Cambiala si el backend corre en otro host/puerto.

## Como ejecutar
1. Levanta primero el backend (repo crm-backend): `npm start`.
2. Abre el frontend de cualquiera de estas formas:
   - Doble clic en `login.html`, o
   - Con la extension **Live Server** de VS Code (recomendado), o
   - Cualquier servidor estatico.

El backend tiene CORS habilitado, asi que el frontend puede consumirlo aunque
se sirva desde otro origen/puerto.
