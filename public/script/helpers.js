import * as model from './model';
import errorView from './views/dialogues/errorView';

export const checkUpdateState = function (route, state) {
  history.pushState(state, '', route);
  if (route.includes('forgot'))
    history.replaceState(state, '', route);
};

export const catchThrowErr = function (fn) {
  return (params) =>
    fn(params || undefined).catch((err) => {
      console.log(err);
      throw err;
    });
};

export const AJAX = async function (resource, endpoint, options) {
  try {
    const { BASE_PATH, API_VERSION } = await import('./config');
    const res = await fetch(
      `https://trackizer-backend.onrender.com${BASE_PATH}${API_VERSION}${resource}${endpoint}`,
      {
        method: options?.method || 'POST',
        headers: {
          'Content-Type': 'application/json',
          authorization: options?.authorization || undefined,
        },
        body: options?.formData
          ? JSON.stringify(options?.formData)
          : undefined,
        credentials: 'include',
      }
    );
    console.log(res);

    if (res.status == 504) {
      const err = {
        status: 'NetErr',
        message: 'Network error',
      };

      throw err;
    }

    if (res.status === 404) {
      const err = {
        status: res.status,
        message: res.statusText,
      };

      throw err;
    }

    // if (res.statusText
    if (!res.ok) {
      let err = await res.json();
      err.statusCode = res.status;
      throw err;
    }

    const data = await res.json();
    return data;
  } catch (err) {
    console.log(err);
    throw err;
  }
};

export const checkRouteAccess = async (state, route) => {
  if (!state.publicRoutes.includes(route) && !state.user) {
    try {
      await model.getMe();

      if (!state.user) {
        history.replaceState({}, '', 'auth/signin');
        return location.reload();
      }
    } catch (err) {
      if (err.statusCode === 401) {
        setTimeout(() => {
          location.replace('/auth/signin');
        }, 3000);

        return errorView.renderError(err, {}, true);
      }

      if (err.status === 'NetErr') {
        history.replaceState({}, '', 'auth/signin');
        return location.reload();
      }

      errorView.renderError(err, { action: 'Reload' });
    }
  }
};

export const getUpcomgingBill = async (subs) => {
  return subs.filter(
    (sub) =>
      new Date(sub.nextBillingDate).getMonth() ===
        new Date().getMonth() &&
      new Date(sub.nextBillingDate).getFullYear() ===
        new Date().getFullYear()
  );
};

export const updateDashboard = async () => {
  const { default: dashboardView } =
    await import('./views/sections/dashboardView');

  //resets subscriptions to get new data from the db
  // model.state.subscriptions.allSubs = undefined;
  // model.state.subscriptions.DBSubOverview = undefined;

  //get updated subscriptions
  await model.getSubs();
  dashboardView.updateSub(model.state.subscriptions.allSubs);
  const bills = await getUpcomgingBill(
    model.state.subscriptions.allSubs
  );
  console.log(bills);
  dashboardView.updateBills(bills);

  //get updated subs overview
  await model.getDBSubOverview();
  dashboardView.updateOverview(
    model.state.subscriptions?.DBSubOverview
  );
};
