// EJERCICIO 4: Objetos y Propiedades


// Un OBJETO guarda información agrupada por nombre.

let producto = {
  nombre: "Camisa",
  precio: 50000,
  stock: 10,

  calcularDescuento: function (porcentaje) {
    return this.precio - (this.precio * porcentaje) / 100;
  },

  hayStock: function () {
    return this.stock > 0 ? "Disponible" : "Agotado";
  },

  mostrarInfo: function () {
    console.log(`Producto: ${this.nombre}`);
    console.log(`Precio: $${this.precio}`);
    console.log(`Estado: ${this.hayStock()}`);
  },
};

// Usamos las funciones del objeto
producto.mostrarInfo();
console.log("Precio con 20% de descuento:", producto.calcularDescuento(20));

