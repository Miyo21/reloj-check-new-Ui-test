import React from 'react';
import {
  PageHeader, Button, Card, CardHeader, CardContent, Stepper, Alert, Checkbox, Divider,
  StatCard, type Step,
} from '@sitempro/ui';
import { Lock, CheckCircle2, AlertTriangle, Users, ClipboardCheck } from 'lucide-react';

const STEPS: Step[] = [
  { label: 'Validación', desc: 'Revisar incidencias' },
  { label: 'Confirmación', desc: 'Cierre del periodo' },
  { label: 'Cerrado', desc: 'Periodo bloqueado' },
];

const CHECKS = [
  { label: 'Todas las checadas del periodo fueron procesadas', ok: true },
  { label: 'Tiempo extra autorizado y aplicado', ok: true },
  { label: 'Incidencias revisadas (faltas, permisos, vacaciones)', ok: true },
  { label: '3 empleados sin checada de salida pendientes de revisión', ok: false },
];

export function CierraPeriodo() {
  const [step, setStep] = React.useState(0);
  const [confirm, setConfirm] = React.useState(false);

  return (
    <div className="rc-stack" style={{ gap: 20 }}>
      <PageHeader
        title="Cierra Periodo"
        subtitle="Semana 24/2026 (08 — 14 de junio)"
        breadcrumbs={[{ label: 'Nómina' }, { label: 'Cierra Periodo' }]}
      />

      <Card><CardContent><Stepper steps={STEPS} active={step} /></CardContent></Card>

      <div className="rc-grid-4">
        <StatCard label="Empleados" value={742} icon={<Users size={20} />} color="primary" />
        <StatCard label="Checadas" value="6,810" icon={<ClipboardCheck size={20} />} color="success" />
        <StatCard label="Incidencias" value={183} icon={<AlertTriangle size={20} />} color="warning" />
        <StatCard label="Pendientes" value={3} icon={<AlertTriangle size={20} />} color="danger" />
      </div>

      {step === 0 && (
        <Card>
          <CardHeader title="Validación previa al cierre" subtitle="Verifica que todo esté listo antes de cerrar" />
          <CardContent className="rc-stack">
            {CHECKS.map((c) => (
              <div key={c.label} className="rc-row" style={{ gap: 10, flexWrap: 'nowrap' }}>
                {c.ok
                  ? <CheckCircle2 size={18} style={{ color: 'var(--color-success)', flexShrink: 0 }} />
                  : <AlertTriangle size={18} style={{ color: 'var(--color-warning)', flexShrink: 0 }} />}
                <span style={{ fontSize: 14, color: c.ok ? 'var(--fg1)' : 'var(--color-warning)' }}>{c.label}</span>
              </div>
            ))}
            <Divider />
            <Alert severity="warning" title="Atención">Hay 3 incidencias pendientes. Puedes continuar, pero se registrarán como faltas en el cierre.</Alert>
            <div className="rc-row" style={{ justifyContent: 'flex-end' }}>
              <Button onClick={() => setStep(1)}>Continuar al cierre</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 1 && (
        <Card>
          <CardHeader title="Confirmar cierre de periodo" subtitle="Esta acción bloquea el periodo y no se puede revertir" />
          <CardContent className="rc-stack">
            <Alert severity="danger" title="Acción irreversible">
              Una vez cerrado, no podrás modificar checadas ni incidencias de la <strong>Semana 24/2026</strong>.
            </Alert>
            <Checkbox label="Entiendo que el cierre del periodo es definitivo" checked={confirm} onCheckedChange={(v) => setConfirm(!!v)} />
            <div className="rc-row" style={{ justifyContent: 'space-between' }}>
              <Button variant="outlined" onClick={() => setStep(0)}>Atrás</Button>
              <Button color="danger" disabled={!confirm} startIcon={<Lock size={16} />} onClick={() => setStep(2)}>Cerrar periodo</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 2 && (
        <Card>
          <CardContent>
            <div style={{ textAlign: 'center', padding: 32 }}>
              <div style={{ height: 72, width: 72, borderRadius: 22, background: 'color-mix(in srgb, var(--color-success) 16%, transparent)', color: 'var(--color-success)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                <Lock size={34} />
              </div>
              <h3 style={{ margin: '0 0 6px', fontSize: 18 }}>Periodo cerrado correctamente</h3>
              <p style={{ color: 'var(--fg3)', margin: '0 0 20px' }}>La Semana 24/2026 quedó bloqueada y lista para procesar la nómina.</p>
              <Button variant="outlined" onClick={() => { setStep(0); setConfirm(false); }}>Volver al inicio</Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
