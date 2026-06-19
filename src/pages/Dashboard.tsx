import {
  PageHeader, Button, StatCard, Card,
  ChartCard, useChartTheme, ChartTooltip, CHART_COLORS,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RTooltip,
  PieChart, Pie, Cell, Legend,
} from '@sitempro/ui';
import {
  RefreshCw, Clock, CalendarDays, CalendarRange, TrendingUp,
  Users, UserX, AlarmClock,
} from 'lucide-react';
import {
  USUARIO_ACTUAL, DASHBOARD, CHECADAS_POR_DIA, INCIDENCIAS_MES, TOP_DEPTOS_FALTAS,
} from '../data/mock';

const saludo = () => {
  const h = new Date().getHours();
  return h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches';
};

const incidenciasPie = [
  { name: 'Asistencias', value: INCIDENCIAS_MES.asistencias, color: 'var(--color-success)' },
  { name: 'Faltas', value: INCIDENCIAS_MES.faltas, color: 'var(--color-danger)' },
  { name: 'Retardos', value: INCIDENCIAS_MES.retardos, color: 'var(--color-warning)' },
  { name: 'Permisos', value: INCIDENCIAS_MES.permisos, color: 'var(--color-brand-blue)' },
  { name: 'Horas Extra', value: INCIDENCIAS_MES.horasExtra, color: '#8B5CF6' },
];
const PIE_COLORS = ['#10B981', '#EF4444', '#F59E0B', '#3B82F6', '#8B5CF6'];

