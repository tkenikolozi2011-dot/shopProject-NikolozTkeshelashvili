import { getData } from "../api.js";
const imgParams = document.querySelector(".imgParams");
const infoParams = document.querySelector(".infoParams");
const details = document.querySelector(".details");
const params = new URLSearchParams(window.location.search);

const id = params.get("id");

async function getProducts() {
  try {
    const list = await getData(
      `https://shopapi.stepacademy.ge/api/products/${id}`,
    );

    console.log(list.data);
    cardDetails(list.data);
  } catch (error) {
    details.textContent = "დაფიქსირდა შეცდომა. გთხოვთ, სცადოთ მოგვიანებით.";
  }
}

function cardDetails(item) {
  const mainImg = document.createElement("img");
  mainImg.src = item.imageUrl;
  mainImg.alt = item.name;
  mainImg.classList.add("main-img");
  imgParams.appendChild(mainImg);

  const categoryLine = document.createElement("p");
  categoryLine.classList.add("detail-category");
  if (item.category && item.category.name) {
    categoryLine.textContent = item.category.name.toUpperCase();
  } else {
    categoryLine.textContent = "PRODUCT";
  }

  const name = document.createElement("h1");
  name.classList.add("detail-title");
  name.textContent = item.name;

  const rating = document.createElement("p");
  rating.classList.add("detail-rating");
  const ratingNum = Number(item.rating);
  rating.textContent = "⭐ " + ratingNum.toFixed(1);

  const price = document.createElement("h2");
  price.classList.add("detail-price");
  price.textContent = "USD " + item.price;

  const stock = document.createElement("span");
  stock.classList.add("detail-stock");
  if (item.stock > 0) {
    stock.textContent = "✓ In Stock (" + item.stock + " available)";
  } else {
    stock.textContent = "Out of Stock";
    stock.classList.add("out-of-stock");
  }

  const desc = document.createElement("p");
  desc.classList.add("detail-desc");
  if (item.description) {
    desc.textContent = item.description;
  } else if (item.category && item.category.description) {
    desc.textContent = item.category.description;
  } else {
    desc.textContent = "No description available.";
  }

  const qtyLabel = document.createElement("p");
  qtyLabel.classList.add("qty-label");
  qtyLabel.textContent = "Quantity:";

  const qtyBox = document.createElement("div");
  qtyBox.classList.add("qty-box");

  const minusBtn = document.createElement("button");
  minusBtn.textContent = "-";

  const qtyValue = document.createElement("span");
  qtyValue.textContent = "1";

  const plusBtn = document.createElement("button");
  plusBtn.textContent = "+";

  let count = 1;
  minusBtn.addEventListener("click", () => {
    if (count > 1) {
      count = count - 1;
      qtyValue.textContent = count;
    }
  });

  plusBtn.addEventListener("click", () => {
    if (count < item.stock) {
      count = count + 1;
      qtyValue.textContent = count;
    }
  });

  qtyBox.append(minusBtn, qtyValue, plusBtn);

  const actionsBox = document.createElement("div");
  actionsBox.classList.add("actions-box");

  const cartBtn = document.createElement("button");
  cartBtn.classList.add("add-to-cart-btn");
  cartBtn.textContent = "Add to Cart";

  actionsBox.append(cartBtn);

  infoParams.append(
    categoryLine,
    name,
    rating,
    price,
    stock,
    desc,
    qtyLabel,
    qtyBox,
    actionsBox,
  );
}

burgerIcon.addEventListener("click", () => {
  burgerMenu.classList.toggle("active");
});


getProducts();
