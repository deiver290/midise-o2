// EJERCICIO 8: Operadores y Expresiones


let num1 = 10;
let num2 = 5;

// Realizamos operaciones básicas
console.log("Suma:", num1 + num2);
console.log("Resta:", num1 - num2);
console.log("Multiplicación:", num1 * num2);

// Verificamos que no se divida por 0
if (num2 !== 0) {
  console.log("División:", num1 / num2);
} else {
  console.log("Error: No se puede dividir por cero");
}

console.log("Módulo (resto):", num1 % num2);

// Promedio de ambos números
let promedio = (num1 + num2) / 2;
console.log("Promedio:", promedio);

// Determinar cuál es mayor
if (num1 > num2) console.log(`${num1} es mayor que ${num2}`);
else if (num1 < num2) console.log(`${num1} es menor que ${num2}`);
else console.log("Ambos números son iguales");
