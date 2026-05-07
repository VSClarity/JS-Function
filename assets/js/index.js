// 2

function task2() {
  let inNumber = Number(prompt("Введите число:"));
  if (inNumber > 0) {
    alert("Додатнє");
  } else if (inNumber < 0) {
    alert("Від'ємне");
  } else if (inNumber === 0) {
    alert("нуль");
  } else {
    alert("не число");
  }
}

task2();

