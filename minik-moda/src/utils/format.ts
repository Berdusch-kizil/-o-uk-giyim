const currency = new Intl.NumberFormat('tr-TR', {
  style: 'currency',
  currency: 'TRY',
});

/** 349.9 -> "₺349,90" (Türkçe yerel ayar: ondalık ayırıcı virgül) */
export function formatPrice(amount: number): string {
  return currency.format(amount);
}