console.log('Домашнє завдання 17');

/*
 * Завдання 1. Реалізувати counter(n) через замикання.
 * Без аргументу значення збільшується на 1; скінченне число встановлює його.
 */
const counter = (function () {
  let count = 0;

  return function (n) {
    if (arguments.length === 0) {
      return ++count;
    }

    if (typeof n === 'number' && Number.isFinite(n)) {
      count = n;
      return count;
    }

    return count;
  };
})();

/*
 * Завдання 2. Реалізувати counterFactory з початковим значенням 0.
 * value() читає стан; value(n) задає скінченне число або повертає false
 * без зміни стану; increment() і decrement() змінюють стан на 1.
 */
const counterFactory = (function () {
  let count = 0;

  return {
    value(n) {
      if (arguments.length === 0) {
        return count;
      }

      if (typeof n === 'number' && Number.isFinite(n)) {
        count = n;
        return count;
      }

      return false;
    },
    increment() {
      count += 1;
      return count;
    },
    decrement() {
      count -= 1;
      return count;
    }
  };
})();

/*
 * Завдання 3. Реалізувати myPow(a, b, myPrint) рекурсивно.
 * a – скінченне число; b – ціле число; myPrint(a,b,result) – функція.
 * Базовий випадок b === 0 повертає 1. Додатні та від'ємні степені підтримуються.
 * Неправильні типи аргументів і callback викликають TypeError.
 * Нецілий степінь або 0 у від'ємному степені викликає RangeError.
 * myPrint повертає рядок 'a^b=result', який повертається з myPow.
 */
function myPrint(a, b, result) {
  return `${a}^${b}=${result}`;
}

function myPow(a, b, myPrint) {
  if (typeof a !== 'number' || typeof b !== 'number' || typeof myPrint !== 'function') {
    throw new TypeError('Аргументи a і b мають бути числами, а myPrint — функцією');
  }

  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    throw new RangeError('Числа a та b мають бути скінченними');
  }

  if (!Number.isInteger(b)) {
    throw new RangeError('Степінь b має бути цілим числом');
  }

  if (a === 0 && b < 0) {
    throw new RangeError('Неможливо піднести 0 до від’ємного степеня');
  }

  function calcPow(base, exp) {
    if (exp === 0) return 1;
    if (exp > 0) return base * calcPow(base, exp - 1);
    return 1 / calcPow(base, -exp);
  }

  const result = calcPow(a, b);
  return myPrint(a, b, result);
}

/*
 * Завдання 4. myMax(arr) використовує Math.max.apply для непорожнього
 * масиву скінченних чисел. Порожній або некоректний масив повертає null.
 */
function myMax(arr) {
  if (!Array.isArray(arr) || arr.length === 0) {
    return null;
  }

  const allFiniteNumbers = arr.every((item) => typeof item === 'number' && Number.isFinite(item));
  if (!allFiniteNumbers) {
    return null;
  }

  return Math.max.apply(null, arr);
}

/*
 * Завдання 5. myMul(a, b) множить два числа. Через bind створити myDouble
 * і myTriple, зафіксувавши перший аргумент; їхні тіла не виконують множення.
 */
function myMul(a, b) {
  return a * b;
}

const myDouble = myMul.bind(null, 2);
const myTriple = myMul.bind(null, 3);

/*
 * Додати демонстрації очікуваних результатів і try/catch для RangeError.
 */
console.log('\n--- Завдання 1: counter ---');
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter(100)); // 100
console.log(counter()); // 101
console.log(counter(0)); // 0
console.log(counter()); // 1

console.log('\n--- Завдання 2: counterFactory ---');
console.log(counterFactory.value()); // 0
counterFactory.increment();
counterFactory.increment();
console.log(counterFactory.value()); // 2
counterFactory.decrement();
console.log(counterFactory.value()); // 1
console.log(counterFactory.value(100)); // 100
counterFactory.decrement();
console.log(counterFactory.value()); // 99
console.log(counterFactory.value('не число')); // false
console.log(counterFactory.value()); // 99

console.log('\n--- Завдання 3: myPow ---');
console.log(myPow(3, 4, myPrint)); // 3^4=81
console.log(myPow(2, 0, myPrint)); // 2^0=1
console.log(myPow(2, -2, myPrint)); // 2^-2=0.25

try {
  console.log(myPow(0, -1, myPrint));
} catch (error) {
  console.log(`Очікувана помилка (${error.name}): ${error.message}`);
}

console.log('\n--- Завдання 4: myMax ---');
console.log(myMax([12, 23, 100])); // 100
console.log(myMax([])); // null
console.log(myMax([10, NaN, 5])); // null

console.log('\n--- Завдання 5: myMul / myDouble / myTriple ---');
console.log(myDouble(4)); // 8
console.log(myTriple(4)); // 12







