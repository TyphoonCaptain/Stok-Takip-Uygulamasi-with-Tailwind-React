import { AlertTriangle, Trash2 } from 'lucide-react'
import type { Product } from '../interfaces/Product'
import Modal from './Modal'

interface Props { product: Product; onClose: () => void; onConfirm: () => void }

// Silme işlemi doğrudan yapılmaz; kullanıcıdan açık onay alınır.
export default function ConfirmDialog({ product, onClose, onConfirm }: Props) {
  return (
    <Modal title="Ürünü silmek istiyor musun?" subtitle="Bu işlem geri alınamaz." onClose={onClose}>
      <div className="delete-content">
        <div className="warning-icon"><AlertTriangle size={22} /></div>
        <p><strong>{product.name}</strong> ürününü stok listesinden kaldırmak üzeresin.</p>
      </div>
      <div className="form-actions">
        <button className="btn btn-ghost" onClick={onClose}>Vazgeç</button>
        <button className="btn btn-danger" onClick={onConfirm}><Trash2 size={16} />Evet, sil</button>
      </div>
    </Modal>
  )
}
