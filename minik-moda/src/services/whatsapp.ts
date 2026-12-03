import { STORE_NAME, WHATSAPP_PHONE } from '../config';
import { lineTotal } from '../store/cart';
import type { CartItem } from '../types';
import { formatPrice } from '../utils/format';

/**
 * Sepeti WhatsApp'ta okunaklı görünecek düz metne çevirir.
 * WhatsApp'ta *kalın* yazı için metni yıldız (*) arasına almak yeterlidir.
 */
export function buildOrderMessage(items: readonly CartItem[], total: number): string {
  const lines = items.map(
    (item, index) =>
      `${index + 1}) ${item.name}\n` +
      `    Beden: ${item.size}\n` +
      `    Adet: ${item.quantity} x ${formatPrice(item.unitPrice)} = ${formatPrice(lineTotal(item))}`,
  );

  return [
    `Merhaba ${STORE_NAME}, aşağıdaki siparişi vermek istiyorum:`,
    '',
    '*Sipariş Özeti*',
    ...lines,
    '',
    `*Toplam: ${formatPrice(total)}*`,
  ].join('\n');
}

/**
 * wa.me bağlantısını üretir.
 *
 * encodeURIComponent ŞART: mesajda boşluk, satır sonu (\n), Türkçe karakterler (ş, ğ, İ),
 * "&", "#", "?" gibi karakterler var. Kodlanmazsa URL bozulur ve mesaj yarım kalır.
 * Örn: "Beden: 4-5 Yaş\n" -> "Beden%3A%204-5%20Ya%C5%9F%0A"
 */
export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}