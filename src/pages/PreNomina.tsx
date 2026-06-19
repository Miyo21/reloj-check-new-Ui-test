import React from 'react';
import {
  PageHeader, Button, StatCard, DataTable, exportToCSV, type ColumnDef,
} from '@sitempro/ui';
import { Calculator, FileDown, Wallet, TrendingDown, Coins, Users } from 'lucide-react';
import { PRENOMINA } from '../data/datasets';

const m = (v: number) => `$ ${v.toLocaleString('es-MX', { minimumFractionDigits: 2 })}`;
const right = (v: any) => <div style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{v}</div>;

export function PreNomina() {
  const totPerc = PRENOMINA.reduce((a, r) => a + r.percepciones, 0);
  const totDed = PRENOMINA.reduce((a, r) => a + r.deducciones, 0);
  const totNeto = totPerc - totDed;

  const columns = React.useMemo<ColumnDef<typeof PRENOMINA[number], unknown>[]>(() => [
    { accessorKey: 'numero', header: 'No.', size: 80, cell: ({ getValue }) => <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{getValue() as string}</span> },
    { accessorKey: 'nombre', header: 'Empleado', size: 220 },
    { accessorKey: 'departamento', header: 'Departamento', size: 180 },
    { accessorKey: 'dias', header: () => right('Días'), size: 80, cell: ({ getValue }) => right(getValue() as number) },
    { accessorKey: 'percepciones', header: () => right('Percepciones'), size: 140, cell: ({ getValue }) => right(<span style={{ color: 'var(--color-success)' }}>{m(getValue() as number)}</span>) },
    { accessorKey: 'deducciones', header: () => right('Deducciones'), size: 140, cell: ({ getValue }) => right(<span style={{ color: 'var(--color-danger)' }}>{m(getValue() as number)}</span>) },
    { accessorKey: 'neto', header: () => right('Neto'), size: 140, cell: ({ getValue }) => right(<strong>{m(getValue() as number)}</strong>) },
  ], []);

  return (
    <div className="rc-stack" style={{ gap: 20 }}>
      <PageHeader
        title="PreNómina"
        subtitle="Cálculo previo · Semana 24/2026 (08 — 14 de junio)"
        breadcrumbs={[{ label: 'Nómina' }, { label: 'PreNómina' }]}
        actions={
          <div className="rc-row">
            <Button variant="outlined" startIcon={<Calculator size={16} />}>Recalcular</Button>
            <Button startIcon={<FileDown size={16} />} onClick={() => exportToCSV(PRENOMINA, 'prenomina.csv')}>Exportar</Button>
          </div>
        }
      />

      <div className="rc-grid-4">
        <StatCard label="Empleados" value={PRENOMINA.length} icon={<Users size={20} />} color="primary" />
        <StatCard label="Percepciones" value={m(totPerc)} icon={<Wallet size={20} />} color="success" />
        <StatCard label="Deducciones" value={m(totDed)} icon={<TrendingDown size={20} />} color="danger" />
        <StatCard label="Neto a pagar" value={m(totNeto)} icon={<Coins size={20} />} color="primary" />
      </div>

      <DataTable
        columns={columns}
        data={PRENOMINA}
        manualPagination={false}
        manualSorting={false}
        pageSizeOptions={[10, 20]}
      />
    </div>
  );
}
