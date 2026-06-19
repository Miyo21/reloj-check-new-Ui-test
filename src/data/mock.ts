import type { AttendanceStatus } from '@sitempro/ui';

/* ── Sesión / empresas ── */
export const USUARIO_ACTUAL = {
  nombre: 'Laura Mendoza',
  email: 'laura.mendoza@grupoacme.mx',
  rol: 'Administrador',
};

export const EMPRESAS = [
  { id: 1, nombre: 'Grupo ACME — Matriz' },
  { id: 2, nombre: 'ACME Sucursal Norte' },
  { id: 3, nombre: 'ACME Sucursal Sur' },
  { id: 4, nombre: 'Manufacturas del Bajío' },
];

/* ── Dashboard ── */
export const DASHBOARD = {
  generadoEn: '14:32:07',
  checadasHoy: 1284,
  cambioHoy: 4.2,
  checadasSemana: 6810,
  cambioSemana: -1.8,
  checadasMes: 28940,
  cambioMes: 6.5,
  promedioDiario: 1362,
  empleadosActivos: 742,
  faltasHoy: 18,
  faltasSemana: 64,
  retardosHoy: 27,
  retardosSemana: 119,
};

export const CHECADAS_POR_DIA = [
  { dia: 'Lun', fecha: '09 Jun', total: 1310, asistencias: 698, faltas: 22, retardos: 22 },
  { dia: 'Mar', fecha: '10 Jun', total: 1352, asistencias: 712, faltas: 14, retardos: 16 },
  { dia: 'Mié', fecha: '11 Jun', total: 1298, asistencias: 705, faltas: 19, retardos: 18 },
  { dia: 'Jue', fecha: '12 Jun', total: 1341, asistencias: 718, faltas: 11, retardos: 13 },
  { dia: 'Vie', fecha: '13 Jun', total: 1289, asistencias: 690, faltas: 25, retardos: 28 },
  { dia: 'Sáb', fecha: '14 Jun', total: 1284, asistencias: 681, faltas: 18, retardos: 27 },
  { dia: 'Dom', fecha: '15 Jun', total: 636, asistencias: 318, faltas: 9, retardos: 7 },
];

export const INCIDENCIAS_MES = {
  asistencias: 21840,
  faltas: 612,
  retardos: 1188,
  permisos: 348,
  horasExtra: 952,
};

export const TOP_DEPTOS_FALTAS = [
  { nombre: 'Producción Línea A', faltas: 14, retardos: 21 },
  { nombre: 'Logística', faltas: 9, retardos: 12 },
  { nombre: 'Almacén', faltas: 7, retardos: 9 },
  { nombre: 'Mantenimiento', faltas: 5, retardos: 6 },
  { nombre: 'Calidad', faltas: 3, retardos: 4 },
];

/* ── Empleados ── */
export interface Empleado {
  numero: string;
  nombre: string;
  puesto: string;
  departamento: string;
  sucursal: string;
  turno: string;
  estado: AttendanceStatus;
  activo: boolean;
}

export const EMPLEADOS: Empleado[] = [
  { numero: '10231', nombre: 'Juan Pérez Ramírez', puesto: 'Operador de Producción', departamento: 'Producción Línea A', sucursal: 'Matriz', turno: 'Matutino', estado: 'presente', activo: true },
  { numero: '10232', nombre: 'María González López', puesto: 'Coordinadora de RH', departamento: 'Recursos Humanos', sucursal: 'Matriz', turno: 'Matutino', estado: 'presente', activo: true },
  { numero: '10233', nombre: 'Carlos Ruiz Domínguez', puesto: 'Diseñador Industrial', departamento: 'Ingeniería', sucursal: 'Norte', turno: 'Matutino', estado: 'retardo', activo: true },
  { numero: '10234', nombre: 'Ana López Hernández', puesto: 'Contadora', departamento: 'Finanzas', sucursal: 'Matriz', turno: 'Mixto', estado: 'vacaciones', activo: true },
  { numero: '10235', nombre: 'Pedro Hernández Cruz', puesto: 'Almacenista', departamento: 'Almacén', sucursal: 'Sur', turno: 'Vespertino', estado: 'ausente', activo: true },
  { numero: '10236', nombre: 'Lucía Sánchez Mora', puesto: 'Ejecutiva de Ventas', departamento: 'Ventas', sucursal: 'Norte', turno: 'Matutino', estado: 'presente', activo: true },
  { numero: '10237', nombre: 'Mario Torres Vega', puesto: 'Desarrollador', departamento: 'Tecnología', sucursal: 'Matriz', turno: 'Mixto', estado: 'permiso', activo: true },
  { numero: '10238', nombre: 'Sofía Díaz Navarro', puesto: 'Analista de Marketing', departamento: 'Marketing', sucursal: 'Matriz', turno: 'Matutino', estado: 'presente', activo: true },
  { numero: '10239', nombre: 'Roberto Aguilar Ríos', puesto: 'Supervisor de Turno', departamento: 'Producción Línea B', sucursal: 'Sur', turno: 'Nocturno', estado: 'presente', activo: true },
  { numero: '10240', nombre: 'Verónica Flores Luna', puesto: 'Auxiliar Contable', departamento: 'Finanzas', sucursal: 'Matriz', turno: 'Matutino', estado: 'retardo', activo: true },
  { numero: '10241', nombre: 'Jorge Castillo Mena', puesto: 'Técnico de Mantenimiento', departamento: 'Mantenimiento', sucursal: 'Norte', turno: 'Vespertino', estado: 'presente', activo: true },
  { numero: '10242', nombre: 'Gabriela Romero Salas', puesto: 'Inspectora de Calidad', departamento: 'Calidad', sucursal: 'Sur', turno: 'Matutino', estado: 'ausente', activo: false },
  { numero: '10243', nombre: 'Fernando Núñez Pacheco', puesto: 'Chofer Repartidor', departamento: 'Logística', sucursal: 'Matriz', turno: 'Mixto', estado: 'presente', activo: true },
  { numero: '10244', nombre: 'Patricia Vargas Cortés', puesto: 'Recepcionista', departamento: 'Administración', sucursal: 'Norte', turno: 'Matutino', estado: 'presente', activo: true },
  { numero: '10245', nombre: 'Héctor Medina Ortiz', puesto: 'Operador de Montacargas', departamento: 'Almacén', sucursal: 'Sur', turno: 'Nocturno', estado: 'vacaciones', activo: true },
];

