import SectionView from "./sectionView";

//For function "call" that is related to all sections
class AppSectionView extends SectionView {
  addActiveLink(route = location.pathname) {
    this.app.querySelectorAll(".nav-link").forEach((elm) => {
      if (elm.querySelector("path") !== null) {
        elm.querySelector("path").style.fill = "#A2A2B5";
        if (this.app.querySelector(`[href="${route}"]`).querySelector("path")) {
          this.app
            .querySelector(`[href="${route}"]`)
            .querySelector("path").style.fill = "white";
        }
      }
    });
  }
}

export default new AppSectionView();
