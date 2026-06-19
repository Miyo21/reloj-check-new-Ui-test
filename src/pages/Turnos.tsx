import { PageHeader, Button, Card, Chip, IconButton, Tip, Divider } from '@sitempro/ui';
import { Plus, Clock, Pencil, Users, Coffee, Timer } from 'lucide-react';
import { TURNOS } from '../data/mock';

export function Turnos() {
  return (
    <div className="rc-stack" style={{ gap: 20 }}>
      <PageHeader
        title="Turnos"
        subtitle="Catálogo de turnos laborales y sus horarios"
        breadcrumbs={[{ label: 'Catálogos' }, { label: 'Turnos' }]}
        actions={<Button startIcon={<Plus size={16} />}>Nuevo turno</Button>}
      />

      <div className="rc-grid-4">
        {TURNOS.map((tu) => (
          <Card key={tu.clave} hover>
            <div className="rc-row" style={{ justifyContent: 'space-between', marginBottom: 12 }}>
              <div className="rc-row" style={{ gap: 10 }}>
                <div style={{ height: 40, width: 40, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', background: `color-mix(in srgb, ${tu.color} 16%, transparent)`, color: tu.color }}>
                  <Clock size={20} />
                </div>
                <div style={{ lineHeight: 1.2 }}>
                  <div style={{ fontWeight: 700 }}>{tu.nombre}</div>
                  <Chip label={tu.clave} size="sm" />
                </div>
              </div>
              <Tip content="Editar"><IconButton variant="text" size="sm"><Pencil size={15} /></IconButton></Tip>
            </div>

            <div style={{ fontSize: 26, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>
              {tu.entrada} <span style={{ color: 'var(--fg3)', fontWeight: 400, fontSize: 16 }}>→</span> {tu.salida}
            </div>

            <Divider />

            <div className="rc-stack" style={{ gap: 8, fontSize: 13, color: 'var(--fg2)' }}>
              <div className="rc-row" style={{ gap: 8 }}><Coffee size={15} /> Comida: {tu.comida}</div>
              <div className="rc-row" style={{ gap: 8 }}><Timer size={15} /> Tolerancia: {tu.tolerancia} min</div>
              <div className="rc-row" style={{ gap: 8 }}><Users size={15} /> {tu.empleados} empleados asignados</div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
