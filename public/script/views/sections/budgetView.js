import SectionView from './sectionView';

class BudgetView extends SectionView {
  isCatAvailable = false;

  async updateOverview(billed, budget) {
    const [billedElm, budgetElm] = Array.from(
      this.sectionEl.querySelector('.summary').children
    );
    console.log(billed, budget);
    billedElm.textContent = this.formatCurrency(+billed || 0);
    budgetElm.querySelector('span').textContent = this.formatCurrency(
      +budget || 0
    );
  }

  async renderNewCategory(data) {
    const catListElm = this.app.querySelector('.category-list');

    const html = ` 
           <div class="category-item">
              <div class="icon">AU <br />TO</div>
              <p class="name">${data?.name}</p>
              <p class="description">${data.description}</p>
              <i class='num-sub'>${data.subscriptions.length} subs added</i>
            </div>
    `;

    setTimeout(() => {
      catListElm.insertAdjacentHTML('afterbegin', html);
    }, 300);
    location.reload();
  }

  async renderAllCategory(data) {
    data && data.reverse();
    const catListElm = this.app.querySelector('.category-list');

    catListElm &&
      catListElm.insertAdjacentHTML(
        'beforeend',
        `<div class="cat-default" style="display: ${data || data.length > 0 ? 'block' : 'none'}">
      <p class="paragraph">No Category Yet :)</p>
    </div>
        `
      );

    if (!data || data.length === 0) return;

    catListElm.innerHTML = data
      .map((elm) => {
        return `<div class="category-item">
              <div class="icon">AU <br />TO</div>
              <p class="name">${elm?.name}</p>
              <p class="description">${elm.description}</p>
              <i class='num-sub'>${elm.subscriptions.length} subs added</i>
            </div>
          `;
      })
      .join('');
  }

  get sectionEl() {
    return document.querySelector('.budget');
  }
}

export default new BudgetView();
