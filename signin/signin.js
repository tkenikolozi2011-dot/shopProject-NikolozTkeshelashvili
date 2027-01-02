import { postData } from "./api.js";

const signinForm = document.querySelector(".signinForm");
const email = document.querySelector(".email");
const password = document.querySelector(".password");
const msg = document.querySelector(".msg");

signinForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  let userData = {
    email: email.value,
    password: password.value,
  };

  try {
    const result = await postData(
      "https://shopapi.stepacademy.ge/api/auth/login",
      userData,
    );

    localStorage.setItem("accessToken", result.data.accessToken);
    window.location.href = "index.html";
  } catch (error) {
    console.log(error);
    msg.textContent = "ელ.ფოსტა ან პაროლი არასწორია";
  }
});
