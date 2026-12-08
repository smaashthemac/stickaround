/* Sends the contact and booking forms to Formspree without leaving the page,
   then shows the thank-you message (or a friendly error). */
(function () {
  document.querySelectorAll('form[data-formspree]').forEach(function (form) {
    var box = form.closest('.form-box');
    var thanks = box.querySelector('.form-thanks');
    var error = box.querySelector('.form-error');
    var button = form.querySelector('button[type=submit]');
    var buttonText = button.innerHTML;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      error.classList.remove('show');
      button.disabled = true;
      button.innerHTML = 'SENDING…';

      var data = new FormData(form);

      fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      }).then(function (res) {
        if (res.ok) {
          form.style.display = 'none';
          thanks.classList.add('show');
          thanks.setAttribute('tabindex', '-1');
          thanks.focus();
          if (thanks.getBoundingClientRect().top < 0) thanks.scrollIntoView({ behavior: 'smooth', block: 'center' });
          return;
        }
        return res.json().then(function (body) {
          var msg = body && body.errors ? body.errors.map(function (x) { return x.message; }).join(' ') : '';
          throw new Error(msg);
        });
      }).catch(function (err) {
        error.querySelector('.detail').textContent = err && err.message ? ' (' + err.message + ')' : '';
        error.classList.add('show');
        error.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }).finally(function () {
        button.disabled = false;
        button.innerHTML = buttonText;
      });
    });
  });
})();
