import View from "../View";

class ErrorView extends View {
  //Renders error message, the OVERLAY BUTTON is dynamic and has "dismiss" as default
  async renderError(err, options = undefined, disableBtn = false) {
    this.overlayElm = document.createElement("div");
    this.renderOverlayElm(this.overlayElm);

    this.overlayElm.classList.add("error-box");
    this.overlayElm.innerHTML = `
        <h4 class="heading-4">${err.status || "Oops"} <span>😔</span></h4>
        <p class="paragraph error-message">${err.message || "something went wrong"}</p>
        <a class="btn btn-overlay btn-dismiss ${disableBtn ? "disable-btn" : ""}">${options?.action || "Dismiss"}</a>`;
    // setTimeout(() => {
    //   location.reload();
    // }, 500);

    //adds listener to the OVERLAY BUTTON (closes the overlay or redirects)
    this.overlayElm
      .querySelector(".btn-overlay")
      .addEventListener("click", () => {
        if (options?.action === "Redirect")
          return location.replace(`/${options.path}`);
        if (options?.action === "Reload") return location.reload();

        this.closeOverlayElm("error-box");
      });
  }
}

export default new ErrorView();
