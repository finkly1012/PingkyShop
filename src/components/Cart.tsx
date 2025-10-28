import React from "react";
import { Product } from "../data";

interface CartProps {
  cart: Product[];
  onRemove: (id: number) => void;
}

const Cart: React.FC<CartProps> = ({ cart, onRemove }) => {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div
      style={{
        marginTop: "30px",
        borderTop: "2px solid #f2a7c2",
        paddingTop: "10px",
      }}
    >
      <h2 style={{ color: "#d63384" }}>🛍️ Keranjang</h2>
      {cart.length === 0 ? (
        <p>Belum ada produk di keranjang</p>
      ) : (
        <ul>
          {cart.map((item) => (
            <li key={item.id} style={{ marginBottom: "5px" }}>
              {item.name} - Rp {item.price.toLocaleString()}{" "}
              <button
                onClick={() => onRemove(item.id)}
                style={{
                  backgroundColor: "red",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  padding: "2px 6px",
                  marginLeft: "10px",
                  cursor: "pointer",
                }}
              >
                Hapus
              </button>
            </li>
          ))}
        </ul>
      )}
      <p style={{ fontWeight: "bold" }}>Total: Rp {total.toLocaleString()}</p>
    </div>
  );
};

export default Cart;
