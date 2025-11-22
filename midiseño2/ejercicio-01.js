
let nombre = "Luis";      // Texto (String)
let edad = 20;             // Número entero
let promedio = 3.8;        // Número decimal
let semestre = 2;          // Otro número



if (promedio >= 4.5) {
  console.log(`👏 ${nombre} es un estudiante excelente. Tiene un promedio de ${promedio}`);
} else if (promedio >= 3.0) {
  console.log(`😊 ${nombre} va bien. Promedio: ${promedio}. ¡Sigue así en el semestre ${semestre}!`);
} else {
  console.log(`😟 ${nombre} necesita mejorar. Promedio: ${promedio}. ¡No te rindas!`);
}

