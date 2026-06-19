/* Datasets ficticios (pero lógicos) para todas las secciones de la vista previa. */

export const SUCURSALES = ['Matriz', 'Norte', 'Sur'];
export const DEPARTAMENTOS = ['Producción Línea A', 'Producción Línea B', 'Logística', 'Almacén', 'Mantenimiento', 'Calidad', 'Recursos Humanos', 'Finanzas', 'Ventas', 'Tecnología', 'Marketing', 'Administración'];

/* Empleados base reutilizables (numero, nombre, depto, sucursal) */
export const EMP_POOL = [
  { numero: '10231', nombre: 'Juan Pérez Ramírez', departamento: 'Producción Línea A', sucursal: 'Matriz' },
  { numero: '10232', nombre: 'María González López', departamento: 'Recursos Humanos', sucursal: 'Matriz' },
  { numero: '10233', nombre: 'Carlos Ruiz Domínguez', departamento: 'Ingeniería', sucursal: 'Norte' },
  { numero: '10234', nombre: 'Ana López Hernández', departamento: 'Finanzas', sucursal: 'Matriz' },
  { numero: '10235', nombre: 'Pedro Hernández Cruz', departamento: 'Almacén', sucursal: 'Sur' },
  { numero: '10236', nombre: 'Lucía Sánchez Mora', departamento: 'Ventas', sucursal: 'Norte' },
  { numero: '10237', nombre: 'Mario Torres Vega', departamento: 'Tecnología', sucursal: 'Matriz' },
  { numero: '10238', nombre: 'Sofía Díaz Navarro', departamento: 'Marketing', sucursal: 'Matriz' },
  { numero: '10239', nombre: 'Roberto Aguilar Ríos', departamento: 'Producción Línea B', sucursal: 'Sur' },
  { numero: '10240', nombre: 'Verónica Flores Luna', departamento: 'Finanzas', sucursal: 'Matriz' },
  { numero: '10241', nombre: 'Jorge Castillo Mena', departamento: 'Mantenimiento', sucursal: 'Norte' },
  { numero: '10243', nombre: 'Fernando Núñez Pacheco', departamento: 'Logística', sucursal: 'Matriz' },
];

const e = (i: number) => EMP_POOL[i % EMP_POOL.length];

/* ── Sistema ── */
export const EMPRESAS_TBL = [
  { rfc: 'GAC120304AB1', razon: 'Grupo ACME S.A. de C.V.', tipo: 'Matriz', sucursal: 'Matriz', empleados: 412, estatus: 'Activa' },
  { rfc: 'ASN150607CD2', razon: 'ACME Sucursal Norte', tipo: 'Sucursal', sucursal: 'Norte', empleados: 188, estatus: 'Activa' },
  { rfc: 'ASS160708EF3', razon: 'ACME Sucursal Sur', tipo: 'Sucursal', sucursal: 'Sur', empleados: 142, estatus: 'Activa' },
  { rfc: 'MDB180910GH4', razon: 'Manufacturas del Bajío S.A.', tipo: 'Matriz', sucursal: 'Bajío', empleados: 96, estatus: 'Inactiva' },
];

/* ── Catálogos ── */
export const VACACIONES_GRALES = [
  { anios: 1, dias: 12, prima: '25%' }, { anios: 2, dias: 14, prima: '25%' },
  { anios: 3, dias: 16, prima: '25%' }, { anios: 4, dias: 18, prima: '25%' },
  { anios: 5, dias: 20, prima: '25%' }, { anios: '6-10', dias: 22, prima: '25%' },
  { anios: '11-15', dias: 24, prima: '30%' }, { anios: '16-20', dias: 26, prima: '30%' },
];

export const DIAS_FESTIVOS = [
  { fecha: '01 Ene 2026', descripcion: 'Año Nuevo', tipo: 'Oficial' },
  { fecha: '02 Feb 2026', descripcion: 'Día de la Constitución', tipo: 'Oficial' },
  { fecha: '16 Mar 2026', descripcion: 'Natalicio de Benito Juárez', tipo: 'Oficial' },
  { fecha: '01 May 2026', descripcion: 'Día del Trabajo', tipo: 'Oficial' },
  { fecha: '16 Sep 2026', descripcion: 'Independencia de México', tipo: 'Oficial' },
  { fecha: '17 Nov 2026', descripcion: 'Revolución Mexicana', tipo: 'Oficial' },
  { fecha: '12 Dic 2026', descripcion: 'Día de la empresa', tipo: 'Interno' },
  { fecha: '25 Dic 2026', descripcion: 'Navidad', tipo: 'Oficial' },
];