function QuickCard({ icon, tint, label, value, hint }: { icon: React.ReactNode; tint: string; label: string; value: React.ReactNode; hint?: string }) {
  return (
    <Card>
      <div className="rc-row" style={{ flexWrap: 'nowrap', gap: 16 }}>
        <div style={{ height: 48, width: 48, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', background: `color-mix(in srgb, ${tint} 14%, transparent)`, color: tint, flexShrink: 0 }}>
          {icon}
        </div>
        <div>
          <div style={{ fontSize: 13, color: 'var(--fg3)' }}>{label}</div>
          <div style={{ fontSize: 24, fontWeight: 700, color: 'var(--fg1)' }}>{value}</div>
          {hint && <div style={{ fontSize: 11, color: 'var(--fg3)' }}>{hint}</div>}
        </div>
      </div>
    </Card>
  );
}

export function Dashboard() {
  const t = useChartTheme();
  const maxFalt = Math.max(...TOP_DEPTOS_FALTAS.map((d) => d.faltas + d.retardos));

  return (
    <div className="rc-stack" style={{ gap: 24 }}>
      <PageHeader
        title="Dashboard de Checadas"
        subtitle={`${saludo()}, ${USUARIO_ACTUAL.nombre.split(' ')[0]} · Última actualización: ${DASHBOARD.generadoEn}`}
        actions={<Button startIcon={<RefreshCw size={16} />}>Actualizar</Button>}
      />

      {/* KPIs principales */}
      <div className="rc-grid-4">
        <StatCard label="Hoy" value={DASHBOARD.checadasHoy.toLocaleString('es-MX')} change={`+${DASHBOARD.cambioHoy}%`} trend="up" icon={<Clock size={20} />} color="primary" />
        <StatCard label="Esta Semana" value={DASHBOARD.checadasSemana.toLocaleString('es-MX')} change={`${DASHBOARD.cambioSemana}%`} trend="down" icon={<CalendarDays size={20} />} color="warning" />
        <StatCard label="Este Mes" value={DASHBOARD.checadasMes.toLocaleString('es-MX')} change={`+${DASHBOARD.cambioMes}%`} trend="up" icon={<CalendarRange size={20} />} color="success" />
        <StatCard label="Promedio Diario" value={DASHBOARD.promedioDiario.toLocaleString('es-MX')} icon={<TrendingUp size={20} />} color="primary" />
      </div>

      {/* Cards rápidas */}
      <div className="rc-grid-3">
        <QuickCard icon={<Users size={22} />} tint="var(--color-brand-blue)" label="Empleados Activos" value={DASHBOARD.empleadosActivos} />
        <QuickCard icon={<UserX size={22} />} tint="var(--color-danger)" label="Faltas Hoy" value={DASHBOARD.faltasHoy} hint={`${DASHBOARD.faltasSemana} esta semana`} />
        <QuickCard icon={<AlarmClock size={22} />} tint="var(--color-warning)" label="Retardos Hoy" value={DASHBOARD.retardosHoy} hint={`${DASHBOARD.retardosSemana} esta semana`} />
      </div>

      {/* Gráficas */}
      <div className="rc-grid-3-2">
        <ChartCard title="Checadas por Día" subtitle="Últimos 7 días">
          <BarChart data={CHECADAS_POR_DIA} margin={{ top: 10, right: 16, bottom: 0, left: 0 }}>
            <CartesianGrid stroke={t.grid} strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="dia" stroke={t.axis} tick={{ fontSize: 12 }} />
            <YAxis stroke={t.axis} tick={{ fontSize: 12 }} />
            <RTooltip content={<ChartTooltip />} />
            <Bar dataKey="total" fill={CHART_COLORS[0]} radius={[4, 4, 0, 0]} name="Checadas" />
          </BarChart>
        </ChartCard>

        <ChartCard title="Incidencias del Mes" subtitle="Distribución" height={300}>
          <PieChart>
            <Pie data={incidenciasPie} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={88} paddingAngle={2}>
              {incidenciasPie.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
            </Pie>
            <RTooltip content={<ChartTooltip />} />
            <Legend wrapperStyle={{ fontSize: 11, color: t.text }} />
          </PieChart>
        </ChartCard>
      </div>

      {/* Detalle + Top departamentos */}
      <div className="rc-grid-2">
        <Card>
          <h3 style={{ margin: '0 0 12px', fontSize: 16, fontWeight: 600 }}>Detalle por Día</h3>
          <table className="rc-table">
            <thead>
              <tr>
                <th>Día</th>
                <th className="num">Checadas</th>
                <th className="num">Asist.</th>
                <th className="num">Faltas</th>
                <th className="num">Retardos</th>
              </tr>
            </thead>
            <tbody>
              {CHECADAS_POR_DIA.map((d) => (
                <tr key={d.fecha}>
                  <td style={{ whiteSpace: 'nowrap' }}>{d.dia} {d.fecha}</td>
                  <td className="num" style={{ fontWeight: 600, color: 'var(--color-brand-blue)' }}>{d.total}</td>
                  <td className="num" style={{ color: 'var(--color-success)' }}>{d.asistencias}</td>
                  <td className="num" style={{ color: d.faltas ? 'var(--color-danger)' : 'var(--fg3)', fontWeight: d.faltas ? 600 : 400 }}>{d.faltas}</td>
                  <td className="num" style={{ color: d.retardos ? 'var(--color-warning)' : 'var(--fg3)', fontWeight: d.retardos ? 600 : 400 }}>{d.retardos}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card>
          <h3 style={{ margin: '0 0 16px', fontSize: 16, fontWeight: 600 }}>Departamentos con Incidencias (Semana)</h3>
          <div className="rc-stack" style={{ gap: 16 }}>
            {TOP_DEPTOS_FALTAS.map((d) => {
              const pct = maxFalt ? ((d.faltas + d.retardos) / maxFalt) * 100 : 0;
              return (
                <div key={d.nombre}>
                  <div className="rc-row" style={{ justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: 13, fontWeight: 500 }}>{d.nombre}</span>
                    <span style={{ fontSize: 12, display: 'flex', gap: 12 }}>
                      {d.faltas > 0 && <span style={{ color: 'var(--color-danger)' }}>{d.faltas} faltas</span>}
                      {d.retardos > 0 && <span style={{ color: 'var(--color-warning)' }}>{d.retardos} retardos</span>}
                    </span>
                  </div>
                  <div className="rc-bar-track"><div className="rc-bar-fill" style={{ width: `${pct}%` }} /></div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
