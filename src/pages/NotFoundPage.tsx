import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useSeo } from '../hooks/useSeo';

export default function NotFoundPage() {
  useSeo('Página no encontrada', 'La página que buscas no existe en CapacitaPro.');
  return (
    <>
      <Navbar />
      <main className="notfound">
        <p className="nf-code gradient-text">404</p>
        <h1>Página no encontrada</h1>
        <p className="muted">La ruta que intentas visitar no existe o fue movida.</p>
        <Link to="/" className="btn btn-primary btn-lg">Volver al inicio</Link>
      </main>
    </>
  );
}