export const VACACIONES_EMP = EMP_POOL.slice(0, 10).map((emp, i) => ({
  ...emp, derecho: 14 + (i % 6) * 2, tomados: (i * 3) % 14, saldo: 0,
})).map((r) => ({ ...r, saldo: r.derecho - r.tomados }));

export const POLITICAS_VAC = [
  { clave: 'POL-01', nombre: 'Política General LFT', anticipacion: '15 días', maxConsecutivos: 'Sin límite', requiereAprobacion: 'Sí' },
  { clave: 'POL-02', nombre: 'Ejecutivos', anticipacion: '7 días', maxConsecutivos: '20 días', requiereAprobacion: 'Sí' },
  { clave: 'POL-03', nombre: 'Operativos por turno', anticipacion: '30 días', maxConsecutivos: '10 días', requiereAprobacion: 'Sí' },
];

export const NOMINAS_TBL = [
  { clave: 'SEM', nombre: 'Nómina Semanal Operativos', periodicidad: 'Semanal', empleados: 480, estatus: 'Activa' },
  { clave: 'QNA', nombre: 'Nómina Quincenal Administrativos', periodicidad: 'Quincenal', empleados: 220, estatus: 'Activa' },
  { clave: 'CAT', nombre: 'Nómina Catorcenal', periodicidad: 'Catorcenal', empleados: 42, estatus: 'Inactiva' },
];

export const PERIODOS_NORMAL = [
  { periodo: 'Sem 22/2026', inicio: '25 May', fin: '31 May', dias: 7, estatus: 'Cerrado' },
  { periodo: 'Sem 23/2026', inicio: '01 Jun', fin: '07 Jun', dias: 7, estatus: 'Cerrado' },
  { periodo: 'Sem 24/2026', inicio: '08 Jun', fin: '14 Jun', dias: 7, estatus: 'En proceso' },
  { periodo: 'Sem 25/2026', inicio: '15 Jun', fin: '21 Jun', dias: 7, estatus: 'Abierto' },
  { periodo: 'Sem 26/2026', inicio: '22 Jun', fin: '28 Jun', dias: 7, estatus: 'Abierto' },
];

export const EJERCICIOS = [
  { anio: 2024, periodos: 52, estatus: 'Cerrado' },
  { anio: 2025, periodos: 52, estatus: 'Cerrado' },
  { anio: 2026, periodos: 52, estatus: 'Activo' },
];

export const ROL_TURNOS = [
  { clave: 'R-2x2', nombre: 'Rotativo 2x2', patron: '2 días matutino · 2 días vespertino', empleados: 84 },
  { clave: 'R-4x3', nombre: '4 trabaja · 3 descansa', patron: '4 días nocturno · 3 descanso', empleados: 36 },
  { clave: 'R-FIJO', nombre: 'Fijo Matutino', patron: 'Lun-Vie matutino', empleados: 212 },
  { clave: 'R-FDS', nombre: 'Fin de Semana', patron: 'Sáb-Dom mixto', empleados: 24 },
];

export const RELOJ_OTRAS_SUC = EMP_POOL.slice(0, 6).map((emp, i) => ({
  ...emp, sucursalOrigen: emp.sucursal, relojAutorizado: SUCURSALES[(i + 1) % 3], vigencia: '31 Dic 2026',
}));

export const CHECAN_OTRO_RELOJ = EMP_POOL.slice(3, 9).map((emp) => ({
  ...emp, relojHabitual: 'Reloj Entrada 1', relojAlterno: 'Reloj Almacén', motivo: 'Cambio temporal de área',
}));

export const INCIDENCIAS_CAT = [
  { clave: 'FA', descripcion: 'Falta injustificada', tipo: 'Falta', afectaNomina: 'Sí', color: 'danger' },
  { clave: 'FJ', descripcion: 'Falta justificada', tipo: 'Falta', afectaNomina: 'No', color: 'warning' },
  { clave: 'RE', descripcion: 'Retardo', tipo: 'Retardo', afectaNomina: 'Sí', color: 'warning' },
  { clave: 'PC', descripcion: 'Permiso con goce', tipo: 'Permiso', afectaNomina: 'No', color: 'info' },
  { clave: 'PS', descripcion: 'Permiso sin goce', tipo: 'Permiso', afectaNomina: 'Sí', color: 'info' },
  { clave: 'VA', descripcion: 'Vacaciones', tipo: 'Descanso', afectaNomina: 'No', color: 'success' },
  { clave: 'IN', descripcion: 'Incapacidad IMSS', tipo: 'Incapacidad', afectaNomina: 'Sí', color: 'default' },
];

