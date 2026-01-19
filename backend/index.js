const express = require('express');
const app = express();
const PORT = 3001;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Servidor backend funcionando correctamente');
});

app.get('/tareas', (req, res) => {
  res.json([
    { id: 1, nombre: 'Estudiar React' },
    { id: 2, nombre: 'Diseñar UI' }
  ]);
});

app.post('/tareas', (req, res) => {
  const nuevaTarea = req.body;
  res.status(201).json({
    mensaje: 'Tarea creada correctamente',
    tarea: nuevaTarea
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
