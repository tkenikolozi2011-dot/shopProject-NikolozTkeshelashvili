const burgerIcon = document.querySelector("#burgerIcon");
const burgerMenu = document.querySelector("#burgerMenu");

burgerIcon.addEventListener("click", () => {
  burgerMenu.classList.toggle("active");
});