export const CONCEPTOS_NOMINA = [
  { clave: 'P001', concepto: 'Sueldo', tipo: 'Percepción', sat: '001', gravado: 'Sí' },
  { clave: 'P020', concepto: 'Tiempo extra', tipo: 'Percepción', sat: '019', gravado: 'Parcial' },
  { clave: 'P030', concepto: 'Prima dominical', tipo: 'Percepción', sat: '020', gravado: 'Parcial' },
  { clave: 'P040', concepto: 'Bono de puntualidad', tipo: 'Percepción', sat: '038', gravado: 'Sí' },
  { clave: 'D001', concepto: 'ISR', tipo: 'Deducción', sat: '002', gravado: '—' },
  { clave: 'D002', concepto: 'IMSS', tipo: 'Deducción', sat: '001', gravado: '—' },
  { clave: 'D010', concepto: 'Préstamo INFONACOT', tipo: 'Deducción', sat: '004', gravado: '—' },
];

/* ── Clasificación ── */
export const PUESTOS = [
  { clave: 'OP', puesto: 'Operador de Producción', departamento: 'Producción Línea A', empleados: 142 },
  { clave: 'SUP', puesto: 'Supervisor de Turno', departamento: 'Producción Línea B', empleados: 18 },
  { clave: 'ALM', puesto: 'Almacenista', departamento: 'Almacén', empleados: 36 },
  { clave: 'CHO', puesto: 'Chofer Repartidor', departamento: 'Logística', empleados: 28 },
  { clave: 'CON', puesto: 'Contador', departamento: 'Finanzas', empleados: 6 },
  { clave: 'DEV', puesto: 'Desarrollador', departamento: 'Tecnología', empleados: 9 },
  { clave: 'VEN', puesto: 'Ejecutivo de Ventas', departamento: 'Ventas', empleados: 22 },
];

export const DEPTOS_TBL = [
  { clave: 'PRA', departamento: 'Producción Línea A', centro: 'CC-PROD', responsable: 'Roberto Aguilar', empleados: 142 },
  { clave: 'PRB', departamento: 'Producción Línea B', centro: 'CC-PROD', responsable: 'Sergio Lara', empleados: 96 },
  { clave: 'LOG', departamento: 'Logística', centro: 'CC-OPER', responsable: 'Fernando Núñez', empleados: 28 },
  { clave: 'ALM', departamento: 'Almacén', centro: 'CC-OPER', responsable: 'Pedro Hernández', empleados: 36 },
  { clave: 'FIN', departamento: 'Finanzas', centro: 'CC-ADMON', responsable: 'Ana López', empleados: 12 },
  { clave: 'TEC', departamento: 'Tecnología', centro: 'CC-ADMON', responsable: 'Mario Torres', empleados: 9 },
];

export const CENTROS_COSTO = [
  { clave: 'CC-PROD', nombre: 'Producción', responsable: 'Dir. de Operaciones', presupuesto: '$ 4,200,000' },
  { clave: 'CC-OPER', nombre: 'Operaciones y Logística', responsable: 'Gerencia Operativa', presupuesto: '$ 1,850,000' },
  { clave: 'CC-ADMON', nombre: 'Administración', responsable: 'Dir. Administrativo', presupuesto: '$ 2,100,000' },
  { clave: 'CC-COM', nombre: 'Comercial', responsable: 'Dir. Comercial', presupuesto: '$ 1,300,000' },
];

export const AREAS = [
  { clave: 'A-MAN', area: 'Manufactura', departamentos: 4, empleados: 238 },
  { clave: 'A-CAD', area: 'Cadena de Suministro', departamentos: 2, empleados: 64 },
  { clave: 'A-ADM', area: 'Administrativa', departamentos: 3, empleados: 39 },
  { clave: 'A-COM', area: 'Comercial', departamentos: 2, empleados: 44 },
];

