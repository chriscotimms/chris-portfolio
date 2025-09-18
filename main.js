document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('main-header');

  fetch('menu.html')
    .then(response => response.text())
    .then(html => {
      header.innerHTML = html;
      // Once the HTML is loaded, set up the menu functionality
      setupMenu();
    })
    .catch(error => {
      console.error('Error fetching the menu:', error);
      header.innerHTML = '<p>Sorry, the menu could not be loaded.</p>';
    });
});

function setupMenu() {
  const menuToggle = document.querySelector('.menu-toggle');
  const menuNav = document.querySelector('.menu');
  const body = document.body;

  if (!menuToggle || !menuNav) return;

  menuToggle.addEventListener('click', () => {
    // Toggle the .is-open class on the nav element
    menuNav.classList.toggle('is-open');

    // Toggle the aria-expanded attribute
    const isOpened = menuNav.classList.contains('is-open');
    menuToggle.setAttribute('aria-expanded', isOpened);

    // Toggle a class on the body to prevent scrolling
    body.classList.toggle('menu-open');
  });
}