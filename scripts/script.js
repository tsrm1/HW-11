const user_login = "Roman";
const user_password = "12345";

const form = document.querySelector("#registerForm");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  // console.log(event.target.elements);

  const login = event.target.elements["login"].value;
  const password = event.target.elements["password"].value;

  // console.log(login);
  // console.log(password);

  let isLoginValid = login === user_login;
  let isPassValid = password === user_password;

  // console.log(isLoginValid);
  // console.log(isPassValid);

  const login_alert = document.querySelector("#login_alert");
  const password_alert = document.querySelector("#password_alert");
  const submitedInfo = document.querySelector("#submited_info");

  if (isLoginValid) {
    login_alert.classList.add("hidden");
  } else {
    login_alert.classList.remove("hidden");
    login_alert.textContent = "Login entered incorrectly!";
  }

  if (isPassValid) {
    password_alert.classList.add("hidden");
  } else {
    password_alert.classList.remove("hidden");
    password_alert.textContent = "Password entered incorrectly!";
  }

  if (isLoginValid && isPassValid) {
    console.log("Form submitted.");
    form.reset();
    submitedInfo.classList.remove("hidden");
    submitedInfo.textContent = "Form submitted.";
  } else {
    submitedInfo.classList.remove("hidden");
    submitedInfo.textContent = "Please, enter correct information!";
    console.log("Please, enter correct information!");
  }
});
