const form = document.querySelector("#submission-form");
const input = document.querySelector("#submission-link");
const status = document.querySelector(".status");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!input.checkValidity()) {
    input.reportValidity();
    return;
  }

  status.classList.add("submitted");
  status.querySelector("strong").textContent = "SUBMITTED";
});
