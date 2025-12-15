import MainView from '../View';

class FormView extends MainView {
  async submitForm(target) {
    console.log('here', this.formEl);
    if (!target.closest('.form') && !target.closest('.settings-form'))
      return;
    return Object.fromEntries([...new FormData(this.formEl)]);
  }

  validateInputPassword(target) {
    if (!target.closest('.password')) return;

    const inputEl = target;
    const formEl = inputEl.closest('.form');
    const validationMsgEl = formEl.querySelector('.validation-msg');

    target.stylborderColor = 'var(--color-grey-6)';
    validationMsgEl.textContent = '';

    inputEl.value.trim();

    if (!inputEl.checkValidity()) {
      inputEl.stylborderColor = 'var(--color-red)';

      if (
        formEl.closest('.password-forgot-form') ||
        inputEl.closest('signup-form')
      )
        validationMsgEl.textContent =
          'password must be at least 8 characters';
      else validationMsgEl.textContent = 'Password required';
    }

    this._activateSubmitBtn(inputEl);
  }

  validateInputCode(target) {
    if (!target.closest('.number')) return;
    this._activateSubmitBtn(target);
  }

  validateInputEmail(target) {
    if (!target.closest('#email')) return;

    const inputEl = target;
    const formEl = inputEl.closest('.form');
    const validationMsgEl = formEl.querySelector('.validation-msg');

    inputEl.stylborderColor = 'var(--color-grey-6)';
    validationMsgEl.textContent = '';

    if (!inputEl.checkValidity()) {
      inputEl.stylborderColor = 'var(--color-red)';
      validationMsgEl.textContent = 'Please provide a valid email';
    }

    this._activateSubmitBtn(inputEl);
  }

  _activateSubmitBtn(inputEl) {
    const formEl = inputEl.closest('.form');
    const btnElm = inputEl
      ?.closest('.form')
      .querySelector('.btn-submit');

    const [password, passwordConfirm] = inputEl
      .closest('.form')
      .querySelectorAll('.password');

    //SIGNUP
    if (formEl.classList.contains('signup-form')) {
      if (
        password.checkValidity() &&
        passwordConfirm.checkValidity() &&
        inputEl.checkValidity()
      ) {
        return btnElm?.classList.remove('disable-btn');
      } else {
        return btnElm?.classList.add('disable-btn');
      }
    }

    //SIGNIN
    if (formEl.classList.contains('signin-form')) {
      if (password.checkValidity() && inputEl.checkValidity())
        return btnElm?.classList.remove('disable-btn');
      else {
        return btnElm?.classList.add('disable-btn');
      }
    }

    //FORGOT PASSWORD
    if (formEl.closest('.password-forgot-form')) {
      if (!inputEl.checkValidity())
        return btnElm?.classList.add('disable-btn');
      else return btnElm?.classList.remove('disable-btn');
    }

    //CONFIRM RESET CODE
    if (formEl.closest('.password-confirm-form')) {
      inputEl.value = inputEl.value.slice(0, 6);
      if (inputEl.value.length <= 6)
        btnElm?.classList.add('disable-btn');
      if (inputEl.value.length >= 6)
        btnElm?.classList.remove('disable-btn');
    }

    //RESET PASSWORD
    if (formEl.closest('.password-reset-form')) {
      if (password.checkValidity() && passwordConfirm.checkValidity())
        btnElm?.classList.remove('disable-btn');
      if (
        !password.checkValidity() ||
        !passwordConfirm.checkValidity()
      )
        btnElm?.classList.add('disable-btn');
    }
  }

  get formEl() {
    return (
      this.app.querySelector('.form') ||
      this.app.querySelector('.settings-form')
    );
  }

  get loaderParent() {
    return this.formEl.querySelector('.btn-submit');
  }
}

export default new FormView();
