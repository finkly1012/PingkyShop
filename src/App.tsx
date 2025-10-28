import React, { useState } from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import { products } from "./data";

export default function App() {
  const [cart, setCart] = useState<typeof products>([]);

  const handleAddToCart = (product: (typeof products)[0]) => {
    setCart([...cart, product]);
  };

  return (
    <div className="min-h-screen bg-pink-50 p-6">
      <h1 className="text-3xl font-bold text-pink-600 text-center mb-6">
        PingkyShop
      </h1>
      <ProductList products={products} onAddToCart={handleAddToCart} />
      <Cart cart={cart} />
    </div>
  );
}
