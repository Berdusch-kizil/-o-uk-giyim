/**
 * Siparişin gideceği WhatsApp numarası.
 * Ülke koduyla, başında "+" veya "0" olmadan yazılmalı.
 * Örnek: +90 555 123 45 67  ->  "905551234567"
 */
export const WHATSAPP_PHONE = '905551234567';

export const STORE_NAME = 'Minik Moda';

/** Sadık müşteri indirimi */
export const COUPON_CODE = 'COCUK10';
export const DISCOUNT_PERCENT = 10;

/** localStorage anahtarı: değer "true" ise kullanıcı daha önce sipariş vermiştir. */
export const LOYALTY_STORAGE_KEY = 'minikmoda:hasOrdered';
/**
 * Ürün fotoğraflarının dosya uzantısı.
 * Fotoğraflar public/images/products/ klasöründe, ürün numarasıyla durur:
 * 1.jpg, 2.jpg ... 12.jpg  (hepsi aynı uzantıda olmalı: jpg, png veya webp)
 */
export const PRODUCT_PHOTO_EXTENSION = 'jpeg';