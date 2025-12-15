import { AJAX, catchThrowErr } from './helpers';

export const state = {
  pageRoutes: [
    '/',
    '/welcome',
    '/profile',
    '/auth/signin',
    '/auth/signup',
    '/auth/forgot-password',
    '/auth/confirm-password',
    '/auth/reset-password',
  ],
  sectionRoutes: ['/dashboard', '/budget', '/calender', '/card'],
  publicRoutes: [
    '/auth/signup',
    '/',
    '/auth/signin',
    '/welcome',
    '/auth/forgot-password',
    '/auth/confirm-password',
    '/auth/reset-password',
  ],
  app: {
    isFirstLoad: true,
  },
  page: {},
  section: {
    isParentCreated: false,
  },
  currentRoute: '',
  visitedRoutes: [],
  reqOptions: {},
  subscriptions: {},
  budget: {},
};

//Create New User Account
export const signup = catchThrowErr(async function (formData) {
  state.reqOptions = {
    formData: formData,
    // credentials: "include",
  };

  const resBody = await AJAX('/auth', '/signup', state.reqOptions);

  const { data } = await resBody;

  //Give Access Token to the newly created account
  state.user = data.user;
  state.accessToken = data.accessToken;
});

//Sign User In
export const signin = catchThrowErr(async function (formData) {
  state.reqOptions = {
    formData: formData,
    credentials: 'include',
  };
  const resBody = await AJAX('/auth', '/signin', state.reqOptions);
  const { data } = await resBody;

  //Give Access Token to the currently logged in user
  state.user = data.user;
  state.accessToken = data.accessToken;
});

//Sign user out
export const signout = catchThrowErr(async function () {
  state.reqOptions = {
    authorization: `Bearer ${state.accessToken}`,
    credentials: 'include',
  };

  await AJAX('/auth', '/signout', state.reqOptions);
});

//Get Access Token that lives in memory and disappears on page reload
const getAccessToken = catchThrowErr(async function () {
  state.reqOptions = {
    credentials: 'include',
  };

  const resBody = await AJAX('/auth', '/refresh', state.reqOptions);

  const { data } = await resBody;
  state.accessToken = data.accessToken;
});

//get "state.user" with the access Token. No Access Token n' user is not allowed to continue
export const getMe = catchThrowErr(async function () {
  if (!state.accessToken) {
    await getAccessToken();
  }

  state.reqOptions = {
    authorization: `Bearer ${state.accessToken}`,
    method: 'GET',
  };

  const resBody = await AJAX('/auth', '/me', state.reqOptions);

  const { data } = await resBody;
  state.user = data.user;
  console.log(state.user);
});

//Send user email to server to get the password reset code
export const forgotPassword = catchThrowErr(
  async function (formData) {
    state.reqOptions = {
      formData,
    };
    const resBody = await AJAX(
      '/auth',
      '/forgot-password',
      state.reqOptions
    );

    const { data } = await resBody;
    state.passwordResetCode = data.passwordResetCode;
    alert('demo only!: use this code: ' + state.passwordResetCode);
  }
);

//SEND PASSWORD RESET CODE FOR VALIDATION ON THE SERVER
export const confirmResetCode = catchThrowErr(async function (code) {
  state.reqOptions = {
    formData: { email: localStorage.getItem('email') },
  };
  const resBody = await AJAX(
    '/auth',
    `/confirm-reset-code/${code}`,
    state.reqOptions
  );

  const { message } = await resBody;
});

//CONFIRM PASSWORD REST CODE AND CREATE NEW USER PASSWORD
export const resetPassword = catchThrowErr(async function (formData) {
  state.reqOptions = {
    formData: { ...formData, email: localStorage.getItem('email') },
  };

  const resBody = await AJAX(
    '/auth',
    `/reset-password`,
    state.reqOptions
  );

  const { message } = await resBody;
  alert(message);
});

