// Ejercicio 5: Simular dado
function rollDice(faces) {
  return Math.floor(Math.random() * faces) + 1;
}

console.log("Resultado dado 6 caras:", rollDice(6));
console.log("Resultado dado 20 caras:", rollDice(20));
