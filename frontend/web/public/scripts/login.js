import { hasSession, login } from "./libs/auth.js";
import { toHomePage } from "./libs/redirect.js";

const inputs = {
  email: document.getElementById("email"),
  password: document.getElementById("password"),
};
const button = document.querySelector('button[type="submit"]');
button.onclick = async () => login(inputs.email.value, inputs.password.value);

if (hasSession()) {
  toHomePage();
}
