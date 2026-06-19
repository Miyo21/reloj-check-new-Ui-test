import { Chip, StatusPill, type ChipColor, type AttendanceStatus } from '@sitempro/ui';
import {
  Building2, CheckCircle2, WifiOff, Wifi, Users, Clock3, CalendarCheck, AlertOctagon,
} from 'lucide-react';
import type { TableConfig } from './TablePage';
import * as D from '../data/datasets';

/* ── Helpers de render ── */
const ESTADO_COLOR: Record<string, ChipColor> = {
  Activa: 'success', Activo: 'success', 'En línea': 'success', OK: 'success', Firmado: 'success',
  Aprobada: 'success', Procesado: 'success', Timbrado: 'success', Permitido: 'success', Recibido: 'success',
  Notificado: 'info', Abierto: 'info', 'En proceso': 'warning', Pendiente: 'warning',
  'Con error': 'danger', Rechazada: 'danger', 'Fuera de línea': 'danger', Denegado: 'danger',
  Inactiva: 'default', Inactivo: 'default', Cerrado: 'default',
};
const est = (v: any) => <Chip label={String(v)} color={ESTADO_COLOR[String(v)] ?? 'default'} size="sm" />;
const chip = (color: ChipColor = 'default') => (v: any) => <Chip label={String(v)} color={color} size="sm" />;
const chipOut = (v: any) => <Chip label={String(v)} size="sm" variant="outlined" />;
const pill = (v: any) => <StatusPill status={v as AttendanceStatus} size="sm" />;
const money = (v: any) => <span style={{ fontVariantNumeric: 'tabular-nums' }}>$ {Number(v).toLocaleString('es-MX', { minimumFractionDigits: 2 })}</span>;
const num = (v: any) => <span style={{ fontVariantNumeric: 'tabular-nums' }}>{v as number}</span>;
const danger0 = (v: any) => <span style={{ color: (v as number) ? 'var(--color-danger)' : 'var(--fg3)', fontWeight: (v as number) ? 600 : 400 }}>{v as number}</span>;
const warn0 = (v: any) => <span style={{ color: (v as number) ? 'var(--color-warning)' : 'var(--fg3)', fontWeight: (v as number) ? 600 : 400 }}>{v as number}</span>;
const ok0 = (v: any) => <span style={{ color: 'var(--color-success)', fontWeight: 600 }}>{v as number}</span>;

const tipoInc: Record<string, ChipColor> = { Falta: 'danger', Retardo: 'warning', Permiso: 'info', Descanso: 'success', Incapacidad: 'default' };

