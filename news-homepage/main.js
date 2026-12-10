// ==========================================================================
// MOBILE MENU TOGGLE
// ==========================================================================

// Grab references to the elements we need to control
const menuBtn = document.querySelector('.menu-btn');
const closeBtn = document.querySelector('.menu-close-btn');
const overlay = document.querySelector('.nav-overlay');
const nav = document.getElementById('primary-nav');

// Show the menu
function openMenu() {
  nav.classList.add('is-open');
  overlay.classList.add('is-open');
  menuBtn.setAttribute('aria-expanded', 'true');
  nav.removeAttribute('inert');

}
const MOBILE_QUERY = window.matchMedia('(max-width: 480px)');

function syncInertState() {
  if (!MOBILE_QUERY.matches) {
    // Desktop: navigation is visible, never inert
    nav.removeAttribute('inert');
    return;
  }

  // Mobile: inert only while drawer is closed
  const isClosed = !nav.classList.contains('is-open');
  if (isClosed) {
    nav.setAttribute('inert', '');
  } else {
    nav.removeAttribute('inert');
  }
}

// Hide the menu
function closeMenu() {
  nav.classList.remove('is-open');
  overlay.classList.remove('is-open');
  menuBtn.setAttribute('aria-expanded', 'false');
  syncInertState();

}

// Connect clicks to the functions above
menuBtn.addEventListener('click', openMenu);
closeBtn.addEventListener('click', closeMenu);
overlay.addEventListener('click', closeMenu);

// Close the menu when the Escape key is pressed
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeMenu();
  }
});

// Close the menu automatically if the screen is resized past mobile width
window.addEventListener('resize', () => {
  if (window.innerWidth > 480) {
    closeMenu();
  }
});