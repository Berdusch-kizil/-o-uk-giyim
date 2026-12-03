import { COUPON_CODE, DISCOUNT_PERCENT } from '../config';

/** Sayfanın en üstüne sadık müşteri indirim banner'ını basar. */
export function renderLoyaltyBanner(root: HTMLElement): void {
  root.innerHTML = `
    <div class="bg-tereyagi text-gece" role="status">
      <div class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 text-sm font-medium">
        <p>%${DISCOUNT_PERCENT} İndirim Kazandınız (Kod: <strong class="rounded-md bg-gece px-2 py-0.5 font-bold tracking-wider text-white">${COUPON_CODE}</strong>)</p>
        <button type="button" id="banner-close" aria-label="Banner'ı kapat" class="rounded-full px-2 py-1 transition hover:bg-gece/10">✕</button>
      </div>
    </div>`;

  // Kapatma yalnızca bu sayfa görüntülemesi için geçerli; flag silinmez.
  root.querySelector('#banner-close')?.addEventListener('click', () => {
    root.innerHTML = '';
  });
}