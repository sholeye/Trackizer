import '../sass/main.scss';
import appDialogueView from './views/dialogues/appDialogueView';
import errorView from './views/dialogues/errorView';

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

const controlRoute = async function (target = undefined) {
  //remove 404 page
  const notFound = document.querySelector('.not-found');
  if (notFound) notFound.remove();

  //route from load event (page load/reload)
  let route = location.pathname;

  //route from click event (navigations)
  if (target) {
    route = target.closest('a').getAttribute('href');
  }

  //import state
  const { state } = await import('./model');

  //initialize page controller
  if (state.pageRoutes.includes(route)) {
    const { controlPageRoute } =
      await import('./controllers/pageController');
    controlPageRoute(state, route);
  }

  //initialize section controller
  if (state.sectionRoutes.includes(route)) {
    const { controlSectionRoute } =
      await import('./controllers/sectionController');

    controlSectionRoute(state, route);
  } else if (
    !state.sectionRoutes.includes(route) &&
    !state.pageRoutes.includes(route)
  ) {
    document.querySelector('.app').innerHTML =
      `<div class="not-found">
        <h1>404</h1>
        <p>Page not found</p>
        <a href="/">Go Home</a>
    </div>`;
  }
};

const dispatchClickEvents = async function (e) {
  const target = e.target;

  //SUBSCRIPTION ADD TO CATOGORY
  if (target.closest('.category-list')) {
    (
      await import('./controllers/formController.js')
    ).controlDataSubmit(target);
  }

  //REMOVES OVERLAYS
  if (
    !target.closest('.category-dropdown') &&
    document.querySelector('.category-dropdown')
  ) {
    document.querySelector('.category-dropdown').remove();
  }

  //ROUTER
  if (target.closest('a')?.getAttribute('data-type') === 'route') {
    e.preventDefault();
    return controlRoute(target);
  }

  //DIALOGUE
  if (target.closest('a')?.getAttribute('data-type') === 'dialogue') {
    e.preventDefault();
    return (
      await import('./controllers/dialogueController')
    ).controlDialogueClick(target);
  }

  //SECTION
  if (
    target.closest('.app-main') &&
    target.closest('a')?.getAttribute('data-type') !== 'route'
  ) {
    e.preventDefault();
    return (
      await import('./controllers/sectionController')
    ).controlSectionClick(target);
  }

  //SUB EDIT (BILLINGSTATUS)
  if (target.closest('#billingStatus')) {
    try {
      target.checked = target.disabled = true;
      const id = target
        .closest('.sub-details')
        .getAttribute('data-id');
      const { updateSub } = await import('./model');
      await updateSub(id, true);

      appDialogueView.closeOverlayElm('sub-details');

      notyf.success('subscription marked as billed');
      await pause(2);

      const { updateDashboard } = await import('./helpers');
      updateDashboard();
    } catch (error) {
      errorView.renderError(error);
    }
  }

  //SUB DELETE
  if (target.closest('.btn-delete-sub')) {
    try {
      const id = target
        .closest('.sub-details')
        .getAttribute('data-id');
      const { deleteSub } = await import('./model');

      await deleteSub(id);

      notyf.success('deleted successfully');
      await pause(2);

      appDialogueView.closeOverlayElm('sub-details');

      setTimeout(() => {
        document.querySelector(`[data-id="${id}"`).remove();
      }, 200);

      const { updateDashboard } = await import('./helpers');
      updateDashboard();
    } catch (error) {
      errorView.renderError(error);
    }
  }

  //SHOWS SUBSCRIPTIONS CATEGORIES
  if (e.target.closest('.btn__select-category')) {
    e.preventDefault();
    return (
      await import('./controllers/sectionController')
    ).controlSectionClick(target);
  }

  //SIGNOUT INIT
  if (target.getAttribute('data-type') === 'signout') {
    e.preventDefault();
    return (
      await import('./controllers/formController')
    ).controlAuthClick(target);
  }

  //SIGNOUT CONFIRM
  if (target.closest('.btn-logout-confirm')) {
    e.preventDefault();
    return (
      await import('./controllers/formController')
    ).controlAuthClick(target);
  }

  if (target.closest('.btn-settings')) {
    e.preventDefault();
    return (
      await import('./controllers/settingsController.js')
    ).controlUpdateSettings(target);
  }
};

const dispatchSubmitEvents = async function (e) {
  const target = e.target;
  e.preventDefault();

  if (target.closest('.form')) {
    const { controlFormSubmit } =
      await import('./controllers/formController');
    e.preventDefault();
    return controlFormSubmit(target);
  }

  if (target.closest('.settings-form')) {
    const { controlFormSubmit } =
      await import('./controllers/settingsController.js');

    e.preventDefault();
    return controlFormSubmit(target);
  }

  return e.preventDefault();
};

const dispatchInputEvents = async function (e) {
  const target = e.target;

  if (target.closest('.form')) {
    e.preventDefault();
    return (
      await import('./controllers/formController')
    ).controlFormInput(target);
  }
};

const dispatchFocusOutEvents = async function (e) {
  e.preventDefault();
  const target = e.target;

  if (target.closest('.form'))
    return (
      await import('./controllers/formController')
    ).controlFormFocusOut(target);
};

const init = async function () {
  const { default: appView } = await import('./views/appView');

  appView.addHandlerLoad(controlRoute);
  appView.addHandlerPopState(controlRoute);
  appView.addHandlerClick(dispatchClickEvents);
  appView.addHandlerSubmit(dispatchSubmitEvents);
  appView.addHandlerInput(dispatchInputEvents);
  appView.addHandlerFocusOut(dispatchFocusOutEvents);
};

init();
