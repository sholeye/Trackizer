import AppView from "../View";

//SECTION PARENT VIEW
export default class SectionView extends AppView {
  async renderContainerElm() {
    this.app.innerHTML = await this._generateMarkup("app-layout");
    document.querySelector(".app-main").innerHTML =
      '<div class="pre-loader"></div>';
  }

  async renderSection(route) {
    this.parentEl.querySelector(".app-main").innerHTML =
      await this._generateMarkup(route);
  }

  get parentEl() {
    return document.querySelector(".app-layout");
  }
}
