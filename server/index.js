import app from './app.js';

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`API CapacitaPro en http://localhost:${PORT}/api`));
