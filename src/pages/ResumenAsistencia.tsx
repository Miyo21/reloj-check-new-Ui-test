import React from 'react';
import {
  PageHeader, Button, DataTable, LinearProgress, Chip,
  exportToCSV, type ColumnDef,
} from '@sitempro/ui';
import { FileDown, Printer, Filter, Users, CalendarRange, Building2 } from 'lucide-react';
import { RESUMEN_ASISTENCIA, type ResumenEmpleado } from '../data/mock';

export function ResumenAsistencia() {
  const columns = React.useMemo<ColumnDef<ResumenEmpleado, unknown>[]>(() => [
    { accessorKey: 'numero', header: 'No.', size: 80, cell: ({ getValue }) => <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{getValue() as string}</span> },
    { accessorKey: 'nombre', header: 'Empleado', size: 220 },
    { accessorKey: 'departamento', header: 'Departamento', size: 180, cell: ({ getValue }) => <Chip label={getValue() as string} size="sm" /> },
    { accessorKey: 'diasLab', header: 'Días lab.', size: 90, cell: ({ getValue }) => <span style={{ fontVariantNumeric: 'tabular-nums' }}>{getValue() as number}</span> },
    { accessorKey: 'asistencias', header: 'Asist.', size: 80, cell: ({ getValue }) => <span style={{ color: 'var(--color-success)', fontWeight: 600 }}>{getValue() as number}</span> },
    { accessorKey: 'faltas', header: 'Faltas', size: 80, cell: ({ getValue }) => { const v = getValue() as number; return <span style={{ color: v ? 'var(--color-danger)' : 'var(--fg3)', fontWeight: v ? 600 : 400 }}>{v}</span>; } },
    { accessorKey: 'retardos', header: 'Retardos', size: 90, cell: ({ getValue }) => { const v = getValue() as number; return <span style={{ color: v ? 'var(--color-warning)' : 'var(--fg3)', fontWeight: v ? 600 : 400 }}>{v}</span>; } },
    { accessorKey: 'horasExtra', header: 'H. Extra', size: 90, cell: ({ getValue }) => `${getValue()} h` },
    {
      accessorKey: 'porcentaje', header: '% Asistencia', size: 160,
      cell: ({ getValue }) => {
        const v = getValue() as number;
        return (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ flex: 1, minWidth: 70 }}><LinearProgress value={v} /></div>
            <span style={{ fontSize: 12, fontWeight: 600, width: 36, textAlign: 'right' }}>{v}%</span>
          </div>
        );
      },
    },
  ], []);

  return (
    <div className="rc-stack" style={{ gap: 20 }}>
      <PageHeader
        title="Resumen de Asistencia"
        subtitle="Periodo: 01 — 26 de junio de 2026"
        breadcrumbs={[{ label: 'Reportes' }, { label: 'Asistencia' }, { label: 'Resumen' }]}
        meta={[
          { icon: <Users size={14} />, label: `${RESUMEN_ASISTENCIA.length} empleados` },
          { icon: <CalendarRange size={14} />, label: 'Junio 2026' },
          { icon: <Building2 size={14} />, label: 'Sucursal Matriz' },
        ]}
        actions={
          <div className="rc-row">
            <Button variant="outlined" startIcon={<Filter size={16} />}>Filtros</Button>
            <Button variant="outlined" startIcon={<Printer size={16} />}>Imprimir</Button>
            <Button startIcon={<FileDown size={16} />} onClick={() => exportToCSV(RESUMEN_ASISTENCIA, 'resumen-asistencia.csv')}>Exportar PDF</Button>
          </div>
        }
      />
      <DataTable<ResumenEmpleado>
        columns={columns}
        data={RESUMEN_ASISTENCIA}
        manualPagination={false}
        manualSorting={false}
        pageSizeOptions={[10, 20]}
      />
    </div>
  );
}
