// 4

function task4(number1 = 3, number2 = 4, number3 = 5) {
  if (
    number1 + number2 > number3 &&
    number1 + number3 > number2 &&
    number2 + number3 > number1
  ) {
    return true;
  } else {
    return false;
  }
}

console.log(task4());
