/**
 * Formata um número de telefone no formato (XX) XXXX-XXXX ou (XX) 9 XXXX-XXXX.
 *
 * @param value - string contendo os dígitos do número de telefone
 * @returns O número de telefone formatado
 */
export function formatPhoneBR(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);

  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10)
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;

  // Celular com 9º dígito: (XX) XXXXX-XXXX
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}