/* ── Reloj Checador ── */
export const DISPOSITIVOS = [
  { nombre: 'Reloj Entrada 1', modelo: 'ZKTeco K40', ip: '192.168.1.21', sucursal: 'Matriz', estado: 'En línea', ultima: 'hace 2 min' },
  { nombre: 'Reloj Entrada 2', modelo: 'ZKTeco K40', ip: '192.168.1.22', sucursal: 'Matriz', estado: 'En línea', ultima: 'hace 1 min' },
  { nombre: 'Reloj Almacén', modelo: 'Anviz FacePass', ip: '192.168.1.23', sucursal: 'Sur', estado: 'En línea', ultima: 'hace 5 min' },
  { nombre: 'Reloj Nocturno', modelo: 'ZKTeco MB360', ip: '192.168.2.10', sucursal: 'Norte', estado: 'Fuera de línea', ultima: 'hace 3 h' },
  { nombre: 'App Móvil (GPS)', modelo: 'PWA', ip: '—', sucursal: 'Todas', estado: 'En línea', ultima: 'hace 30 s' },
];

export const HISTORIAL = EMP_POOL.slice(0, 10).map((emp, i) => ({
  ...emp, fecha: '15 Jun 2026', hora: ['06:58', '08:55', '09:18', '07:50', '10:02', '13:30', '14:25', '15:05', '18:00', '22:00'][i],
  evento: i % 3 === 0 ? 'Entrada' : i % 3 === 1 ? 'Salida a comida' : 'Salida', dispositivo: i % 4 === 3 ? 'App Móvil' : 'Reloj Entrada 1',
}));

/* ── Empleados ── */
export const EXPORTA_EMP = EMP_POOL.map((emp) => ({ ...emp, puesto: 'Operativo', ingreso: '12 Mar 2023', nss: '12-34-5678-9' }));

/* ── Diarios ── */
export const MEMORANDUMS = EMP_POOL.slice(0, 7).map((emp, i) => ({
  folio: `MEMO-${2026000 + i + 1}`, ...emp, tipo: ['Llamada de atención', 'Acta administrativa', 'Reconocimiento', 'Aviso'][i % 4],
  fecha: `${10 + i} Jun 2026`, estatus: ['Firmado', 'Pendiente', 'Firmado', 'Notificado'][i % 4],
}));

export const TE_GLOBAL = DEPARTAMENTOS.slice(0, 6).map((dep, i) => ({
  departamento: dep, fecha: '14 Jun 2026', autorizadas: [40, 24, 18, 12, 30, 8][i], aplicadas: [38, 22, 18, 10, 27, 8][i], responsable: 'Supervisor',
}));

export const TE_TRABAJADOR = EMP_POOL.slice(0, 8).map((emp, i) => ({
  ...emp, fecha: `${12 + (i % 3)} Jun 2026`, horas: [2, 3, 1.5, 4, 2, 3.5, 1, 2.5][i], tipo: i % 2 ? 'Doble' : 'Triple', estatus: i % 3 ? 'Autorizado' : 'Pendiente',
}));

export const ASIGNACION_ROL = EMP_POOL.slice(0, 8).map((emp, i) => ({
  ...emp, rol: ['Rotativo 2x2', 'Fijo Matutino', '4x3', 'Fin de Semana'][i % 4], turnoHoy: ['Matutino', 'Vespertino', 'Nocturno'][i % 3], vigencia: '01 Jun — 30 Jun',
}));

export const CORRIGE_TURNO = EMP_POOL.slice(0, 6).map((emp, i) => ({
  ...emp, fecha: `${13 + i} Jun 2026`, turnoActual: ['Matutino', 'Vespertino'][i % 2], turnoNuevo: ['Vespertino', 'Nocturno'][i % 2], motivo: 'Cambio operativo',
}));

export const SALDO_VAC = VACACIONES_EMP;

export const SOLICITUDES_VAC = EMP_POOL.slice(0, 7).map((emp, i) => ({
  folio: `SOL-${500 + i}`, ...emp, periodo: ['07-11 Jul', '14-18 Jul', '21-25 Jul', '01-05 Ago', '11-15 Ago', '18-22 Ago', '25-29 Ago'][i],
  dias: 5, estatus: ['Pendiente', 'Aprobada', 'Pendiente', 'Rechazada', 'Aprobada', 'Pendiente', 'Aprobada'][i],
}));

