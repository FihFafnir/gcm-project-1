function to(page) {
  const url = new URL(page, window.location);

  if (window.location.pathname !== url.pathname) {
    window.location.replace(url);
  }
}

function toHomePage() {
  to("/");
}

function toLoginPage() {
  to("/login.html");
}

export { toHomePage, toLoginPage };
