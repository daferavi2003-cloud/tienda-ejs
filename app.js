const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();

// Configuración del motor de plantillas (EJS)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware para archivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// Cargar datos desde JSON
const productos = JSON.parse(fs.readFileSync('./data/productos.json', 'utf-8'));

// Rutas principales
app.get('/', (req, res) => {
  res.render('pages/home', { titulo: 'Inicio' });
});

app.get('/productos', (req, res) => {
  res.render('pages/productos', { titulo: 'Productos', productos });
});

app.get('/contacto', (req, res) => {
  res.render('pages/contacto', { titulo: 'Contacto' });
});

// Servidor
app.listen(3000, () => {
  console.log('✅ Servidor en http://localhost:3000');
});
