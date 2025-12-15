import SectionView from './sectionView';

class DashboardView extends SectionView {
  isSubAvailable = false;
  toggleSubBillList(target) {
    if (
      !target.getAttribute('data-action') === 'toggle-sub-bill-list'
    )
      return;

    if (target.getAttribute('for') === 'subscriptions') {
      this.parentEl.querySelector('.bill-list').style.display =
        'none';
      target.classList.remove('not-active');
      target.classList.add('btn-grey-8');

      this.parentEl.querySelector('.sub-list').style.display = 'flex';
      this.app.querySelector('.btn-bill').classList.add('not-active');
      this.app
        .querySelector('.btn-bill')
        .classList.remove('btn-grey-8');
    }

    if (target.getAttribute('for') === 'bills') {
      this.parentEl.querySelector('.sub-list').style.display = 'none';
      target.classList.remove('not-active');
      target.classList.add('btn-grey-8');

      this.parentEl.querySelector('.bill-list').style.display =
        'flex';
      this.app.querySelector('.btn-sub').classList.add('not-active');
      this.app
        .querySelector('.btn-sub')
        .classList.remove('btn-grey-8');
    }
  }

  updateSub(data) {
    const subListElm = document.querySelector('.sub-list');
    this.isSubAvailable = data.length > 0 ? true : false;

    if (!this.isSubAvailable && subListElm) {
      return (subListElm.innerHTML = `<p 
  class="paragraph sub-default" 
  style="
    color: #6b7280;
    text-align: center;
    margin: 1rem 0;
  "
>
  No subs yet :)
</p>

`);
    }

    if (subListElm)
      subListElm.innerHTML = data
        .map((elm) => {
          return `<a class="sub-item" data-id="${elm._id}"
          ><i class="btn__select-category">⚡</i><img src="./assets/Spotify Logo.png" alt="sub logo" />
          <p class="paragraph sub-title">${elm.name}</p>
          <p class="paragraph sub-price">$${elm.amount}</p></a>`;
        })
        .join('');
  }

  async renderNewSub(data) {
    const subListElm = this.app.querySelector('.sub-list');

    this.isSubAvailable = data.length > 0 ? true : false;
    if (!this.isSubAvailable)
      document
        .querySelectorAll('.sub-default')
        .forEach((sub) => (sub.style.display = 'none'));

    const html = ` <a class="sub-item" data-id="${data._id}"
    ><i class="btn__select-category">⚡</i><img src="./assets/Spotify Logo.png" alt="sub logo" />
    <p class="paragraph sub-title">${data.name}</p>
    <p class="paragraph sub-price">$${data.amount}</p></a
  >`;
    await new Promise((res) => {
      setTimeout(() => {
        subListElm &&
          subListElm.insertAdjacentHTML('afterbegin', html);
        res();
      }, 300);
    });
  }

  updateBills(data) {
    console.log(data);
    const billListElm = this.app.querySelector('.bill-list');
    const html = data
      .filter((sub) => !sub.isBilled)
      .map(
        (sub) =>
          `<a class="bill-item"
        ><div class="bill-date">
          <p class="paragraph bill-month">${new Date(sub.nextBillingDate).toLocaleString('default', { month: 'long' })}</p>
          <p class="paragraph bill-day">${new Date(sub.nextBillingDate).toLocaleString('default', { weekday: 'short' })}</p>
        </div>
        <p class="paragraph bill-title">${sub.name}</p>
        <p class="paragraph bill-price">$${sub.amount}</p></a
      >`
      )
      .join('');

    billListElm.innerHTML = html;
  }

  updateOverview(data) {
    //update the PROGRESS SVG
    const curDate = new Date().getDate();
    const progressPercent = Math.round(
      (((curDate / 30) * 100) / 100) * 283
    );
    const progressElm = document.querySelector('#progress');
    progressElm.style.strokeDashoffset = `${283 - +progressPercent}`;
    progressElm.style.transition = `2s`;

    //Update the PROGRESS TEXT
    const progressTextElm = this.app.querySelector('.progress-text');
    progressTextElm.querySelector('.total-billed').innerHTML =
      this.formatCurrency(data?.billedAmt || 0);
    progressTextElm.querySelector('.month').innerHTML =
      new Date().toLocaleString('en-US', {
        month: 'long',
      });

    //Update the DASHBOARD SUBSCRIPTION OVERVIEW
    this.app.querySelector('.sub-overview').innerHTML =
      `<div class="active-sub sub-overview-item">
            <h5 class="heading-5">Total Sub</h5>
            <p class="paragraph price">
             ${this.formatCurrency(data?.totalAmt || 0)} <span class="paragraph count">(${data?.totalSubs || 0})</span>
            </p>
          </div>
          <div class="billed-sub sub-overview-item">
            <h5 class="heading-5">Billed Sub</h5>
            <p class="paragraph price">
              ${this.formatCurrency(data?.billedAmt || 0)} <span class="paragraph count">(${data?.billedCount || 0})</span>
            </p>
          </div>
          <div class="unbilled-sub sub-overview-item">
            <h5 class="heading-5">Unbilled Sub</h5>
            <p class="paragraph price">
              ${this.formatCurrency(data?.unbilledAmt || 0)} <span class="paragraph count">(${data?.unbilledCount || 0})</span>
            </p>
          </div>`;
  }
}

export default new DashboardView();
