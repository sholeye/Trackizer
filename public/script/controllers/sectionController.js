import errorView from '../views/dialogues/errorView';
import appSectionView from '../views/sections/appSectionView';
import budgetView from '../views/sections/budgetView';
import calenderView from '../views/sections/calenderView';
import cardView from '../views/sections/cardView';
import dashboardView from '../views/sections/dashboardView';
const { checkRouteAccess, checkUpdateState, getUpcomgingBill } =
  await import('../helpers');
import { state } from '../model';
import appView from '../views/appView';

const updateDashboard = async function () {
  try {
    const { getDBSubOverview, getSubs } = await import('../model');

    //GET AND UPDATE THE DASHBOARD SUBSCRIPTIONS OVERVIEW
    if (!state.subscriptions?.DBSubOverview) await getDBSubOverview();
    dashboardView.updateOverview(state.subscriptions?.DBSubOverview);

    //GET AND UPDATE THE SUBSCRIPTION
    console.log(state?.subscriptions?.allSubs);
    if (!state.subscriptions?.allSubs) await getSubs();
    console.log(state?.subscriptions?.allSubs);
    dashboardView.updateSub(state.subscriptions?.allSubs);

    // GET AND UPDATE UPCOMING SUBSCRIPTIONS
    const upcomingBills = await getUpcomgingBill(
      state.subscriptions?.allSubs
    );
    dashboardView.updateBills(upcomingBills);
  } catch (err) {
    console.log(err);
    errorView.renderError(err);
  }
};

const renderDashboard = async function (route) {
  try {
    checkUpdateState(route, {});
    await dashboardView.renderSection(route);

    //UPDATE SUBSCRIPTION AND UPCOMING BILLS
    await updateDashboard();
  } catch (error) {
    errorView.renderError(err);
  }
};

const handleDashboardClick = function (target) {
  dashboardView.toggleSubBillList(target);
};

const updateBudget = async function () {
  try {
    const { getCats, getDBSubOverview } = await import('../model');

    //GET AND UPDATE THE DASHBOARD SUBSCRIPTIONS TOTAL FEE
    console.log(state.user);
    if (!state.subscriptions?.DBSubOverview) await getDBSubOverview();
    budgetView.updateOverview(
      state.subscriptions?.DBSubOverview?.billedAmt,
      state.user?.settings?.budget
    );

    //RENDER CATEGORY LISTS
    if (!state.subscriptions?.category) await getCats();

    budgetView.renderAllCategory(state.subscriptions?.category);
  } catch (err) {
    console.log(err);
    errorView.renderError(err);
  }
};

const renderBugdet = async function (route) {
  checkUpdateState(route, {
    // sectionLink: /dashboard,
  });
  await budgetView.renderSection(route);

  await updateBudget();
};

const renderCalender = function (route) {
  checkUpdateState(route, {});
  calenderView.renderSection(route);
};

const renderCard = function (route) {
  checkUpdateState(route, {});
  cardView.renderSection(route);
};

//HANDLE SECTION ROUTES
export const controlSectionRoute = async function (state, route) {
  //check if user can access the page
  await checkRouteAccess(state, route);

  if (state.currentRoute === route) return;

  !state.section.isParentCreated &&
    (await appSectionView.renderContainerElm());

  route === '/dashboard' && renderDashboard(route);
  route === '/budget' && renderBugdet(route);
  route === '/calender' && renderCalender(route);
  route === '/card' && renderCard(route);

  state.currentRoute = route;
  state.section.isParentCreated = true;
  appSectionView.addActiveLink(route);
};

const renderSubDetails = async function (target) {
  const { getSubDetails } = await import('../model');

  console.log(target, target.closest('.sub-item'));
  const id = target.closest('.sub-item').getAttribute('data-id');
  await getSubDetails(id);
  appView.renderSubDetails(state.subscriptions.subDetails);
};

export const controlSectionClick = async function (target) {
  if (target.closest('.dashboard')) {
    handleDashboardClick(target);
  }
  //SUBSCRIPTION ITEM CLICK
  if (
    target.closest('.sub-item') &&
    !target.closest('.btn__select-category') &
      !target.closest('.category-dropdown')
  )
    renderSubDetails(target);

  if (target.closest('.btn__select-category')) {
    const { getCats } = await import('../model');
    await getCats();

    appView.renderCategoryDropdown(state.subscriptions.category);
  }

  //SUBSCRIPTION ADD NEW CATEGORY
};
