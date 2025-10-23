import { getCookie, removeCookie, setSecureCookie } from "./cookies.js";

function hasSession() {
  const session = getCookie("session");
  return !!session;
}

function checkCredentials(email, password) {
  if (typeof email !== "string" || typeof password !== "string") {
    return false;
  }

  return email.length > 0 && password.length > 0;
}

function openSession() {
  const session = {
    access_token: "access_token",
  };

  setSecureCookie("session", JSON.stringify(session));
}

function login(email, password) {
  const checked = checkCredentials(email, password);

  if (checked) {
    return openSession();
  }
}

function logout() {
  removeCookie("session");
}

export { hasSession, login, logout };
