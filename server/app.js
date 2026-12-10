import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { seedUsers, seedCourses } from './seed.js';

const SECRET = process.env.JWT_SECRET || 'capacitapro-dev-secret-change-me';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_FILE = process.env.VERCEL ? path.join(os.tmpdir(), 'capacitapro-db.json') : path.join(__dirname, 'db.json');

/* ---------- "Base de datos" en archivo JSON (memoria si no se puede escribir) ---------- */
function loadDb() {
  try {
    return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
  } catch {
    return { users: seedUsers(), courses: seedCourses() };
  }
}
const db = loadDb();
function save() {
  try { fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2)); } catch { /* memoria */ }
}
const nextId = (list) => list.reduce((m, x) => Math.max(m, x.id), 0) + 1;

/* ---------- Validación ---------- */
const MODALITIES = ['Presencial', 'Virtual', 'Híbrido'];
const STATUSES = ['Abierto', 'En curso', 'Finalizado'];

function validateCourse(b = {}) {
  const errors = [];
  const str = (v) => (typeof v === 'string' ? v.trim() : '');
  if (str(b.title).length < 5) errors.push('El título debe tener al menos 5 caracteres');
  if (str(b.description).length < 10) errors.push('La descripción debe tener al menos 10 caracteres');
  if (str(b.category).length < 3) errors.push('La categoría debe tener al menos 3 caracteres');
  if (str(b.instructor).length < 3) errors.push('El instructor debe tener al menos 3 caracteres');
  if (!MODALITIES.includes(b.modality)) errors.push('Modalidad inválida');
  if (!STATUSES.includes(b.status)) errors.push('Estado inválido');
  if (!Number.isFinite(+b.durationHours) || +b.durationHours < 1) errors.push('La duración debe ser mayor a 0');
  if (!Number.isFinite(+b.price) || +b.price < 0) errors.push('El precio no puede ser negativo');
  if (!Number.isInteger(+b.capacity) || +b.capacity < 1) errors.push('El cupo debe ser un entero mayor a 0');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(b.startDate || '')) errors.push('Fecha de inicio inválida');
  return errors;
}
const clean = (b) => ({
  title: b.title.trim(), description: b.description.trim(), category: b.category.trim(),
  instructor: b.instructor.trim(), modality: b.modality, status: b.status,
  durationHours: +b.durationHours, price: +b.price, capacity: +b.capacity, startDate: b.startDate,
});

/* ---------- Middlewares de seguridad ---------- */
function auth(req, res, next) {
  const h = req.headers.authorization || '';
  const token = h.startsWith('Bearer ') ? h.slice(7) : null;
  if (!token) return res.status(401).json({ message: 'Token no proporcionado' });
  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch {
    res.status(401).json({ message: 'Token inválido o expirado' });
  }
}
const requireRole = (role) => (req, res, next) =>
  req.user.role === role ? next() : res.status(403).json({ message: 'No tienes permisos para esta acción' });

/* ---------- App ---------- */
const app = express();
app.use(cors());
app.use(express.json());

const router = express.Router();

// API de usuarios / autenticación
router.post('/auth/login', (req, res) => {
  const { email, password } = req.body || {};
  const user = db.users.find((u) => u.email === String(email || '').toLowerCase().trim());
  if (!user || !bcrypt.compareSync(String(password || ''), user.password)) {
    return res.status(401).json({ message: 'Correo o contraseña incorrectos' });
  }
  const payload = { sub: user.id, name: user.name, email: user.email, role: user.role };
  const token = jwt.sign(payload, SECRET, { expiresIn: '2h' });
  res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});

router.get('/users', auth, requireRole('admin'), (_req, res) =>
  res.json(db.users.map(({ password: _p, ...u }) => u)));

// API de cursos (registros a gestionar)
router.get('/courses', auth, (_req, res) => res.json(db.courses));

router.get('/courses/:id', auth, (req, res) => {
  const course = db.courses.find((c) => c.id === +req.params.id);
  course ? res.json(course) : res.status(404).json({ message: 'Curso no encontrado' });
});

router.post('/courses', auth, requireRole('admin'), (req, res) => {
  const errors = validateCourse(req.body);
  if (errors.length) return res.status(400).json({ message: errors.join('. ') });
  const course = { id: nextId(db.courses), ...clean(req.body) };
  db.courses.push(course);
  save();
  res.status(201).json(course);
});

router.put('/courses/:id', auth, requireRole('admin'), (req, res) => {
  const idx = db.courses.findIndex((c) => c.id === +req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Curso no encontrado' });
  const errors = validateCourse(req.body);
  if (errors.length) return res.status(400).json({ message: errors.join('. ') });
  db.courses[idx] = { id: db.courses[idx].id, ...clean(req.body) };
  save();
  res.json(db.courses[idx]);
});

router.delete('/courses/:id', auth, requireRole('admin'), (req, res) => {
  const idx = db.courses.findIndex((c) => c.id === +req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Curso no encontrado' });
  db.courses.splice(idx, 1);
  save();
  res.status(204).end();
});

app.use('/api', router);
app.use((_req, res) => res.status(404).json({ message: 'Ruta no encontrada' }));

export default app;
