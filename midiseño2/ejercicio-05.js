// EJERCICIO 5: Condicionales - Calificaciones


// Vamos a asignar una letra según la nota (0 a 100)
let nota = 85;
let letra = "";

if (nota >= 90) letra = "A";
else if (nota >= 80) letra = "B";
else if (nota >= 70) letra = "C";
else if (nota >= 60) letra = "D";
else if (nota >= 0) letra = "F";
else letra = "Error";

// Determinar si aprobó
if (nota >= 60 && nota <= 100) {
  console.log(`Tu calificación es ${letra}. ¡Aprobaste! 🎉`);
} else if (nota < 60 && nota >= 0) {
  console.log(`Tu calificación es ${letra}. Reprobaste 😞`);
} else {
  console.log("Error: nota inválida");
}