/* ── Checadas del día ── */
export interface Checada {
  numero: string;
  nombre: string;
  departamento: string;
  entrada: string;
  comidaSale: string;
  comidaEntra: string;
  salida: string;
  estado: AttendanceStatus;
  dispositivo: string;
}

export const CHECADAS_HOY: Checada[] = [
  { numero: '10231', nombre: 'Juan Pérez Ramírez', departamento: 'Producción Línea A', entrada: '06:58', comidaSale: '13:02', comidaEntra: '13:31', salida: '15:05', estado: 'presente', dispositivo: 'Reloj Entrada 1' },
  { numero: '10232', nombre: 'María González López', departamento: 'Recursos Humanos', entrada: '08:55', comidaSale: '14:00', comidaEntra: '14:58', salida: '18:03', estado: 'presente', dispositivo: 'App Móvil' },
  { numero: '10233', nombre: 'Carlos Ruiz Domínguez', departamento: 'Ingeniería', entrada: '09:18', comidaSale: '14:10', comidaEntra: '15:00', salida: '18:12', estado: 'retardo', dispositivo: 'Reloj Entrada 2' },
  { numero: '10235', nombre: 'Pedro Hernández Cruz', departamento: 'Almacén', entrada: '—', comidaSale: '—', comidaEntra: '—', salida: '—', estado: 'ausente', dispositivo: '—' },
  { numero: '10236', nombre: 'Lucía Sánchez Mora', departamento: 'Ventas', entrada: '07:50', comidaSale: '13:30', comidaEntra: '14:25', salida: '16:58', estado: 'presente', dispositivo: 'Reloj Entrada 1' },
  { numero: '10237', nombre: 'Mario Torres Vega', departamento: 'Tecnología', entrada: '10:02', comidaSale: '—', comidaEntra: '—', salida: '—', estado: 'permiso', dispositivo: 'App Móvil' },
  { numero: '10239', nombre: 'Roberto Aguilar Vega', departamento: 'Producción Línea B', entrada: '22:00', comidaSale: '02:00', comidaEntra: '02:30', salida: '06:05', estado: 'presente', dispositivo: 'Reloj Nocturno' },
  { numero: '10240', nombre: 'Verónica Flores Luna', departamento: 'Finanzas', entrada: '09:12', comidaSale: '14:05', comidaEntra: '15:01', salida: '18:00', estado: 'retardo', dispositivo: 'Reloj Entrada 2' },
  { numero: '10241', nombre: 'Jorge Castillo Mena', departamento: 'Mantenimiento', entrada: '14:00', comidaSale: '18:00', comidaEntra: '18:30', salida: '22:04', estado: 'presente', dispositivo: 'Reloj Entrada 1' },
  { numero: '10243', nombre: 'Fernando Núñez Pacheco', departamento: 'Logística', entrada: '07:05', comidaSale: '13:00', comidaEntra: '13:32', salida: '15:10', estado: 'presente', dispositivo: 'App Móvil' },
];

/* ── Usuarios del sistema ── */
export interface UsuarioSistema {
  usuario: string;
  nombre: string;
  email: string;
  rol: 'Administrador' | 'Supervisor' | 'Operador';
  empresas: number;
  ultimoAcceso: string;
  activo: boolean;
}

