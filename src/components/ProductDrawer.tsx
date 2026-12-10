import { X, PackageCheck } from 'lucide-react'
import type { Product, ProductFormValues } from '../interfaces/Product'
import ProductForm from './ProductForm'

interface Props {
  product: Product
  onClose: () => void
  onSave: (values: ProductFormValues) => void
}

// Ürün düzenleme formunu ekranın sağından açılan panel içinde gösterir.
export default function ProductDrawer({ product, onClose, onSave }: Props) {
  return (
    <div className="drawer-overlay" onMouseDown={e => e.target === e.currentTarget && onClose()}>
      <aside className="drawer">
        <div className="drawer-top">
          <div className="drawer-title-icon"><PackageCheck size={20} /></div>
          <div className="drawer-title"><h2>Ürünü düzenle</h2><p>{product.id} · Ürün bilgileri</p></div>
          <button className="icon-button" onClick={onClose} aria-label="Kapat"><X size={19} /></button>
        </div>
        <ProductForm product={product} onSubmit={onSave} onCancel={onClose} />
      </aside>
    </div>
  )
}
