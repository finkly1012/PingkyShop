import React from "react";
import { Product } from "../data";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div
      style={{
        border: "1px solid #f2a7c2",
        borderRadius: "10px",
        padding: "10px",
        textAlign: "center",
        background: "#fff0f6",
      }}
    >
      <img
        src={product.image}
        alt={product.name}
        style={{ width: "100%", borderRadius: "8px" }}
      />
      <h3>{product.name}</h3>
      <p>Rp {product.price.toLocaleString()}</p>
      <button
        onClick={() => onAddToCart(product)}
        style={{
          backgroundColor: "#d63384",
          color: "white",
          border: "none",
          borderRadius: "8px",
          padding: "8px 12px",
          cursor: "pointer",
          marginTop: "5px",
        }}
      >
        Tambah ke Keranjang
      </button>
    </div>
  );
};

export default ProductCard;
