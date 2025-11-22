
let numeros = [5, 8, 2, 10, 3, 7];

// Encontrar el número mayor y menor
let mayor = Math.max(...numeros);
let menor = Math.min(...numeros);

// Calcular el promedio
let suma = numeros.reduce((total, num) => total + num, 0);
let promedio = suma / numeros.length;

// Filtrar números pares
let pares = numeros.filter(num => num % 2 === 0);

// Ordenar de menor a mayor
let ordenado = [...numeros].sort((a, b) => a - b);

console.log("Números:", numeros);
console.log("Mayor:", mayor);
console.log("Menor:", menor);
console.log("Promedio:", promedio);
console.log("Pares:", pares);
console.log("Ordenado:", ordenado);



