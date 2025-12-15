import View from './View';

//For "APP" specific functions only
class AppView extends View {
  _newRoute;

  addHandlerLoad(handler) {
    window.addEventListener('load', () => handler());
  }

  addHandlerPopState(handler) {
    window.addEventListener('popstate', () => {
      handler();
    });
  }

  addHandlerInput(handler) {
    document.body.addEventListener('input', (e) => {
      // ev.preventDefault();
      handler(e);
    });
  }

  addHandlerFocusOut(handler) {
    document.body.addEventListener('focusout', (e) => {
      handler(e);
    });
  }

  addHandlerSubmit(handler) {
    document.body.addEventListener('submit', (e) => {
      handler(e);
    });
  }

  addHandlerClick(handler) {
    document.body.addEventListener('click', (e) => {
      handler(e);
    });
  }

  async renderNewSub() {
    const elm = await this._generateMarkup('new-subscription');
    const overlay = document.createElement('div');
    overlay.classList.add('overlay');
    overlay.innerHTML = elm;
    history.pushState({}, '', '/new-subscription');
    this.parentEl.classList.add('overlay-elm');
    await new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve();
      }, 300);
    });
    this.parentEl.insertAdjacentElement('afterbegin', overlay);
    this.parentEl
      .querySelector('.close')
      .addEventListener('click', async () => {
        history.back();
        await new Promise((resolve, reject) => {
          setTimeout(() => {
            resolve();
          }, 300);
        });
        this.parentEl.classList.remove('overlay-elm');
      });
  }

  renderConfirm(message, dataType) {
    const confirmBox = document.createElement('div');
    this.renderOverlayElm(confirmBox);
    confirmBox.classList.add('confirmation');

    confirmBox.innerHTML = `
        <p class="paragraph mb-sm">${message || 'Continue this action ?'}</p>
        <a class="btn btn-grey-8 btn-stop">No</a>
        <a class="btn btn-orange btn-continue signout" data-type="${dataType}">Yes</a>
      `;

    confirmBox
      .querySelector('.btn')
      .addEventListener('click', () =>
        this.closeOverlayElm('confirmation')
      );
  }

  renderSubDetails(sub) {
    const detailsBox = document.createElement('div');
    this.renderOverlayElm(detailsBox);
    detailsBox.classList.add('sub-details');
    detailsBox.setAttribute('data-id', `${sub._id}`);

    detailsBox.innerHTML = ` 
        <!-- Header with logo and status -->
        <div class="sub-details__header" data-id=>
          <div class="action">
            <span class="close">✖</span>
            <span class="btn-delete-sub">Delete</span> 
          </div>
            <div class="sub-details__logo">${sub.name}</div>
            <span class="sub-details__status">Status: ${sub.status}</span>
            <h1 class="sub-details__title">${sub.description}</h1>
            <p class="sub-details__subscription">Subscription on every ${new Date(sub.startDate).getDate()}rd</p>
            <div class="sub-details__category">${sub.category || 'NA'}</div>
        </div>

        <!-- Payment information -->
        <div class="sub-details__payment">
            <p class="sub-details__payment-label">Next Payment</p>
            <div class="sub-details__amount">-$${sub.amount}</div>
            <p class="sub-details__due-date">
                Expected around <a href="#">$${sub.nextBillingDate}</a>
            </p>
        </div>

        <!-- Timeline visualization -->
        <div class="sub-details__timeline">
            <!-- Progress track -->
            <div class="sub-details__timeline-track">
                <div class="sub-details__timeline-progress"></div>
            </div>
            
            <!-- Timeline points -->
            <div class="sub-details__timeline-points">
                <div class="sub-details__timeline-point"></div>
                <div class="sub-details__timeline-point"></div>
                <div class="sub-details__timeline-point"></div>
                <div class="sub-details__timeline-point--current sub-details__timeline-point"></div>
                <div class="sub-details__timeline-point--inactive sub-details__timeline-point"></div>
            </div>

            <!-- Timeline labels -->
            <div class="sub-details__timeline-labels">
                <div class="sub-details__timeline-label">
                    <div class="sub-details__timeline-label--month">Oct</div>
                    <div class="sub-details__timeline-label--year">2023</div>
                </div>
                <div class="sub-details__timeline-label">
                    <div class="sub-details__timeline-label--month">Nov</div>
                    <div class="sub-details__timeline-label--year">2023</div>
                </div>
                <div class="sub-details__timeline-label">
                    <div class="sub-details__timeline-label--month">Dec</div>
                    <div class="sub-details__timeline-label--year">2023</div>
                </div>
                <div class="sub-details__timeline-label">
                    <div class="sub-details__timeline-label--month">Jan</div>
                    <div class="sub-details__timeline-label--year">2024</div>
                </div>
                <div class="sub-details__timeline-label">
                    <div class="sub-details__timeline-label--month">Feb</div>
                    <div class="sub-details__timeline-label--year">2024</div>
                </div>
            </div>
            <div class="billing-status">
              <span>Billed</span>
              <input type="checkbox" name="billingStatus" id="billingStatus"  />
            </div>
        </div>`;

    document.querySelector('.billing-status').style.pointerEvents =
      sub.isBilled ? 'none' : 'unset';

    document.querySelector('#billingStatus').checked = sub.isBilled
      ? 'checked'
      : '';

    document
      .querySelector('.close')
      .addEventListener('click', (e) => {
        this.closeOverlayElm('sub-details');
      });
  }

  renderCategoryDropdown(category) {
    const subId = this.app
      .querySelector('.btn__select-category')
      ?.closest('.sub-item').dataset?.id;

    const html = `<div class="category-dropdown">
                    <h4 class="heading-4 heading-4--light">Select Category</h4>
                    <ul class="category-list">
                      ${category.map((elm) => `<li data-id='${elm._id}' class="${elm.subscriptions.includes(subId) ? 'current-category' : ''}">${elm.name}</li>`).join('')}
                    </ul>
                    <a>Add new Category</a>
                  </div>
    `;
    this.app
      .querySelector('.btn__select-category')
      .closest('.sub-item')
      .insertAdjacentHTML('afterbegin', html);
  }
}
export default new AppView();
