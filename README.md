# PingkyShop

PingkyShop adalah aplikasi **online shop bertema girly** yang menjual berbagai kebutuhan perempuan seperti skincare, makeup, dan fashion item.  
Dibuat menggunakan **React + TypeScript + Vite + Tailwind CSS**.

---

## Komponen Utama

1. **ProductList**  
   Menampilkan daftar semua produk yang tersedia.
2. **ProductCard**  
   Komponen untuk setiap produk individual dengan tombol “Tambah ke Keranjang”.
3. **Cart**  
   Menampilkan produk yang telah ditambahkan ke keranjang beserta total harga.

---

## Props & State

- **Props:**

  - `ProductCard` menerima `product` dan `onAddToCart` dari `ProductList`.
  - `ProductList` menerima `products` dan `onAddToCart` dari `App`.

- **State:**
  - `App` menyimpan `cart` menggunakan `useState`.
  - Saat tombol “Tambah ke Keranjang” diklik, `state` `cart` akan berubah secara dinamis dan mempengaruhi tampilan `Cart`.

---

## Teknologi

- React + TypeScript (Vite)
- Tailwind CSS
- Props dan State untuk komunikasi antar komponen

---

## Cara Menjalankan

```bash
npm install
npm run dev
```
