// 1

// Написати функцію, яка приймає два значеня і повертає більше значення, якщо значення одного типу, в усіх інших випадках повертає null

function getMaxSameType(a, b) {
  if (typeof a === typeof b) {
    if (a > b) {
      return a;
    }
    if (b > a) {
      return b;
    }
  }
  return null;
}
console.log(getMaxSameType(2, 5));

// 2

// Написати функцію, яка просить користувача ввести число і виводить повідомлення яке він число ввів: "додатнє", "нуль" або "від'ємне", або виводить повідомлення "це не число"

function checkInputValue() {
  const inputUserNumber = prompt("Введите число:");
  if (
    inputUserNumber === "" ||
    inputUserNumber === null ||
    isNaN(Number(inputUserNumber))
  ) {
    alert("не число");
    return;
  }
  const number = Number(inputUserNumber);
  if (number > 0) {
    alert("Додатнє");
  } else if (number < 0) {
    alert("Від'ємне");
  } else {
    alert("нуль");
  }
}

// checkInputValue();

// 3

// Написати функцію, яка приймає параметром число і перевіряє чи є це число дільником 100. Повертає булеве значення.

function isDivisorOf100(number) {
  return 100 % number === 0;
}

console.log(isDivisorOf100(26));

// 4

// Написати функцію, яка перевіряє можливість існування трикутника.
// Функція приймає три числа - сторони трикутника, повертає булеве значення. Значення за замовчуванням 3,4,5.
// Трикутник існує тоді і тільки тоді, коли сума довжин будь-яких двох його сторін більша за третю.

function isValidTriangle(number1 = 3, number2 = 4, number3 = 5) {
  return (
    number1 + number2 > number3 &&
    number1 + number3 > number2 &&
    number2 + number3 > number1 &&
    number1 > 0 &&
    number2 > 0 &&
    number3 > 0
  );
}

console.log(isValidTriangle());