export const USUARIOS: UsuarioSistema[] = [
  { usuario: 'lmendoza', nombre: 'Laura Mendoza', email: 'laura.mendoza@grupoacme.mx', rol: 'Administrador', empresas: 4, ultimoAcceso: '15 Jun 2026, 08:14', activo: true },
  { usuario: 'jsalazar', nombre: 'Javier Salazar', email: 'javier.salazar@grupoacme.mx', rol: 'Supervisor', empresas: 2, ultimoAcceso: '14 Jun 2026, 19:42', activo: true },
  { usuario: 'rmontes', nombre: 'Rosa Montes', email: 'rosa.montes@grupoacme.mx', rol: 'Supervisor', empresas: 1, ultimoAcceso: '15 Jun 2026, 07:50', activo: true },
  { usuario: 'aescobar', nombre: 'Andrés Escobar', email: 'andres.escobar@grupoacme.mx', rol: 'Operador', empresas: 1, ultimoAcceso: '13 Jun 2026, 16:08', activo: true },
  { usuario: 'pcampos', nombre: 'Paola Campos', email: 'paola.campos@grupoacme.mx', rol: 'Operador', empresas: 1, ultimoAcceso: '10 Jun 2026, 11:23', activo: false },
  { usuario: 'dvelazquez', nombre: 'Diego Velázquez', email: 'diego.velazquez@grupoacme.mx', rol: 'Supervisor', empresas: 3, ultimoAcceso: '15 Jun 2026, 09:01', activo: true },
];

/* ── Turnos ── */
export interface Turno {
  clave: string;
  nombre: string;
  entrada: string;
  salida: string;
  comida: string;
  tolerancia: number;
  empleados: number;
  color: string;
}

export const TURNOS: Turno[] = [
  { clave: 'MAT', nombre: 'Matutino', entrada: '07:00', salida: '15:00', comida: '30 min', tolerancia: 10, empleados: 312, color: 'var(--color-success)' },
  { clave: 'VES', nombre: 'Vespertino', entrada: '15:00', salida: '23:00', comida: '30 min', tolerancia: 10, empleados: 188, color: 'var(--color-warning)' },
  { clave: 'NOC', nombre: 'Nocturno', entrada: '23:00', salida: '07:00', comida: '45 min', tolerancia: 15, empleados: 96, color: 'var(--color-brand-blue)' },
  { clave: 'MIX', nombre: 'Mixto Oficina', entrada: '09:00', salida: '18:00', comida: '60 min', tolerancia: 15, empleados: 146, color: 'var(--color-info)' },
];

/* ── Resumen de asistencia (reporte) ── */
export interface ResumenEmpleado {
  numero: string;
  nombre: string;
  departamento: string;
  diasLab: number;
  asistencias: number;
  faltas: number;
  retardos: number;
  horasExtra: number;
  porcentaje: number;
}

export const RESUMEN_ASISTENCIA: ResumenEmpleado[] = [
  { numero: '10231', nombre: 'Juan Pérez Ramírez', departamento: 'Producción Línea A', diasLab: 26, asistencias: 26, faltas: 0, retardos: 1, horasExtra: 6, porcentaje: 100 },
  { numero: '10232', nombre: 'María González López', departamento: 'Recursos Humanos', diasLab: 26, asistencias: 25, faltas: 1, retardos: 0, horasExtra: 2, porcentaje: 96 },
  { numero: '10233', nombre: 'Carlos Ruiz Domínguez', departamento: 'Ingeniería', diasLab: 26, asistencias: 24, faltas: 0, retardos: 5, horasExtra: 0, porcentaje: 92 },
  { numero: '10235', nombre: 'Pedro Hernández Cruz', departamento: 'Almacén', diasLab: 26, asistencias: 22, faltas: 4, retardos: 3, horasExtra: 0, porcentaje: 85 },
  { numero: '10236', nombre: 'Lucía Sánchez Mora', departamento: 'Ventas', diasLab: 26, asistencias: 26, faltas: 0, retardos: 0, horasExtra: 9, porcentaje: 100 },
  { numero: '10239', nombre: 'Roberto Aguilar Vega', departamento: 'Producción Línea B', diasLab: 26, asistencias: 25, faltas: 1, retardos: 2, horasExtra: 12, porcentaje: 96 },
  { numero: '10240', nombre: 'Verónica Flores Luna', departamento: 'Finanzas', diasLab: 26, asistencias: 23, faltas: 1, retardos: 4, horasExtra: 1, porcentaje: 88 },
  { numero: '10241', nombre: 'Jorge Castillo Mena', departamento: 'Mantenimiento', diasLab: 26, asistencias: 26, faltas: 0, retardos: 1, horasExtra: 8, porcentaje: 100 },
];
