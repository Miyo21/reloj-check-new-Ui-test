import type { LucideIcon } from 'lucide-react';
import {
  LayoutDashboard, Bot, Settings, Building2, SlidersHorizontal, Users,
  FolderOpen, CalendarDays, Palmtree, Star, Settings2, FileText, CalendarRange,
  Clock, CalendarClock, Repeat, MapPin, ClipboardList, Table, ListTree,
  Briefcase, Building, Folder, LayoutGrid, Fingerprint, MonitorSmartphone,
  ListChecks, History, UserCog, Download, Timer, Search, Pencil, CalendarCheck,
  FileBarChart, CircleCheck, User, Thermometer, AlarmClock, FileX, UserPlus,
  TriangleAlert, Smartphone, Inbox, Lock, UtensilsCrossed, Ticket,
  FileSpreadsheet, Upload, RefreshCw,
} from 'lucide-react';

export interface NavNode {
  id: string;
  label: string;
  icon?: LucideIcon;
  url?: string;
  children?: NavNode[];
}

/** Réplica fiel del árbol de NavMenu.razor de RelojCheck NubeMX. */
export const NAV: NavNode[] = [
  { id: '01', label: 'Dashboard', icon: LayoutDashboard, url: '/' },
  { id: '01b', label: 'Asistente IA', icon: Bot, url: '/asistente' },

  {
    id: '02', label: 'Sistema', icon: Settings, children: [
      { id: '02-01', label: 'Empresas', icon: Building2, url: '/sistema/empresas' },
      { id: '02-02', label: 'Parámetros', icon: SlidersHorizontal, url: '/sistema/parametros' },
      { id: '02-03', label: 'Usuarios', icon: Users, url: '/sistema/usuarios' },
    ],
  },

  {
    id: '03', label: 'Catálogos', icon: FolderOpen, children: [
      {
        id: '03-01', label: 'Días de Descanso', icon: CalendarDays, children: [
          { id: '03-01-01', label: 'Vacaciones Grales', icon: Palmtree, url: '/catalogos/dias-descanso/vacaciones-grales' },
          { id: '03-01-02', label: 'Días Festivos', icon: Star, url: '/catalogos/dias-descanso/dias-festivos' },
        ],
      },
      { id: '03-02', label: 'Vacaciones', icon: Palmtree, url: '/catalogos/vacaciones' },
      { id: '03-02b', label: 'Políticas Vacaciones', icon: Settings2, url: '/catalogos/politicas-vacaciones' },
      { id: '03-03', label: 'Nóminas', icon: FileText, url: '/catalogos/nominas' },
      {
        id: '03-04', label: 'Periodos', icon: CalendarRange, children: [
          { id: '03-04-01', label: 'Normal', icon: Clock, url: '/catalogos/periodos/normal' },
        ],
      },
      { id: '03-05', label: 'Ejercicio', icon: CalendarClock, url: '/catalogos/ejercicio' },
      { id: '03-06', label: 'Turnos', icon: Clock, url: '/catalogos/turnos' },
      { id: '03-07', label: 'Rol de Turnos', icon: Repeat, url: '/catalogos/rol-turnos' },
      { id: '03-08', label: 'Reloj Checador Otras Sucursales', icon: MapPin, url: '/catalogos/reloj-checador-otras-sucursales' },
      { id: '03-09', label: 'Empleados que Checan en otro Reloj', icon: Users, url: '/catalogos/empleados-checan-otro-reloj' },
      { id: '03-11', label: 'Incidencias', icon: ClipboardList, url: '/catalogos/incidencias' },
      { id: '03-12', label: 'Conceptos de Nómina', icon: Table, url: '/catalogos/conceptos-nomina' },
    ],
  },

  {
    id: '04', label: 'Clasificación', icon: ListTree, children: [
      { id: '04-01', label: 'Puestos', icon: Briefcase, url: '/clasificacion/puestos' },
      { id: '04-02', label: 'Departamento', icon: Building, url: '/clasificacion/departamentos' },
      { id: '04-03', label: 'C. de Costos', icon: Folder, url: '/clasificacion/centro-de-costos' },
      { id: '04-04', label: 'Área', icon: LayoutGrid, url: '/clasificacion/area' },
    ],
  },

  {
    id: '05', label: 'Reloj Checador', icon: Fingerprint, children: [
      { id: '05-01', label: 'Dispositivos', icon: MonitorSmartphone, url: '/checador/dispositivos' },
      { id: '05-02', label: 'Checadas del Día', icon: ListChecks, url: '/checador/checadas' },
      { id: '05-03', label: 'Historial', icon: History, url: '/checador/historial' },
    ],
  },

  {
    id: '06', label: 'Empleados', icon: Users, children: [
      { id: '06-01', label: 'Mantenimiento', icon: UserCog, url: '/empleados/mantenimiento' },
      { id: '06-02', label: 'Exporta Catálogo Empleados', icon: Download, url: '/empleados/exporta-catalogo' },
    ],
  },

  {
    id: '07', label: 'Diarios', icon: CalendarDays, children: [
      { id: '07-01', label: 'Memorándums', icon: FileText, url: '/diarios/memorandums' },
      { id: '07-02', label: 'Tiempo Extra Global', icon: Clock, url: '/diarios/tiempo-extra-global' },
      { id: '07-03', label: 'Tiempo Extra Por Trabajador', icon: Timer, url: '/diarios/tiempo-extra-por-trabajador' },
      { id: '07-04', label: 'Consulta Tiempo Extra', icon: Search, url: '/diarios/consulta-tiempo-extra' },
      { id: '07-05', label: 'Asignación de Turno en Rol', icon: ListChecks, url: '/diarios/asignacion-turno-rol' },
      { id: '07-06', label: 'Corrige Turno', icon: Pencil, url: '/diarios/corrige-turno' },
      { id: '07-07', label: 'Saldo de Vacaciones', icon: Palmtree, url: '/diarios/saldo-vacaciones' },
      { id: '07-08', label: 'Solicitudes de Vacaciones', icon: CalendarCheck, url: '/operacion/solicitudes-vacaciones' },
    ],
  },

  {
    id: '08', label: 'Reportes', icon: FileBarChart, children: [
      {
        id: '08-01', label: 'Asistencia', icon: CircleCheck, children: [
          { id: '08-01-00', label: 'Resumen de Asistencia', icon: Table, url: '/reportes/asistencia/resumen-de-asistencia' },
          { id: '08-01-01', label: 'por Día', icon: CalendarDays, url: '/reportes/asistencia/por-dia' },
          { id: '08-01-02', label: 'por Rango de fechas', icon: CalendarRange, url: '/reportes/asistencia/por-rango-fechas' },
          { id: '08-01-03', label: 'por Empleado', icon: User, url: '/reportes/asistencia/por-empleado' },
        ],
      },
      {
        id: '08-02', label: 'Temperatura', icon: Thermometer, children: [
          { id: '08-02-01', label: 'Temperatura-Cubreboca', icon: Thermometer, url: '/reportes/temperatura/temperatura-cubreboca' },
          { id: '08-02-02', label: 'Registro Externo', icon: Thermometer, url: '/reportes/temperatura/registro-externo' },
          { id: '08-02-03', label: 'Solo Temperatura', icon: Thermometer, url: '/reportes/temperatura/solo-temperatura' },
          { id: '08-02-04', label: 'Solo Cubreboca', icon: Thermometer, url: '/reportes/temperatura/solo-cubreboca' },
        ],
      },
      {
        id: '08-03', label: 'Reloj', icon: Clock, children: [
          { id: '08-03-01', label: 'Por Sucursal Reloj', icon: Building2, url: '/reportes/reloj/por-sucursal-reloj' },
        ],
      },
      { id: '08-04', label: 'Por Incidencia', icon: ClipboardList, url: '/reportes/por-incidencia' },
      { id: '08-05', label: 'Retardos', icon: AlarmClock, url: '/reportes/retardos' },
      { id: '08-06', label: 'Sin REG. en Reloj Checador', icon: FileX, url: '/reportes/sin-reg-reloj-checador' },
      { id: '08-07', label: 'Vacaciones', icon: Palmtree, url: '/reportes/vacaciones' },
      { id: '08-08', label: 'Altas / Bajas Empleados', icon: UserPlus, url: '/reportes/altas-bajas-empleados' },
      { id: '08-09', label: '3 Faltas Consecutivas', icon: TriangleAlert, url: '/reportes/3-faltas-consecutivas' },
      { id: '08-10', label: 'Empleados — App Móvil', icon: Smartphone, url: '/reportes/empleados-app-movil' },
    ],
  },

  {
    id: '09', label: 'Nómina', icon: FileText, children: [
      { id: '09-01', label: 'Verifica Folios', icon: Search, url: '/nomina/verifica-folios' },
      { id: '09-02', label: 'Consulta Lotes', icon: Folder, url: '/nomina/consulta-lotes' },
      { id: '09-03', label: 'Recepción de Folios', icon: Inbox, url: '/nomina/recepcion-folios' },
      { id: '09-04', label: 'Tiempo Extra', icon: Clock, url: '/nomina/tiempo-extra' },
      { id: '09-05', label: 'PreNómina', icon: FileText, url: '/nomina/prenomina' },
      { id: '09-06', label: 'Cierra Periodo', icon: Lock, url: '/nomina/cierra-periodo' },
    ],
  },

  {
    id: '10', label: 'Comedor', icon: UtensilsCrossed, children: [
      { id: '10-01', label: 'Boletos por Día', icon: Ticket, url: '/comedor/boletos-por-dia' },
      { id: '10-02', label: 'Boletos por Rango de Fecha', icon: Ticket, url: '/comedor/boletos-por-rango-fecha' },
      { id: '10-03', label: 'Empleados en Comedor', icon: Users, url: '/comedor/empleados-en-comedor' },
    ],
  },

  {
    id: '11', label: 'Mensual', icon: CalendarRange, children: [
      { id: '11-01', label: 'S.U.A.', icon: FileSpreadsheet, url: '/mensual/sua' },
    ],
  },

  {
    id: '12', label: 'Importación', icon: Upload, children: [
      { id: '12-01', label: 'Importa Empleados', icon: Users, url: '/importacion/importa-empleados' },
      { id: '12-02', label: 'Actualiza InterCías / Deptos / Puestos', icon: RefreshCw, url: '/importacion/actualiza-intercias-deptos-puestos' },
    ],
  },
];

/** Aplana el árbol para resolver título por URL y construir el command palette. */
export interface FlatNav { id: string; label: string; url: string; icon?: LucideIcon; path: string[]; }
export function flattenNav(nodes: NavNode[], trail: string[] = []): FlatNav[] {
  const out: FlatNav[] = [];
  for (const n of nodes) {
    const path = [...trail, n.label];
    if (n.url) out.push({ id: n.id, label: n.label, url: n.url, icon: n.icon, path });
    if (n.children) out.push(...flattenNav(n.children, path));
  }
  return out;
}

export const FLAT_NAV = flattenNav(NAV);
