import { PageHeader, EmptyState, Button } from '@sitempro/ui';
import { Hammer, ArrowLeft } from 'lucide-react';
import type { FlatNav } from '../nav';

export function Placeholder({ nav, onHome }: { nav?: FlatNav; onHome: () => void }) {
  const title = nav?.label ?? 'Sección';
  const crumbs = nav?.path.map((label) => ({ label })) ?? [{ label: title }];

  return (
    <div className="rc-stack" style={{ gap: 20 }}>
      <PageHeader title={title} breadcrumbs={crumbs} />
      <EmptyState
        icon={Hammer}
        title="Pantalla en vista previa"
        description={`“${title}” es parte de RelojCheck NubeMX. En esta copia visual sólo se construyeron algunas pantallas representativas con el nuevo sistema de diseño @sitempro/ui.`}
        action={<Button variant="outlined" startIcon={<ArrowLeft size={16} />} onClick={onHome}>Ir al Dashboard</Button>}
      />
    </div>
  );
}
