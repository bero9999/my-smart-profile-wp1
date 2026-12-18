/* Shared interactions for My Smart Profile WP1 */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', function () {
    const currentFile = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.navbar .nav-link').forEach(function (link) {
      if (link.getAttribute('href') === currentFile) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      }
    });

    const darkClass = 'theme-dark';
    function updateThemeButtons() {
      const dark = document.body.classList.contains(darkClass);
      document.querySelectorAll('[data-theme-toggle]').forEach(function (button) {
        button.textContent = dark ? 'Switch to Light Mode' : 'Switch to Dark Mode';
        button.setAttribute('aria-pressed', String(dark));
      });
    }
    try {
      if (localStorage.getItem('msp-theme') === 'dark') document.body.classList.add(darkClass);
    } catch (_) { /* Storage can be disabled; the theme toggle still works. */ }
    updateThemeButtons();
    document.querySelectorAll('[data-theme-toggle]').forEach(function (button) {
      button.addEventListener('click', function () {
        document.body.classList.toggle(darkClass);
        try { localStorage.setItem('msp-theme', document.body.classList.contains(darkClass) ? 'dark' : 'light'); } catch (_) {}
        updateThemeButtons();
      });
    });

    const showMore = document.getElementById('showMoreBtn');
    if (showMore) showMore.addEventListener('click', function () {
      const panel = document.getElementById('extraAbout');
      const willShow = panel.hidden;
      panel.hidden = !willShow;
      showMore.textContent = willShow ? 'Show Less' : 'Show More';
      showMore.setAttribute('aria-expanded', String(willShow));
    });

    const updateCard = document.getElementById('updateCardBtn');
    if (updateCard) updateCard.addEventListener('click', function () {
      const title = document.getElementById('dynamicProjectTitle');
      const text = document.getElementById('dynamicProjectText');
      const image = document.getElementById('dynamicProjectImage');
      const changed = updateCard.dataset.changed === 'true';
      if (changed) {
        title.textContent = 'Interactive Profile';
        text.textContent = 'Small interactions make a static page feel more personal.';
        image.src = 'images/image3.jpg';
        image.alt = 'A tidy developer workstation';
        updateCard.textContent = 'Show another idea';
        updateCard.dataset.changed = 'false';
      } else {
        title.textContent = 'Quote of the Day';
        text.textContent = 'A small JavaScript update changes this card without reloading the page.';
        image.src = 'images/image1.jpg';
        image.alt = 'Online learning at a laptop';
        updateCard.textContent = 'Restore original card';
        updateCard.dataset.changed = 'true';
      }
    });

    const form = document.getElementById('contactForm');
    if (form) form.addEventListener('submit', function (event) {
      event.preventDefault();
      form.classList.add('was-validated');
      if (form.checkValidity()) {
        document.getElementById('formNotice').textContent = 'Thank you! The form is valid. This demo does not send data to a server.';
        form.reset();
        form.classList.remove('was-validated');
      }
    });

    if (window.jQuery) {
      const $ = window.jQuery;
      $('#slideToggleBtn').on('click', function () {
        $('#slidePanel').slideToggle(300);
        const expanded = $(this).attr('aria-expanded') === 'true';
        $(this).attr('aria-expanded', String(!expanded));
      });
      $('#fadeOutBtn').on('click', function () { $('#funImage').fadeOut(350); });
      $('#fadeInBtn').on('click', function () { $('#funImage').fadeIn(350); });
      $('#loadQuoteBtn').on('click', function () {
        const output = $('#quoteOutput');
        output.text('Loading quote…');
        $.get('quote.txt').done(function (data) {
          output.text(data.trim());
        }).fail(function () {
          output.text('“Great things are done by a series of small things brought together.” — Vincent van Gogh (AJAX request attempted; local-file restrictions may prevent loading.)');
        });
      });
      $('#visitorName').on('keyup input', function () {
        const name = $(this).val().trim();
        $('#liveGreeting').text(name ? 'Hello, ' + name + '! Glad you are here.' : 'Hello there! Your greeting will appear here.');
      });
      $('#hoverCard').on('mouseenter', function () { $(this).addClass('is-hovered'); }).on('mouseleave', function () { $(this).removeClass('is-hovered'); });
      $('#animateBtn').on('click', function () {
        const star = $('#movingStar');
        const maxLeft = Math.max(8, $('.animation-track').innerWidth() - star.outerWidth() - 8);
        const current = parseInt(star.css('left'), 10) || 8;
        star.css('left', current < maxLeft - 15 ? maxLeft + 'px' : '8px');
      });
    }
  });
}());
