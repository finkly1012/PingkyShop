import React from "react";
import { Product } from "../data";

interface CartProps {
  cart: Product[];
}

const Cart: React.FC<CartProps> = ({ cart }) => {
  const total = cart.reduce((sum, product) => sum + product.price, 0);

  return (
    <div className="bg-white shadow-md rounded-2xl p-4 mt-6">
      <h2 className="text-xl font-bold text-pink-600 mb-2">🛒 Keranjang</h2>
      {cart.length === 0 ? (
        <p className="text-gray-500">Keranjang masih kosong</p>
      ) : (
        <ul className="divide-y divide-gray-200">
          {cart.map((product, index) => (
            <li key={index} className="py-2 flex justify-between">
              <span>{product.name}</span>
              <span>Rp {product.price.toLocaleString()}</span>
            </li>
          ))}
        </ul>
      )}
      <hr className="my-2" />
      <p className="font-semibold">
        Total: Rp {total.toLocaleString()}
      </p>
    </div>
  );
};

export default Cart;
