/**
 * Formata datas no padrão ISO para o formato brasileiro. Compensando a diferença de um mês do formato.
 *
 * @param isoDate - data em formato ISO.
 * @returns Data fromatada no padrão Português Brasileiro.
 */
export function formatIsoDateBR(isoDate: string) {
  if (!isoDate) return null;
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("pt-Br");
}
