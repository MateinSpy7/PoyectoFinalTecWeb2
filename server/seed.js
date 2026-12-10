import bcrypt from 'bcryptjs';

export const seedUsers = () => [
  { id: 1, name: 'Administrador', email: 'admin@capacitapro.com', password: bcrypt.hashSync('Admin123', 8), role: 'admin' },
  { id: 2, name: 'Invitado', email: 'invitado@capacitapro.com', password: bcrypt.hashSync('Invitado123', 8), role: 'guest' },
];

const c = (id, title, category, instructor, modality, durationHours, price, startDate, capacity, status, description) => ({
  id, title, category, instructor, modality, durationHours, price, startDate, capacity, status, description,
});

export const seedCourses = () => [
  c(1, 'Excel Avanzado para Empresas', 'Ofimática', 'María Fernández', 'Virtual', 40, 350, '2027-01-12', 30, 'Abierto', 'Tablas dinámicas, macros y análisis de datos aplicados a la gestión empresarial.'),
  c(2, 'Liderazgo y Trabajo en Equipo', 'Habilidades Blandas', 'Carlos Rojas', 'Presencial', 24, 280, '2027-01-20', 25, 'Abierto', 'Técnicas de liderazgo, comunicación efectiva y gestión de equipos de alto rendimiento.'),
  c(3, 'Desarrollo Web con React', 'Tecnología', 'Lucía Méndez', 'Virtual', 60, 520, '2026-11-03', 20, 'En curso', 'Construcción de aplicaciones modernas con React, TypeScript y consumo de APIs REST.'),
  c(4, 'Seguridad Industrial y Salud Ocupacional', 'Seguridad', 'Ing. Jorge Salinas', 'Presencial', 32, 400, '2027-02-02', 40, 'Abierto', 'Normativa, identificación de riesgos y planes de prevención en entornos laborales.'),
  c(5, 'Gestión de Proyectos con Metodologías Ágiles', 'Gestión', 'Andrea Vargas', 'Híbrido', 36, 450, '2026-12-15', 28, 'Abierto', 'Scrum, Kanban y herramientas para planificar y entregar proyectos con valor.'),
  c(6, 'Atención al Cliente de Excelencia', 'Habilidades Blandas', 'Patricia Luna', 'Virtual', 16, 150, '2026-09-10', 50, 'Finalizado', 'Estrategias de servicio, manejo de reclamos y fidelización de clientes.'),
  c(7, 'Contabilidad Básica para No Contadores', 'Finanzas', 'Roberto Quispe', 'Presencial', 30, 300, '2027-01-25', 35, 'Abierto', 'Conceptos contables, lectura de estados financieros y control de costos.'),
  c(8, 'Introducción a la Ciberseguridad', 'Tecnología', 'Diego Paredes', 'Virtual', 28, 380, '2027-02-10', 30, 'Abierto', 'Buenas prácticas, detección de amenazas y protección de la información.'),
  c(9, 'Inglés Corporativo Nivel Intermedio', 'Idiomas', 'Sarah Mitchell', 'Híbrido', 80, 600, '2026-10-05', 18, 'En curso', 'Comunicación en inglés para reuniones, correos y presentaciones profesionales.'),
  c(10, 'Marketing Digital y Redes Sociales', 'Marketing', 'Valeria Soto', 'Virtual', 32, 340, '2027-01-18', 40, 'Abierto', 'Estrategia de contenidos, publicidad digital y métricas para pequeñas empresas.'),
  c(11, 'Power BI: Visualización de Datos', 'Tecnología', 'Fernando Arce', 'Virtual', 24, 360, '2026-08-20', 25, 'Finalizado', 'Dashboards interactivos y modelado de datos con Power BI.'),
  c(12, 'Oratoria y Presentaciones Efectivas', 'Habilidades Blandas', 'Camila Ibáñez', 'Presencial', 12, 120, '2027-02-15', 30, 'Abierto', 'Pierde el miedo a hablar en público y estructura mensajes que convencen.'),
];
