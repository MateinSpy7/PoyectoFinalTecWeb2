import { Link } from 'react-router-dom';
import logo from '../assets/logo.svg';

export default function Logo() {
  return (
    <Link to="/" className="logo" aria-label="CapacitaPro, ir al inicio">
      <img src={logo} alt="Logotipo de CapacitaPro" width={36} height={36} />
      <span>Capacita<b>Pro</b></span>
    </Link>
  );
}
