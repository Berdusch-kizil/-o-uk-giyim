export type Category = 'kiz' | 'erkek' | 'bebek';

/** Filtre çubuğunda "Tümü" seçeneği de olduğu için ayrı bir tip. */
export type CategoryFilter = Category | 'all';

export interface Product {
  id: number;
  name: string;
  category: Category;
  /** TL cinsinden fiyat */
  price: number;
  /** Beden / yaş seçenekleri (örn. "2-3 Yaş", "0-3 Ay") */
  sizes: readonly string[];
  emoji: string;
}

export interface CartItem {
  /** Aynı ürünün farklı bedenleri ayrı satırdır: `${productId}__${size}` */
  key: string;
  productId: number;
  name: string;
  size: string;
  unitPrice: number;
  quantity: number;
}