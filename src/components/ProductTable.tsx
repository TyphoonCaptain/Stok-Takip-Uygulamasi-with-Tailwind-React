import { Edit3, MoreHorizontal, Package, Search, Trash2 } from 'lucide-react'
import type { Product } from '../interfaces/Product'

interface Props {
  products: Product[]
  search: string
  setSearch: (value: string) => void
  category: string
  setCategory: (value: string) => void
  onEdit: (product: Product) => void
  onDelete: (product: Product) => void
}

// Ürünün stok miktarına göre durum etiketini belirle.
function StockStatus({ product }: { product: Product }) {
  if (product.stock === 0) return <span className="status status-out"><i />Stokta yok</span>
  if (product.stock <= product.minStock) return <span className="status status-low"><i />Düşük stok</span>
  return <span className="status status-good"><i />Stokta</span>
}

// Ürün tablosu; arama, kategori filtresi ve satır işlemlerini üst component'ten alır.
export default function ProductTable({ products, search, setSearch, category, setCategory, onEdit, onDelete }: Props) {
  return (
    <section className="table-card">
      <div className="table-heading">
        <div><h2>Ürün envanteri</h2><p>Ürünlerini görüntüle ve yönet</p></div>
        <span className="count-pill">{products.length} ürün</span>
      </div>
      {/* Kontrollü input ve select değerleri App component'indeki state ile senkron tutulur. */}
      <div className="table-tools">
        <div className="search-box"><Search size={17} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Ürün adı veya stok kodu ara..." /></div>
        <select className="filter-select" value={category} onChange={e => setCategory(e.target.value)}><option value="all">Tüm kategoriler</option><option>Elektronik</option><option>Aksesuar</option><option>Ofis</option><option>Diğer</option></select>
      </div>
      <div className="table-scroll">
        <table>
          <thead><tr><th>ÜRÜN</th><th>STOK KODU</th><th>KATEGORİ</th><th>FİYAT</th><th>STOK</th><th>DURUM</th><th className="action-col">İŞLEM</th></tr></thead>
          {/* Her ürün için bir satır oluştur; id, React'in satırları takip etmesini sağlar. */}
          <tbody>
            {products.map((product, index) => (
              <tr key={product.id}>
                <td><div className="product-cell"><div className={`product-avatar avatar-${index % 4}`}><Package size={19} /></div><div><strong>{product.name}</strong><small>{product.id}</small></div></div></td>
                <td><span className="sku">{product.sku}</span></td>
                <td><span className="category-tag">{product.category}</span></td>
                <td className="price-cell">{product.price.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY' })}</td>
                <td><strong className={product.stock <= product.minStock ? 'stock-number stock-alert' : 'stock-number'}>{product.stock}</strong><small className="stock-sub">Min. {product.minStock}</small></td>
                <td><StockStatus product={product} /></td>
                <td><div className="row-actions"><button className="action-button" title="Düzenle" onClick={() => onEdit(product)}><Edit3 size={16} /></button><button className="action-button delete-action" title="Sil" onClick={() => onDelete(product)}><Trash2 size={16} /></button><button className="action-button more-action" title="Diğer"><MoreHorizontal size={16} /></button></div></td>
              </tr>
            ))}
            {products.length === 0 && <tr><td colSpan={7}><div className="empty-state"><Package size={30} /><strong>Ürün bulunamadı</strong><span>Arama veya kategori filtresini değiştirebilirsin.</span></div></td></tr>}
          </tbody>
        </table>
      </div>
      <div className="table-footer"><span>Görüntülenen <strong>{products.length}</strong> ürün</span><span className="footer-note">Veriler bu tarayıcıda saklanır</span></div>
    </section>
  )
}
