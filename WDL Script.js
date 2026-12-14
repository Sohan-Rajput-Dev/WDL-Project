// Get the root element
const root = document.documentElement;

// Load the saved theme
let theme = 'light';

try {
  theme = localStorage.getItem('theme') || theme;
} catch (e) {
  // Keep the default theme when local storage is unavailable.
}

root.dataset.theme = theme;

// Run after the page loads
document.addEventListener('DOMContentLoaded', () => {
  // Open external links in a new tab
  document.querySelectorAll('a[href^="http"]').forEach((link) => {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  });

  // Get the theme button
  const toggle = document.getElementById('theme');

  // Update the theme button text
  const label = () => {
    toggle.textContent =
      root.dataset.theme === 'dark' ? 'Light mode' : 'Dark mode';
  };

  label();

  // Switch and save the theme
  toggle.onclick = () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';

    try {
      localStorage.setItem('theme', root.dataset.theme);
    } catch (e) {
      // Continue even when local storage is unavailable.
    }

    label();
  };

  // Get the search box
  const search = document.getElementById('search');

  // Filter the museum cards
  if (search) {
    search.oninput = () => {
      const q = search.value.trim().toLowerCase();
      let shown = 0;

      // Check each card
      document.querySelectorAll('.card').forEach((card) => {
        const text =
          card.textContent + ' ' + card.querySelector('.btn').dataset.k;

        card.hidden = !text.toLowerCase().includes(q);

        if (!card.hidden) {
          shown++;
        }
      });

      document.getElementById('none').hidden = shown > 0;
    };
  }

  // Get the feedback form
  const form = document.getElementById('feedback');

  // Handle form submission
  if (form) {
    form.onsubmit = (e) => {
      e.preventDefault();

      document.getElementById('status').textContent =
        'Your entries are valid. This demo has no server, so nothing was sent.';

      form.reset();
    };
  }

  // Create the image popup
  const box = document.createElement('dialog');
  box.innerHTML =
    '<img alt=""><p></p><form method="dialog"><button>Close</button></form>';

  document.body.append(box);

  // Make exhibit images clickable
  document.querySelectorAll('.exhibit img').forEach((img) => {
    img.tabIndex = 0;
    img.setAttribute('role', 'button');

    // Show the enlarged image
    const open = () => {
      const big = box.querySelector('img');
      big.src = img.src;
      big.alt = img.alt;

      box.querySelector('p').textContent = img
        .closest('figure')
        .querySelector('h3').textContent;

      box.showModal();
    };

    img.onclick = open;

    // Open the image popup using the keyboard
    img.onkeydown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    };
  });
});
