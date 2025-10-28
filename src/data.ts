// src/data.ts

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Set Skincare",
    price: 125000,
    image:
      "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/catalog-image/95/MTA-160856031/bg_skincare_pinkish_blossom_package_bg_skin_full01_0400c3f7.jpg",
  },
  {
    id: 2,
    name: "Parfume",
    price: 85000,
    image:
      "https://images-cdn.ubuy.co.id/67eee9fc3b955ac0520331d2-guess-girl-eau-de-toilette-perfume-for.jpg",
  },
  {
    id: 3,
    name: "Hand Cream",
    price: 30000,
    image:
      "https://id-test-11.slatic.net/p/8438ca1cb594e415cc6a93c5f357ebee.jpg",
  },
];

export default products;
