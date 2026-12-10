import { useEffect, useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import Icon from '../components/Icon';
import Spinner from '../components/Spinner';
import { useSeo } from '../hooks/useSeo';
import { authService } from '../services/authService';
import { getErrorMessage } from '../services/http';
import type { User } from '../types';

export default function AdminUsersPage() {
  useSeo('Usuarios', 'Listado de usuarios del sistema CapacitaPro (solo administradores).');
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    authService.getUsers().then(setUsers).catch((e) => setError(getErrorMessage(e))).finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout>
      <div className="page-head">
        <div>
          <h1>Usuarios</h1>
          <p className="muted">Usuarios registrados en el sistema. Solo visible para administradores.</p>
        </div>
      </div>
      {loading ? <Spinner /> : error ? (
        <div className="alert alert-error" role="alert"><Icon name="alert" size={18} /> {error}</div>
      ) : (
        <div className="table-wrap">
          <table className="table">
            <caption className="sr-only">Listado de usuarios</caption>
            <thead><tr><th scope="col">Nombre</th><th scope="col">Correo</th><th scope="col">Rol</th></tr></thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td data-label="Nombre">{u.name}</td>
                  <td data-label="Correo">{u.email}</td>
                  <td data-label="Rol"><span className={`role-tag ${u.role === 'admin' ? 'role-admin' : 'role-guest'}`}>{u.role === 'admin' ? 'Administrador' : 'Invitado'}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardLayout>
  );
}
