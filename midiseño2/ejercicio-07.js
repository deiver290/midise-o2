
let estudiantes = [
  { nombre: "Ana", promedio: 4.8 },
  { nombre: "Luis", promedio: 3.2 },
  { nombre: "María", promedio: 2.9 },
];

let estudiantesConEstado = estudiantes.map(est => {
  let estado = est.promedio >= 3 ? "Aprobado" : "Reprobado";
  return { ...est, estado: estado };
});

console.log(estudiantesConEstado);