/* ── Reportes ── */
const estadoCiclo = ['presente', 'presente', 'retardo', 'ausente', 'presente', 'permiso'] as const;
export const ASIST_POR_DIA = EMP_POOL.map((emp, i) => ({
  ...emp, entrada: ['06:58', '08:55', '09:18', '—', '07:50', '10:02', '07:05', '08:01', '22:00', '09:12', '14:00', '07:05'][i] ?? '07:00',
  salida: ['15:05', '18:03', '18:12', '—', '16:58', '—', '15:10', '17:00', '06:05', '18:00', '22:04', '15:10'][i] ?? '15:00',
  estado: estadoCiclo[i % estadoCiclo.length], minRetardo: i % 3 === 2 ? 18 : 0,
}));

export const ASIST_RANGO = EMP_POOL.slice(0, 10).map((emp) => ({
  ...emp, dias: 26, asistencias: 24 + (Number(emp.numero) % 3), faltas: Number(emp.numero) % 3, retardos: Number(emp.numero) % 4,
}));

export const ASIST_EMPLEADO = [
  { fecha: '08 Jun', dia: 'Lun', entrada: '06:58', salida: '15:03', estado: 'presente', incidencia: '—' },
  { fecha: '09 Jun', dia: 'Mar', entrada: '07:12', salida: '15:05', estado: 'retardo', incidencia: 'RE' },
  { fecha: '10 Jun', dia: 'Mié', entrada: '06:55', salida: '15:00', estado: 'presente', incidencia: '—' },
  { fecha: '11 Jun', dia: 'Jue', entrada: '—', salida: '—', estado: 'ausente', incidencia: 'FA' },
  { fecha: '12 Jun', dia: 'Vie', entrada: '06:59', salida: '17:30', estado: 'presente', incidencia: 'TE 2h' },
  { fecha: '13 Jun', dia: 'Sáb', entrada: '07:00', salida: '13:00', estado: 'presente', incidencia: '—' },
];

export const TEMPERATURA = EMP_POOL.slice(0, 8).map((emp, i) => ({
  ...emp, fecha: '15 Jun 2026', hora: ['06:58', '07:02', '07:10', '07:15', '07:20', '07:25', '07:31', '07:40'][i],
  temperatura: [36.4, 36.6, 36.8, 37.1, 36.5, 36.7, 36.9, 36.5][i], cubreboca: i % 5 !== 3, acceso: i % 5 !== 3 ? 'Permitido' : 'Denegado',
}));

export const POR_SUCURSAL_RELOJ = SUCURSALES.map((s, i) => ({
  sucursal: s, dispositivos: [3, 2, 1][i], checadas: [842, 318, 124][i], empleados: [412, 188, 142][i], ultima: 'hace 2 min',
}));

export const POR_INCIDENCIA = INCIDENCIAS_CAT.map((inc, i) => ({
  clave: inc.clave, incidencia: inc.descripcion, total: [12, 8, 27, 5, 3, 18, 6][i], empleados: [11, 7, 22, 5, 3, 14, 6][i],
}));

export const RETARDOS = EMP_POOL.slice(0, 8).map((emp, i) => ({
  ...emp, fecha: `${10 + (i % 5)} Jun 2026`, entrada: ['07:12', '09:18', '08:05', '07:20', '14:15', '09:12', '07:35', '08:22'][i], minutos: [12, 18, 5, 20, 15, 12, 35, 22][i],
}));

export const SIN_REGISTRO = EMP_POOL.slice(2, 8).map((emp) => ({
  ...emp, fecha: '15 Jun 2026', turno: 'Matutino', esperada: '07:00', observacion: 'Sin checada registrada',
}));

export const VAC_REPORTE = VACACIONES_EMP.map((r) => ({ ...r, periodo: '2026', proximas: '14-18 Jul' }));

export const ALTAS_BAJAS = [
  { numero: '10301', nombre: 'Daniela Reyes Soto', tipo: 'Alta', fecha: '01 Jun 2026', departamento: 'Ventas', motivo: 'Nueva contratación' },
  { numero: '10302', nombre: 'Luis Ángel Mora', tipo: 'Alta', fecha: '05 Jun 2026', departamento: 'Producción Línea A', motivo: 'Nueva contratación' },
  { numero: '10242', nombre: 'Gabriela Romero Salas', tipo: 'Baja', fecha: '10 Jun 2026', departamento: 'Calidad', motivo: 'Renuncia voluntaria' },
  { numero: '10198', nombre: 'Óscar Téllez Vidal', tipo: 'Baja', fecha: '12 Jun 2026', departamento: 'Almacén', motivo: 'Fin de contrato' },
  { numero: '10303', nombre: 'Brenda Cano Ruiz', tipo: 'Alta', fecha: '14 Jun 2026', departamento: 'Finanzas', motivo: 'Nueva contratación' },
];

