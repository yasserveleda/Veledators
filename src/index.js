function onlyDigits(input) {
  return (input || "").replace(/\D+/g, "");
}

function allEqual(s) {
  return /^([0-9])\1+$/.test(s);
}

function computeCpfDigit(base, startWeight) {
  let sum = 0;
  for (let i = 0; i < base.length; i++) {
    sum += Number(base[i]) * (startWeight - i);
  }
  const mod = sum % 11;
  return mod < 2 ? 0 : 11 - mod;
}

export function isValidCPF(value) {
  const v = onlyDigits(value);
  if (v.length !== 11 || allEqual(v)) return false;
  const d1 = computeCpfDigit(v.slice(0, 9), 10);
  const d2 = computeCpfDigit(v.slice(0, 9) + d1, 11);
  return v.endsWith(`${d1}${d2}`);
}

function computeCnpjDigit(base) {
  const weights = base.length === 12
    ? [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
    : [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  let sum = 0;
  for (let i = 0; i < base.length; i++) {
    sum += Number(base[i]) * weights[i];
  }
  const mod = sum % 11;
  return mod < 2 ? 0 : 11 - mod;
}

export function isValidCNPJ(value) {
  const v = onlyDigits(value);
  if (v.length !== 14 || allEqual(v)) return false;
  const d1 = computeCnpjDigit(v.slice(0, 12));
  const d2 = computeCnpjDigit(v.slice(0, 12) + d1);
  return v.endsWith(`${d1}${d2}`);
}

export function isValid(value) {
  const digits = onlyDigits(value);
  if (digits.length === 11) return isValidCPF(value);
  if (digits.length === 14) return isValidCNPJ(value);
  return false;
}