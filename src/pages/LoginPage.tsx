import { useState, type FormEvent } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import FormField from '../components/FormField';
import Icon from '../components/Icon';
import Logo from '../components/Logo';
import ThemeToggle from '../components/ThemeToggle';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useSeo } from '../hooks/useSeo';
import { getErrorMessage } from '../services/http';
import { validateLogin } from '../utils/validators';

export default function LoginPage() {
  useSeo('Iniciar sesión', 'Accede a tu cuenta de CapacitaPro para gestionar o consultar los cursos de capacitación.');
  const { login, isAuthenticated, isAdmin } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [values, setValues] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  if (isAuthenticated) return <Navigate to={isAdmin ? '/admin' : '/cursos'} replace />;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setApiError('');
    const errs = validateLogin(values);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setLoading(true);
    try {
      const user = await login(values);
      toast.success(`¡Bienvenido, ${user.name}!`);
      const from = (location.state as { from?: string } | null)?.from;
      navigate(from && (user.role === 'admin' || !from.startsWith('/admin')) ? from : user.role === 'admin' ? '/admin' : '/cursos', { replace: true });
    } catch (err) {
      setApiError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const fill = (email: string, password: string) => { setValues({ email, password }); setErrors({}); setApiError(''); };

  return (
    <div className="login-page">
      <div className="login-top"><Logo /><ThemeToggle /></div>
      <main className="login-card">
        <h1>Iniciar sesión</h1>
        <p className="muted">Ingresa tus credenciales para continuar.</p>

        {apiError && <div className="alert alert-error" role="alert"><Icon name="alert" size={18} /> {apiError}</div>}

        <form onSubmit={submit} noValidate>
          <FormField id="email" label="Correo electrónico" error={errors.email} required>
            {(p) => <input {...p} type="email" autoComplete="username" placeholder="nombre@dominio.com" value={values.email} onChange={(e) => setValues({ ...values, email: e.target.value })} />}
          </FormField>
          <FormField id="password" label="Contraseña" error={errors.password} required>
            {(p) => (
              <div className="pass-box">
                <input {...p} type={showPass ? 'text' : 'password'} autoComplete="current-password" value={values.password} onChange={(e) => setValues({ ...values, password: e.target.value })} />
                <button type="button" className="icon-btn" onClick={() => setShowPass((s) => !s)} aria-label={showPass ? 'Ocultar contraseña' : 'Mostrar contraseña'}>
                  <Icon name="eye" size={18} />
                </button>
              </div>
            )}
          </FormField>
          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>{loading ? 'Ingresando…' : 'Ingresar'}</button>
        </form>

        <div className="demo-box">
          <p><strong>Cuentas de prueba</strong></p>
          <button type="button" className="demo-btn" onClick={() => fill('admin@capacitapro.com', 'Admin123')}>👑 Administrador</button>
          <button type="button" className="demo-btn" onClick={() => fill('invitado@capacitapro.com', 'Invitado123')}>👤 Invitado</button>
        </div>
        <p className="back-link"><Link to="/">← Volver al inicio</Link></p>
      </main>
    </div>
  );
}
