import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="footer" id="contacto">
      <div className="container footer-inner">
        <div>
          <Logo />
          <p className="muted footer-text">Impulsamos el talento de profesionales y empresas con capacitación práctica y de calidad.</p>
        </div>
        <address className="footer-contact">
          <h2>Contacto</h2>
          <p>📍 Av. Principal 123, Cochabamba, Bolivia</p>
          <p>📞 +591 4 4000000</p>
          <p>✉️ contacto@capacitapro.com</p>
        </address>
      </div>
      <p className="footer-copy">© {new Date().getFullYear()} CapacitaPro. Proyecto Final — Tecnologías Web II.</p>
    </footer>
  );
}
