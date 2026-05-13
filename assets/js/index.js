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
