export default class View {
  app = document.querySelector('.app');

  async _generateMarkup(route) {
    const template = route === '/' ? 'welcome' : route;
    const res = await fetch(`${template}.html`);

    return res.text();
  }

  async renderPage(route) {
    this.parentEl.innerHTML = await this._generateMarkup(route);
  }

  get parentEl() {
    return document.querySelector('.app');
  }

  renderSpinner() {
    //loader parent means button or el that the loader(spiner) will stay inside
    this?.loaderParent?.classList.add('disable-btn');
    const loader = document.createElement('div');
    loader.classList.add('loader');
    loader.innerHTML = `<img src="../../assets/loading-spinner.gif" alt="loading..." />`;
    this?.loaderParent?.insertAdjacentElement('afterbegin', loader);
  }

  closeSpinner() {
    if (document.querySelector('.loader')) {
      this.loaderParent.querySelector('.loader').remove();
      this.loaderParent.classList.remove('disable-btn');
    }
  }

  //Renders Overlay, "element" passed as arg here is the "Overlay Element"
  renderOverlayElm(element) {
    document.body.classList.add('overlay');
    this.app.classList.add('disable');
    document.body.insertAdjacentElement('afterbegin', element);
  }

  //Removes the "Overlay Element" from the DOM;
  closeOverlayElm(element) {
    document.body.classList.remove('overlay');
    this.app.classList.remove('disable');
    document.querySelector(`.${element}`).remove();
  }

  formatCurrency(number, options) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: options?.currency || 'USD',
    }).format(number);
  }
}
