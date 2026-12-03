import { PRODUCT_PHOTO_EXTENSION } from '../config';

/** Ürün numarasından fotoğraf adresini üretir: 3 -> /images/products/3.jpg */
export function productPhotoUrl(productId: number): string {
  return `/images/products/${productId}.${PRODUCT_PHOTO_EXTENSION}`;
}

/**
 * Bir bölgedeki (grid, sepet listesi...) fotoğrafları izler.
 * - Fotoğraf yüklenirse: arkadaki emoji yedeği silinir.
 * - Fotoğraf bulunamazsa: bozuk <img> silinir, emoji yedeği görünür kalır.
 *
 * "load" ve "error" olayları yukarı çıkmaz (bubble yapmaz); bu yüzden
 * dinleyiciyi "capture" modunda (üçüncü parametre true) ekliyoruz.
 * Dinleyici kapta durduğu için içerik sonradan yeniden çizilse de çalışmaya devam eder.
 */
export function watchPhotos(root: HTMLElement): void {
  root.addEventListener(
    'load',
    (event) => {
      const img = event.target;
      if (img instanceof HTMLImageElement && img.dataset.photo !== undefined) {
        img.parentElement?.querySelector('[data-fallback]')?.remove();
      }
    },
    true,
  );

  root.addEventListener(
    'error',
    (event) => {
      const img = event.target;
      if (img instanceof HTMLImageElement && img.dataset.photo !== undefined) {
        img.remove();
      }
    },
    true,
  );
}