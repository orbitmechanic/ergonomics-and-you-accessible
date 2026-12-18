/* Ergonomics and You — accessible rebuild
   Progressive enhancement only: the site is fully functional without JavaScript. */
(function () {
  'use strict';

  /* Contact form: inline validation with accessible error messages.
     The original form required phone + message; here only name/email are
     required and every error is announced via aria-describedby + role=alert. */
  var form = document.getElementById('contact-form');
  if (!form) return;

  var status = document.getElementById('form-status');

  function setError(field, msg) {
    var errId = field.getAttribute('aria-describedby');
    var err = errId ? document.getElementById(errId) : null;
    if (err) err.textContent = msg || '';
    field.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }

  function validEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // honeypot: pretend success for bots, silently drop
    if (form.querySelector('input[name="_hp"]').value !== '') {
      status.hidden = false;
      status.textContent = 'Thank you for your message.';
      return;
    }

    var name = document.getElementById('name');
    var email = document.getElementById('email');
    var ok = true;
    var firstBad = null;

    if (!name.value.trim()) {
      setError(name, 'Please enter your name.');
      ok = false; firstBad = firstBad || name;
    } else { setError(name, ''); }

    if (!email.value.trim()) {
      setError(email, 'Please enter your email address.');
      ok = false; firstBad = firstBad || email;
    } else if (!validEmail(email.value.trim())) {
      setError(email, 'That email address does not look right \u2014 please check it.');
      ok = false; firstBad = firstBad || email;
    } else { setError(email, ''); }

    if (!ok) {
      status.hidden = true;
      firstBad.focus();
      return;
    }

    /* Demo site: no backend. Show the same confirmation the live form gives. */
    status.hidden = false;
    status.setAttribute('tabindex', '-1');
    status.textContent = 'Thank you for your message. I will contact you within 48 hours.';
    status.focus();
    form.reset();
  });

  /* Clear per-field errors as the user fixes them */
  ['name', 'email'].forEach(function (id) {
    var f = document.getElementById(id);
    f.addEventListener('input', function () { setError(f, ''); });
  });
})();
