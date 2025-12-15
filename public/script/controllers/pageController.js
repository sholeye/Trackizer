import landingView from "../views/pages/landingView";
import authView from "../views/pages/formView";
import profileView from "../views/pages/profileView";

const { checkRouteAccess, checkUpdateState } = await import("../helpers");

//PAGES UPDATE
const renderWelcomePage = async function (route) {
  checkUpdateState(route, {});
  landingView.renderPage(route);
};

const renderAuthPage = function (route) {
  checkUpdateState(route, {});
  authView.renderPage(route.slice(route.lastIndexOf("/")));
};

const renderProfilePage = function (route) {
  checkUpdateState(route, {});
  profileView.renderPage(route);
};

export const controlPageRoute = async function (state, route) {
  //check if user can access the page
  checkRouteAccess(state, route);

  // document.querySelector(".app").innerHTML = '<div class="pre-loader"></div>';
  route === "/" && renderWelcomePage(route);
  route.startsWith("/auth") && renderAuthPage(route);
  route === "/profile" && renderProfilePage(route);

  state.currentRoute = route;
  state.section.isParentCreated = false;
};

export const controlPageClick = async function (ev) {
  ev.preventDefault();
};
