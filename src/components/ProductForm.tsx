import { useState } from 'react'
import type { FormEvent } from 'react'
import { Save } from 'lucide-react'
import type { Product, ProductFormValues } from '../interfaces/Product'

interface ProductFormProps {
  product?: Product
  onSubmit: (values: ProductFormValues) => void
  onCancel: () => void
}

// Ekleme modunda formun başlangıç değerleri.
const emptyValues: ProductFormValues = {
  name: '', category: 'Elektronik', sku: '', price: 0, stock: 0, minStock: 5,
}

export default function ProductForm({ product, onSubmit, onCancel }: ProductFormProps) {
  // product gönderilmişse düzenleme, gönderilmemişse yeni ürün oluşturma modu kullanılır.
  const [values, setValues] = useState<ProductFormValues>(product ? {
    name: product.name, category: product.category, sku: product.sku,
    price: product.price, stock: product.stock, minStock: product.minStock,
  } : emptyValues)

  // Input değerlerini güncelle; fiyat ve stok alanlarını number türüne dönüştür.
  const update = (key: keyof ProductFormValues, value: string) => {
    setValues(prev => ({ ...prev, [key]: ['price', 'stock', 'minStock'].includes(key) ? Number(value) : value }))
  }

  // Formun sayfayı yenilemesini engelle ve değerleri üst component'e ilet.
  const submit = (e: FormEvent) => {
    e.preventDefault()
    onSubmit(values)
  }

  return (
    <form onSubmit={submit} className="product-form">
      <label>Ürün adı<input autoFocus required value={values.name} onChange={e => update('name', e.target.value)} placeholder="Örn. Kablosuz mouse" /></label>
      <div className="form-grid">
        <label>Kategori<select value={values.category} onChange={e => update('category', e.target.value)}>
          <option>Elektronik</option><option>Aksesuar</option><option>Ofis</option><option>Diğer</option>
        </select></label>
        <label>Stok kodu<input required value={values.sku} onChange={e => update('sku', e.target.value)} placeholder="SKU-001" /></label>
      </div>
      <div className="form-grid">
        <label>Fiyat (₺)<input required min="0" step="0.01" type="number" value={values.price} onChange={e => update('price', e.target.value)} /></label>
        <label>Stok adedi<input required min="0" type="number" value={values.stock} onChange={e => update('stock', e.target.value)} /></label>
      </div>
      <label>Minimum stok uyarısı<input required min="0" type="number" value={values.minStock} onChange={e => update('minStock', e.target.value)} /></label>
      <div className="form-actions">
        <button type="button" className="btn btn-ghost" onClick={onCancel}>Vazgeç</button>
        <button type="submit" className="btn btn-primary"><Save size={16} />{product ? 'Değişiklikleri kaydet' : 'Ürünü ekle'}</button>
      </div>
    </form>
  )
}
