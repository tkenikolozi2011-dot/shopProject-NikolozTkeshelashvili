import { postData, putData } from "../api.js";

const registerBox = document.querySelector(".registerBox");
const registerForm = document.querySelector(".registerForm");
const firstName = document.querySelector(".firstName");
const lastName = document.querySelector(".lastName");
const email = document.querySelector(".email");
const password = document.querySelector(".password");
const verifyBox = document.querySelector(".verifyBox");
const verifyForm = document.querySelector(".verifyForm");
const code = document.querySelector(".code");
const msg = document.querySelector(".msg");

registerForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  let userData = {
    firstName: firstName.value,
    lastName: lastName.value,
    email: email.value,
    password: password.value,
  };

  try {
    await postData(
      "https://shopapi.stepacademy.ge/api/auth/register",
      userData,
    );

    registerBox.hidden = true;
    verifyBox.hidden = false;

    msg.textContent = "Success";
  } catch (error) {
    console.log(error);
    msg.textContent = "Register failed";
  }
});

verifyForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  let userData = {
    email: email.value,
    code: code.value.trim(),
  };

  try {
    await putData(
      "https://shopapi.stepacademy.ge/api/auth/verify-email",
      userData,
    );
    msg.textContent = "Success";
    setTimeout(() => {
      window.location.href = "../signin/signin.html";
    }, 3000);
  } catch (error) {
    console.log(error);
    msg.textContent = "Incorrect code, failed.";
  }
});
