import { CATEGORY_LABELS, findProductById } from '../data/products';
import type { Product } from '../types';
import { formatPrice } from '../utils/format';
import { productPhotoUrl, watchPhotos } from '../utils/photos';
import { TONE_BG } from './tones';

function sizeButton(size: string): string {
  // aria-pressed hem erişilebilirlik hem de stil için kullanılır:
  // `aria-pressed:` Tailwind varyantı, seçili butonu otomatik boyar.
  return `
    <button type="button" data-size="${size}" aria-pressed="false"
      class="size-btn rounded-full border border-gece/25 px-3 py-1 text-sm font-medium transition hover:border-gece aria-pressed:border-gece aria-pressed:bg-gece aria-pressed:text-white">
      ${size}
    </button>`;
}

function productCard(product: Product): string {
  const tone = TONE_BG[product.category];

  // Fotoğraf kemer şeklinde bir çerçevede durur (rounded-t-full = üst kenar yarım daire).
  // Arkada emoji yedeği vardır; fotoğraf yüklenince watchPhotos() emojiyi siler,
  // fotoğraf bulunamazsa bozuk <img>'yi siler ve emoji görünür kalır.
  return `
    <article class="product-card flex flex-col" data-product-id="${product.id}">
      <div class="relative aspect-4/5 overflow-hidden rounded-t-full ${tone}">
        <span data-fallback class="absolute inset-0 grid place-items-center text-7xl" aria-hidden="true">${product.emoji}</span>
        <img data-photo src="${productPhotoUrl(product.id)}" alt="${product.name}" loading="lazy" class="absolute inset-0 size-full object-cover" />
      </div>
      <div class="mt-4 flex flex-1 flex-col gap-4">
        <div>
          <p class="flex items-center gap-2 text-sm text-gece/70">
            <span class="size-2 rounded-full ${tone}" aria-hidden="true"></span>${CATEGORY_LABELS[product.category]}
          </p>
          <h3 class="mt-1 font-display text-lg font-bold leading-snug">${product.name}</h3>
          <p class="mt-1 font-semibold">${formatPrice(product.price)}</p>
        </div>
        <div>
          <p class="mb-2 text-sm font-medium text-gece/70">Beden / Yaş</p>
          <div class="size-group flex flex-wrap gap-2 rounded-2xl p-1 data-[error=true]:ring-2 data-[error=true]:ring-cilek" role="group" aria-label="Beden seçimi">
            ${product.sizes.map(sizeButton).join('')}
          </div>
          <p class="size-error mt-2 hidden text-sm font-medium text-cilek-koyu" role="alert">Lütfen sepete eklemeden önce bir beden/yaş seçin.</p>
        </div>
        <button type="button" class="add-btn mt-auto rounded-full bg-gece px-4 py-3 text-sm font-semibold text-white transition hover:bg-gece/85">
          Sepete Ekle
        </button>
      </div>
    </article>`;
}

export function renderProducts(root: HTMLElement, list: readonly Product[]): void {
  root.innerHTML = list.map(productCard).join('');
}

function showSizeError(card: HTMLElement): void {
  const group = card.querySelector<HTMLElement>('.size-group');
  const message = card.querySelector<HTMLElement>('.size-error');
  message?.classList.remove('hidden');
  if (group) {
    group.dataset.error = 'true';
    // Animasyonu her tıklamada yeniden başlatmak için sınıfı kaldır -> reflow -> tekrar ekle
    group.classList.remove('shake');
    void group.offsetWidth;
    group.classList.add('shake');
  }
}

function clearSizeError(card: HTMLElement): void {
  card.querySelector('.size-error')?.classList.add('hidden');
  const group = card.querySelector<HTMLElement>('.size-group');
  if (group) {
    group.dataset.error = 'false';
    group.classList.remove('shake');
  }
}

function selectSize(card: HTMLElement, chosen: HTMLButtonElement): void {
  card.querySelectorAll<HTMLButtonElement>('.size-btn').forEach((button) => {
    button.setAttribute('aria-pressed', String(button === chosen));
  });
  card.dataset.selectedSize = chosen.dataset.size; // seçim kartın üzerinde tutulur
  clearSizeError(card);
}

function resetSelection(card: HTMLElement): void {
  delete card.dataset.selectedSize;
  card.querySelectorAll('.size-btn').forEach((button) => button.setAttribute('aria-pressed', 'false'));
}

/**
 * Tek bir tıklama dinleyicisi (event delegation) tüm kartları yönetir.
 * Kartlar filtreleme sırasında yeniden çizilse bile dinleyici kaybolmaz.
 */
export function bindProductGrid(root: HTMLElement, onAdd: (product: Product, size: string) => void): void {
  watchPhotos(root);

  root.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;

    const card = event.target.closest<HTMLElement>('.product-card');
    if (!card) return;

    const sizeBtn = event.target.closest<HTMLButtonElement>('.size-btn');
    if (sizeBtn) {
      selectSize(card, sizeBtn);
      return;
    }

    if (event.target.closest('.add-btn')) {
      const size = card.dataset.selectedSize;
      if (!size) {
        showSizeError(card); // ZORUNLU BEDEN KONTROLÜ: seçilmediyse sepete ekleme
        return;
      }
      const product = findProductById(Number(card.dataset.productId));
      if (!product) return;

      onAdd(product, size);
      resetSelection(card);
    }
  });
}