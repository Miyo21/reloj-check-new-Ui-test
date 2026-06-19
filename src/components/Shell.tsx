import React from 'react';
import {
  Menu, ChevronDown, ChevronRight, Bell, Moon, Sun, LogOut, Search, Clock, Check,
} from 'lucide-react';
import {
  Sidebar, SidebarItem, SidebarLabel, useTheme,
  MenuRoot, MenuItem, MenuLabel, MenuSeparator, IconButton, Badge, TextField, Tip,
} from '@sitempro/ui';
import { NAV, FLAT_NAV, type NavNode } from '../nav';
import { USUARIO_ACTUAL, EMPRESAS } from '../data/mock';

function initials(name: string) {
  const p = name.trim().split(/\s+/);
  return ((p[0]?.[0] ?? '') + (p[1]?.[0] ?? '')).toUpperCase() || 'U';
}

/** Encuentra la cadena de ancestros (ids) que contienen la url activa. */
function ancestorsOf(url: string, nodes: NavNode[] = NAV, trail: string[] = []): string[] | null {
  for (const n of nodes) {
    if (n.url === url) return trail;
    if (n.children) {
      const found = ancestorsOf(url, n.children, [...trail, n.id]);
      if (found) return found;
    }
  }
  return null;
}

interface NavTreeProps {
  nodes: NavNode[];
  level: number;
  activeUrl: string;
  expanded: Set<string>;
  toggle: (id: string) => void;
  navigate: (url: string) => void;
}

function NavTree({ nodes, level, activeUrl, expanded, toggle, navigate }: NavTreeProps) {
  return (
    <>
      {nodes.map((n) => {
        const hasChildren = !!n.children?.length;
        const isOpen = expanded.has(n.id);
        if (hasChildren) {
          return (
            <React.Fragment key={n.id}>
              <SidebarItem
                icon={n.icon}
                label={n.label}
                indent={level}
                onClick={() => toggle(n.id)}
                trailing={isOpen ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
              />
              {isOpen && (
                <NavTree
                  nodes={n.children!}
                  level={level + 1}
                  activeUrl={activeUrl}
                  expanded={expanded}
                  toggle={toggle}
                  navigate={navigate}
                />
              )}
            </React.Fragment>
          );
        }
        return (
          <SidebarItem
            key={n.id}
            icon={n.icon}
            label={n.label}
            indent={level}
            active={activeUrl === n.url}
            onClick={() => n.url && navigate(n.url)}
          />
        );
      })}
    </>
  );
}

interface ShellProps {
  activeUrl: string;
  empresaId: number;
  onEmpresaChange: (id: number) => void;
  navigate: (url: string) => void;
  onLogout: () => void;
  children: React.ReactNode;
}

export function Shell({ activeUrl, empresaId, onEmpresaChange, navigate, onLogout, children }: ShellProps) {
  const { dark, toggle: toggleDark } = useTheme();
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const [query, setQuery] = React.useState('');
  const [expanded, setExpanded] = React.useState<Set<string>>(() => {
    const init = new Set<string>();
    ancestorsOf(activeUrl)?.forEach((id) => init.add(id));
    return init;
  });

  // Al cambiar de ruta, expandir los ancestros para que el activo sea visible.
  React.useEffect(() => {
    const anc = ancestorsOf(activeUrl);
    if (anc) setExpanded((prev) => new Set([...prev, ...anc]));
  }, [activeUrl]);

  const toggleNode = (id: string) =>
    setExpanded((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const empresa = EMPRESAS.find((e) => e.id === empresaId) ?? EMPRESAS[0];

  const results = query.trim()
    ? FLAT_NAV.filter((f) => f.label.toLowerCase().includes(query.trim().toLowerCase()))
    : null;

  return (
    <div className="rc-app">
      {/* ── Navbar superior ── */}
      <header className="rc-navbar">
        <div className="rc-navbar-left">
          <button className="rc-hamburger" onClick={() => setSidebarOpen((o) => !o)} aria-label="Menú">
            <Menu size={20} />
          </button>
          <div className="rc-brand">
            <div className="rc-brand-logo"><Clock size={18} /></div>
            <span className="rc-brand-name">RelojCheck</span>
            <span className="rc-brand-empresa">{empresa.nombre}</span>
          </div>
        </div>

        <div className="rc-navbar-right">
          {/* Selector de empresa */}
          <MenuRoot
            trigger={
              <button className="rc-empresa-select">
                <span>{empresa.nombre}</span>
                <ChevronDown size={15} />
              </button>
            }
          >
            <MenuLabel>Cambiar empresa</MenuLabel>
            {EMPRESAS.map((e) => (
              <MenuItem
                key={e.id}
                icon={e.id === empresaId ? <Check size={14} /> : undefined}
                onClick={() => onEmpresaChange(e.id)}
              >
                {e.nombre}
              </MenuItem>
            ))}
          </MenuRoot>

          <Tip content={dark ? 'Modo claro' : 'Modo oscuro'}>
            <button className="rc-navbar-icon" onClick={toggleDark} aria-label="Tema">
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </Tip>

          <Badge content={3} color="danger">
            <button className="rc-navbar-icon" aria-label="Notificaciones"><Bell size={18} /></button>
          </Badge>

          <MenuRoot
            trigger={
              <button className="rc-avatar-btn" aria-label="Cuenta">{initials(USUARIO_ACTUAL.nombre)}</button>
            }
          >
            <MenuLabel>{USUARIO_ACTUAL.nombre}</MenuLabel>
            <MenuItem onClick={() => navigate('/perfil')}>Mi perfil</MenuItem>
            <MenuItem onClick={() => navigate('/sistema/parametros')}>Configuración</MenuItem>
            <MenuSeparator />
            <MenuItem danger onClick={onLogout}>Cerrar sesión</MenuItem>
          </MenuRoot>
        </div>
      </header>

      {/* ── Cuerpo ── */}
      <div className="rc-body">
        {sidebarOpen && (
          <Sidebar
            width={272}
            brand={
              <div className="rc-user">
                <div className="rc-user-avatar">{initials(USUARIO_ACTUAL.nombre)}</div>
                <div className="rc-user-info">
                  <div className="rc-user-name">{USUARIO_ACTUAL.nombre}</div>
                  <div className="rc-user-email">{USUARIO_ACTUAL.email}</div>
                </div>
              </div>
            }
            search={
              <TextField
                placeholder="Buscar"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                startAdornment={<Search size={15} />}
                fullWidth
              />
            }
            footer={
              <button className="rc-logout" onClick={onLogout}>
                <LogOut size={16} /> Cerrar sesión
              </button>
            }
          >
            {results ? (
              results.length ? (
                <>
                  <SidebarLabel>Resultados</SidebarLabel>
                  {results.map((r) => (
                    <SidebarItem
                      key={r.id}
                      icon={r.icon}
                      label={r.label}
                      active={activeUrl === r.url}
                      onClick={() => navigate(r.url)}
                    />
                  ))}
                </>
              ) : (
                <div style={{ padding: '12px 16px', fontSize: 13, color: 'var(--fg3)' }}>
                  Sin coincidencias para “{query}”.
                </div>
              )
            ) : (
              <NavTree
                nodes={NAV}
                level={0}
                activeUrl={activeUrl}
                expanded={expanded}
                toggle={toggleNode}
                navigate={navigate}
              />
            )}
          </Sidebar>
        )}

        <main className="rc-content">{children}</main>
      </div>
    </div>
  );
}
