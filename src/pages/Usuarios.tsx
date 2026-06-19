import React from 'react';
import {
  PageHeader, Button, DataTable, Chip, AvatarRoot, IconButton, Tip,
  type ColumnDef, type ChipColor,
} from '@sitempro/ui';
import { UserPlus, KeyRound, Pencil } from 'lucide-react';
import { USUARIOS, type UsuarioSistema } from '../data/mock';

const rolColor: Record<UsuarioSistema['rol'], ChipColor> = {
  Administrador: 'primary',
  Supervisor: 'info',
  Operador: 'default',
};

export function Usuarios() {
  const columns = React.useMemo<ColumnDef<UsuarioSistema, unknown>[]>(() => [
    {
      accessorKey: 'nombre', header: 'Usuario', size: 240,
      cell: ({ row }) => (
        <div className="rc-row" style={{ flexWrap: 'nowrap', gap: 10 }}>
          <AvatarRoot name={row.original.nombre} size="sm" />
          <div style={{ lineHeight: 1.2 }}>
            <div style={{ fontWeight: 600, fontSize: 13 }}>{row.original.nombre}</div>
            <div style={{ fontSize: 11, color: 'var(--fg3)' }}>@{row.original.usuario}</div>
          </div>
        </div>
      ),
    },
    { accessorKey: 'email', header: 'Correo', size: 240 },
    { accessorKey: 'rol', header: 'Rol', size: 140, cell: ({ getValue }) => { const r = getValue() as UsuarioSistema['rol']; return <Chip label={r} color={rolColor[r]} size="sm" />; } },
    { accessorKey: 'empresas', header: 'Empresas', size: 100, cell: ({ getValue }) => `${getValue()} con acceso` },
    { accessorKey: 'ultimoAcceso', header: 'Último acceso', size: 180, cell: ({ getValue }) => <span style={{ fontSize: 12, color: 'var(--fg2)' }}>{getValue() as string}</span> },
    { accessorKey: 'activo', header: 'Estatus', size: 100, cell: ({ getValue }) => <Chip label={(getValue() as boolean) ? 'Activo' : 'Inactivo'} color={(getValue() as boolean) ? 'success' : 'default'} size="sm" /> },
    {
      id: 'acciones', header: '', size: 90,
      cell: () => (
        <div className="rc-row" style={{ gap: 4 }}>
          <Tip content="Restablecer contraseña"><IconButton variant="text" size="sm"><KeyRound size={15} /></IconButton></Tip>
          <Tip content="Editar"><IconButton variant="text" size="sm"><Pencil size={15} /></IconButton></Tip>
        </div>
      ),
    },
  ], []);

  return (
    <div className="rc-stack" style={{ gap: 20 }}>
      <PageHeader
        title="Usuarios"
        subtitle="Gestión de usuarios, roles y accesos por empresa"
        breadcrumbs={[{ label: 'Sistema' }, { label: 'Usuarios' }]}
        actions={<Button startIcon={<UserPlus size={16} />}>Nuevo usuario</Button>}
      />
      <DataTable<UsuarioSistema>
        columns={columns}
        data={USUARIOS}
        manualPagination={false}
        manualSorting={false}
        pageSizeOptions={[10, 20]}
      />
    </div>
  );
}