export const createSub = catchThrowErr(async function (formData) {
  state.reqOptions = {
    formData,
    authorization: `Bearer ${state.accessToken}`,
  };

  const resBody = await AJAX('/subscriptions', `/`, state.reqOptions);

  const { data } = await resBody.data;

  state.subscriptions.newSub = data;
});

export const updateSub = catchThrowErr(async function (
  id,
  isBilled = true
) {
  state.reqOptions = {
    method: 'PATCH',
    authorization: `Bearer ${state.accessToken}`,
    formData: { isBilled },
  };

  console.log(id);
  const resBody = await AJAX(
    '/subscriptions',
    `/${id}`,
    state.reqOptions
  );

  const { data } = await resBody.data;
  state.subscriptions.subDetails = data;
});

export const deleteSub = catchThrowErr(async function (id) {
  state.reqOptions = {
    method: 'DELETE',
    authorization: `Bearer ${state.accessToken}`,
  };

  console.log(id);
  const resBody = await AJAX(
    '/subscriptions',
    `/${id}`,
    state.reqOptions
  );
});

export const getSubs = catchThrowErr(async function () {
  state.reqOptions = {
    method: 'GET',
    authorization: `Bearer ${state.accessToken}`,
  };

  const resBody = await AJAX('/subscriptions', `/`, state.reqOptions);
  const { data } = await resBody.data;

  state.subscriptions.allSubs = data;

  state.subscriptions.nextBillingDates = data.map(
    (sub) => sub.nextBillingDate
  );
});

export const getDBSubOverview = catchThrowErr(async function () {
  state.reqOptions = {
    method: 'GET',
    authorization: `Bearer ${state.accessToken}`,
  };

  const resBody = await AJAX(
    '/subscriptions',
    `/overview`,
    state.reqOptions
  );

  const { data } = await resBody.data;
  state.subscriptions.DBSubOverview = data[0];
});

export const getSubDetails = catchThrowErr(async function (id) {
  state.reqOptions = {
    method: 'GET',
    authorization: `Bearer ${state.accessToken}`,
  };

  const resBody = await AJAX(
    '/subscriptions',
    `/${id}`,
    state.reqOptions
  );

  const { data } = await resBody.data;
  state.subscriptions.subDetails = data;
});

export const createCat = catchThrowErr(async function (formData) {
  state.reqOptions = {
    formData,
    authorization: `Bearer ${state.accessToken}`,
  };

  const resBody = await AJAX('/categories', `/`, state.reqOptions);

  const { data } = await resBody.data;

  state.subscriptions.category = data;
});

export const getCats = catchThrowErr(async function () {
  state.reqOptions = {
    method: 'GET',
    authorization: `Bearer ${state.accessToken}`,
  };

  const resBody = await AJAX('/categories', `/`, state.reqOptions);

  const { data } = await resBody.data;

  state.subscriptions.category = data;
});

export const updateCategory = catchThrowErr(
  async function (id, formData) {
    state.reqOptions = {
      method: 'PATCH',
      authorization: `Bearer ${state.accessToken}`,
      formData,
    };

    const resBody = await AJAX(
      '/categories',
      `/${id}`,
      state.reqOptions
    );

    const { data } = await resBody.data;
    state.user = data;
  }
);

export const addSubCategory = catchThrowErr(async function (ids) {
  state.reqOptions = {
    method: 'PATCH',
    authorization: `Bearer ${state.accessToken}`,
  };

  const [id, subId] = ids;
  console.log(ids, id, subId);
  const resBody = await AJAX(
    '/categories',
    `/${id}/new-sub/${subId}`,
    state.reqOptions
  );

  const { data } = await resBody.data;
  state.user = data;
});

export const updateUserSettings = catchThrowErr(
  async function (formData) {
    state.reqOptions = {
      method: 'PATCH',
      authorization: `Bearer ${state.accessToken}`,
      formData,
    };

    const resBody = await AJAX(
      '/users',
      `/updateSettings`,
      state.reqOptions
    );

    const { data } = await resBody.data;
    state.user = data;
  }
);
