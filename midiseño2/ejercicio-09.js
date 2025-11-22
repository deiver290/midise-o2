// EJERCICIO 9: Manejo de Arrays Complejos


let ventas = [
  { producto: "Camisa", categoria: "Ropa", cantidad: 5 },
  { producto: "Pantalón", categoria: "Ropa", cantidad: 3 },
  { producto: "Celular", categoria: "Electrónica", cantidad: 10 },
  { producto: "TV", categoria: "Electrónica", cantidad: 2 },
];

// Calcular totales por categoría
let totales = {};

ventas.forEach(v => {
  if (!totales[v.categoria]) {
    totales[v.categoria] = 0;
  }
  totales[v.categoria] += v.cantidad;
});

console.log("Totales por categoría:", totales);

// Producto más vendido
let masVendido = ventas.reduce((max, v) => (v.cantidad > max.cantidad ? v : max));
console.log("Producto más vendido:", masVendido.producto);
