import React from 'react';
import {
  PageHeader, Button, Card, CardHeader, CardContent, Dropzone, Stepper, Alert,
  type Step,
} from '@sitempro/ui';
import { Download, UploadCloud, ArrowRight } from 'lucide-react';
import { TablePage, type TableConfig } from './TablePage';

const STEPS: Step[] = [
  { label: 'Cargar archivo', desc: 'Excel o CSV' },
  { label: 'Mapear columnas', desc: 'Validación' },
  { label: 'Confirmar', desc: 'Importar' },
];

export interface ImportConfig {
  title: string;
  subtitle: string;
  breadcrumbs: { label: React.ReactNode }[];
  plantilla: string;
  preview: TableConfig;
}

export function ImportPage({ config }: { config: ImportConfig }) {
  const [step, setStep] = React.useState(0);
  const [loaded, setLoaded] = React.useState(false);

  return (
    <div className="rc-stack" style={{ gap: 20 }}>
      <PageHeader
        title={config.title}
        subtitle={config.subtitle}
        breadcrumbs={config.breadcrumbs}
        actions={<Button variant="outlined" startIcon={<Download size={16} />}>Descargar plantilla</Button>}
      />

      <Card>
        <CardContent>
          <Stepper steps={STEPS} active={step} />
        </CardContent>
      </Card>

      {step === 0 && (
        <Card>
          <CardHeader title="1. Carga tu archivo" subtitle={`Formato esperado: ${config.plantilla}`} />
          <CardContent className="rc-stack">
            <Dropzone
              accept=".xlsx,.csv"
              hint="Arrastra tu archivo Excel o CSV, o haz clic para seleccionarlo"
              onFilesChange={(f) => setLoaded(f.length > 0)}
            />
            {loaded && <Alert severity="success" title="Archivo cargado">Se detectaron registros listos para validar.</Alert>}
            <div className="rc-row" style={{ justifyContent: 'flex-end' }}>
              <Button disabled={!loaded} endIcon={<ArrowRight size={16} />} onClick={() => setStep(1)}>Continuar</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 1 && (
        <>
          <Alert severity="info" title="Validación">Revisa la vista previa de los registros detectados. Las columnas se mapearon automáticamente.</Alert>
          <TablePage config={{ ...config.preview, actions: 'none' }} />
          <div className="rc-row" style={{ justifyContent: 'space-between' }}>
            <Button variant="outlined" onClick={() => setStep(0)}>Atrás</Button>
            <Button endIcon={<ArrowRight size={16} />} onClick={() => setStep(2)}>Confirmar importación</Button>
          </div>
        </>
      )}

      {step === 2 && (
        <Card>
          <CardContent className="rc-stack" >
            <Alert severity="success" title="¡Importación completada!">
              Se importaron <strong>{config.preview.data.length} registros</strong> correctamente. (Demo de la vista previa.)
            </Alert>
            <div className="rc-row" style={{ justifyContent: 'center', padding: 24 }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ height: 64, width: 64, borderRadius: 20, background: 'color-mix(in srgb, var(--color-success) 16%, transparent)', color: 'var(--color-success)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                  <UploadCloud size={32} />
                </div>
                <Button variant="outlined" onClick={() => { setStep(0); setLoaded(false); }}>Importar otro archivo</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
