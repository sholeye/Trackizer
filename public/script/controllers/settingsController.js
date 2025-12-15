import appDialogueView from "../views/dialogues/appDialogueView";
import errorView from "../views/dialogues/errorView";
import formView from "../views/pages/formView";

const updateBudget = async function (target) {
  try {
    const { updateUserSettings } = await import("../model");

    const formData = await formView.submitForm(target);

    await updateUserSettings(formData);
    alert("updated Succesfully ✅");
    appDialogueView.hideDialogue();
  } catch (error) {
    errorView.renderError(error);
  }
};

export const controlFormSubmit = async function (target) {
  target.closest(".budget-form") && updateBudget(target);
};

export const controlUpdateSettings = function (target) {
  if (target.getAttribute("data-update") === "budget") {
    const html = `<div class="settings-box">
        <p class="paragraph current">
          Budget <span class="current-value">$500</span>
        </p>
        <form action="submit" class="settings-form budget-form">
          <label class="input-group">
            <h5 class="heading-5 heading-5--light">Change Budget</h5>
            <input type="number" name="budget" id="budget" />
          </label>
          <div class="action-btn">
            <button class="btn btn-save btn-submit">Save</button>
            <a class="btn btn-close close">Close</a>
          </div>
        </form>
          `;

    appDialogueView.renderNewDialogue(html, "string");
  }
};
