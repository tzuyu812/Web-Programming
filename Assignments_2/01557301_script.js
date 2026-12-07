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

const CART_STORAGE_KEY = "01557301_cart";

function loadCart() {
  let savedItems;

  try {
    savedItems = JSON.parse(localStorage.getItem(CART_STORAGE_KEY));
  } catch {
    // 讀不到或資料壞了，就先用空購物車。
    return [];
  }

  if (!Array.isArray(savedItems)) {
    return [];
  }

  const items = [];

  for (const savedItem of savedItems) {
    if (!savedItem || !Number.isInteger(savedItem.quantity) || savedItem.quantity < 1) {
      continue;
    }

    const product = products.find((product) => product.id === savedItem.id);

    if (!product || product.stock < 1 || items.some((item) => item.id === product.id)) {
      continue;
    }

    // 價格從商品清單拿，數量超過庫存就改成庫存上限。
    items.push({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: Math.min(savedItem.quantity, product.stock),
    });
  }

  return items;
}

const cartItems = loadCart();

function saveCart() {
  // 只存商品 ID 跟件數，下次再查名稱和價格。
  const itemsToSave = cartItems.map((item) => ({
    id: item.id,
    quantity: item.quantity,
  }));

  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(itemsToSave));
  } catch (error) {
    console.warn("購物車暫時無法儲存", error);
  }
}

const updateProductControls = new Map();

const cartCount = document.querySelector("#cart-count");
const productList = document.querySelector("#product-list");
const cartList = document.querySelector("#cart-list");
const cartEmpty = document.querySelector("#cart-empty");
const cartTotal = document.querySelector("#cart-total");

// 購物車資料一更新，就用目前的內容重畫清單和金額。
function renderCart() {
  cartList.replaceChildren();
  cartEmpty.hidden = cartItems.length > 0;

  for (const entry of cartItems) {
    const row = document.createElement("li");
    const name = document.createElement("strong");
    const subtotal = entry.price * entry.quantity;

    const product = products.find((product) => product.id === entry.id);
    const decreaseButton = document.createElement("button");
    const increaseButton = document.createElement("button");
    const removeButton = document.createElement("button");

    decreaseButton.type = "button";
    decreaseButton.textContent = "−";
    decreaseButton.setAttribute("aria-label", `減少購物車中${entry.name}的數量`);
    decreaseButton.disabled = entry.quantity <= 1;
    increaseButton.type = "button";
    increaseButton.textContent = "＋";
    increaseButton.setAttribute("aria-label", `增加購物車中${entry.name}的數量`);
    increaseButton.disabled = entry.quantity >= product.stock;
    removeButton.type = "button";
    removeButton.textContent = "移除";
    removeButton.setAttribute("aria-label", `從購物車移除${entry.name}`);

    // 最少留 1 件，要刪掉整筆就用「移除」。
    decreaseButton.addEventListener("click", () => {
      entry.quantity -= 1;
      updateCartItem(entry.id);
    });

    increaseButton.addEventListener("click", () => {
      entry.quantity += 1;
      updateCartItem(entry.id);
    });

    removeButton.addEventListener("click", () => {
      cartItems.splice(cartItems.indexOf(entry), 1);
      updateCartItem(entry.id);
    });

    name.textContent = entry.name;
    row.append(name, `｜NT$${entry.price} × ${entry.quantity} ＝ NT$${subtotal}`);
    // 把減號、數量和加號包在一起，換行時就不會拆開。
    const quantityControls = document.createElement("div");
    const quantityText = document.createElement("span");
    const actions = document.createElement("div");

    quantityControls.className = "cart-quantity";
    quantityText.textContent = entry.quantity;
    actions.className = "cart-actions";
    quantityControls.append(decreaseButton, quantityText, increaseButton);
    actions.append(quantityControls, removeButton);
    row.append(actions);
    cartList.append(row);
  }

  const totalQuantity = cartItems.reduce((total, entry) => total + entry.quantity, 0);
  cartCount.textContent = `購物車：${totalQuantity} 件`;
  cartTotal.textContent = `NT$${calculateTotal(cartItems)}`;
}

// 購物車改了幾件，商品列表的可加入件數也要跟著更新。
function updateCartItem(productId) {
  updateProductControls.get(productId)();
  renderCart();
  saveCart();
}

renderCart();

for (const product of products) {
  const item = document.createElement("li");
  const image = document.createElement("img");
  const detail = document.createElement("details");
  const summary = document.createElement("summary");
  const description = document.createElement("p");
  const features = document.createElement("p");
  const stockText = document.createElement("p");
  const quantityControls = document.createElement("div");
  quantityControls.className = "product-quantity";
  const quantityText = document.createElement("span");
  const decreaseButton = document.createElement("button");
  const increaseButton = document.createElement("button");
  const addButton = document.createElement("button");
  let quantity = 1;

  image.src = product.image;
  image.alt = product.name;
  image.width = 180;

  summary.textContent = `${product.name} — NT$${product.price}`;
  description.textContent = product.description;
  features.textContent = `商品特色：${product.features}`;

  decreaseButton.type = "button";
  decreaseButton.textContent = "−";
  decreaseButton.setAttribute("aria-label", `減少${product.name}的數量`);
  increaseButton.type = "button";
  increaseButton.textContent = "＋";
  increaseButton.setAttribute("aria-label", `增加${product.name}的數量`);
  addButton.type = "button";

  // 先扣掉已經放進購物車的件數，再決定還能加幾件。
  function updateQuantityControls() {
    const inCart = cartItems.find((entry) => entry.id === product.id);
    const available = product.stock - (inCart?.quantity ?? 0);

    const soldOut = available === 0;

    // 沒有可加的數量時，先收起數量選擇，免得畫面顯示 0 件。
    quantity = soldOut ? 1 : Math.min(quantity, available);
    quantityText.textContent = quantity;
    quantityControls.hidden = soldOut;
    stockText.textContent = soldOut ? "已售完" : `可再加入：${available} 件`;
    decreaseButton.disabled = soldOut || quantity <= 1;
    increaseButton.disabled = soldOut || quantity >= available;
    addButton.disabled = soldOut;
    addButton.textContent = soldOut ? "已售完" : "🛒 加入購物車";
  }

  decreaseButton.addEventListener("click", () => {
    quantity -= 1;
    updateQuantityControls();
  });

  increaseButton.addEventListener("click", () => {
    quantity += 1;
    updateQuantityControls();
  });

  addButton.addEventListener("click", () => {
    const inCart = cartItems.find((entry) => entry.id === product.id);
    const available = product.stock - (inCart?.quantity ?? 0);

    // 真正加入前再確認一次，數量要在 1 到可加入的件數之間。
    if (quantity < 1 || quantity > available) {
      return;
    }

    // 同一個商品之前加過，就直接把數量加到原本那一筆。
    if (inCart) {
      inCart.quantity += quantity;
    } else {
      cartItems.push({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity,
      });
    }

    // 加完先切回 1 件，再更新畫面和存檔。
    quantity = 1;
    updateCartItem(product.id);
  });

  updateProductControls.set(product.id, updateQuantityControls);
  updateQuantityControls();

  detail.append(summary, description, features);
  quantityControls.append(decreaseButton, quantityText, increaseButton);
  item.append(image, detail, stockText, quantityControls, addButton);
  productList.append(item);
}
