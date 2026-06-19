import React from 'react';
import {
  PageHeader, Button, DataTable, Chip, StatusPill, IconButton, Tip,
  exportToCSV, type ColumnDef,
} from '@sitempro/ui';
import { UserPlus, Download, Pencil, Eye } from 'lucide-react';
import { EMPLEADOS, type Empleado } from '../data/mock';

export function Empleados() {
  const columns = React.useMemo<ColumnDef<Empleado, unknown>[]>(() => [
    { accessorKey: 'numero', header: 'No.', size: 80, cell: ({ getValue }) => <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{getValue() as string}</span> },
    { accessorKey: 'nombre', header: 'Empleado', size: 220 },
    { accessorKey: 'puesto', header: 'Puesto', size: 200 },
    { accessorKey: 'departamento', header: 'Departamento', size: 180, cell: ({ getValue }) => <Chip label={getValue() as string} size="sm" /> },
    { accessorKey: 'sucursal', header: 'Sucursal', size: 110 },
    { accessorKey: 'turno', header: 'Turno', size: 120 },
    { accessorKey: 'estado', header: 'Hoy', size: 120, cell: ({ getValue }) => <StatusPill status={getValue() as Empleado['estado']} size="sm" /> },
    {
      accessorKey: 'activo', header: 'Estatus', size: 100,
      cell: ({ getValue }) => <Chip label={(getValue() as boolean) ? 'Activo' : 'Baja'} color={(getValue() as boolean) ? 'success' : 'default'} size="sm" />,
    },
    {
      id: 'acciones', header: '', size: 90,
      cell: () => (
        <div className="rc-row" style={{ gap: 4 }}>
          <Tip content="Ver"><IconButton variant="text" size="sm"><Eye size={15} /></IconButton></Tip>
          <Tip content="Editar"><IconButton variant="text" size="sm"><Pencil size={15} /></IconButton></Tip>
        </div>
      ),
    },
  ], []);

  return (
    <div className="rc-stack" style={{ gap: 20 }}>
      <PageHeader
        title="Mantenimiento de Empleados"
        subtitle="Alta, baja y edición del catálogo de empleados"
        breadcrumbs={[{ label: 'Empleados' }, { label: 'Mantenimiento' }]}
        actions={
          <div className="rc-row">
            <Button variant="outlined" startIcon={<Download size={16} />} onClick={() => exportToCSV(EMPLEADOS, 'empleados.csv')}>Exportar</Button>
            <Button startIcon={<UserPlus size={16} />}>Nuevo empleado</Button>
          </div>
        }
      />
      <DataTable<Empleado>
        columns={columns}
        data={EMPLEADOS}
        manualPagination={false}
        manualSorting={false}
        pageSizeOptions={[10, 20, 50]}
      />
    </div>
  );
}
