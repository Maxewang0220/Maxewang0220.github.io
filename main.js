(function () {
  var btn = document.getElementById('copy-email');
  if (!btn) return;

  var email = btn.getAttribute('data-email');
  var labelEl = btn.querySelector('.sidebar-link-label');
  var iconMail = btn.querySelector('.icon-mail');
  var iconCheck = btn.querySelector('.icon-check');
  var toast = document.getElementById('copy-toast');
  var resetTimer = null;

  function fallbackCopy(text) {
    var textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
    } catch (err) {
      // Ignore fallback errors
    }
    document.body.removeChild(textarea);
  }

  function showCopiedFeedback() {
    if (resetTimer) clearTimeout(resetTimer);
    if (labelEl) labelEl.textContent = 'Copied!';
    if (iconMail) iconMail.style.display = 'none';
    if (iconCheck) iconCheck.style.display = 'block';
    btn.classList.add('is-copied');

    if (toast) {
      toast.textContent = 'Copied ' + email;
      toast.classList.add('is-visible');
    }

    resetTimer = setTimeout(function () {
      if (labelEl) labelEl.textContent = 'Email';
      if (iconMail) iconMail.style.display = 'block';
      if (iconCheck) iconCheck.style.display = 'none';
      btn.classList.remove('is-copied');
      if (toast) toast.classList.remove('is-visible');
    }, 2000);
  }

  btn.addEventListener('click', function () {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(showCopiedFeedback, function () {
        fallbackCopy(email);
        showCopiedFeedback();
      });
    } else {
      fallbackCopy(email);
      showCopiedFeedback();
    }
  });
})();
