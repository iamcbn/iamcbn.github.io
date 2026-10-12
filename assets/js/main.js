(function () {
  // Footer year
  var year = document.getElementById('year');
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Tally form theme switching (Light: J9aGyJ, Dark: 2EqZbV)
  var TALLY_LIGHT_ID = 'J9aGyJ';
  var TALLY_DARK_ID = '2EqZbV';

  function updateTallyTheme(isDark) {
    var targetId = isDark ? TALLY_DARK_ID : TALLY_LIGHT_ID;
    var tallyLinks = document.querySelectorAll('a[href*="tally-open="]');
    tallyLinks.forEach(function (link) {
      var currentHref = link.getAttribute('href');
      link.setAttribute('href', currentHref.replace(/tally-open=[^&]+/, 'tally-open=' + targetId));
    });

    var tallyButtons = document.querySelectorAll('[data-tally-open]');
    tallyButtons.forEach(function (el) {
      el.setAttribute('data-tally-open', targetId);
    });
  }

  if (window.matchMedia) {
    var darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');
    updateTallyTheme(darkModeQuery.matches);
    if (darkModeQuery.addEventListener) {
      darkModeQuery.addEventListener('change', function (e) {
        updateTallyTheme(e.matches);
      });
    } else if (darkModeQuery.addListener) {
      darkModeQuery.addListener(function (e) {
        updateTallyTheme(e.matches);
      });
    }
  }

  // Current section in the navigation
  var links = document.querySelectorAll('.site-nav a[href^="#"]');
  var sections = document.querySelectorAll('main section[id]');

  if (!links.length || !sections.length || !('IntersectionObserver' in window)) {
    return;
  }

  function setCurrent(id) {
    links.forEach(function (link) {
      if (link.getAttribute('href') === '#' + id) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          setCurrent(entry.target.id);
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );

  sections.forEach(function (section) {
    observer.observe(section);
  });
})();