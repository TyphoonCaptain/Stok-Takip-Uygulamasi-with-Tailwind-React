
import type { ReactNode } from 'react'
import { X } from 'lucide-react'

interface ModalProps {
  title: string
  subtitle?: string
  onClose: () => void
  children: ReactNode
}

// Ekleme ve onay pencerelerinde tekrar kullanılan genel modal bileşeni.
export default function Modal({ title, subtitle, onClose, children }: ModalProps) {
  return (
    <div
      className="overlay"
      // Yalnızca arka planın kendisine tıklanırsa modal kapatılır.
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <section className="modal-card" role="dialog" aria-modal="true">
        <div className="modal-heading">
          <div>
            <h2>{title}</h2>
            {subtitle && <p>{subtitle}</p>}
          </div>

          <button
            className="icon-button"
            aria-label="Kapat"
            onClick={onClose}
          >
            <X size={19} />
          </button>
        </div>

        {children}
      </section>
    </div>
  )
}
