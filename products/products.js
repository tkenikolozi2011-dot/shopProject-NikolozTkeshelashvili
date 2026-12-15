const APIkey = "50e65f65-b44b-4655-9a9a-c0c35bf5550b";
const allCards = document.querySelector(".allCards");

fetch("https://shopapi.stepacademy.ge/api/products?Take=40", {
  method: "GET",
  headers: {
    "X-STEP-KEY": APIkey,
    "Content-Type": "application/json",
  },
})
  .then((resp) => resp.json())
  .then((list) => {
    cardRender(list.data.items);
    console.log(list.data.items);
  });

function cardRender(data) {
  data.forEach((items) => {
    const card = document.createElement("div");
    card.classList.add("product-card");

    const img = document.createElement("img");
    img.setAttribute("src", items.imageUrl);
    img.classList.add("product-img");

    const name = document.createElement("h2");
    name.textContent = items.name;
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
