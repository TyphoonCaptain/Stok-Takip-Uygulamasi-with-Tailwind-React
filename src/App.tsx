import { useEffect, useMemo, useState } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  Boxes,
  Package,
  Plus,
  SlidersHorizontal,
  TrendingUp,
} from 'lucide-react'
import type { Product, ProductFormValues } from './interfaces/Product'
import { loadProducts, saveProducts } from './utils/localStorage'
import Modal from './components/Modal'
import ProductForm from './components/ProductForm'
import ProductDrawer from './components/ProductDrawer'
import ConfirmDialog from './components/ConfirmDialog'
import ProductTable from './components/ProductTable'

// Sayısal stok değerlerini Türk Lirası biçiminde gösterir.
const money = (value: number) =>
  value.toLocaleString('tr-TR', {
    style: 'currency',
    currency: 'TRY',
    maximumFractionDigits: 0,
  })

export default function App() {
  // Uygulamanın ürünleri ve arayüzdeki açılır pencereler bu state'lerde yönetilir.
  const [products, setProducts] = useState<Product[]>(loadProducts)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [adding, setAdding] = useState(false)
  const [editing, setEditing] = useState<Product | null>(null)
  const [deleting, setDeleting] = useState<Product | null>(null)
  const [toast, setToast] = useState('')

  // Ürün listesi her değiştiğinde güncel veriyi tarayıcının localStorage alanına kaydet.
  useEffect(() => {
    saveProducts(products)
  }, [products])

  // Arama ve kategori filtresini uygula; bağımlılıklar değişmedikçe sonucu yeniden hesaplama.
  const filteredProducts = useMemo(() => {
    const term = search.toLocaleLowerCase('tr-TR')

    return products.filter((product) => {
      const matchesSearch =
        product.name.toLocaleLowerCase('tr-TR').includes(term) ||
        product.sku.toLocaleLowerCase('tr-TR').includes(term)

      return matchesSearch && (category === 'all' || product.category === category)
    })
  }, [products, search, category])

  // Dashboard kartlarında gösterilecek özet değerleri ürün listesinden türet.
  const totalStock = products.reduce((sum, product) => sum + product.stock, 0)
  const stockValue = products.reduce(
    (sum, product) => sum + product.stock * product.price,
    0,
  )
  const lowStock = products.filter(
    (product) => product.stock > 0 && product.stock <= product.minStock,
  ).length
  const outOfStock = products.filter((product) => product.stock === 0).length

  // CRUD işlemlerinden sonra kısa süreli kullanıcı bildirimi göster.
  const notify = (message: string) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 2600)
  }

  // Yeni ürüne benzersiz bir kimlik ve oluşturulma tarihi ekleyerek listeye başa yerleştir.
  const addProduct = (values: ProductFormValues) => {
    const product: Product = {
      ...values,
      id: `STK-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString().slice(0, 10),
    }

    setProducts((previous) => [product, ...previous])
    setAdding(false)
    notify('Ürün başarıyla eklendi')
  }

  // Yalnızca düzenlenen ürünün alanlarını güncelle; diğer ürünleri koru.
  const updateProduct = (values: ProductFormValues) => {
    if (!editing) return

    setProducts((previous) =>
      previous.map((product) =>
        product.id === editing.id ? { ...product, ...values } : product,
      ),
    )
    setEditing(null)
    notify('Ürün bilgileri güncellendi')
  }

  // Silme onayı geldikten sonra seçilen ürünü listeden çıkar.
  const deleteProduct = () => {
    if (!deleting) return

    setProducts((previous) =>
      previous.filter((product) => product.id !== deleting.id),
    )
    setDeleting(null)
    notify('Ürün silindi')
  }

  return (
    <main className="app-shell">
      <div className="page-container">
        <header className="page-header">
          <div className="brand-lockup">
            <div className="brand-mark">
              <Boxes size={20} strokeWidth={2.5} />
            </div>
            <span>stokly<span className="brand-dot">.</span></span>
          </div>
          <button className="btn btn-primary add-main" onClick={() => setAdding(true)}>
            <Plus size={17} /> Yeni ürün ekle
          </button>
        </header>

        <section className="welcome-row">
          <div>
            <div className="eyebrow">ENVANTER YÖNETİMİ</div>
            <h1>Stok takibi</h1>
            <p>Ürünlerini, stok seviyelerini ve envanter değerini tek yerden yönet.</p>
          </div>
        </section>

        {/* Ürün, adet, düşük stok ve toplam envanter değerini özetleyen kartlar. */}
        <section className="summary-grid" aria-label="Stok özeti">
          <article className="summary-card">
            <div className="summary-top">
              <span className="summary-icon icon-blue"><Package size={18} /></span>
              <span className="trend positive"><ArrowUpRight size={14} /> Aktif</span>
            </div>
            <span className="summary-label">Toplam ürün</span>
            <strong className="summary-value">{products.length.toLocaleString('tr-TR')}</strong>
            <span className="summary-foot">Envanterdeki ürün çeşidi</span>
          </article>

          <article className="summary-card">
            <div className="summary-top">
              <span className="summary-icon icon-purple"><Boxes size={18} /></span>
              <span className="trend neutral"><TrendingUp size={14} /> Adet</span>
            </div>
            <span className="summary-label">Toplam stok</span>
            <strong className="summary-value">{totalStock.toLocaleString('tr-TR')}</strong>
            <span className="summary-foot">Depodaki toplam ürün adedi</span>
          </article>

          <article className="summary-card">
            <div className="summary-top">
              <span className="summary-icon icon-amber"><SlidersHorizontal size={18} /></span>
              <span className="trend warning"><ArrowDownRight size={14} /> Dikkat</span>
            </div>
            <span className="summary-label">Düşük stok</span>
            <strong className="summary-value">{lowStock + outOfStock}</strong>
            <span className="summary-foot">{outOfStock} ürünün stoğu tükenmiş</span>
          </article>

          <article className="summary-card">
            <div className="summary-top">
              <span className="summary-icon icon-green"><TrendingUp size={18} /></span>
              <span className="trend positive">Envanter</span>
            </div>
            <span className="summary-label">Stok değeri</span>
            <strong className="summary-value">{money(stockValue)}</strong>
            <span className="summary-foot">Mevcut stokların toplam değeri</span>
          </article>
        </section>

        {/* Tabloya yalnızca arama ve kategori filtresinden geçen ürünleri gönder. */}
        <ProductTable
          products={filteredProducts}
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          onEdit={setEditing}
          onDelete={setDeleting}
        />

        <footer className="page-footer">
          <span>© 2026 Stokly</span>
          <span>Basit, hızlı ve düzenli stok yönetimi.</span>
        </footer>
      </div>

      {/* Ekleme ve silme işlemleri modal; güncelleme işlemi sağ drawer ile açılır. */}
      {adding && (
        <Modal
          title="Yeni ürün ekle"
          subtitle="Envanterine yeni bir ürün kaydet."
          onClose={() => setAdding(false)}
        >
          <ProductForm onSubmit={addProduct} onCancel={() => setAdding(false)} />
        </Modal>
      )}

      {editing && (
        <ProductDrawer
          product={editing}
          onClose={() => setEditing(null)}
          onSave={updateProduct}
        />
      )}

      {deleting && (
        <ConfirmDialog
          product={deleting}
          onClose={() => setDeleting(null)}
          onConfirm={deleteProduct}
        />
      )}

      {toast && (
        <div className="toast">
          <span className="toast-check">✓</span>
          {toast}
        </div>
      )}
    </main>
  )
}
