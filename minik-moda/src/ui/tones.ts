import type { Category } from '../types';

// Her kategorinin kendi rengi var: kız = orkide, erkek = deniz, bebek = tereyağı.
// Renk isimleri src/style.css içindeki @theme bölümünden gelir.
// Tailwind sınıfları tam metin yazılmalı (dinamik birleştirilmemeli),
// aksi halde derleme sırasında bulunamaz.
export const TONE_BG: Record<Category, string> = {
  kiz: 'bg-orkide',
  erkek: 'bg-deniz',
  bebek: 'bg-tereyagi',
};