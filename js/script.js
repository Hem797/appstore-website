// AppStore Website - simple interactive behavior
console.log("AppStore website loaded");

// Contact form: show a message on submit
const form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("name").value;
    console.log("Contact form submitted by: " + name);
    document.getElementById("form-status").textContent =
      "Thank you, " + name + "! Your message has been sent.";
    form.reset();
  });
}

// Product page: "Get" buttons
const getButtons = document.querySelectorAll(".get-btn");
getButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const appName = button.parentElement.querySelector("h3").textContent;
    console.log("Get clicked for: " + appName);
    button.textContent = "Installed";
    button.disabled = true;
  });
});
