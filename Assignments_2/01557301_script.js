"use strict";

// 每個購物車項目包含單價（新台幣整數元）與購買數量。
function calculateTotal(cartItems) {
  return cartItems.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);
}

const products = [
  { icon: "📓", name: "方格筆記本", price: 200 },
  { icon: "✏️", name: "木桿鉛筆", price: 30 },
  { icon: "✂️", name: "手作剪刀", price: 85 },
  { icon: "📐", name: "三角尺", price: 45 },
  { icon: "📎", name: "迴紋針組", price: 60 },
];

const productList = document.querySelector("#product-list");

for (const product of products) {
  const item = document.createElement("li");
  item.textContent = `${product.icon} ${product.name} — NT$${product.price}`;
  productList.append(item);
}
