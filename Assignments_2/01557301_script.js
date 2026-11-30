"use strict";

// 每個購物車項目包含單價（新台幣整數元）與購買數量。
function calculateTotal(cartItems) {
  return cartItems.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);
}