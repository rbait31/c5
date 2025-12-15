export class Calculator {
  add(a, b) {
    return a + b;
  }

  subtract(a, b) {
    return a - b;
  }

  multiply(a, b) {
    return a * b;
  }

  divide(a, b) {
    if (b === 0) {
      throw new Error('Деление на ноль невозможно');
    }
    return a / b;
  }

  power(base, exponent) {
    return Math.pow(base, exponent);
  }

  squareRoot(number) {
    if (number < 0) {
      throw new Error('Нельзя извлечь корень из отрицательного числа');
    }
    return Math.sqrt(number);
  }
}