export const TABLE_CONFIGS: Record<string, TableConfig> = {
  /* ── Sistema ── */
  '/sistema/empresas': {
    title: 'Empresas', subtitle: 'Empresas matrices y sucursales del tenant',
    breadcrumbs: [{ label: 'Sistema' }, { label: 'Empresas' }], newLabel: 'empresa',
    stats: [
      { label: 'Empresas', value: D.EMPRESAS_TBL.length, color: 'primary', icon: <Building2 size={20} /> },
      { label: 'Activas', value: D.EMPRESAS_TBL.filter((e) => e.estatus === 'Activa').length, color: 'success', icon: <CheckCircle2 size={20} /> },
      { label: 'Empleados', value: D.EMPRESAS_TBL.reduce((a, e) => a + e.empleados, 0), color: 'primary', icon: <Users size={20} /> },
    ],
    data: D.EMPRESAS_TBL,
    columns: [
      { key: 'rfc', header: 'RFC', mono: true, width: 130 },
      { key: 'razon', header: 'Razón social', width: 240 },
      { key: 'tipo', header: 'Tipo', render: (v) => chip(v === 'Matriz' ? 'primary' : 'info')(v), width: 110 },
      { key: 'sucursal', header: 'Sucursal', width: 110 },
      { key: 'empleados', header: 'Empleados', align: 'right', render: num, width: 110 },
      { key: 'estatus', header: 'Estatus', render: est, width: 110 },
    ],
  },

  /* ── Catálogos ── */
  '/catalogos/dias-descanso/vacaciones-grales': {
    title: 'Vacaciones Generales', subtitle: 'Días de vacaciones por antigüedad (LFT)',
    breadcrumbs: [{ label: 'Catálogos' }, { label: 'Días de Descanso' }, { label: 'Vacaciones Grales' }],
    data: D.VACACIONES_GRALES,
    columns: [
      { key: 'anios', header: 'Antigüedad (años)', width: 160 },
      { key: 'dias', header: 'Días de vacaciones', align: 'right', render: num, width: 160 },
      { key: 'prima', header: 'Prima vacacional', align: 'right', width: 150 },
    ],
  },
  '/catalogos/dias-descanso/dias-festivos': {
    title: 'Días Festivos', subtitle: 'Calendario de días festivos oficiales e internos',
    breadcrumbs: [{ label: 'Catálogos' }, { label: 'Días de Descanso' }, { label: 'Días Festivos' }], newLabel: 'día',
    data: D.DIAS_FESTIVOS,
    columns: [
      { key: 'fecha', header: 'Fecha', mono: true, width: 130 },
      { key: 'descripcion', header: 'Descripción', width: 280 },
      { key: 'tipo', header: 'Tipo', render: (v) => chip(v === 'Oficial' ? 'primary' : 'info')(v), width: 120 },
    ],
  },
  '/catalogos/vacaciones': {
    title: 'Vacaciones', subtitle: 'Saldos de vacaciones por empleado', actions: 'report',
    breadcrumbs: [{ label: 'Catálogos' }, { label: 'Vacaciones' }],
    data: D.VACACIONES_EMP,
    columns: [
      { key: 'numero', header: 'No.', mono: true, width: 80 },
      { key: 'nombre', header: 'Empleado', width: 220 },
      { key: 'departamento', header: 'Departamento', render: chip(), width: 180 },
      { key: 'derecho', header: 'Derecho', align: 'right', render: num, width: 100 },
      { key: 'tomados', header: 'Tomados', align: 'right', render: num, width: 100 },
      { key: 'saldo', header: 'Saldo', align: 'right', render: ok0, width: 100 },
    ],
  },
  '/catalogos/politicas-vacaciones': {
    title: 'Políticas de Vacaciones', subtitle: 'Reglas de solicitud y aprobación', newLabel: 'política',
    breadcrumbs: [{ label: 'Catálogos' }, { label: 'Políticas Vacaciones' }],
    data: D.POLITICAS_VAC,
    columns: [
      { key: 'clave', header: 'Clave', mono: true, width: 100 },
      { key: 'nombre', header: 'Política', width: 220 },
      { key: 'anticipacion', header: 'Anticipación', width: 130 },
      { key: 'maxConsecutivos', header: 'Máx. consecutivos', width: 150 },
      { key: 'requiereAprobacion', header: 'Aprobación', render: (v) => chip(v === 'Sí' ? 'warning' : 'default')(v), width: 120 },
    ],
  },
  '/catalogos/nominas': {
    title: 'Nóminas', subtitle: 'Catálogo de nóminas y periodicidad', newLabel: 'nómina',
    breadcrumbs: [{ label: 'Catálogos' }, { label: 'Nóminas' }],
    data: D.NOMINAS_TBL,
    columns: [
      { key: 'clave', header: 'Clave', mono: true, width: 90 },
      { key: 'nombre', header: 'Nombre', width: 260 },
      { key: 'periodicidad', header: 'Periodicidad', render: chip('info'), width: 130 },
      { key: 'empleados', header: 'Empleados', align: 'right', render: num, width: 110 },
      { key: 'estatus', header: 'Estatus', render: est, width: 110 },
    ],
  },
  '/catalogos/periodos/normal': {
    title: 'Periodos — Normal', subtitle: 'Periodos de nómina del ejercicio actual',
    breadcrumbs: [{ label: 'Catálogos' }, { label: 'Periodos' }, { label: 'Normal' }],
    data: D.PERIODOS_NORMAL,
    columns: [
      { key: 'periodo', header: 'Periodo', width: 140 },
      { key: 'inicio', header: 'Inicio', width: 100 },
      { key: 'fin', header: 'Fin', width: 100 },
      { key: 'dias', header: 'Días', align: 'right', render: num, width: 80 },
      { key: 'estatus', header: 'Estatus', render: est, width: 120 },
    ],
  },
  '/catalogos/ejercicio': {
    title: 'Ejercicio', subtitle: 'Ejercicios fiscales configurados', newLabel: 'ejercicio',
    breadcrumbs: [{ label: 'Catálogos' }, { label: 'Ejercicio' }],
    data: D.EJERCICIOS,
    columns: [
      { key: 'anio', header: 'Año', width: 120 },
      { key: 'periodos', header: 'Periodos', align: 'right', render: num, width: 120 },
      { key: 'estatus', header: 'Estatus', render: est, width: 120 },
    ],
  },
  '/catalogos/rol-turnos': {
    title: 'Rol de Turnos', subtitle: 'Patrones de rotación de turnos', newLabel: 'rol',
    breadcrumbs: [{ label: 'Catálogos' }, { label: 'Rol de Turnos' }],
    data: D.ROL_TURNOS,
    columns: [
      { key: 'clave', header: 'Clave', mono: true, width: 100 },
      { key: 'nombre', header: 'Nombre', width: 180 },
      { key: 'patron', header: 'Patrón', width: 280 },
      { key: 'empleados', header: 'Empleados', align: 'right', render: num, width: 110 },
    ],
  },
  '/catalogos/reloj-checador-otras-sucursales': {
    title: 'Reloj Checador — Otras Sucursales', subtitle: 'Autorizaciones para checar en otra sucursal',
    breadcrumbs: [{ label: 'Catálogos' }, { label: 'Reloj Checador Otras Sucursales' }],
    data: D.RELOJ_OTRAS_SUC,
    columns: [
      { key: 'numero', header: 'No.', mono: true, width: 80 },
      { key: 'nombre', header: 'Empleado', width: 220 },
      { key: 'sucursalOrigen', header: 'Sucursal origen', width: 140 },
      { key: 'relojAutorizado', header: 'Reloj autorizado', render: chip('info'), width: 140 },
      { key: 'vigencia', header: 'Vigencia', width: 120 },
    ],
  },
  '/catalogos/empleados-checan-otro-reloj': {
    title: 'Empleados que Checan en otro Reloj', subtitle: 'Asignación de reloj alterno',
    breadcrumbs: [{ label: 'Catálogos' }, { label: 'Empleados que Checan en otro Reloj' }],
    data: D.CHECAN_OTRO_RELOJ,
    columns: [
      { key: 'numero', header: 'No.', mono: true, width: 80 },
      { key: 'nombre', header: 'Empleado', width: 220 },
      { key: 'relojHabitual', header: 'Reloj habitual', width: 150 },
      { key: 'relojAlterno', header: 'Reloj alterno', render: chip('info'), width: 150 },
      { key: 'motivo', header: 'Motivo', width: 220 },
    ],
  },
  '/catalogos/incidencias': {
    title: 'Incidencias', subtitle: 'Catálogo de incidencias de asistencia', newLabel: 'incidencia',
    breadcrumbs: [{ label: 'Catálogos' }, { label: 'Incidencias' }],
    data: D.INCIDENCIAS_CAT,
    columns: [
      { key: 'clave', header: 'Clave', mono: true, width: 80 },
      { key: 'descripcion', header: 'Descripción', width: 240 },
      { key: 'tipo', header: 'Tipo', render: (v) => chip(tipoInc[String(v)] ?? 'default')(v), width: 130 },
      { key: 'afectaNomina', header: 'Afecta nómina', render: (v) => chip(v === 'Sí' ? 'danger' : 'default')(v), width: 130 },
    ],
  },
  '/catalogos/conceptos-nomina': {
    title: 'Conceptos de Nómina', subtitle: 'Percepciones y deducciones', newLabel: 'concepto',
    breadcrumbs: [{ label: 'Catálogos' }, { label: 'Conceptos de Nómina' }],
    data: D.CONCEPTOS_NOMINA,
    columns: [
      { key: 'clave', header: 'Clave', mono: true, width: 90 },
      { key: 'concepto', header: 'Concepto', width: 220 },
      { key: 'tipo', header: 'Tipo', render: (v) => chip(v === 'Percepción' ? 'success' : 'danger')(v), width: 130 },
      { key: 'sat', header: 'Clave SAT', mono: true, width: 100 },
      { key: 'gravado', header: 'Gravado', width: 100 },
    ],
  },

  /* ── Clasificación ── */
  '/clasificacion/puestos': {
    title: 'Puestos', subtitle: 'Catálogo de puestos', newLabel: 'puesto',
    breadcrumbs: [{ label: 'Clasificación' }, { label: 'Puestos' }],
    data: D.PUESTOS,
    columns: [
      { key: 'clave', header: 'Clave', mono: true, width: 90 },
      { key: 'puesto', header: 'Puesto', width: 240 },
      { key: 'departamento', header: 'Departamento', render: chip(), width: 200 },
      { key: 'empleados', header: 'Empleados', align: 'right', render: num, width: 110 },
    ],
  },
  '/clasificacion/departamentos': {
    title: 'Departamentos', subtitle: 'Catálogo de departamentos', newLabel: 'departamento',
    breadcrumbs: [{ label: 'Clasificación' }, { label: 'Departamento' }],
    data: D.DEPTOS_TBL,
    columns: [
      { key: 'clave', header: 'Clave', mono: true, width: 80 },
      { key: 'departamento', header: 'Departamento', width: 200 },
      { key: 'centro', header: 'Centro de costos', render: chipOut, width: 150 },
      { key: 'responsable', header: 'Responsable', width: 180 },
      { key: 'empleados', header: 'Empleados', align: 'right', render: num, width: 110 },
    ],
  },
  '/clasificacion/centro-de-costos': {
    title: 'Centros de Costos', subtitle: 'Catálogo de centros de costos', newLabel: 'centro',
    breadcrumbs: [{ label: 'Clasificación' }, { label: 'C. de Costos' }],
    data: D.CENTROS_COSTO,
    columns: [
      { key: 'clave', header: 'Clave', mono: true, width: 110 },
      { key: 'nombre', header: 'Nombre', width: 220 },
      { key: 'responsable', header: 'Responsable', width: 200 },
      { key: 'presupuesto', header: 'Presupuesto', align: 'right', width: 150 },
    ],
  },
  '/clasificacion/area': {
    title: 'Áreas', subtitle: 'Catálogo de áreas', newLabel: 'área',
    breadcrumbs: [{ label: 'Clasificación' }, { label: 'Área' }],
    data: D.AREAS,
    columns: [
      { key: 'clave', header: 'Clave', mono: true, width: 100 },
      { key: 'area', header: 'Área', width: 240 },
      { key: 'departamentos', header: 'Departamentos', align: 'right', render: num, width: 140 },
      { key: 'empleados', header: 'Empleados', align: 'right', render: num, width: 110 },
    ],
  },

  /* ── Reloj Checador ── */
  '/checador/dispositivos': {
    title: 'Dispositivos', subtitle: 'Relojes checadores y app móvil', newLabel: 'dispositivo',
    breadcrumbs: [{ label: 'Reloj Checador' }, { label: 'Dispositivos' }],
    stats: [
      { label: 'Dispositivos', value: D.DISPOSITIVOS.length, color: 'primary', icon: <Wifi size={20} /> },
      { label: 'En línea', value: D.DISPOSITIVOS.filter((d) => d.estado === 'En línea').length, color: 'success', icon: <CheckCircle2 size={20} /> },
      { label: 'Fuera de línea', value: D.DISPOSITIVOS.filter((d) => d.estado !== 'En línea').length, color: 'danger', icon: <WifiOff size={20} /> },
    ],
    data: D.DISPOSITIVOS,
    columns: [
      { key: 'nombre', header: 'Nombre', width: 160 },
      { key: 'modelo', header: 'Modelo', width: 150 },
      { key: 'ip', header: 'IP', mono: true, width: 130 },
      { key: 'sucursal', header: 'Sucursal', width: 110 },
      { key: 'estado', header: 'Estado', render: est, width: 130 },
      { key: 'ultima', header: 'Última sync', width: 120 },
    ],
  },
  '/checador/historial': {
    title: 'Historial de Checadas', subtitle: 'Eventos de checada registrados', actions: 'report',
    breadcrumbs: [{ label: 'Reloj Checador' }, { label: 'Historial' }],
    data: D.HISTORIAL,
    columns: [
      { key: 'fecha', header: 'Fecha', width: 110 },
      { key: 'hora', header: 'Hora', mono: true, width: 80 },
      { key: 'numero', header: 'No.', mono: true, width: 80 },
      { key: 'nombre', header: 'Empleado', width: 220 },
      { key: 'evento', header: 'Evento', render: chip('info'), width: 150 },
      { key: 'dispositivo', header: 'Dispositivo', width: 150 },
    ],
  },

  /* ── Empleados ── */
  '/empleados/exporta-catalogo': {
    title: 'Exporta Catálogo de Empleados', subtitle: 'Vista previa del catálogo a exportar', actions: 'export',
    breadcrumbs: [{ label: 'Empleados' }, { label: 'Exporta Catálogo' }],
    data: D.EXPORTA_EMP,
    columns: [
      { key: 'numero', header: 'No.', mono: true, width: 80 },
      { key: 'nombre', header: 'Empleado', width: 220 },
      { key: 'puesto', header: 'Puesto', width: 150 },
      { key: 'departamento', header: 'Departamento', render: chip(), width: 180 },
      { key: 'sucursal', header: 'Sucursal', width: 100 },
      { key: 'ingreso', header: 'Ingreso', width: 120 },
      { key: 'nss', header: 'NSS', mono: true, width: 130 },
    ],
  },

  /* ── Diarios ── */
  '/diarios/memorandums': {
    title: 'Memorándums', subtitle: 'Avisos y actas administrativas', newLabel: 'memorándum',
    breadcrumbs: [{ label: 'Diarios' }, { label: 'Memorándums' }],
    data: D.MEMORANDUMS,
    columns: [
      { key: 'folio', header: 'Folio', mono: true, width: 120 },
      { key: 'numero', header: 'No.', mono: true, width: 80 },
      { key: 'nombre', header: 'Empleado', width: 200 },
      { key: 'tipo', header: 'Tipo', render: chip('info'), width: 170 },
      { key: 'fecha', header: 'Fecha', width: 110 },
      { key: 'estatus', header: 'Estatus', render: est, width: 120 },
    ],
  },
  '/diarios/tiempo-extra-global': {
    title: 'Tiempo Extra Global', subtitle: 'Horas extra autorizadas por departamento',
    breadcrumbs: [{ label: 'Diarios' }, { label: 'Tiempo Extra Global' }],
    data: D.TE_GLOBAL,
    columns: [
      { key: 'departamento', header: 'Departamento', render: chip(), width: 200 },
      { key: 'fecha', header: 'Fecha', width: 110 },
      { key: 'autorizadas', header: 'Hrs autorizadas', align: 'right', render: num, width: 140 },
      { key: 'aplicadas', header: 'Hrs aplicadas', align: 'right', render: num, width: 140 },
      { key: 'responsable', header: 'Responsable', width: 140 },
    ],
  },
  '/diarios/tiempo-extra-por-trabajador': {
    title: 'Tiempo Extra por Trabajador', subtitle: 'Horas extra individuales',
    breadcrumbs: [{ label: 'Diarios' }, { label: 'Tiempo Extra Por Trabajador' }],
    data: D.TE_TRABAJADOR,
    columns: [
      { key: 'numero', header: 'No.', mono: true, width: 80 },
      { key: 'nombre', header: 'Empleado', width: 200 },
      { key: 'fecha', header: 'Fecha', width: 110 },
      { key: 'horas', header: 'Horas', align: 'right', render: num, width: 90 },
      { key: 'tipo', header: 'Tipo', render: chip('info'), width: 100 },
      { key: 'estatus', header: 'Estatus', render: est, width: 120 },
    ],
  },
  '/diarios/consulta-tiempo-extra': {
    title: 'Consulta de Tiempo Extra', subtitle: 'Resultados de la consulta', actions: 'report',
    breadcrumbs: [{ label: 'Diarios' }, { label: 'Consulta Tiempo Extra' }],
    data: D.TE_TRABAJADOR,
    columns: [
      { key: 'numero', header: 'No.', mono: true, width: 80 },
      { key: 'nombre', header: 'Empleado', width: 200 },
      { key: 'fecha', header: 'Fecha', width: 110 },
      { key: 'horas', header: 'Horas', align: 'right', render: num, width: 90 },
      { key: 'tipo', header: 'Tipo', render: chip('info'), width: 100 },
      { key: 'estatus', header: 'Estatus', render: est, width: 120 },
    ],
  },
  '/diarios/asignacion-turno-rol': {
    title: 'Asignación de Turno en Rol', subtitle: 'Turno asignado por rol y empleado',
    breadcrumbs: [{ label: 'Diarios' }, { label: 'Asignación de Turno en Rol' }],
    data: D.ASIGNACION_ROL,
    columns: [
      { key: 'numero', header: 'No.', mono: true, width: 80 },
      { key: 'nombre', header: 'Empleado', width: 200 },
      { key: 'rol', header: 'Rol', render: chip('info'), width: 150 },
      { key: 'turnoHoy', header: 'Turno hoy', render: chip('primary'), width: 130 },
      { key: 'vigencia', header: 'Vigencia', width: 150 },
    ],
  },
  '/diarios/corrige-turno': {
    title: 'Corrige Turno', subtitle: 'Correcciones de turno aplicadas',
    breadcrumbs: [{ label: 'Diarios' }, { label: 'Corrige Turno' }],
    data: D.CORRIGE_TURNO,
    columns: [
      { key: 'numero', header: 'No.', mono: true, width: 80 },
      { key: 'nombre', header: 'Empleado', width: 200 },
      { key: 'fecha', header: 'Fecha', width: 110 },
      { key: 'turnoActual', header: 'Turno actual', width: 130 },
      { key: 'turnoNuevo', header: 'Turno nuevo', render: chip('primary'), width: 130 },
      { key: 'motivo', header: 'Motivo', width: 180 },
    ],
  },
  '/diarios/saldo-vacaciones': {
    title: 'Saldo de Vacaciones', subtitle: 'Saldo por empleado', actions: 'report',
    breadcrumbs: [{ label: 'Diarios' }, { label: 'Saldo de Vacaciones' }],
    data: D.SALDO_VAC,
    columns: [
      { key: 'numero', header: 'No.', mono: true, width: 80 },
      { key: 'nombre', header: 'Empleado', width: 220 },
      { key: 'departamento', header: 'Departamento', render: chip(), width: 180 },
      { key: 'derecho', header: 'Derecho', align: 'right', render: num, width: 100 },
      { key: 'tomados', header: 'Tomados', align: 'right', render: num, width: 100 },
      { key: 'saldo', header: 'Saldo', align: 'right', render: ok0, width: 100 },
    ],
  },
  '/operacion/solicitudes-vacaciones': {
    title: 'Solicitudes de Vacaciones', subtitle: 'Bandeja de aprobación', newLabel: 'solicitud',
    breadcrumbs: [{ label: 'Diarios' }, { label: 'Solicitudes de Vacaciones' }],
    stats: [
      { label: 'Pendientes', value: D.SOLICITUDES_VAC.filter((s) => s.estatus === 'Pendiente').length, color: 'warning', icon: <Clock3 size={20} /> },
      { label: 'Aprobadas', value: D.SOLICITUDES_VAC.filter((s) => s.estatus === 'Aprobada').length, color: 'success', icon: <CalendarCheck size={20} /> },
      { label: 'Rechazadas', value: D.SOLICITUDES_VAC.filter((s) => s.estatus === 'Rechazada').length, color: 'danger', icon: <AlertOctagon size={20} /> },
    ],
    data: D.SOLICITUDES_VAC,
    columns: [
      { key: 'folio', header: 'Folio', mono: true, width: 100 },
      { key: 'numero', header: 'No.', mono: true, width: 80 },
      { key: 'nombre', header: 'Empleado', width: 200 },
      { key: 'periodo', header: 'Periodo', width: 130 },
      { key: 'dias', header: 'Días', align: 'right', render: num, width: 80 },
      { key: 'estatus', header: 'Estatus', render: est, width: 120 },
    ],
  },

  /* ── Reportes ── */
  '/reportes/asistencia/por-dia': {
    title: 'Asistencia por Día', subtitle: 'Domingo, 15 de junio de 2026', actions: 'report',
    breadcrumbs: [{ label: 'Reportes' }, { label: 'Asistencia' }, { label: 'por Día' }],
    data: D.ASIST_POR_DIA,
    columns: [
      { key: 'numero', header: 'No.', mono: true, width: 80 },
      { key: 'nombre', header: 'Empleado', width: 200 },
      { key: 'departamento', header: 'Departamento', render: chip(), width: 180 },
      { key: 'entrada', header: 'Entrada', mono: true, width: 90 },
      { key: 'salida', header: 'Salida', mono: true, width: 90 },
      { key: 'estado', header: 'Estado', render: pill, width: 120 },
    ],
  },
  '/reportes/asistencia/por-rango-fechas': {
    title: 'Asistencia por Rango de Fechas', subtitle: 'Periodo: 01 — 15 de junio de 2026', actions: 'report',
    breadcrumbs: [{ label: 'Reportes' }, { label: 'Asistencia' }, { label: 'por Rango de fechas' }],
    data: D.ASIST_RANGO,
    columns: [
      { key: 'numero', header: 'No.', mono: true, width: 80 },
      { key: 'nombre', header: 'Empleado', width: 220 },
      { key: 'departamento', header: 'Departamento', render: chip(), width: 180 },
      { key: 'dias', header: 'Días', align: 'right', render: num, width: 80 },
      { key: 'asistencias', header: 'Asist.', align: 'right', render: ok0, width: 80 },
      { key: 'faltas', header: 'Faltas', align: 'right', render: danger0, width: 80 },
      { key: 'retardos', header: 'Retardos', align: 'right', render: warn0, width: 90 },
    ],
  },
  '/reportes/asistencia/por-empleado': {
    title: 'Asistencia por Empleado', subtitle: 'Juan Pérez Ramírez (10231) · Junio 2026', actions: 'report',
    breadcrumbs: [{ label: 'Reportes' }, { label: 'Asistencia' }, { label: 'por Empleado' }],
    data: D.ASIST_EMPLEADO,
    columns: [
      { key: 'fecha', header: 'Fecha', width: 100 },
      { key: 'dia', header: 'Día', width: 80 },
      { key: 'entrada', header: 'Entrada', mono: true, width: 90 },
      { key: 'salida', header: 'Salida', mono: true, width: 90 },
      { key: 'estado', header: 'Estado', render: pill, width: 120 },
      { key: 'incidencia', header: 'Incidencia', render: chipOut, width: 120 },
    ],
  },
  '/reportes/temperatura/temperatura-cubreboca': {
    title: 'Temperatura y Cubrebocas', subtitle: 'Registro de acceso · 15 Jun 2026', actions: 'report',
    breadcrumbs: [{ label: 'Reportes' }, { label: 'Temperatura' }, { label: 'Temperatura-Cubreboca' }],
    data: D.TEMPERATURA,
    columns: [
      { key: 'numero', header: 'No.', mono: true, width: 80 },
      { key: 'nombre', header: 'Empleado', width: 200 },
      { key: 'hora', header: 'Hora', mono: true, width: 80 },
      { key: 'temperatura', header: '°C', align: 'right', render: (v) => <span style={{ color: (v as number) >= 37 ? 'var(--color-danger)' : 'var(--fg1)', fontWeight: 600 }}>{(v as number).toFixed(1)}</span>, width: 80 },
      { key: 'cubreboca', header: 'Cubrebocas', render: (v) => chip(v ? 'success' : 'danger')(v ? 'Sí' : 'No'), width: 120 },
      { key: 'acceso', header: 'Acceso', render: est, width: 110 },
    ],
  },
  '/reportes/temperatura/registro-externo': {
    title: 'Temperatura — Registro Externo', subtitle: 'Visitantes y personal externo', actions: 'report',
    breadcrumbs: [{ label: 'Reportes' }, { label: 'Temperatura' }, { label: 'Registro Externo' }],
    data: D.TEMPERATURA,
    columns: [
      { key: 'nombre', header: 'Persona', width: 220 },
      { key: 'hora', header: 'Hora', mono: true, width: 80 },
      { key: 'temperatura', header: '°C', align: 'right', render: (v) => (v as number).toFixed(1), width: 80 },
      { key: 'cubreboca', header: 'Cubrebocas', render: (v) => chip(v ? 'success' : 'danger')(v ? 'Sí' : 'No'), width: 120 },
      { key: 'acceso', header: 'Acceso', render: est, width: 110 },
    ],
  },
  '/reportes/temperatura/solo-temperatura': {
    title: 'Solo Temperatura', subtitle: 'Mediciones de temperatura · 15 Jun 2026', actions: 'report',
    breadcrumbs: [{ label: 'Reportes' }, { label: 'Temperatura' }, { label: 'Solo Temperatura' }],
    data: D.TEMPERATURA,
    columns: [
      { key: 'numero', header: 'No.', mono: true, width: 80 },
      { key: 'nombre', header: 'Empleado', width: 220 },
      { key: 'hora', header: 'Hora', mono: true, width: 90 },
      { key: 'temperatura', header: 'Temperatura °C', align: 'right', render: (v) => <span style={{ color: (v as number) >= 37 ? 'var(--color-danger)' : 'var(--fg1)', fontWeight: 600 }}>{(v as number).toFixed(1)}</span>, width: 140 },
    ],
  },
  '/reportes/temperatura/solo-cubreboca': {
    title: 'Solo Cubrebocas', subtitle: 'Verificación de cubrebocas · 15 Jun 2026', actions: 'report',
    breadcrumbs: [{ label: 'Reportes' }, { label: 'Temperatura' }, { label: 'Solo Cubreboca' }],
    data: D.TEMPERATURA,
    columns: [
      { key: 'numero', header: 'No.', mono: true, width: 80 },
      { key: 'nombre', header: 'Empleado', width: 220 },
      { key: 'hora', header: 'Hora', mono: true, width: 90 },
      { key: 'cubreboca', header: 'Cubrebocas', render: (v) => chip(v ? 'success' : 'danger')(v ? 'Sí' : 'No'), width: 130 },
      { key: 'acceso', header: 'Acceso', render: est, width: 120 },
    ],
  },
  '/reportes/reloj/por-sucursal-reloj': {
    title: 'Reporte por Sucursal — Reloj', subtitle: 'Actividad de checadas por sucursal', actions: 'report',
    breadcrumbs: [{ label: 'Reportes' }, { label: 'Reloj' }, { label: 'Por Sucursal Reloj' }],
    data: D.POR_SUCURSAL_RELOJ,
    columns: [
      { key: 'sucursal', header: 'Sucursal', width: 140 },
      { key: 'dispositivos', header: 'Dispositivos', align: 'right', render: num, width: 130 },
      { key: 'checadas', header: 'Checadas hoy', align: 'right', render: num, width: 130 },
      { key: 'empleados', header: 'Empleados', align: 'right', render: num, width: 120 },
      { key: 'ultima', header: 'Última sync', width: 120 },
    ],
  },
  '/reportes/por-incidencia': {
    title: 'Reporte por Incidencia', subtitle: 'Totales por tipo de incidencia · Junio 2026', actions: 'report',
    breadcrumbs: [{ label: 'Reportes' }, { label: 'Por Incidencia' }],
    data: D.POR_INCIDENCIA,
    columns: [
      { key: 'clave', header: 'Clave', mono: true, width: 90 },
      { key: 'incidencia', header: 'Incidencia', width: 240 },
      { key: 'total', header: 'Total', align: 'right', render: num, width: 100 },
      { key: 'empleados', header: 'Empleados', align: 'right', render: num, width: 120 },
    ],
  },
  '/reportes/retardos': {
    title: 'Reporte de Retardos', subtitle: 'Retardos del periodo', actions: 'report',
    breadcrumbs: [{ label: 'Reportes' }, { label: 'Retardos' }],
    data: D.RETARDOS,
    columns: [
      { key: 'numero', header: 'No.', mono: true, width: 80 },
      { key: 'nombre', header: 'Empleado', width: 200 },
      { key: 'departamento', header: 'Departamento', render: chip(), width: 180 },
      { key: 'fecha', header: 'Fecha', width: 110 },
      { key: 'entrada', header: 'Entrada', mono: true, width: 90 },
      { key: 'minutos', header: 'Min. retardo', align: 'right', render: warn0, width: 110 },
    ],
  },
  '/reportes/sin-reg-reloj-checador': {
    title: 'Sin Registro en Reloj Checador', subtitle: 'Empleados sin checada · 15 Jun 2026', actions: 'report',
    breadcrumbs: [{ label: 'Reportes' }, { label: 'Sin REG. en Reloj Checador' }],
    data: D.SIN_REGISTRO,
    columns: [
      { key: 'numero', header: 'No.', mono: true, width: 80 },
      { key: 'nombre', header: 'Empleado', width: 200 },
      { key: 'departamento', header: 'Departamento', render: chip(), width: 180 },
      { key: 'turno', header: 'Turno', width: 110 },
      { key: 'esperada', header: 'Entrada esperada', mono: true, width: 140 },
      { key: 'observacion', header: 'Observación', width: 200 },
    ],
  },
  '/reportes/vacaciones': {
    title: 'Reporte de Vacaciones', subtitle: 'Saldos y próximas vacaciones', actions: 'report',
    breadcrumbs: [{ label: 'Reportes' }, { label: 'Vacaciones' }],
    data: D.VAC_REPORTE,
    columns: [
      { key: 'numero', header: 'No.', mono: true, width: 80 },
      { key: 'nombre', header: 'Empleado', width: 220 },
      { key: 'derecho', header: 'Derecho', align: 'right', render: num, width: 100 },
      { key: 'tomados', header: 'Tomados', align: 'right', render: num, width: 100 },
      { key: 'saldo', header: 'Saldo', align: 'right', render: ok0, width: 100 },
      { key: 'proximas', header: 'Próximas', width: 120 },
    ],
  },
  '/reportes/altas-bajas-empleados': {
    title: 'Altas / Bajas de Empleados', subtitle: 'Movimientos del mes · Junio 2026', actions: 'report',
    breadcrumbs: [{ label: 'Reportes' }, { label: 'Altas / Bajas Empleados' }],
    data: D.ALTAS_BAJAS,
    columns: [
      { key: 'numero', header: 'No.', mono: true, width: 80 },
      { key: 'nombre', header: 'Empleado', width: 200 },
      { key: 'tipo', header: 'Movimiento', render: (v) => chip(v === 'Alta' ? 'success' : 'danger')(v), width: 120 },
      { key: 'fecha', header: 'Fecha', width: 120 },
      { key: 'departamento', header: 'Departamento', render: chip(), width: 180 },
      { key: 'motivo', header: 'Motivo', width: 200 },
    ],
  },
  '/reportes/3-faltas-consecutivas': {
    title: '3 Faltas Consecutivas', subtitle: 'Empleados con 3 o más faltas seguidas', actions: 'report',
    breadcrumbs: [{ label: 'Reportes' }, { label: '3 Faltas Consecutivas' }],
    data: D.TRES_FALTAS,
    columns: [
      { key: 'numero', header: 'No.', mono: true, width: 80 },
      { key: 'nombre', header: 'Empleado', width: 200 },
      { key: 'departamento', header: 'Departamento', render: chip(), width: 180 },
      { key: 'dia1', header: 'Falta 1', render: danger0 as any, width: 100 },
      { key: 'dia2', header: 'Falta 2', render: danger0 as any, width: 100 },
      { key: 'dia3', header: 'Falta 3', render: danger0 as any, width: 100 },
      { key: 'accion', header: 'Acción', render: chip('warning'), width: 160 },
    ],
  },
  '/reportes/empleados-app-movil': {
    title: 'Empleados — App Móvil', subtitle: 'Uso de la app móvil de checada', actions: 'report',
    breadcrumbs: [{ label: 'Reportes' }, { label: 'Empleados — App Móvil' }],
    data: D.APP_MOVIL,
    columns: [
      { key: 'numero', header: 'No.', mono: true, width: 80 },
      { key: 'nombre', header: 'Empleado', width: 200 },
      { key: 'dispositivo', header: 'Dispositivo', render: chipOut, width: 130 },
      { key: 'version', header: 'Versión', mono: true, width: 90 },
      { key: 'ultimaSync', header: 'Última sync', width: 120 },
      { key: 'gps', header: 'GPS', render: (v) => chip(v === 'Activo' ? 'success' : 'default')(v), width: 100 },
    ],
  },

  /* ── Nómina ── */
  '/nomina/verifica-folios': {
    title: 'Verifica Folios', subtitle: 'Validación de folios del periodo', actions: 'report',
    breadcrumbs: [{ label: 'Nómina' }, { label: 'Verifica Folios' }],
    data: D.VERIFICA_FOLIOS,
    columns: [
      { key: 'folio', header: 'Folio', mono: true, width: 90 },
      { key: 'numero', header: 'No.', mono: true, width: 80 },
      { key: 'nombre', header: 'Empleado', width: 200 },
      { key: 'periodo', header: 'Periodo', width: 120 },
      { key: 'percepciones', header: 'Percepciones', align: 'right', render: money, width: 140 },
      { key: 'deducciones', header: 'Deducciones', align: 'right', render: money, width: 140 },
      { key: 'estatus', header: 'Estatus', render: est, width: 110 },
    ],
  },
  '/nomina/consulta-lotes': {
    title: 'Consulta de Lotes', subtitle: 'Lotes de nómina procesados', actions: 'report',
    breadcrumbs: [{ label: 'Nómina' }, { label: 'Consulta Lotes' }],
    data: D.CONSULTA_LOTES,
    columns: [
      { key: 'lote', header: 'Lote', mono: true, width: 140 },
      { key: 'periodo', header: 'Periodo', width: 120 },
      { key: 'nomina', header: 'Nómina', width: 180 },
      { key: 'empleados', header: 'Empleados', align: 'right', render: num, width: 110 },
      { key: 'total', header: 'Total', align: 'right', width: 140 },
      { key: 'estatus', header: 'Estatus', render: est, width: 120 },
    ],
  },
  '/nomina/recepcion-folios': {
    title: 'Recepción de Folios', subtitle: 'Folios recibidos desde dispositivos',
    breadcrumbs: [{ label: 'Nómina' }, { label: 'Recepción de Folios' }],
    data: D.RECEPCION_FOLIOS,
    columns: [
      { key: 'folio', header: 'Folio', mono: true, width: 90 },
      { key: 'numero', header: 'No.', mono: true, width: 80 },
      { key: 'nombre', header: 'Empleado', width: 200 },
      { key: 'recibido', header: 'Recibido', mono: true, width: 130 },
      { key: 'origen', header: 'Origen', width: 150 },
      { key: 'estatus', header: 'Estatus', render: est, width: 110 },
    ],
  },
  '/nomina/tiempo-extra': {
    title: 'Tiempo Extra — Nómina', subtitle: 'Importe de horas extra del periodo', actions: 'report',
    breadcrumbs: [{ label: 'Nómina' }, { label: 'Tiempo Extra' }],
    data: D.NOMINA_TE,
    columns: [
      { key: 'numero', header: 'No.', mono: true, width: 80 },
      { key: 'nombre', header: 'Empleado', width: 200 },
      { key: 'departamento', header: 'Departamento', render: chip(), width: 180 },
      { key: 'horas', header: 'Horas', align: 'right', render: num, width: 90 },
      { key: 'importe', header: 'Importe', align: 'right', width: 120 },
      { key: 'periodo', header: 'Periodo', width: 120 },
    ],
  },

  /* ── Comedor ── */
  '/comedor/boletos-por-dia': {
    title: 'Boletos por Día', subtitle: 'Consumo de comedor · 15 Jun 2026', actions: 'report',
    breadcrumbs: [{ label: 'Comedor' }, { label: 'Boletos por Día' }],
    data: D.BOLETOS_DIA,
    columns: [
      { key: 'departamento', header: 'Departamento', render: chip(), width: 200 },
      { key: 'fecha', header: 'Fecha', width: 110 },
      { key: 'desayuno', header: 'Desayuno', align: 'right', render: num, width: 110 },
      { key: 'comida', header: 'Comida', align: 'right', render: num, width: 100 },
      { key: 'cena', header: 'Cena', align: 'right', render: num, width: 90 },
    ],
  },
  '/comedor/boletos-por-rango-fecha': {
    title: 'Boletos por Rango de Fecha', subtitle: 'Consumo agregado por semana', actions: 'report',
    breadcrumbs: [{ label: 'Comedor' }, { label: 'Boletos por Rango de Fecha' }],
    data: D.BOLETOS_RANGO,
    columns: [
      { key: 'rango', header: 'Rango', width: 140 },
      { key: 'desayunos', header: 'Desayunos', align: 'right', render: num, width: 120 },
      { key: 'comidas', header: 'Comidas', align: 'right', render: num, width: 110 },
      { key: 'cenas', header: 'Cenas', align: 'right', render: num, width: 100 },
      { key: 'total', header: 'Total', align: 'right', render: (v) => <strong>{num(v)}</strong>, width: 110 },
    ],
  },
  '/comedor/empleados-en-comedor': {
    title: 'Empleados en Comedor', subtitle: 'Plan de comedor por empleado', newLabel: 'registro',
    breadcrumbs: [{ label: 'Comedor' }, { label: 'Empleados en Comedor' }],
    data: D.EMP_COMEDOR,
    columns: [
      { key: 'numero', header: 'No.', mono: true, width: 80 },
      { key: 'nombre', header: 'Empleado', width: 220 },
      { key: 'departamento', header: 'Departamento', render: chip(), width: 180 },
      { key: 'plan', header: 'Plan', render: (v) => chip(v === 'Completo' ? 'primary' : 'info')(v), width: 120 },
      { key: 'boletosMes', header: 'Boletos/mes', align: 'right', render: num, width: 120 },
      { key: 'saldo', header: 'Saldo', align: 'right', width: 100 },
    ],
  },

  /* ── Mensual ── */
  '/mensual/sua': {
    title: 'S.U.A. — Sistema Único de Autodeterminación', subtitle: 'Cuotas obrero-patronales · Mayo 2026', actions: 'report',
    breadcrumbs: [{ label: 'Mensual' }, { label: 'S.U.A.' }],
    data: D.SUA,
    columns: [
      { key: 'concepto', header: 'Concepto', width: 280 },
      { key: 'trabajadores', header: 'Trabajadores', align: 'right', render: num, width: 140 },
      { key: 'importe', header: 'Importe', align: 'right', width: 180 },
    ],
  },
};