export const TRES_FALTAS = EMP_POOL.slice(0, 4).map((emp, i) => ({
  ...emp, dia1: `${9 + i} Jun`, dia2: `${10 + i} Jun`, dia3: `${11 + i} Jun`, accion: 'Acta administrativa',
}));

export const APP_MOVIL = EMP_POOL.slice(0, 9).map((emp, i) => ({
  ...emp, dispositivo: ['Android 14', 'iOS 18', 'Android 13'][i % 3], version: '2.4.1', ultimaSync: 'hace 12 min', gps: i % 4 !== 2 ? 'Activo' : 'Inactivo',
}));

/* ── Nómina ── */
export const VERIFICA_FOLIOS = EMP_POOL.slice(0, 8).map((emp, i) => ({
  folio: `${78400 + i}`, ...emp, periodo: 'Sem 24/2026', percepciones: 3200 + i * 120, deducciones: 480 + i * 30, estatus: i % 4 === 1 ? 'Con error' : 'OK',
}));

export const CONSULTA_LOTES = [
  { lote: 'LOT-2026-024', periodo: 'Sem 24/2026', nomina: 'Semanal Operativos', empleados: 480, total: '$ 1,842,300', estatus: 'Procesado' },
  { lote: 'LOT-2026-023', periodo: 'Sem 23/2026', nomina: 'Semanal Operativos', empleados: 478, total: '$ 1,820,100', estatus: 'Procesado' },
  { lote: 'LOT-2026-Q12', periodo: 'Qna 12/2026', nomina: 'Quincenal Admin', empleados: 220, total: '$ 2,140,500', estatus: 'Timbrado' },
  { lote: 'LOT-2026-025', periodo: 'Sem 25/2026', nomina: 'Semanal Operativos', empleados: 482, total: '$ 1,851,900', estatus: 'En proceso' },
];

export const RECEPCION_FOLIOS = EMP_POOL.slice(0, 6).map((emp, i) => ({
  folio: `${78400 + i}`, ...emp, recibido: '15 Jun 09:1' + i, origen: 'Reloj Entrada 1', estatus: 'Recibido',
}));

export const NOMINA_TE = TE_TRABAJADOR.map((r) => ({ numero: r.numero, nombre: r.nombre, departamento: r.departamento, horas: r.horas, importe: `$ ${(r.horas * 95).toFixed(2)}`, periodo: 'Sem 24/2026' }));

export const PRENOMINA = EMP_POOL.slice(0, 10).map((emp, i) => {
  const perc = 3200 + i * 145;
  const ded = 520 + i * 36;
  return { ...emp, dias: 7, percepciones: perc, deducciones: ded, neto: perc - ded };
});

/* ── Comedor ── */
export const BOLETOS_DIA = DEPARTAMENTOS.slice(0, 7).map((dep, i) => ({
  departamento: dep, fecha: '15 Jun 2026', desayuno: [42, 18, 12, 30, 8, 6, 22][i], comida: [120, 64, 36, 88, 24, 18, 44][i], cena: [12, 8, 4, 0, 6, 0, 0][i],
}));

export const BOLETOS_RANGO = ['08-14 Jun', '01-07 Jun', '25-31 May'].map((rango, i) => ({
  rango, desayunos: [820, 798, 765][i], comidas: [2140, 2080, 1990][i], cenas: [180, 165, 150][i], total: [3140, 3043, 2905][i],
}));

export const EMP_COMEDOR = EMP_POOL.slice(0, 8).map((emp, i) => ({
  ...emp, plan: i % 2 ? 'Subsidiado' : 'Completo', boletosMes: 20 + (i % 5), saldo: `$ ${(i * 45).toFixed(2)}`,
}));

/* ── Mensual ── */
export const SUA = [
  { concepto: 'Cuotas IMSS (Patrón)', trabajadores: 742, importe: '$ 1,284,500.00' },
  { concepto: 'Cuotas IMSS (Obrero)', trabajadores: 742, importe: '$ 312,400.00' },
  { concepto: 'Retiro (RCV)', trabajadores: 742, importe: '$ 198,700.00' },
  { concepto: 'INFONAVIT', trabajadores: 318, importe: '$ 442,100.00' },
  { concepto: 'Cesantía y Vejez', trabajadores: 742, importe: '$ 524,900.00' },
];
