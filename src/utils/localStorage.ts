import initialProducts from '../data/products.json'
import type { Product } from '../interfaces/Product'

// Verilerin tarayıcıda hangi anahtar altında saklanacağını belirler.
const STORAGE_KEY = 'stokly-products-v1'

// Önce kayıtlı localStorage verisini oku; ilk kullanımda örnek JSON verisini döndür.
export function loadProducts(): Product[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) return JSON.parse(saved) as Product[]
  } catch {
    console.warn('Local storage verisi okunamadı; örnek ürünler yüklendi.')
  }
  return initialProducts as Product[]
}

// Ürün listesini JSON metnine çevirerek localStorage'a yaz.
export function saveProducts(products: Product[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
}
