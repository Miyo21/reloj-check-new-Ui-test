# RelojCheck — Vista previa visual

Copia **solo visual** de RelojCheck NubeMX reconstruida con el sistema de diseño propio
**[@sitempro/ui](../sitempro-ui)**. No tiene backend, ni variables de entorno, ni datos reales:
toda la información es ficticia (pero lógica) y vive en `src/data/mock.ts`.

El objetivo es ver cómo luce el producto con el nuevo design system, en claro y oscuro.

## Correr

```bash
npm install      # ya instalado; usa @sitempro/ui vía file:../sitempro-ui
npm run dev      # http://localhost:5181
```

> Si cambias la librería, reconstruye su `dist` (`npm run build` en `../sitempro-ui`) y
> reinstala/recarga aquí.

## Qué incluye

- **Shell** fiel al original: navbar oscuro (logo, empresa, selector de empresa, tema,
  notificaciones, cuenta) + sidebar con el **árbol de menú completo** de RelojCheck
  (réplica de `NavMenu.razor`), grupos expandibles, búsqueda y cerrar sesión.
- **Login** de dos paneles.
- **Dashboard de Checadas**: KPIs (StatCard), gráficas (barras + dona, Recharts),
  detalle por día y barras de departamentos con incidencias.

Pantallas construidas a detalle (el resto del menú navega a un placeholder):

| Ruta | Pantalla |
|------|----------|
| `/` | Dashboard |
| `/empleados/mantenimiento` | Empleados (DataTable) |
| `/checador/checadas` | Checadas del Día (DataTable + KPIs) |
| `/sistema/usuarios` | Usuarios (DataTable) |
| `/reportes/asistencia/resumen-de-asistencia` | Resumen de Asistencia (reporte) |
| `/catalogos/turnos` | Turnos (tarjetas) |

## Notas

- El consumidor **no usa Tailwind**: basta `@sitempro/ui/styles.css` + `src/app.css`.
- El tema (claro/oscuro) se guarda en `localStorage` (`sp-theme`) vía el `ThemeProvider`.
- Ruteo por hash (`#/ruta`), sin router externo.
