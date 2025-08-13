import { isValidCPF, isValidCNPJ, isValid } from "../src/index.js";

describe("Validação de CPF", () => {
  test("CPF válido", () => {
    expect(isValidCPF("529.982.247-25")).toBe(true);
  });

  test("CPF inválido", () => {
    expect(isValidCPF("111.111.111-11")).toBe(false);
  });
});

describe("Validação de CNPJ", () => {
  test("CNPJ válido", () => {
    expect(isValidCNPJ("04.252.011/0001-10")).toBe(true);
  });

  test("CNPJ inválido", () => {
    expect(isValidCNPJ("00.000.000/0000-00")).toBe(false);
  });
});

describe("Validação automática", () => {
  test("Detecta CPF", () => {
    expect(isValid("52998224725")).toBe(true);
  });

  test("Detecta CNPJ", () => {
    expect(isValid("04252011000110")).toBe(true);
  });

  test("Valor inválido", () => {
    expect(isValid("123")).toBe(false);
  });
});