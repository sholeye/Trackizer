import appDialogueView from "../views/dialogues/appDialogueView";

export const controlDialogueClick = function (target) {
  if (target.closest(".new-sub")) {
    appDialogueView.renderNewDialogue("new-subscription");
  }
  if (target.closest(".new-card")) {
    appDialogueView.renderNewDialogue("new-card");
  }
  if (target.closest(".btn-new-category")) {
    appDialogueView.renderNewDialogue("new-category");
  }

  //DIALOGUE FOR PROFILE SETTINGS UPDATE
  if (target.closest(".profile-settings")) {
    this.overlayElm = document.createElement("div");
    this.renderOverlayElm(this.overlayElm);

    this.overlayElm.classList.add("update-box");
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
  // appDialogueView.renderOverlayElm();
};
