function calculateHypotenuse(a, b) {
  // TODO: complete calculateHypotenuse so that it returns the hypotenuse length
  // for a triangle with sides of length a, b, and c, where c is the hypotenuse.
  // The solution should verify that inputs are valid numbers (both above zero).

  if (
    typeof a !== "number" ||
    typeof b !== "number" ||
    isNaN(a) ||
    isNaN(b) ||
    a <= 0 ||
    b <= 0
  ) {
    throw new Error("Both arguments must be valid numbers");
  }
  return +Math.sqrt(Math.pow(a, 2) + Math.pow(b, 2)).toFixed(3);
}

console.log(calculateHypotenuse(1, 1));

console.log(calculateHypotenuse(-2, 1));
