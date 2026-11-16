function multiplyNumeric(obj) {
  for (let o in obj) {
    if (typeof obj[o] === "number") {
      obj[o] *= 2;
    }
  }
}

// function multiplyNumeric(obj) {
//   for (let prop of Object.keys(obj)) {
//     if (typeof obj[prop] === "number") {
//       obj[prop] *= 2;
//     }
//   }
// }

let menu = {
  width: 200,
  height: 300,
  title: "Mi menú",
};

multiplyNumeric(menu);
console.log(menu);
