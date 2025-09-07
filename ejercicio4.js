// Ejercicio 4.1: Buscar índice de un texto en un array
function findArrayIndex(array, text) {
  return array.indexOf(text);
}

const mainCharacters = [
  "Luke",
  "Leia",
  "Han Solo",
  "Chewbacca",
  "Rey",
  "Anakin",
  "Obi-Wan",
];

console.log(findArrayIndex(mainCharacters, "Leia")); // 1
console.log(findArrayIndex(mainCharacters, "Rey")); // 4

// Ejercicio 4.2: Eliminar elemento del array
function removeItem(array, text) {
  const index = findArrayIndex(array, text);
  if (index !== -1) {
    array.splice(index, 1);
  }
  return array;
}

console.log(removeItem([...mainCharacters], "Han Solo"));
console.log(removeItem([...mainCharacters], "Obi-Wan"));
