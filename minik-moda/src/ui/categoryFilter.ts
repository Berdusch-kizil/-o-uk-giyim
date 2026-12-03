import { CATEGORY_FILTERS } from '../data/products';
import type { CategoryFilter } from '../types';
import { TONE_BG } from './tones';

/**
 * Filtre butonlarını bir kez çizer, tıklamaları dinler.
 * Dönen fonksiyon, aktif kategoriyi görsel olarak işaretlemek için kullanılır.
 */
export function initCategoryFilter(
  root: HTMLElement,
  onChange: (category: CategoryFilter) => void,
): (active: CategoryFilter) => void {
  root.innerHTML = CATEGORY_FILTERS.map(({ id, label }) => {
    // "Tümü" dışındaki her butonun başında kategorinin rengi olan küçük bir nokta durur.
    const dot = id === 'all' ? '' : `<span class="size-2.5 rounded-full ${TONE_BG[id]}" aria-hidden="true"></span>`;
    return `
      <button type="button" data-category="${id}" aria-pressed="false"
        class="flex items-center gap-2 rounded-full border border-gece/20 bg-white px-4 py-2 text-sm font-semibold transition hover:border-gece aria-pressed:border-gece aria-pressed:bg-gece aria-pressed:text-white">
        ${dot}${label}
      </button>`;
  }).join('');

  root.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest<HTMLButtonElement>('[data-category]');
    if (button) {
      onChange(button.dataset.category as CategoryFilter);
    }
  });

  return (active) => {
    root.querySelectorAll<HTMLButtonElement>('[data-category]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.category === active));
    });
  };
}