import React from 'react';
import { PageHeader, Card, TextField, IconButton, Chip, AvatarRoot } from '@sitempro/ui';
import { Bot, Send, Sparkles } from 'lucide-react';

interface Msg { from: 'ai' | 'me'; text: string }

const INICIAL: Msg[] = [
  { from: 'ai', text: '¡Hola, Laura! Soy el asistente de RelojCheck. Puedo ayudarte a consultar asistencias, faltas, tiempo extra y generar reportes. ¿Qué necesitas?' },
  { from: 'me', text: '¿Cuántas faltas hubo hoy en Producción Línea A?' },
  { from: 'ai', text: 'Hoy se registraron **14 faltas** y **21 retardos** en Producción Línea A. Es el departamento con más incidencias de la semana. ¿Quieres ver el detalle por empleado o generar un reporte?' },
  { from: 'me', text: 'Genera el reporte de retardos de la semana' },
  { from: 'ai', text: 'Listo ✅. Generé el reporte de retardos del 09 al 15 de junio: **119 retardos** en total, encabezados por Producción Línea A. Lo puedes descargar en PDF o Excel desde Reportes → Retardos.' },
];

const SUGERENCIAS = [
  'Resumen de asistencia de hoy',
  'Empleados con 3 faltas consecutivas',
  '¿Quién tiene tiempo extra pendiente?',
  'Saldo de vacaciones de Juan Pérez',
];

function Bubble({ m }: { m: Msg }) {
  const mine = m.from === 'me';
  return (
    <div style={{ display: 'flex', gap: 10, flexDirection: mine ? 'row-reverse' : 'row' }}>
      {mine ? <AvatarRoot name="Laura Mendoza" size="sm" /> : (
        <div style={{ height: 32, width: 32, borderRadius: '50%', background: 'var(--color-brand-blue)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Bot size={18} />
        </div>
      )}
      <div style={{
        maxWidth: '70%', padding: '10px 14px', borderRadius: 14, fontSize: 14, lineHeight: 1.5,
        background: mine ? 'var(--color-brand-blue)' : 'var(--bg-surface-alt)',
        color: mine ? '#fff' : 'var(--fg1)',
        borderTopRightRadius: mine ? 4 : 14, borderTopLeftRadius: mine ? 14 : 4,
        border: mine ? 'none' : '1px solid var(--border)',
      }}>
        {m.text.split('**').map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))}
      </div>
    </div>
  );
}

export function Asistente() {
  const [msgs, setMsgs] = React.useState<Msg[]>(INICIAL);
  const [text, setText] = React.useState('');
  const endRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs]);

  const send = (t: string) => {
    const value = t.trim();
    if (!value) return;
    setMsgs((m) => [...m, { from: 'me', text: value }]);
    setText('');
    setTimeout(() => setMsgs((m) => [...m, { from: 'ai', text: 'Estoy consultando esa información en la base de datos de la empresa… (demo de la vista previa).' }]), 500);
  };

  return (
    <div className="rc-stack" style={{ gap: 20, height: '100%' }}>
      <PageHeader
        title="Asistente IA"
        subtitle="Consulta asistencia, incidencias y reportes en lenguaje natural"
        breadcrumbs={[{ label: 'Asistente IA' }]}
        badge={<Chip label="Beta" color="info" size="sm" />}
        avatar={<div style={{ height: 40, width: 40, borderRadius: 12, background: 'var(--color-brand-blue)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Sparkles size={20} /></div>}
      />

      <Card padding={false}>
        <div style={{ display: 'flex', flexDirection: 'column', height: 'min(60vh, 560px)' }}>
          <div style={{ flex: 1, overflowY: 'auto', padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
            {msgs.map((m, i) => <Bubble key={i} m={m} />)}
            <div ref={endRef} />
          </div>

          <div style={{ padding: 12, borderTop: '1px solid var(--border)' }}>
            <div className="rc-row" style={{ gap: 6, marginBottom: 10 }}>
              {SUGERENCIAS.map((s) => <Chip key={s} label={s} size="sm" variant="outlined" clickable onClick={() => send(s)} />)}
            </div>
            <form className="rc-row" style={{ flexWrap: 'nowrap', gap: 8 }} onSubmit={(e) => { e.preventDefault(); send(text); }}>
              <div style={{ flex: 1 }}>
                <TextField placeholder="Escribe tu pregunta…" value={text} onChange={(e) => setText(e.target.value)} fullWidth />
              </div>
              <IconButton type="submit" color="primary"><Send size={18} /></IconButton>
            </form>
          </div>
        </div>
      </Card>
    </div>
  );
}
