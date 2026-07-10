const routes = new Set(["home", "benefits", "mechanism", "login", "signup"]);

export function getHashRoute() {
  const route = window.location.hash.replace(/^#\/?/, "");
  return routes.has(route) ? route : "home";
}

export function navigateTo(route) {
  window.location.hash = `/${route}`;
}
