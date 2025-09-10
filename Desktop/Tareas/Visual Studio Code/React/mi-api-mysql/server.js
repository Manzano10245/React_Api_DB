// Importamos el módulo 'express' para crear un servidor web.
const express = require('express');

// Importamos la conexión a la base de datos desde un archivo externo (db.js).
const connection = require('./db');

// Creamos una instancia de la aplicación Express.
const app = express();

// Definimos el puerto en el que se ejecutará el servidor.
const PORT = 3000;

// Middleware para que Express pueda interpretar los datos JSON enviados en las peticiones.
app.use(express.json());


// Ruta principal (GET '/').
// Cuando un usuario visita la raíz del sitio, se le responde con un mensaje de bienvenida.
app.get('/', (req, res) => {
  res.send('Servidor Express conectado a MySQL. Para que mires los datos de la BD en la ruta pon: /productos');
});


// Ruta para obtener todos los productos desde la base de datos (GET '/productos').
app.get('/productos', (req, res) => {
  
  // Ejecutamos una consulta SQL para seleccionar todos los registros de la tabla 'productos'.
  connection.query('SELECT * FROM productos', (err, results) => {
    
    // Si hay un error al ejecutar la consulta, lo mostramos por consola
    // y enviamos una respuesta con código 500 (error interno del servidor).
    if (err) {
      console.error('Error al consultar productos:', err.message);
      res.status(500).json({ error: 'Error en el servidor' });
      return; // Terminamos la ejecución de la función si ocurre un error.
    }

    // Si la consulta fue exitosa, enviamos los resultados como respuesta en formato JSON.
    res.json(results);
  });
});


// Iniciamos el servidor para que escuche en el puerto definido.
// Cuando el servidor esté corriendo, se mostrará un mensaje en la consola.
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
