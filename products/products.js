import { getData } from "../api.js";
const allCards = document.querySelector(".allCards");
const takeSelect = document.querySelector(".takeSelect");
const prevBtn = document.querySelector(".prevBtn");
const nextBtn = document.querySelector(".nextBtn");
const pageNumber = document.querySelector(".pageNumber");
const searchInput = document.querySelector(".searchInput");
const searchForm = document.querySelector(".searchForm");
const filterForm = document.querySelector(".filterForm");
const brandInput = document.querySelector(".brandInput");
const inStockSelect = document.querySelector(".inStockSelect");
const sortByInput = document.querySelector(".sortByInput");
const categorySelect = document.querySelector(".categorySelect");
const minRatingInput = document.querySelector(".minRatingInput");
const minPriceInput = document.querySelector(".minPriceInput");
const maxPriceInput = document.querySelector(".maxPriceInput");
const sortDescendingSelect = document.querySelector(".sortDescendingSelect");
const clearBtn = document.querySelector(".clearBtn");
let page = 1;

async function getCategories() {
  const list = await getData("https://shopapi.stepacademy.ge/api/categories");

  list.data.forEach((el) => {
    const option = document.createElement("option");
    option.value = el.id;
    option.textContent = el.name;
    categorySelect.append(option);
  });
}

async function getProducts() {
  try {
    const take = takeSelect.value;
    let url = `https://shopapi.stepacademy.ge/api/products/filter?Take=${take}&Page=${page}`;

    if (searchInput.value) {
      url = `https://shopapi.stepacademy.ge/api/products/search?query=${searchInput.value}`;
    } else {
      if (brandInput.value) url += `&Brand=${brandInput.value}`;
      if (inStockSelect.value) url += `&InStock=${inStockSelect.value}`;
      if (sortByInput.value) url += `&SortBy=${sortByInput.value}`;
      if (categorySelect.value) url += `&CategoryId=${categorySelect.value}`;
      if (minRatingInput.value) url += `&MinRating=${minRatingInput.value}`;
      if (minPriceInput.value) url += `&MinPrice=${minPriceInput.value}`;
      if (maxPriceInput.value) url += `&MaxPrice=${maxPriceInput.value}`;
      if (sortDescendingSelect.value)
        url += `&SortDescending=${sortDescendingSelect.value}`;
    }

    console.log(url);
    const list = await getData(url);
    console.log(list.data.items);

    pageNumber.textContent = page;
    prevBtn.disabled = page === 1;
    nextBtn.disabled = !list.data.hasMore;

    cardRender(list.data.items);
  } catch (error) {
    allCards.textContent = "დაფიქსირდა შეცდომა. გთხოვთ, სცადოთ მოგვიანებით.";
  }
}

function cardRender(data) {
  allCards.replaceChildren();
  data.forEach((items) => {
    const card = document.createElement("div");
    card.classList.add("product-card");

    const img = document.createElement("img");
    img.setAttribute("src", items.imageUrl);
    img.classList.add("product-img");

    const name = document.createElement("a");
    name.textContent = items.name;
    name.href = `../details/details.html?id=${items.id}`;
    name.classList.add("product-title");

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
    allCards.append(card);
  });
}

burgerIcon.addEventListener("click", () => {
  burgerMenu.classList.toggle("active");
});

takeSelect.addEventListener("change", getProducts);

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  page = 1;
  getProducts();
});

nextBtn.addEventListener("click", () => {
  page++;
  getProducts();
});

prevBtn.addEventListener("click", () => {
  page--;
  getProducts();
});

filterForm.addEventListener("submit", (e) => {
  e.preventDefault();
  page = 1;
  getProducts();
});

clearBtn.addEventListener("click", () => {
  filterForm.reset();
  page = 1;
  getProducts();
});

getProducts();
getCategories();
