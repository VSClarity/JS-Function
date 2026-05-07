// 1

function task1(a, b) {
  if (typeof a === typeof b) {
    if (a > b) {
      return a;
    } else {
      return b;
    }
  } else {
    return null;
  }
}
console.log(task1(2, 5));

