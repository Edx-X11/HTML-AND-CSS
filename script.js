document.addEventListener('DOMContentLoaded', function () {
  // Mobile menu toggle (only on pages that have the button)
  var menuToggle = document.querySelector('.menu-toggle');
  var navList = document.querySelector('nav ul');

  if (menuToggle && navList) {
    menuToggle.addEventListener('click', function () {
      menuToggle.classList.toggle('active');
      navList.classList.toggle('active');
    });
  }

  // Easing function for the smooth scroll
  function easeInOutQuad(t, b, c, d) {
    t /= d / 2;
    if (t < 1) return c / 2 * t * t + b;
    t--;
    return -c / 2 * (t * (t - 2) - 1) + b;
  }

  // Smooth scroll to a section on the same page
  function smoothScroll(targetSection, duration) {
    var targetPosition = targetSection.offsetTop - 50;
    var startPosition = window.pageYOffset;
    var distance = targetPosition - startPosition;
    var startTime = null;

    function animation(currentTime) {
      if (startTime === null) startTime = currentTime;
      var timeElapsed = currentTime - startTime;
      window.scrollTo(0, easeInOutQuad(Math.min(timeElapsed, duration), startPosition, distance, duration));
      if (timeElapsed < duration) requestAnimationFrame(animation);
    }

    requestAnimationFrame(animation);
  }

  // Only links to a section on this page (like "#landing") scroll smoothly.
  // Links to other pages ("projects.html", "about.html", ...) work as normal links.
  var navLinks = document.querySelectorAll('nav ul li a');
  navLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      var href = this.getAttribute('href') || '';
      if (href.charAt(0) !== '#' || href.length < 2) return;
      var target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      smoothScroll(target, 1000);
    });
  });

  // Add other scripts here...
});
