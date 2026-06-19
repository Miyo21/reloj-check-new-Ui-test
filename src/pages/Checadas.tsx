import React from 'react';
import {
  PageHeader, Button, DataTable, Chip, StatusPill, StatCard,
  exportToCSV, type ColumnDef,
} from '@sitempro/ui';
import { Download, RefreshCw, CheckCircle2, Clock3, XCircle } from 'lucide-react';
import { CHECADAS_HOY, type Checada } from '../data/mock';

const mono = (v: string) => <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>{v}</span>;

export function Checadas() {
  const presentes = CHECADAS_HOY.filter((c) => c.estado === 'presente').length;
  const retardos = CHECADAS_HOY.filter((c) => c.estado === 'retardo').length;
  const ausentes = CHECADAS_HOY.filter((c) => c.estado === 'ausente').length;

  const columns = React.useMemo<ColumnDef<Checada, unknown>[]>(() => [
    { accessorKey: 'numero', header: 'No.', size: 80, cell: ({ getValue }) => mono(getValue() as string) },
    { accessorKey: 'nombre', header: 'Empleado', size: 220 },
    { accessorKey: 'departamento', header: 'Departamento', size: 180, cell: ({ getValue }) => <Chip label={getValue() as string} size="sm" /> },
    { accessorKey: 'entrada', header: 'Entrada', size: 90, cell: ({ getValue }) => mono(getValue() as string) },
    { accessorKey: 'comidaSale', header: 'Sale com.', size: 90, cell: ({ getValue }) => mono(getValue() as string) },
    { accessorKey: 'comidaEntra', header: 'Entra com.', size: 90, cell: ({ getValue }) => mono(getValue() as string) },
    { accessorKey: 'salida', header: 'Salida', size: 90, cell: ({ getValue }) => mono(getValue() as string) },
    { accessorKey: 'dispositivo', header: 'Origen', size: 140, cell: ({ getValue }) => <Chip label={getValue() as string} size="sm" variant="outlined" /> },
    { accessorKey: 'estado', header: 'Estado', size: 120, cell: ({ getValue }) => <StatusPill status={getValue() as Checada['estado']} size="sm" /> },
  ], []);

  return (
    <div className="rc-stack" style={{ gap: 20 }}>
      <PageHeader
        title="Checadas del Día"
        subtitle="Domingo, 15 de junio de 2026 · Grupo ACME — Matriz"
        breadcrumbs={[{ label: 'Reloj Checador' }, { label: 'Checadas del Día' }]}
        actions={
          <div className="rc-row">
            <Button variant="outlined" startIcon={<RefreshCw size={16} />}>Actualizar</Button>
            <Button variant="outlined" startIcon={<Download size={16} />} onClick={() => exportToCSV(CHECADAS_HOY, 'checadas-hoy.csv')}>Exportar</Button>
          </div>
        }
      />

      <div className="rc-grid-3">
        <StatCard label="Presentes" value={presentes} icon={<CheckCircle2 size={20} />} color="success" />
        <StatCard label="Con retardo" value={retardos} icon={<Clock3 size={20} />} color="warning" />
        <StatCard label="Ausentes" value={ausentes} icon={<XCircle size={20} />} color="danger" />
      </div>

      <DataTable<Checada>
        columns={columns}
        data={CHECADAS_HOY}
        manualPagination={false}
        manualSorting={false}
        pageSizeOptions={[10, 25, 50]}
      />
    </div>
  );
}
