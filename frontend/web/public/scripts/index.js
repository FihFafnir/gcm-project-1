import { hasSession, logout } from "./libs/auth.js";
import { toLoginPage } from "./libs/redirect.js";

const button = document.getElementById("logout");
button.onclick = () => {
  logout();
  toLoginPage();
};

if (!hasSession()) {
  toLoginPage();
}
