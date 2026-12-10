// Uygulama genelinde kullanılan ürün veri modeli.
export interface Product {
  id: string
  name: string
  category: string
  sku: string
  price: number
  stock: number
  minStock: number
  createdAt: string
}

// Formdan gelen alanlar; id ve createdAt uygulama tarafından oluşturulur.
export type ProductFormValues = Omit<Product, 'id' | 'createdAt'>
