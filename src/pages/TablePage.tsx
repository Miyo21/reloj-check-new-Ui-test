import React from 'react';
import {
  PageHeader, Button, DataTable, StatCard, TextField,
  exportToCSV, type ColumnDef, type StatCardColor, type PageHeaderMeta,
} from '@sitempro/ui';
import { Search, Download, Plus, Filter, Printer, FileDown } from 'lucide-react';

export interface SimpleCol<T = any> {
  key: string;
  header: string;
  width?: number;
  align?: 'left' | 'right' | 'center';
  mono?: boolean;
  render?: (value: any, row: T) => React.ReactNode;
}

export interface StatSpec {
  label: string;
  value: React.ReactNode;
  color?: StatCardColor;
  icon?: React.ReactNode;
}

export interface TableConfig<T = any> {
  title: string;
  subtitle?: string;
  breadcrumbs: { label: React.ReactNode }[];
  meta?: PageHeaderMeta[];
  stats?: StatSpec[];
  data: T[];
  columns: SimpleCol<T>[];
  /** Conjunto de acciones del encabezado. */
  actions?: 'crud' | 'report' | 'export' | 'none';
  newLabel?: string;
  /** Claves por las que filtra el buscador. Por defecto, todas las de string. */
  searchKeys?: string[];
  /** Texto del placeholder del buscador. */
  searchPlaceholder?: string;
}

function headerActions(cfg: TableConfig) {
  switch (cfg.actions ?? 'crud') {
    case 'report':
      return (
        <div className="rc-row">
          <Button variant="outlined" startIcon={<Filter size={16} />}>Filtros</Button>
          <Button variant="outlined" startIcon={<Printer size={16} />}>Imprimir</Button>
          <Button startIcon={<FileDown size={16} />} onClick={() => exportToCSV(cfg.data, `${cfg.title}.csv`)}>Exportar PDF</Button>
        </div>
      );
    case 'export':
      return <Button startIcon={<Download size={16} />} onClick={() => exportToCSV(cfg.data, `${cfg.title}.csv`)}>Exportar</Button>;
    case 'none':
      return null;
    default:
      return (
        <div className="rc-row">
          <Button variant="outlined" startIcon={<Download size={16} />} onClick={() => exportToCSV(cfg.data, `${cfg.title}.csv`)}>Exportar</Button>
          <Button startIcon={<Plus size={16} />}>Nuevo{cfg.newLabel ? ` ${cfg.newLabel}` : ''}</Button>
        </div>
      );
  }
}

export function TablePage({ config }: { config: TableConfig }) {
  const [query, setQuery] = React.useState('');

  const columns = React.useMemo<ColumnDef<any, unknown>[]>(
    () =>
      config.columns.map((c) => ({
        id: c.key,
        accessorFn: (row: any) => row[c.key],
        header: c.align && c.align !== 'left' ? () => <div style={{ textAlign: c.align }}>{c.header}</div> : c.header,
        size: c.width,
        cell: ({ getValue, row }: any) => {
          const v = getValue();
          const content = c.render
            ? c.render(v, row.original)
            : c.mono
            ? <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{String(v ?? '')}</span>
            : (v as React.ReactNode);
          return c.align && c.align !== 'left' ? <div style={{ textAlign: c.align }}>{content}</div> : content;
        },
      })),
    [config],
  );

  const data = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return config.data;
    const keys = config.searchKeys ?? config.columns.map((c) => c.key);
    return config.data.filter((row) => keys.some((k) => String((row as any)[k] ?? '').toLowerCase().includes(q)));
  }, [query, config]);

  return (
    <div className="rc-stack" style={{ gap: 20 }}>
      <PageHeader
        title={config.title}
        subtitle={config.subtitle}
        breadcrumbs={config.breadcrumbs}
        meta={config.meta}
        actions={headerActions(config)}
      />

      {config.stats && config.stats.length > 0 && (
        <div className={config.stats.length === 4 ? 'rc-grid-4' : config.stats.length === 2 ? 'rc-grid-2' : 'rc-grid-3'}>
          {config.stats.map((s, i) => (
            <StatCard key={i} label={s.label} value={s.value} color={s.color} icon={s.icon} />
          ))}
        </div>
      )}

      <DataTable
        columns={columns}
        data={data}
        manualPagination={false}
        manualSorting={false}
        pageSizeOptions={[10, 20, 50]}
        toolbar={() => (
          <div style={{ padding: 12, borderBottom: '1px solid var(--border)' }}>
            <div style={{ maxWidth: 320 }}>
              <TextField
                placeholder={config.searchPlaceholder ?? 'Buscar…'}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                startAdornment={<Search size={15} />}
                fullWidth
                size="sm"
              />
            </div>
          </div>
        )}
      />
    </div>
  );
}
