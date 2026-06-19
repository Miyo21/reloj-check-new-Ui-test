import React from 'react';
import { TextField, Checkbox, Button, Typography, Link } from '@sitempro/ui';
import { Mail, Lock, Clock } from 'lucide-react';

export function Login({ onLogin }: { onLogin: () => void }) {
  const [loading, setLoading] = React.useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(onLogin, 650);
  };

  return (
    <div className="rc-login-page">
      <div className="rc-login-card">
        <form className="rc-login-form" onSubmit={submit}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
            <div className="rc-brand-logo" style={{ background: 'var(--color-brand-blue)' }}><Clock size={18} /></div>
            <span style={{ fontSize: 20, fontWeight: 700 }}>RelojCheck</span>
          </div>

          <Typography variant="h4">Iniciar sesión</Typography>
          <Typography variant="body" color="secondary">Control de asistencia · Grupo ACME</Typography>

          <div className="rc-stack" style={{ marginTop: 24 }}>
            <TextField
              label="Correo electrónico"
              type="email"
              placeholder="correo@ejemplo.com"
              defaultValue="laura.mendoza@grupoacme.mx"
              startAdornment={<Mail size={16} />}
              fullWidth
            />
            <TextField
              label="Contraseña"
              type="password"
              placeholder="••••••••"
              defaultValue="demo1234"
              startAdornment={<Lock size={16} />}
              fullWidth
            />
            <div className="rc-row" style={{ justifyContent: 'space-between' }}>
              <Checkbox label="Recuérdame" defaultChecked />
              <Link href="#">¿Olvidaste tu contraseña?</Link>
            </div>
            <Button type="submit" fullWidth loading={loading}>Entrar</Button>
          </div>
        </form>

        <div className="rc-login-brand-panel">
          <div className="rc-login-brand-logo"><Clock size={42} /></div>
          <div style={{ fontSize: 24, fontWeight: 700 }}>RelojCheck NubeMX</div>
          <p style={{ textAlign: 'center', opacity: .9, maxWidth: 260, margin: 0 }}>
            Asistencia, turnos y nómina en la nube. Multi-empresa y multi-sucursal.
          </p>
          <div style={{ fontSize: 12, opacity: .7, marginTop: 8 }}>© 2026 SitemPro</div>
        </div>
      </div>
    </div>
  );
}
