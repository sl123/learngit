document.addEventListener('DOMContentLoaded', function () {
  initThemeToggle();
  initMobileMenu();
  initScrollHeader();
});

function initThemeToggle() {
  var toggle = document.getElementById('themeToggle');
  if (!toggle) return;

  var saved = localStorage.getItem('theme');
  if (saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }

  toggle.addEventListener('click', function () {
    var current = document.documentElement.getAttribute('data-theme');
    var next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });
}

function initMobileMenu() {
  var btn = document.getElementById('mobileMenuBtn');
  var nav = document.querySelector('.main-nav');
  if (!btn || !nav) return;

  btn.addEventListener('click', function () {
    nav.classList.toggle('open');
    var spans = btn.querySelectorAll('span');
    if (nav.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });

  document.addEventListener('click', function (e) {
    if (!btn.contains(e.target) && !nav.contains(e.target)) {
      nav.classList.remove('open');
      var spans = btn.querySelectorAll('span');
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });
}

function initScrollHeader() {
  var header = document.querySelector('.site-header');
  if (!header) return;

  var lastScroll = 0;
  window.addEventListener('scroll', function () {
    var current = window.pageYOffset;
    if (current > 100) {
      header.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
    } else {
      header.style.boxShadow = '';
    }
    lastScroll = current;
  });
}
