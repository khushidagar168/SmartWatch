const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

const accordionBtns = document.querySelectorAll(".accordion-btn");

accordionBtns.forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.parentElement;

    item.classList.toggle("active");
  });
});

const signupForm = document.getElementById("signupForm");
const emailInput = document.getElementById("email");
const formMessage = document.getElementById("formMessage");

signupForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const emailValue = emailInput.value.trim();

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (emailPattern.test(emailValue)) {
    formMessage.textContent = "Successfully subscribed!";
    formMessage.style.color = "green";
    signupForm.reset();
  } else {
    formMessage.textContent = "Please enter a valid email address.";
    formMessage.style.color = "red";
  }
});