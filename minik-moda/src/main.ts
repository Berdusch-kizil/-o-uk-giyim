import './style.css';

import { PRODUCTS } from './data/products';
import { isReturningCustomer, markAsReturningCustomer } from './services/loyalty';
import { buildOrderMessage, buildWhatsAppUrl } from './services/whatsapp';
import { addItem, getItems, getTotal } from './store/cart';
import type { CategoryFilter } from './types';
import { renderLoyaltyBanner } from './ui/banner';
import { initCartDrawer } from './ui/cartDrawer';
import { initCategoryFilter } from './ui/categoryFilter';
import { initHeroArches } from './ui/heroArches';
import { bindProductGrid, renderProducts } from './ui/productGrid';
import { showToast } from './ui/toast';
import { getEl } from './utils/dom';

// 1) Sayfa açılışında localStorage'daki flag okunur; varsa banner en üstte çıkar.
if (isReturningCustomer()) {
  renderLoyaltyBanner(getEl('banner-root'));
}

// 2) Ürün listeleme + kategori filtreleme
const grid = getEl('product-grid');
const resultCount = getEl('result-count');

function showCategory(category: CategoryFilter): void {
  const list = category === 'all' ? PRODUCTS : PRODUCTS.filter((product) => product.category === category);
  renderProducts(grid, list);
  resultCount.textContent = `${list.length} ürün listeleniyor`;
  markActiveCategory(category);
}

const markActiveCategory = initCategoryFilter(getEl('category-filter'), showCategory);

// Hero'daki üç kemer: tıklanınca o kategoriyi açar
initHeroArches(getEl('hero-arches'), showCategory);

bindProductGrid(grid, (product, size) => {
  addItem(product, size);
  showToast(`${product.name} (${size}) sepete eklendi`);
});

// 3) Sepet çekmecesi + "Siparişi Tamamla"
function handleCheckout(): void {
  const items = getItems();
  if (items.length === 0) return;

  const message = buildOrderMessage(items, getTotal());
  const url = buildWhatsAppUrl(message);

  // Flag, WhatsApp açılmadan hemen önce yazılır. Sayfa yenilenince banner çıkar.
  markAsReturningCustomer();

  // Kullanıcı tıklamasının içinde çağrıldığı için açılır pencere engelleyicisine takılmaz.
  window.open(url, '_blank', 'noopener,noreferrer');
}

initCartDrawer(handleCheckout);

showCategory('all');