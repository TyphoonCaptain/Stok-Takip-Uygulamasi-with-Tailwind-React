import initialProducts from '../data/products.json'
import type { Product } from '../interfaces/Product'

const STORAGE_KEY = 'stokly-products-v1'

export function loadProducts(): Product[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) return JSON.parse(saved) as Product[]
  } catch {
    console.warn('Local storage verisi okunamadı; örnek ürünler yüklendi.')
  }
  return initialProducts as Product[]
}

export function saveProducts(products: Product[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
}
