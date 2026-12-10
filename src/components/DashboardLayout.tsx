import { useState, type ReactNode } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Icon from './Icon';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const items = [
    ...(isAdmin ? [{ to: '/admin', label: 'Gestión de cursos', icon: 'dashboard' }] : []),
    ...(isAdmin ? [{ to: '/admin/usuarios', label: 'Usuarios', icon: 'users' }] : []),
    { to: '/cursos', label: 'Catálogo de cursos', icon: 'book' },
  ];

  return (
    <div className="dash">
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="sidebar-head"><Logo /></div>
        <nav aria-label="Menú del panel">
          {items.map((i) => (
            <NavLink key={i.to} to={i.to} end onClick={() => setOpen(false)} className={({ isActive }) => `side-link ${isActive ? 'active' : ''}`}>
              <Icon name={i.icon} size={18} /> {i.label}
            </NavLink>
          ))}
          {!isAdmin && (
            <p className="side-note"><Icon name="lock" size={14} /> Modo invitado: solo lectura</p>
          )}
        </nav>
      </aside>
      {open && <div className="sidebar-overlay" onClick={() => setOpen(false)} aria-hidden="true" />}

      <div className="dash-main">
        <header className="topbar">
          <button type="button" className="icon-btn dash-burger" onClick={() => setOpen(true)} aria-label="Abrir menú lateral">
            <Icon name="menu" />
          </button>
          <div className="topbar-user">
            <span className="avatar" aria-hidden="true">{user?.name.charAt(0)}</span>
            <div>
              <p className="user-name">{user?.name}</p>
              <p className={`role-tag ${isAdmin ? 'role-admin' : 'role-guest'}`}>{isAdmin ? 'Administrador' : 'Invitado'}</p>
            </div>
          </div>
          <div className="topbar-actions">
            <ThemeToggle />
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => { logout(); navigate('/login'); }}>
              <Icon name="logout" size={16} /> <span className="hide-sm">Cerrar sesión</span>
            </button>
          </div>
        </header>
        <main className="dash-content">{children}</main>
      </div>
    </div>
  );
}
