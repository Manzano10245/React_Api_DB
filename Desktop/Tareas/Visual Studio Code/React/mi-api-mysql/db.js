// Importamos el paquete 'mysql2' para conectarnos a MySQL.
// 'mysql2' es una versión mejorada del paquete 'mysql', compatible con promesas.
const mysql = require('mysql2');

// Creamos una conexión a la base de datos MySQL usando los datos de configuración.
const connection = mysql.createConnection({
  host: 'localhost',       // Dirección del servidor de MySQL (usualmente localhost si es local).
  user: 'root',            // Usuario con el que nos conectamos a la base de datos.
  password: '',            // Contraseña del usuario (en este caso está vacía).
  database: 'mi-api-mysql' // Nombre de la base de datos que se va a usar.
});

// Iniciamos la conexión con la base de datos.
connection.connect(err => {
  // Si ocurre un error al conectarse, lo mostramos por consola y detenemos el proceso.
  if (err) {
    console.error('Error al conectar a MySQL:', err.message);
    return;
  }

  // Si la conexión es exitosa, lo indicamos por consola.
  console.log('Conectado a la base de datos MySQL');
});

// Exportamos la conexión para poder usarla en otros archivos (como en el servidor Express).
module.exports = connection;