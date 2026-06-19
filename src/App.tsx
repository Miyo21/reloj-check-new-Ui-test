import React from 'react';
import { ThemeProvider, ToastProvider } from '@sitempro/ui';
import { Shell } from './components/Shell';
import { FLAT_NAV } from './nav';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Empleados } from './pages/Empleados';
import { Checadas } from './pages/Checadas';
import { Usuarios } from './pages/Usuarios';
import { ResumenAsistencia } from './pages/ResumenAsistencia';
import { Turnos } from './pages/Turnos';
import { Asistente } from './pages/Asistente';
import { Parametros } from './pages/Parametros';
import { PreNomina } from './pages/PreNomina';
import { CierraPeriodo } from './pages/CierraPeriodo';
import { ImportPage, type ImportConfig } from './pages/ImportPage';
import { TablePage } from './pages/TablePage';
import { TABLE_CONFIGS } from './pages/tableConfigs';
import { Placeholder } from './pages/Placeholder';
import { EXPORTA_EMP, DEPTOS_TBL } from './data/datasets';

/* Páginas con componente dedicado. */
const COMPONENTS: Record<string, React.ComponentType> = {
  '/': Dashboard,
  '/asistente': Asistente,
  '/sistema/parametros': Parametros,
  '/sistema/usuarios': Usuarios,
  '/empleados/mantenimiento': Empleados,
  '/checador/checadas': Checadas,
  '/reportes/asistencia/resumen-de-asistencia': ResumenAsistencia,
  '/catalogos/turnos': Turnos,
  '/nomina/prenomina': PreNomina,
  '/nomina/cierra-periodo': CierraPeriodo,
};

/* Páginas de importación (asistente de pasos). */
const IMPORTS: Record<string, ImportConfig> = {
  '/importacion/importa-empleados': {
    title: 'Importa Empleados',
    subtitle: 'Carga masiva del catálogo de empleados desde Excel/CSV',
    breadcrumbs: [{ label: 'Importación' }, { label: 'Importa Empleados' }],
    plantilla: 'No., Nombre, Puesto, Departamento, Sucursal, Ingreso, NSS',
    preview: {
      title: 'Vista previa de empleados',
      breadcrumbs: [],
      data: EXPORTA_EMP,
      columns: [
        { key: 'numero', header: 'No.', mono: true, width: 80 },
        { key: 'nombre', header: 'Empleado', width: 220 },
        { key: 'puesto', header: 'Puesto', width: 150 },
        { key: 'departamento', header: 'Departamento', width: 180 },
        { key: 'sucursal', header: 'Sucursal', width: 100 },
        { key: 'nss', header: 'NSS', mono: true, width: 130 },
      ],
    },
  },
  '/importacion/actualiza-intercias-deptos-puestos': {
    title: 'Actualiza InterCías / Deptos / Puestos',
    subtitle: 'Sincroniza departamentos y puestos entre empresas',
    breadcrumbs: [{ label: 'Importación' }, { label: 'Actualiza InterCías / Deptos / Puestos' }],
    plantilla: 'Clave, Departamento, Centro de costos, Responsable',
    preview: {
      title: 'Vista previa de departamentos',
      breadcrumbs: [],
      data: DEPTOS_TBL,
      columns: [
        { key: 'clave', header: 'Clave', mono: true, width: 90 },
        { key: 'departamento', header: 'Departamento', width: 200 },
        { key: 'centro', header: 'Centro de costos', width: 150 },
        { key: 'responsable', header: 'Responsable', width: 180 },
        { key: 'empleados', header: 'Empleados', align: 'right', width: 110 },
      ],
    },
  },
};

function useHashRoute() {
  const read = () => window.location.hash.replace(/^#/, '') || '/';
  const [path, setPath] = React.useState(read);
  React.useEffect(() => {
    const handler = () => setPath(read());
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, []);
  const navigate = (url: string) => { window.location.hash = url; };
  return { path, navigate };
}

function resolveBody(path: string, navigate: (u: string) => void) {
  const Comp = COMPONENTS[path];
  if (Comp) return <Comp />;
  if (IMPORTS[path]) return <ImportPage config={IMPORTS[path]} />;
  if (TABLE_CONFIGS[path]) return <TablePage config={TABLE_CONFIGS[path]} />;
  return <Placeholder nav={FLAT_NAV.find((f) => f.url === path)} onHome={() => navigate('/')} />;
}

function Inner() {
  const [authed, setAuthed] = React.useState(false);
  const [empresaId, setEmpresaId] = React.useState(1);
  const { path, navigate } = useHashRoute();

  if (!authed) return <Login onLogin={() => { setAuthed(true); navigate('/'); }} />;

  return (
    <Shell
      activeUrl={path}
      empresaId={empresaId}
      onEmpresaChange={setEmpresaId}
      navigate={navigate}
      onLogout={() => setAuthed(false)}
    >
      {resolveBody(path, navigate)}
    </Shell>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <Inner />
      </ToastProvider>
    </ThemeProvider>
  );
}
