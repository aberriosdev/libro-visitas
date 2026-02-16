const express = require('express');
const fs = require('fs');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.get('/', (req, res) => {
    const contenidoString = fs.readFileSync('mensajes.json', 'utf-8');
    const mensajes = JSON.parse(contenidoString);

    res.render('index', { mensajes });
});

app.post('/nuevo-mensaje', (req, res) => {
  const nuevoMensaje = {
    usuario: req.body.usuario,
    mensaje: req.body.mensaje
  };

  const contenidoString = fs.readFileSync('mensajes.json', 'utf-8');
  const mensajes = JSON.parse(contenidoString);

  mensajes.push(nuevoMensaje);

  fs.writeFileSync(
    'mensajes.json',
    JSON.stringify(mensajes, null, 2)
  );

  res.redirect('/');
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
