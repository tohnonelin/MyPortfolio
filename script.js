const navButtons = document.querySelectorAll('nav button');
const pages = document.querySelectorAll('.page');

function showPage(pageId) {
  pages.forEach(page => page.classList.toggle('active', page.id === pageId));
  navButtons.forEach(button => button.classList.toggle('active', button.dataset.page === pageId));
}

navButtons.forEach(button => {
  button.addEventListener('click', () => showPage(button.dataset.page));
});

document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('visitorName').value.trim();
  alert(`Thank you, ${name}! Your message has been entered in this demo form.`);
  event.target.reset();
});
