import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Icon from './Icon';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';

const LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#areas', label: 'Áreas' },
  { href: '#beneficios', label: 'Beneficios' },
  { href: '#contacto', label: 'Contacto' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const close = () => setOpen(false);
  const panel = isAdmin ? '/admin' : '/cursos';

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Logo />
        <button type="button" className="icon-btn nav-burger" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="main-nav" aria-label="Abrir menú">
          <Icon name={open ? 'x' : 'menu'} />
        </button>
        <nav id="main-nav" className={`nav-links ${open ? 'open' : ''}`} aria-label="Principal">
          {LINKS.map((l) => (
            <a key={l.href} href={`/${l.href}`} onClick={close}>{l.label}</a>
          ))}
          <div className="nav-actions">
            <ThemeToggle />
            {isAuthenticated ? (
              <>
                <NavLink to={panel} className="btn btn-primary btn-sm" onClick={close}>
                  <Icon name="dashboard" size={16} /> Mi panel
                </NavLink>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => { logout(); close(); navigate('/'); }} title={user?.email}>
                  <Icon name="logout" size={16} /> Salir
                </button>
              </>
            ) : (
              <Link to="/login" className="btn btn-primary btn-sm" onClick={close}>
                <Icon name="login" size={16} /> Iniciar sesión
              </Link>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
