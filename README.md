# Stokly — Stok Takip Paneli

React, TypeScript ve Tailwind CSS kullanılarak hazırlanmış, tarayıcı üzerinde çalışan tek sayfalı bir stok takip arayüzü.

## Özellikler

- Ürün ekleme, listeleme, güncelleme ve silme (CRUD)
- Ürün adı veya stok koduna göre arama
- Kategoriye göre filtreleme
- Toplam ürün, toplam stok, düşük stok ve stok değeri özetleri
- Minimum stok seviyesine göre durum etiketi
- Ürün ekleme modalı, silme onay penceresi ve sağdan açılan düzenleme paneli
- Verileri tarayıcı `localStorage` alanında saklama
- İlk açılış için üç örnek ürün
- Dar ekranlara uyumlu responsive arayüz

## Kullanılan teknolojiler

- [React](https://react.dev/) — arayüz ve component yapısı
- [TypeScript](https://www.typescriptlang.org/) — tip güvenliği
- [Vite](https://vite.dev/) — geliştirme sunucusu ve build aracı
- [Tailwind CSS](https://tailwindcss.com/) — CSS altyapısı
- [Lucide React](https://lucide.dev/) — ikonlar

> Not: Arayüzün özel görsel düzeni `src/index.css` içerisinde tanımlanmıştır. Tailwind CSS projeye dahil edilmiştir ve yeni arayüz parçalarında utility class kullanmaya uygundur.

## Kurulum

Öncelikle bilgisayarında güncel bir Node.js sürümü bulunmalıdır.

```bash
# Proje bağımlılıklarını yükle
npm install

# Geliştirme sunucusunu başlat
npm run dev
```

Vite terminalde yerel adresi gösterecektir. Genellikle `http://localhost:5173` üzerinden açılır.

## Üretim derlemesi

```bash
# TypeScript kontrollerini ve Vite üretim derlemesini çalıştır
npm run build

# Üretim çıktısını yerel sunucuda önizle
npm run preview
```

Derleme çıktısı `dist/` klasörüne oluşturulur.

## Proje klasör yapısı

```text
stok-takip-paneli/
├── src/
│   ├── components/
│   │   ├── ConfirmDialog.tsx
│   │   ├── Modal.tsx
│   │   ├── ProductDrawer.tsx
│   │   ├── ProductForm.tsx
│   │   └── ProductTable.tsx
│   ├── data/
│   │   └── products.json
│   ├── interfaces/
│   │   └── Product.ts
│   ├── utils/
│   │   └── localStorage.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## Veri saklama mantığı

`src/data/products.json` dosyası yalnızca ilk kullanımda yüklenecek örnek ürünleri sağlar. Uygulama açılırken `src/utils/localStorage.ts` içindeki `loadProducts()` fonksiyonu önce `localStorage` alanını kontrol eder:

1. Daha önce kaydedilmiş ürün listesi varsa bu liste kullanılır.
2. Kayıt yoksa JSON dosyasındaki örnek ürünler başlangıç verisi olur.
3. `App.tsx` içerisindeki `useEffect`, ürün listesi her değiştiğinde `saveProducts()` fonksiyonunu çağırır.

**Önemli:** Tarayıcıdaki `localStorage`, proje klasöründeki JSON dosyasını değiştirmez. Veriler yalnızca kullanılan tarayıcı ve origin için saklanır. Tarayıcı verileri temizlenirse kayıtlı ürünler de silinebilir. Bu proje backend veya merkezi veritabanı kullanmaz.

İlk örnek verileri yeniden yüklemek istersen tarayıcı geliştirici araçlarının Console bölümünde aşağıdaki komutu çalıştırıp sayfayı yenileyebilirsin:

```js
localStorage.removeItem('stokly-products-v1')
```

## Stok durumu kuralları

- `stock === 0`: Stokta yok
- `stock > 0 && stock <= minStock`: Düşük stok
- `stock > minStock`: Stokta

Stok değeri, her ürün için `price × stock` hesaplanıp toplanarak bulunur.

## Geliştirme notları

- `interfaces/Product.ts`: Ürün ve form veri tipleri.
- `components/ProductForm.tsx`: Hem ekleme hem düzenleme için ortak form.
- `components/ProductTable.tsx`: Listeleme, arama, filtreleme ve satır aksiyonları.
- `components/Modal.tsx`: Tekrar kullanılabilir modal kabuğu.
- `components/ProductDrawer.tsx`: Sağdan açılan düzenleme paneli.
- `components/ConfirmDialog.tsx`: Silme öncesi kullanıcı onayı.
- `utils/localStorage.ts`: Başlangıç verisini okuma ve kalıcı tarayıcı kaydı.
- `App.tsx`: State yönetimi, CRUD fonksiyonları ve sayfa bileşenlerini bir araya getirir.

## Lisans

Bu proje [MIT Lisansı](LICENSE) ile paylaşılmıştır. Lisansın izin ve koşulları için kök dizindeki `LICENSE` dosyasını inceleyebilirsin.
