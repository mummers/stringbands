// Site-wide light/dark theme using Bootstrap 5.3's data-bs-theme.
// Loaded in <head> so the saved theme applies before the page paints.
(function () {
  var STORAGE_KEY = 'theme';
  var media = window.matchMedia('(prefers-color-scheme: dark)');

  function storedTheme() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  function preferredTheme() {
    return storedTheme() || (media.matches ? 'dark' : 'light');
  }

  function updateToggle(theme) {
    var btn = document.getElementById('themeToggle');
    if (!btn) return;
    var dark = theme === 'dark';
    btn.innerHTML = '<i class="fa-solid ' + (dark ? 'fa-sun' : 'fa-moon') + '" aria-hidden="true"></i>';
    btn.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
    btn.setAttribute('aria-label', btn.title);
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-bs-theme', theme);
    updateToggle(theme);
  }

  setTheme(preferredTheme());

  // Follow the system setting until the visitor picks a theme themselves.
  media.addEventListener('change', function () {
    if (!storedTheme()) setTheme(preferredTheme());
  });

  document.addEventListener('DOMContentLoaded', function () {
    updateToggle(preferredTheme());
    var btn = document.getElementById('themeToggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(STORAGE_KEY, next); } catch (e) {}
      setTheme(next);
    });
  });
})();
