import React from "react";
import { Product } from "../data";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="bg-pink-100 rounded-2xl shadow-lg p-4 text-center hover:scale-105 transition">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover rounded-xl"
      />
      <h2 className="mt-2 text-lg font-semibold text-pink-700">
        {product.name}
      </h2>
      <p className="text-gray-600">Rp {product.price.toLocaleString()}</p>
      <button
        onClick={() => onAddToCart(product)}
        className="mt-3 bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-full"
      >
        Tambah ke Keranjang
      </button>
    </div>
  );
};

export default ProductCard;
