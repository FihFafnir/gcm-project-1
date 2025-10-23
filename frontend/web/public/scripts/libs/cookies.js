function setSecureCookie(name, value) {
  document.cookie = `${name}={value}; Secure`;
}

function removeCookie(name) {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
}

function getCookieMap() {
  const cookies = document.cookie.split(";");
  return new Map(cookies.map((cookie) => cookie.trim().split("=")));
}

function getCookie(name) {
  const map = getCookieMap();
  return map.get(name);
}

export { setSecureCookie, getCookie, removeCookie };
