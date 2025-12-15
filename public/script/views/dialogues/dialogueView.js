import View from "../View";

export default class DialogueView extends View {
  get dialogueElm() {
    return document.querySelector(".dialogue");
  }

  hideDialogue() {
    // this.app.classList.remove("overlay");
    this.dialogueElm.remove();
    this.app.style.pointerEvents = "visible";
    // this.app.style.visibility = "visible";
  }

  showDialogue() {
    // this.app.classList.add("overlay");

    const dialogueElm = document.createElement("div");
    dialogueElm.classList.add("dialogue");
    this.app.insertAdjacentElement("afterbegin", dialogueElm);

    this.app.style.pointerEvents = "none";
    this.app.querySelector(".dialogue").style.pointerEvents = "visible";
    // this.app.style.visibility = "hidden";
    // this.app.querySelector(".dialogue").style.visibility = "visible";
  }
}
