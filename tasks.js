const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(num => num * 2);
console.log(doubled);

// Задача 2: Дан массив чисел. Оставьте только чётные.

const numbers2 = [1, 2, 3, 4, 5, 6, 7, 8];

// Ваше решение:
const evenNumbers = numbers2.filter(num => num % 2 === 0);

console.log(evenNumbers); // Ожидаемый вывод: [2, 4, 6, 8]