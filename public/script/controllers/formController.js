import errorView from '../views/dialogues/errorView';
import authView from '../views/pages/formView';
import * as model from '../model';
import appView from '../views/appView';
import dashboardView from '../views/sections/dashboardView';
import appDialogueView from '../views/dialogues/appDialogueView';
import { state } from '../model';
import budgetView from '../views/sections/budgetView';

import { Notyf } from 'notyf';
import 'notyf/notyf.min.css';

const notyf = new Notyf({
  duration: 3000,
  position: { x: 'center', y: 'top' },
});
const pause = async function (timeout) {
  return new Promise((res, _) => {
    setTimeout(() => {
      res();
    }, timeout * 1000);
  });
};

const signup = async function (target) {
  try {
    const formData = await authView.submitForm(target);
    authView.renderSpinner();

    await model.signup(formData);
    authView.closeSpinner();

    notyf.success('account created successfully');
    await pause(2);

    location.replace('/dashboard');
  } catch (err) {
    authView.closeSpinner();
    console.log(err);
    notyf.error(err.message);
  }
};

const signin = async function (target) {
  try {
    const formData = await authView.submitForm(target);
    authView.renderSpinner();

    await model.signin(formData);
    authView.closeSpinner();

    notyf.success('logged in successfully');
    await pause(2);

    location.replace('/dashboard');
  } catch (err) {
    authView.closeSpinner();
    notyf.error(err.message);
  }
};

const confirmSignout = async function () {
  model.state.isInitSignout = true;
  appView.renderConfirm(
    'Are you sure you want to logout?',
    'signout'
  );
};

const signout = async function () {
  try {
    await model.signout();

    notyf.success('logged out');
    await pause(2);
    location.replace('/auth/signin');
  } catch (err) {
    notyf.error(err.message);
    location.reload;
  }
};

const forgotPassword = async function (target) {
  try {
    const formData = await authView.submitForm(target);
    authView.renderSpinner();
    await model.forgotPassword(formData);

    notyf.success('reset code sent');
    await pause(2);

    localStorage.setItem('email', formData.email);
    location.replace('/auth/confirm-password');
  } catch (err) {
    authView.closeSpinner();
    notyf.error(err.message);
  }
};

const confirmCode = async function (target) {
  try {
    const formData = await authView.submitForm(target);

    authView.renderSpinner();

    await model.confirmResetCode(formData.number);

    notyf.success('code confirmed successfully');
    await pause(2);

    location.replace('/auth/reset-password');
  } catch (err) {
    authView.closeSpinner();
    // notyf.error(err.message);
    notyf.error(err.message);
    // await pause(2)
  }
};

const resetPassword = async function (target) {
  try {
    const formData = await authView.submitForm(target);
    authView.renderSpinner();

    await model.resetPassword(formData);
    authView.closeSpinner();

    notyf.success('password changed successully');
    await pause(2);

    localStorage.removeItem('email');

    location.replace('/auth/signin');
  } catch (err) {
    notyf.error(err.message);
    authView.closeSpinner();
  }
};

//NEW SUBSCRIPTION
const createNewSub = async function (target) {
  try {
    const formData = await authView.submitForm(target);
    authView.renderSpinner();

    await model.createSub(formData);
    authView.closeSpinner();

    appDialogueView.hideDialogue();

    notyf.success('subscription created');
    await pause(2);

    dashboardView.renderNewSub(state.subscriptions.newSub);
    const { updateDashboard } = await import('../helpers');
    updateDashboard();
  } catch (err) {
    console.log(err);
    authView.closeSpinner();
    notyf.error(err.message);
  }
};

//NEW CATEGORY
const createNewCat = async function (target) {
  try {
    const formData = await authView.submitForm(target);
    console.log(formData);
    authView.renderSpinner();

    await model.createCat(formData);
    authView.closeSpinner();

    notyf.success('category created');
    await pause(2);

    appDialogueView.hideDialogue();
    budgetView.renderNewCategory(state.subscriptions.category);
  } catch (err) {
    console.log(err);
    authView.closeSpinner();
    notyf.error(err.message);
  }
};

// ADD SUBSCRIPTIONT TO CATEGORY
const addSubToCategory = async function (categoryId, subId) {
  try {
    console.log(categoryId, subId);
    await model.addSubCategory([categoryId, subId]);

    notyf.success('added');
    await pause(2);
  } catch (err) {
    console.log(err);
    notyf.error(err.message);
  }
};

export const controlFormSubmit = function (target) {
  console.log(target);

  //submit events
  target.closest('.signup-form') && signup(target);
  target.closest('.signin-form') && signin(target);
  target.closest('.password-forgot-form') && forgotPassword(target);
  target.closest('.password-confirm-form') && confirmCode(target);
  target.closest('.password-reset-form') && resetPassword(target);
  target.closest('.sub-form') && createNewSub(target);
  target.closest('.cat-form') && createNewCat(target);
};

export const controlDataSubmit = function (target) {
  if (target.closest('.category-dropdown')) {
    const subId = target.closest('.sub-item').dataset?.id;
    const categoryId = target.dataset?.id;
    addSubToCategory(categoryId, subId);
  }
};

export const controlFormInput = function (target) {
  target.closest('.password') &&
    authView.validateInputPassword(target);
  target.closest('.number') && authView.validateInputCode(target);
};

export const controlFormFocusOut = function (target) {
  authView.validateInputEmail(target);
};

export const controlAuthClick = function (target) {
  if (target.closest('.btn-signout')) {
    confirmSignout();
  }
  if (target.closest('.signout')) {
    signout();
  }
};
