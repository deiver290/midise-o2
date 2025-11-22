// EJERCICIO 6: Programación Estructurada


// a) TABLA DE MULTIPLICAR
let numero = 5;
console.log(`Tabla de multiplicar del ${numero}:`);
for (let i = 1; i <= 10; i++) {
  console.log(`${numero} x ${i} = ${numero * i}`);
}

// b) NÚMEROS PRIMOS hasta un límite
let limite = 20;
console.log(`\nNúmeros primos hasta ${limite}:`);

for (let i = 2; i <= limite; i++) {
  let esPrimo = true;
  for (let j = 2; j < i; j++) {
    if (i % j === 0) {
      esPrimo = false;
      break;
    }
  }
  if (esPrimo) console.log(i);
}

