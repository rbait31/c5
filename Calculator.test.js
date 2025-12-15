import { describe, it, expect, beforeEach } from 'vitest';
import { Calculator } from './Calculator.js';

describe('Calculator', () => {
  let calculator;

  beforeEach(() => {
    calculator = new Calculator();
  });

  describe('add', () => {
    it('должен складывать два положительных числа', () => {
      expect(calculator.add(2, 3)).toBe(5);
    });

    it('должен складывать отрицательное и положительное число', () => {
      expect(calculator.add(-5, 3)).toBe(-2);
    });

    it('должен складывать два отрицательных числа', () => {
      expect(calculator.add(-2, -3)).toBe(-5);
    });

    it('должен складывать нули', () => {
      expect(calculator.add(0, 0)).toBe(0);
    });

    it('должен складывать десятичные числа', () => {
      expect(calculator.add(1.5, 2.7)).toBeCloseTo(4.2);
    });

    it('должен складывать большое число с нулем', () => {
      expect(calculator.add(1000000, 0)).toBe(1000000);
    });

    it('должен складывать положительное число с нулем', () => {
      expect(calculator.add(5, 0)).toBe(5);
    });

    it('должен складывать отрицательное число с нулем', () => {
      expect(calculator.add(-5, 0)).toBe(-5);
    });

    it('должен правильно обрабатывать проблемные десятичные числа (0.1 + 0.2)', () => {
      expect(calculator.add(0.1, 0.2)).toBeCloseTo(0.3, 10);
    });

    it('должен складывать отрицательные десятичные числа', () => {
      expect(calculator.add(-1.5, -2.7)).toBeCloseTo(-4.2);
    });

    it('должен складывать очень маленькие десятичные числа', () => {
      expect(calculator.add(0.001, 0.002)).toBeCloseTo(0.003);
    });

    it('должен складывать числа с большим количеством знаков после запятой', () => {
      expect(calculator.add(1.123456789, 2.987654321)).toBeCloseTo(4.11111111);
    });
  });

  describe('subtract', () => {
    it('должен вычитать два положительных числа', () => {
      expect(calculator.subtract(5, 3)).toBe(2);
    });

    it('должен вычитать, когда результат отрицательный', () => {
      expect(calculator.subtract(3, 5)).toBe(-2);
    });

    it('должен вычитать отрицательные числа', () => {
      expect(calculator.subtract(-5, -3)).toBe(-2);
    });

    it('должен вычитать отрицательное из положительного', () => {
      expect(calculator.subtract(5, -3)).toBe(8);
    });

    it('должен вычитать ноль', () => {
      expect(calculator.subtract(10, 0)).toBe(10);
    });

    it('должен вычитать из нуля', () => {
      expect(calculator.subtract(0, 5)).toBe(-5);
    });

    it('должен вычитать десятичные числа', () => {
      expect(calculator.subtract(5.5, 2.3)).toBeCloseTo(3.2);
    });

    it('должен вычитать два нуля', () => {
      expect(calculator.subtract(0, 0)).toBe(0);
    });

    it('должен вычитать отрицательное из отрицательного', () => {
      expect(calculator.subtract(-3, -5)).toBe(2);
    });

    it('должен правильно вычитать проблемные десятичные числа', () => {
      expect(calculator.subtract(0.3, 0.1)).toBeCloseTo(0.2, 10);
    });

    it('должен вычитать отрицательные десятичные числа', () => {
      expect(calculator.subtract(-1.5, -2.7)).toBeCloseTo(1.2);
    });

    it('должен вычитать очень маленькие десятичные числа', () => {
      expect(calculator.subtract(0.003, 0.001)).toBeCloseTo(0.002);
    });
  });

  describe('multiply', () => {
    it('должен умножать два положительных числа', () => {
      expect(calculator.multiply(4, 5)).toBe(20);
    });

    it('должен умножать положительное на отрицательное', () => {
      expect(calculator.multiply(4, -5)).toBe(-20);
    });

    it('должен умножать два отрицательных числа', () => {
      expect(calculator.multiply(-4, -5)).toBe(20);
    });

    it('должен умножать на ноль', () => {
      expect(calculator.multiply(10, 0)).toBe(0);
    });

    it('должен умножать ноль на число', () => {
      expect(calculator.multiply(0, 10)).toBe(0);
    });

    it('должен умножать на единицу', () => {
      expect(calculator.multiply(5, 1)).toBe(5);
    });

    it('должен умножать единицу на число', () => {
      expect(calculator.multiply(1, 5)).toBe(5);
    });

    it('должен умножать десятичные числа', () => {
      expect(calculator.multiply(2.5, 4)).toBe(10);
    });

    it('должен умножать большие числа', () => {
      expect(calculator.multiply(1000, 1000)).toBe(1000000);
    });

    it('должен умножать отрицательное число на единицу', () => {
      expect(calculator.multiply(-5, 1)).toBe(-5);
    });

    it('должен умножать десятичные числа с точностью', () => {
      expect(calculator.multiply(0.1, 0.2)).toBeCloseTo(0.02);
    });

    it('должен умножать отрицательные десятичные числа', () => {
      expect(calculator.multiply(-2.5, -4.2)).toBeCloseTo(10.5);
    });

    it('должен умножать очень маленькие десятичные числа', () => {
      expect(calculator.multiply(0.001, 0.002)).toBeCloseTo(0.000002);
    });

    it('должен умножать число на десятичную дробь меньше единицы', () => {
      expect(calculator.multiply(100, 0.5)).toBe(50);
    });
  });

  describe('divide', () => {
    it('должен делить два положительных числа', () => {
      expect(calculator.divide(10, 2)).toBe(5);
    });

    it('должен делить положительное на отрицательное', () => {
      expect(calculator.divide(10, -2)).toBe(-5);
    });

    it('должен делить отрицательное на положительное', () => {
      expect(calculator.divide(-10, 2)).toBe(-5);
    });

    it('должен делить два отрицательных числа', () => {
      expect(calculator.divide(-10, -2)).toBe(5);
    });

    it('должен делить десятичные числа', () => {
      expect(calculator.divide(7.5, 2.5)).toBeCloseTo(3);
    });

    it('должен делить единицу на число', () => {
      expect(calculator.divide(1, 4)).toBe(0.25);
    });

    it('должен выбрасывать ошибку при делении на ноль', () => {
      expect(() => calculator.divide(10, 0)).toThrow('Деление на ноль невозможно');
    });

    it('должен выбрасывать ошибку при делении нуля на ноль', () => {
      expect(() => calculator.divide(0, 0)).toThrow('Деление на ноль невозможно');
    });

    it('должен выбрасывать ошибку при делении отрицательного числа на ноль', () => {
      expect(() => calculator.divide(-10, 0)).toThrow('Деление на ноль невозможно');
    });

    it('должен делить ноль на положительное число', () => {
      expect(calculator.divide(0, 5)).toBe(0);
    });

    it('должен делить ноль на отрицательное число', () => {
      expect(calculator.divide(0, -5)).toBe(-0);
    });

    it('должен делить число, когда результат меньше единицы', () => {
      expect(calculator.divide(1, 3)).toBeCloseTo(0.3333333333333333);
    });

    it('должен делить большое число на маленькое', () => {
      expect(calculator.divide(1000, 2)).toBe(500);
    });

    it('должен делить с результатом в виде десятичной дроби', () => {
      expect(calculator.divide(1, 8)).toBe(0.125);
    });

    it('должен делить десятичное число на десятичное', () => {
      expect(calculator.divide(0.6, 0.2)).toBeCloseTo(3);
    });

    it('должен делить отрицательные десятичные числа', () => {
      expect(calculator.divide(-7.5, -2.5)).toBeCloseTo(3);
    });

    it('должен делить число на очень маленькое десятичное', () => {
      expect(calculator.divide(1, 0.1)).toBeCloseTo(10);
    });

    it('должен делить очень маленькое число на большое', () => {
      expect(calculator.divide(0.001, 1000)).toBeCloseTo(0.000001);
    });

    it('должен правильно обрабатывать деление с периодической дробью', () => {
      expect(calculator.divide(1, 3)).toBeCloseTo(0.3333333333333333, 10);
    });

    it('должен делить десятичное число, дающее длинную дробь', () => {
      expect(calculator.divide(1, 7)).toBeCloseTo(0.14285714285714285);
    });
  });

  describe('power', () => {
    it('должен возводить положительное число в положительную степень', () => {
      expect(calculator.power(2, 3)).toBe(8);
    });

    it('должен возводить число в степень ноль', () => {
      expect(calculator.power(5, 0)).toBe(1);
    });

    it('должен возводить число в первую степень', () => {
      expect(calculator.power(5, 1)).toBe(5);
    });

    it('должен возводить число в отрицательную степень', () => {
      expect(calculator.power(2, -2)).toBe(0.25);
    });

    it('должен возводить отрицательное число в четную степень', () => {
      expect(calculator.power(-2, 2)).toBe(4);
    });

    it('должен возводить отрицательное число в нечетную степень', () => {
      expect(calculator.power(-2, 3)).toBe(-8);
    });

    it('должен возводить в дробную степень', () => {
      expect(calculator.power(9, 0.5)).toBe(3);
    });

    it('должен возводить ноль в положительную степень', () => {
      expect(calculator.power(0, 5)).toBe(0);
    });

    it('должен возводить единицу в любую степень', () => {
      expect(calculator.power(1, 100)).toBe(1);
    });

    it('должен возводить десятичное число в степень', () => {
      expect(calculator.power(2.5, 2)).toBeCloseTo(6.25);
    });

    it('должен возводить в отрицательную десятичную степень', () => {
      expect(calculator.power(4, -0.5)).toBeCloseTo(0.5);
    });

    it('должен возводить отрицательное десятичное в степень', () => {
      expect(calculator.power(-2.5, 2)).toBeCloseTo(6.25);
    });
  });

  describe('squareRoot', () => {
    it('должен извлекать корень из положительного числа', () => {
      expect(calculator.squareRoot(9)).toBe(3);
    });

    it('должен извлекать корень из нуля', () => {
      expect(calculator.squareRoot(0)).toBe(0);
    });

    it('должен извлекать корень из единицы', () => {
      expect(calculator.squareRoot(1)).toBe(1);
    });

    it('должен извлекать корень из десятичного числа', () => {
      expect(calculator.squareRoot(2.25)).toBe(1.5);
    });

    it('должен выбрасывать ошибку при извлечении корня из отрицательного числа', () => {
      expect(() => calculator.squareRoot(-1)).toThrow('Нельзя извлечь корень из отрицательного числа');
    });

    it('должен выбрасывать ошибку при извлечении корня из отрицательного десятичного числа', () => {
      expect(() => calculator.squareRoot(-5.5)).toThrow('Нельзя извлечь корень из отрицательного числа');
    });

    it('должен извлекать корень из большого числа', () => {
      expect(calculator.squareRoot(10000)).toBe(100);
    });

    it('должен извлекать корень из десятичного числа с точностью', () => {
      expect(calculator.squareRoot(0.25)).toBeCloseTo(0.5);
    });

    it('должен извлекать корень из очень маленького десятичного числа', () => {
      expect(calculator.squareRoot(0.0001)).toBeCloseTo(0.01);
    });

    it('должен извлекать корень из числа, дающего бесконечную дробь', () => {
      expect(calculator.squareRoot(2)).toBeCloseTo(1.4142135623730951);
    });
  });

  describe('комбинированные операции', () => {
    it('должен выполнять последовательность операций', () => {
      const result = calculator.divide(
        calculator.add(calculator.multiply(2, 3), calculator.subtract(10, 2)),
        2
      );
      expect(result).toBe(7);
    });

    it('должен обрабатывать сложные выражения', () => {
      const result = calculator.multiply(
        calculator.add(5, 3),
        calculator.subtract(10, 4)
      );
      expect(result).toBe(48);
    });

    it('должен обрабатывать цепочку операций с делением', () => {
      const result = calculator.divide(
        calculator.multiply(calculator.add(2, 3), 4),
        calculator.subtract(10, 5)
      );
      expect(result).toBe(4);
    });

    it('должен выполнять операции с десятичными числами в цепочке', () => {
      const result = calculator.multiply(
        calculator.add(1.5, 2.5),
        calculator.subtract(5.5, 2.5)
      );
      expect(result).toBeCloseTo(12);
    });

    it('должен выполнять сложные операции с десятичными дробями', () => {
      const result = calculator.divide(
        calculator.add(calculator.multiply(0.5, 2), calculator.subtract(3.2, 1.2)),
        0.5
      );
      expect(result).toBeCloseTo(6);
    });
  });
});

