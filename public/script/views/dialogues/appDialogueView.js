import DialogueView from "./dialogueView";

class AppDialogueView extends DialogueView {
  async renderNewDialogue(val, type = "path") {
    //RENDERS THE DIALOGUE PARENT ELEMENT (DIV)
    this.showDialogue();
    console.log(type);
    if (type === "string") this.dialogueElm.innerHTML = val;
    else this.dialogueElm.innerHTML = await this._generateMarkup(val);

    //CLOSE THE DIALOGUE
    this.dialogueElm
      .querySelector(".close")
      .addEventListener("click", () => this.hideDialogue());
  }

  // addHandlerMinimizePopup() {
  //   let swipeStart;
  //   let speed = 0;
  //   document.body.addEventListener("touchstart", (e) => {
  //     if (!e.target.closest(".dialogue")) return;
  //     swipeStart = e.touches[0].clientY;
  //   });

  //   document.body.addEventListener("touchmove", (e) => {
  //     if (!e.target.closest(".dialogue")) return;
  //     speed += 2;
  //     this.dialogueElm.style.transform = `translateY(${speed}px)`;
  //   });

  //   document.body.addEventListener("touchend", (e) => {
  //     if (!e.target.closest(".dialogue")) return;
  //     const enough = e.changedTouches[0].clientY - swipeStart;
  //     console.log(enough);
  //     if (enough >= 200) {
  //       return this.hideDialogue();
  //       // history.back();
  //     }

  //     this.dialogueElm.style.transform = `translateY(0px)`;
  //   });
  // }
}

export default new AppDialogueView();
