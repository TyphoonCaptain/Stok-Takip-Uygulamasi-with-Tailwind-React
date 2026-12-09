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

export type ProductFormValues = Omit<Product, 'id' | 'createdAt'>
