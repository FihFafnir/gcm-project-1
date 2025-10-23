import { getCookie, removeCookie, setSecureCookie } from "./cookies.js";
import config from "../../../config.js";

function hasSession() {
  const session = getCookie("session");
  return !!session;
}

async function login(email, password) {
  const url = new URL("/api/auth/login", config.backend.url);
  const body = JSON.stringify({
    email: email.trim(),
    password: password.trim(),
  });

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body,
  });

  if (!response.ok) {
    return alert("Credenciais Inválidas");
  }

  setSecureCookie("session", JSON.stringify(response));
}

function logout() {
  removeCookie("session");
}

export { hasSession, login, logout };
