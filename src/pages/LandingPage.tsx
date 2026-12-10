import { Link } from 'react-router-dom';
import aboutImg from '../assets/about.svg';
import heroImg from '../assets/hero.svg';
import Footer from '../components/Footer';
import Icon from '../components/Icon';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { useSeo } from '../hooks/useSeo';

const AREAS = [
  { icon: 'laptop', title: 'Tecnología', text: 'Programación, datos, ciberseguridad y herramientas digitales.' },
  { icon: 'target', title: 'Gestión y Finanzas', text: 'Proyectos, contabilidad y toma de decisiones basada en datos.' },
  { icon: 'users', title: 'Habilidades Blandas', text: 'Liderazgo, comunicación y trabajo en equipo.' },
  { icon: 'shield', title: 'Seguridad Industrial', text: 'Prevención de riesgos y salud ocupacional.' },
];

const BENEFITS = [
  { icon: 'award', title: 'Certificación', text: 'Recibe un certificado al completar cada programa.' },
  { icon: 'user', title: 'Instructores expertos', text: 'Profesionales activos con experiencia real en la industria.' },
  { icon: 'laptop', title: 'Modalidad flexible', text: 'Elige entre cursos presenciales, virtuales o híbridos.' },
  { icon: 'clock', title: 'Horarios a tu medida', text: 'Programas pensados para quienes trabajan.' },
];

export default function LandingPage() {
  useSeo('Inicio', 'CapacitaPro: cursos de capacitación profesional presenciales, virtuales e híbridos con instructores expertos y certificación.');
  const { isAuthenticated, isAdmin } = useAuth();

  return (
    <>
      <Navbar />
      <main>
        <section id="inicio" className="hero">
          <div className="container hero-grid">
            <div>
              <span className="badge badge-soft">Capacitación profesional</span>
              <h1>Aprende hoy las <span className="gradient-text">habilidades</span> que tu futuro necesita</h1>
              <p className="lead">En CapacitaPro gestionamos y ofrecemos cursos de capacitación para profesionales y empresas. Aprende con expertos, a tu ritmo y con certificación.</p>
              <div className="hero-cta">
                <Link to={isAuthenticated ? (isAdmin ? '/admin' : '/cursos') : '/login'} className="btn btn-primary btn-lg">
                  {isAuthenticated ? 'Ir a mi panel' : 'Ver cursos'}
                </Link>
                <a href="/#nosotros" className="btn btn-ghost btn-lg">Conocer más</a>
              </div>
              <dl className="hero-stats">
                <div><dt>Cursos</dt><dd>+50</dd></div>
                <div><dt>Alumnos</dt><dd>+2.000</dd></div>
                <div><dt>Instructores</dt><dd>+30</dd></div>
              </dl>
            </div>
            <img src={heroImg} alt="Ilustración de una computadora con un curso en línea y un birrete de graduación" className="hero-img" width={560} height={440} />
          </div>
        </section>

        <section id="nosotros" className="section">
          <div className="container about-grid">
            <img src={aboutImg} alt="Ilustración de un grupo de personas aprendiendo en un aula" loading="lazy" width={520} height={380} />
            <div>
              <h2>Sobre nosotros</h2>
              <p className="muted">Somos un centro de capacitación comprometido con el desarrollo profesional. Diseñamos programas prácticos, alineados con las necesidades reales del mercado laboral.</p>
              <ul className="check-list">
                <li><Icon name="check" size={18} /> Más de 10 años formando profesionales.</li>
                <li><Icon name="check" size={18} /> Contenido actualizado y orientado a la práctica.</li>
                <li><Icon name="check" size={18} /> Acompañamiento personalizado durante todo el curso.</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="areas" className="section section-alt">
          <div className="container">
            <header className="section-head">
              <h2>Áreas de formación</h2>
              <p className="muted">Programas diseñados para cada necesidad profesional.</p>
            </header>
            <div className="grid grid-4">
              {AREAS.map((a) => (
                <article key={a.title} className="feature-card">
                  <span className="feature-icon"><Icon name={a.icon} size={26} /></span>
                  <h3>{a.title}</h3>
                  <p className="muted">{a.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="beneficios" className="section">
          <div className="container">
            <header className="section-head">
              <h2>¿Por qué elegirnos?</h2>
              <p className="muted">Una experiencia de aprendizaje pensada para que avances.</p>
            </header>
            <div className="grid grid-4">
              {BENEFITS.map((b) => (
                <article key={b.title} className="feature-card">
                  <span className="feature-icon green"><Icon name={b.icon} size={26} /></span>
                  <h3>{b.title}</h3>
                  <p className="muted">{b.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container cta">
            <h2>¿Listo para comenzar?</h2>
            <p>Inicia sesión y explora el catálogo completo de cursos disponibles.</p>
            <Link to="/login" className="btn btn-light btn-lg">Iniciar sesión</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
