import { getData } from "./api.js";

const burgerIcon = document.querySelector("#burgerIcon");
const burgerMenu = document.querySelector("#burgerMenu");
const cardList = document.querySelector(".card-list");
const guestLinks = document.querySelector(".guestLinks");
const logoutBtn = document.querySelector(".logoutBtn");

function checkUser() {
  if (localStorage.getItem("accessToken")) {
    guestLinks.hidden = true;
    logoutBtn.hidden = false;
  } else {
    guestLinks.hidden = false;
    logoutBtn.hidden = true;
  }
}

async function getProducts() {
  try {
    const list = await getData("https://shopapi.stepacademy.ge/api/products");

    console.log(list.data);
    cardRender(list.data.items);
  } catch (error) {
    console.error(error);
    cardList.textContent = "დაფიქსირდა შეცდომა. გთხოვთ, სცადოთ მოგვიანებით.";
  }
}

function cardRender(data) {
  data.forEach((items) => {
    const card = document.createElement("div");
    card.classList.add("product-card");

    const img = document.createElement("img");
    img.setAttribute("src", items.imageUrl);
    img.classList.add("product-img");

    const name = document.createElement("a");
    name.textContent = items.name;
    name.href = `/details/details.html?id=${items.id}`;

    const des = document.createElement("p");
    des.textContent = items.category.description;
    des.classList.add("product-desc");

    const rating = document.createElement("p");
    const ratingNum = Number(items.rating);
    rating.textContent = Math.round(ratingNum) + "⭐";
    rating.classList.add("product-rating");

    const stock = document.createElement("p");
    stock.textContent = items.stock;
    stock.classList.add("product-stock");

    const price = document.createElement("button");
    price.textContent = items.price + "$";
    price.classList.add("product-price");

    card.append(img, name, des, rating, stock, price);
    cardList.append(card);
  });
}

burgerIcon.addEventListener("click", () => {
  burgerMenu.classList.toggle("active");
});

logoutBtn.addEventListener("click", () => {
  localStorage.clear();

  checkUser();
});

getProducts();
checkUser();
