const toast = document.querySelector('#toast');
const dialog = document.querySelector('#money-dialog');
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

document.querySelectorAll('[data-page]').forEach(button => {
  button.addEventListener('click', () => {
    const page = button.dataset.page;
    const labels = {overview:'Overview', goals:'Goals', accounts:'Accounts', community:'My circle', learn:'Learn'};
    document.querySelectorAll('.nav-item[data-page], .mobile-nav-item[data-page]').forEach(item => item.classList.toggle('active', item.dataset.page === page));
    document.querySelector('#crumb').textContent = labels[page] || 'Overview';
    if (page === 'overview') window.scrollTo({top:0,behavior:'smooth'});
    else showToast(`${labels[page]} view selected`);
  });
});

document.querySelector('#add-money').addEventListener('click', () => dialog.showModal());
document.querySelector('#contribute').addEventListener('click', () => {
  document.querySelector('#goal-select').value = 'Family Savings';
  dialog.showModal();
});
document.querySelector('#save-money').addEventListener('click', event => {
  event.preventDefault();
  const amount = Number(document.querySelector('#amount').value);
  const goal = document.querySelector('#goal-select').value;
  if (!amount || amount < 1) return showToast('Enter an amount of at least $1.');
  dialog.close();
  showToast(`$${amount.toLocaleString('en-US')} added to ${goal} · Demo only`);
});
document.querySelector('#all-activity').addEventListener('click', () => showToast('You’re viewing your latest activity.'));
document.querySelector('.notification').addEventListener('click', () => showToast('You’re all caught up.'));
