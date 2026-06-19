import React from 'react';
import {
  PageHeader, Button, Card, CardHeader, CardContent, TextField, SelectField,
  SwitchInput, NumberField, Divider, TabsRoot, TabsList, TabsTrigger, TabsContent, Alert,
} from '@sitempro/ui';
import { Save, Settings, Clock, FileText, ShieldCheck } from 'lucide-react';

function Field({ children }: { children: React.ReactNode }) {
  return <div style={{ marginBottom: 4 }}>{children}</div>;
}

export function Parametros() {
  const [tol, setTol] = React.useState<number | null>(10);
  const [redondeo, setRedondeo] = React.useState('5');
  const [zona, setZona] = React.useState('mx-centro');
  const [comida, setComida] = React.useState<number | null>(30);

  return (
    <div className="rc-stack" style={{ gap: 20 }}>
      <PageHeader
        title="Parámetros del Sistema"
        subtitle="Configuración general de la empresa activa"
        breadcrumbs={[{ label: 'Sistema' }, { label: 'Parámetros' }]}
        actions={<Button startIcon={<Save size={16} />}>Guardar cambios</Button>}
      />

      <TabsRoot defaultValue="general">
        <TabsList>
          <TabsTrigger value="general" icon={<Settings size={14} />}>General</TabsTrigger>
          <TabsTrigger value="asistencia" icon={<Clock size={14} />}>Asistencia</TabsTrigger>
          <TabsTrigger value="nomina" icon={<FileText size={14} />}>Nómina</TabsTrigger>
          <TabsTrigger value="seguridad" icon={<ShieldCheck size={14} />}>Seguridad</TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <Card>
            <CardHeader title="Datos de la empresa" subtitle="Información general y zona horaria" />
            <CardContent className="rc-stack">
              <div className="rc-grid-2">
                <Field><TextField label="Razón social" defaultValue="Grupo ACME S.A. de C.V." fullWidth /></Field>
                <Field><TextField label="RFC" defaultValue="GAC120304AB1" fullWidth /></Field>
                <Field><TextField label="Registro patronal IMSS" defaultValue="Y5512345108" fullWidth /></Field>
                <Field>
                  <SelectField label="Zona horaria" value={zona} onValueChange={setZona}
                    options={[
                      { value: 'mx-centro', label: 'Centro (CDMX)' },
                      { value: 'mx-pacifico', label: 'Pacífico' },
                      { value: 'mx-noroeste', label: 'Noroeste' },
                    ]} />
                </Field>
              </div>
              <Divider />
              <SwitchInput label="Modo multi-sucursal" description="Permite gestionar sucursales con datos aislados" defaultChecked />
              <SwitchInput label="Geolocalización en checadas" description="Registra coordenadas GPS en cada checada" defaultChecked />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="asistencia">
          <Card>
            <CardHeader title="Reglas de asistencia" subtitle="Tolerancias y redondeo de checadas" />
            <CardContent className="rc-stack">
              <div className="rc-grid-3">
                <Field><NumberField label="Tolerancia de retardo (min)" value={tol} onChange={setTol} min={0} max={60} suffix="min" /></Field>
                <Field><NumberField label="Duración de comida (min)" value={comida} onChange={setComida} min={0} max={120} suffix="min" /></Field>
                <Field>
                  <SelectField label="Redondeo de checada" value={redondeo} onValueChange={setRedondeo}
                    options={[{ value: '0', label: 'Sin redondeo' }, { value: '5', label: 'A 5 minutos' }, { value: '10', label: 'A 10 minutos' }]} />
                </Field>
              </div>
              <Divider />
              <SwitchInput label="Marcar falta sin checada de entrada" defaultChecked />
              <SwitchInput label="Calcular tiempo extra automáticamente" defaultChecked />
              <SwitchInput label="Permitir checada desde app móvil" defaultChecked />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="nomina">
          <Card>
            <CardHeader title="Configuración de nómina" subtitle="Periodicidad y conceptos" />
            <CardContent className="rc-stack">
              <Alert severity="info" title="Periodo activo">Semana 25/2026 (15 — 21 de junio). El cierre de periodo afecta los cálculos de nómina.</Alert>
              <div className="rc-grid-2">
                <Field>
                  <SelectField label="Periodicidad principal" value="sem" onValueChange={() => {}}
                    options={[{ value: 'sem', label: 'Semanal' }, { value: 'qna', label: 'Quincenal' }, { value: 'cat', label: 'Catorcenal' }]} />
                </Field>
                <Field><TextField label="Salario mínimo de zona" defaultValue="$ 278.80" fullWidth /></Field>
              </div>
              <Divider />
              <SwitchInput label="Timbrado automático de recibos (CFDI)" defaultChecked />
              <SwitchInput label="Incluir prima dominical" defaultChecked />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="seguridad">
          <Card>
            <CardHeader title="Seguridad" subtitle="Políticas de contraseña y sesión" />
            <CardContent className="rc-stack">
              <div className="rc-grid-2">
                <Field><NumberField label="Caducidad de contraseña (días)" value={90} onChange={() => {}} /></Field>
                <Field><NumberField label="Intentos antes de bloqueo" value={5} onChange={() => {}} /></Field>
              </div>
              <Divider />
              <SwitchInput label="Requerir autenticación en dos pasos (2FA)" />
              <SwitchInput label="Forzar cambio de contraseña al primer ingreso" defaultChecked />
              <SwitchInput label="Cerrar sesión por inactividad (30 min)" defaultChecked />
            </CardContent>
          </Card>
        </TabsContent>
      </TabsRoot>
    </div>
  );
}
