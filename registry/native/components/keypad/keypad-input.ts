export type KeypadInputOptions = {
  decimals?: number;
  maxLength?: number;
  deleteKey?: string;
  decimalKey?: string;
};

export function applyKeypadKey(
  value: string,
  key: string,
  { decimals = 2, maxLength = 12, deleteKey = 'delete', decimalKey = '.' }: KeypadInputOptions = {},
) {
  if (key === deleteKey) return value.slice(0, -1);
  if (key === decimalKey) {
    if (decimals === 0 || value.includes('.') || value.length >= maxLength) {
      return value;
    }
    return value ? `${value}.` : '0.';
  }
  if (!/^\d$/.test(key) || value.length >= maxLength) return value;
  const fraction = value.split('.')[1];
  if (fraction !== undefined && fraction.length >= decimals) return value;
  return value === '0' ? key : value + key;
}
