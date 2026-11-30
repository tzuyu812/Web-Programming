"use strict";

// 每個購物車項目包含單價（新台幣整數元）與購買數量。
function calculateTotal(cartItems) {
  return cartItems.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);
}

const products = [
  {
    id: 1,
    name: "方格筆記本",
    price: 200,
    stock: 10,
    image: "01557301_images/01557301_notebook.jpg",
    description: "適合課堂筆記、讀書整理與日常規劃。簡約的封面設計，讓每次記錄都更有條理。",
    features: "方格內頁、筆記整理、簡約設計",
  },
  {
    id: 2,
    name: "木桿鉛筆",
    price: 30,
    stock: 10,
    image: "01557301_images/01557301_pencil.jpg",
    description: "保留木質筆桿的自然質感，適合書寫、素描與日常隨手記錄，簡單又實用。",
    features: "木質外觀、書寫、素描",
  },
  {
    id: 3,
    name: "手作剪刀",
    price: 85,
    stock: 10,
    image: "01557301_images/01557301_scissors.jpg",
    description: "適合剪裁紙張、手帳素材與簡單的 DIY 手作。俐落的外型，方便搭配日常文具使用。",
    features: "紙張剪裁、手帳、手作",
  },
  {
    id: 4,
    name: "三角尺",
    price: 45,
    stock: 10,
    image: "01557301_images/01557301_ruler.jpg",
    description: "適合繪製直線、角度輔助與課堂作圖。實用的幾何工具，讓繪圖和筆記更整齊。",
    features: "幾何作圖、直線輔助、學習工具",
  },
  {
    id: 5,
    name: "迴紋針組",
    price: 60,
    stock: 10,
    image: "01557301_images/01557301_clips.jpg",
    description: "輕鬆整理講義、文件與日常紙張，不需要釘書機也能快速分類，讓桌面保持整潔。",
    features: "文件分類、紙張整理、辦公用品",
  },
];

const cartItems = [];

const productList = document.querySelector("#product-list");

for (const product of products) {
  const item = document.createElement("li");
  const image = document.createElement("img");
  const detail = document.createElement("details");
  const summary = document.createElement("summary");
  const description = document.createElement("p");
  const features = document.createElement("p");
  const stockText = document.createElement("p");
  const addButton = document.createElement("button");

  image.src = product.image;
  image.alt = product.name;
  image.width = 180;

  summary.textContent = `${product.name} — NT$${product.price}`;
  description.textContent = product.description;
  features.textContent = `商品特色：${product.features}`;

  stockText.textContent = `庫存：${product.stock} 件`;
  addButton.type = "button";
  addButton.textContent = "🛒 加入購物車";

  detail.append(summary, description, features);
  item.append(image, detail, stockText, addButton);
  productList.append(item);
}
