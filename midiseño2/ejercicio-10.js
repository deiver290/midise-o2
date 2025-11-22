// EJERCICIO 10: Sistema de Gestión de Biblioteca


// Creamos clases para representar libros, usuarios y préstamos

class Libro {
  constructor(titulo, autor, disponible = true) {
    this.titulo = titulo;
    this.autor = autor;
    this.disponible = disponible;
  }
}

class Usuario {
  constructor(nombre) {
    this.nombre = nombre;
  }
}

class Prestamo {
  constructor(usuario, libro) {
    this.usuario = usuario;
    this.libro = libro;
  }
}

// Creamos algunos libros
let libro1 = new Libro("Cien Años de Soledad", "Gabriel García Márquez");
let libro2 = new Libro("El Principito", "Antoine de Saint-Exupéry");

// Creamos un usuario
let usuario1 = new Usuario("Luis");

// Verificamos disponibilidad antes de hacer préstamo
if (libro1.disponible) {
  libro1.disponible = false;
  let prestamo1 = new Prestamo(usuario1, libro1);
  console.log(`${usuario1.nombre} ha tomado prestado "${libro1.titulo}"`);
} else {
  console.log(`El libro "${libro1.titulo}" no está disponible.`);
}

// Reporte de libros
let libros = [libro1, libro2];
let disponibles = libros.filter(lib => lib.disponible);
console.log("📚 Libros disponibles:", disponibles.map(l => l.titulo));

