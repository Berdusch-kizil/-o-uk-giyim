import { LOYALTY_STORAGE_KEY } from '../config';

// Üyelik/veritabanı yok: "bu tarayıcıdan sipariş verildi mi?" bilgisi
// tarayıcının localStorage'ında tek bir flag olarak saklanır.
//
// localStorage erişimi bazı durumlarda hata fırlatır (gizli sekme, çerez engeli,
// depolama dolu). Uygulamanın çökmemesi için her erişim try/catch içindedir.

/** "Siparişi Tamamla"ya basıldığında çağrılır. */
export function markAsReturningCustomer(): void {
  try {
    localStorage.setItem(LOYALTY_STORAGE_KEY, 'true');
  } catch {
    // Yazılamadıysa yalnızca indirim banner'ı görünmez; sipariş akışı etkilenmez.
  }
}

/** Sayfa açılışında çağrılır: flag varsa banner gösterilir. */
export function isReturningCustomer(): boolean {
  try {
    return localStorage.getItem(LOYALTY_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}