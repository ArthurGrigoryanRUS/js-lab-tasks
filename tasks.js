const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(num => num * 2);
console.log(doubled);

// Задача 2: Дан массив чисел. Оставьте только чётные.

const numbers2 = [1, 2, 3, 4, 5, 6, 7, 8];

// Ваше решение:
const evenNumbers = numbers2.filter(num => num % 2 === 0);

console.log(evenNumbers); // Ожидаемый вывод: [2, 4, 6, 8]

// Задача 3: Дан массив чисел. Найдите сумму всех элементов.

const numbers3 = [10, 20, 30, 40];

// Ваше решение:
const sum = numbers3.reduce((acc, num) => acc + num, 0);

console.log(sum); // Ожидаемый вывод: 100

// Задача 4: Дан массив чисел. Найдите максимальное число.

const numbers4 = [5, 12, 8, 130, 44];

// Ваше решение:
const maxNumber = numbers4.reduce((max, num) => num > max ? num : max, numbers4[0]);

console.log(maxNumber); // Ожидаемый вывод: 130

// Задача 5: Дан массив строк. Верните массив их длин.

const words = ["яблоко", "груша", "слива"];

// Ваше решение:
const lengths = words.map(word => word.length);

console.log(lengths); // Ожидаемый вывод: [6, 5, 5]

// Задача 6: Дан массив чисел. Верните новый массив без дубликатов.

const numbers6 = [1, 2, 2, 3, 4, 4, 5, 1];

// Ваше решение:
const uniqueNumbers = [...new Set(numbers6)];

console.log(uniqueNumbers); // Ожидаемый вывод: [1, 2, 3, 4, 5]

// Задача 7: Дан массив чисел. Верните сумму только положительных чисел.

const numbers7 = [1, -2, 3, -4, 5];

// Ваше решение (комбинируем filter и reduce):
const sumPositive = numbers7
  .filter(num => num > 0)
  .reduce((acc, num) => acc + num, 0);

console.log(sumPositive); // Ожидаемый вывод: 9

// Задача 8: Дан массив объектов. Верните массив имен.

const users = [
  { name: "Анна", age: 25 },
  { name: "Иван", age: 30 },
  { name: "Олег", age: 22 }
];

// Ваше решение:
const names = users.map(user => user.name);

console.log(names); // Ожидаемый вывод: ["Анна", "Иван", "Олег"]

// Задача 9: Дан массив объектов. Верните пользователей старше 18 лет.

const people = [
  { name: "Анна", age: 25 },
  { name: "Иван", age: 16 },
  { name: "Олег", age: 22 },
  { name: "Мария", age: 15 }
];

// Ваше решение:
const adults = people.filter(person => person.age > 18);

console.log(adults);
// Ожидаемый вывод: [{ name: 'Анна', age: 25 }, { name: 'Олег', age: 22 }]

// Задача 10: Дан массив объектов. Найдите пользователя по id.

const usersList = [
  { id: 1, name: "Анна" },
  { id: 2, name: "Иван" },
  { id: 3, name: "Олег" }
];

// Ваше решение:
const foundUser = usersList.find(user => user.id === 2);

console.log(foundUser); // Ожидаемый вывод: { id: 2, name: 'Иван' }

// Задача 11: Дан объект. Верните массив его ключей.

const userInfo = {
  name: "Артур",
  age: 25,
  city: "Москва"
};

// Ваше решение:
const keys = Object.keys(userInfo);

console.log(keys); // Ожидаемый вывод: ['name', 'age', 'city']

// Задача 12: Дан объект. Верните массив его значений.

const userInfo2 = {
  name: "Артур",
  age: 25,
  city: "Москва"
};

// Ваше решение:
const values = Object.values(userInfo2);

console.log(values); // Ожидаемый вывод: ['Артур', 25, 'Москва']

// Задача 13: Дан объект. Верните массив пар [ключ, значение].

const userInfo3 = {
  name: "Артур",
  age: 25,
  city: "Москва"
};

// Ваше решение:
const entries = Object.entries(userInfo3);

console.log(entries);
// Ожидаемый вывод: [['name', 'Артур'], ['age', 25], ['city', 'Москва']]

// Задача 14: Дан объект. Верните сумму его значений.

const prices = { a: 10, b: 20, c: 30 };

// Ваше решение (цепочка: получаем значения -> считаем сумму):
const total = Object.values(prices).reduce((acc, price) => acc + price, 0);

console.log(total); // Ожидаемый вывод: 60

// Задача 15: Дан массив объектов. Верните общую сумму зарплат.

const employees = [
  { name: "Анна", salary: 50000 },
  { name: "Иван", salary: 60000 },
  { name: "Олег", salary: 55000 }
];

// Ваше решение:
const totalSalary = employees.reduce((acc, employee) => acc + employee.salary, 0);

console.log(totalSalary); // Ожидаемый вывод: 165000