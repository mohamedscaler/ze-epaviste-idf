/* Ze Épaviste IDF — scripts du site */
(function () {
  /* ====== RÉGLAGES À COMPLÉTER ======
     TEL / WA : numéros FICTIFS pour l'instant. Pour les changer, remplacer aussi
     « 01 00 00 00 00 », « +33100000000 » et « 33600000000 » dans index.html.
     EMAIL : adresse qui reçoit les demandes du formulaire (service FormSubmit).
     Tant qu'elle est vide, le formulaire invite à appeler au lieu d'envoyer. */
  var TEL = { txt: '01 00 00 00 00', href: 'tel:+33100000000' };
  var WA = '33600000000';
  var EMAIL = '';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  /* --- Défilant : on duplique le contenu pour une boucle sans coupure --- */
  var ticker = document.querySelector('[data-ticker]');
  if (ticker) ticker.innerHTML += ticker.innerHTML;

  /* --- Apparitions au scroll, en cascade par groupe --- */
  document.querySelectorAll('[data-reveal-group]').forEach(function (g) {
    g.querySelectorAll('[data-reveal]').forEach(function (el, i) { el.style.setProperty('--delay', Math.min(i * 0.08, 0.56) + 's'); });
  });
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('[data-reveal]').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('[data-reveal]').forEach(function (el) { el.classList.add('is-in'); });
  }

  /* --- Formulaire de rappel --- */
  document.querySelectorAll('[data-mail-form]').forEach(function (form) {
    var status = form.querySelector('[data-form-status]');
    var btn = form.querySelector('button[type="submit"]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      // Vérification du téléphone (seul champ obligatoire)
      var tel = form.querySelector('[name="tel"]');
      var err = form.querySelector('[data-error-for="tel"]');
      var bad = tel.value.replace(/\D/g, '').length < 10;
      if (err) err.textContent = bad ? 'Indiquez un numéro à 10 chiffres.' : '';
      tel.setAttribute('aria-invalid', bad);
      if (bad) { tel.focus(); return; }
      if (form.classList.contains('is-sending')) return;

      // Pas encore d'adresse de réception : on renvoie vers le téléphone
      if (!EMAIL) {
        status.innerHTML = 'Le formulaire arrive bientôt. En attendant, appelez le <a href="' + TEL.href + '">' + TEL.txt + '</a>.';
        return;
      }

      var data = { _subject: 'Nouvelle demande Ze Épaviste IDF', _template: 'table', _captcha: 'false', Page: location.pathname };
      new FormData(form).forEach(function (v, k) {
        var field = form.querySelector('[name="' + k + '"]');
        if (k === '_honey') { data._honey = v; return; }
        if (String(v).trim()) data[(field && field.dataset.label) || k] = v;
      });
      form.classList.add('is-sending'); btn.disabled = true;
      fetch('https://formsubmit.co/ajax/' + EMAIL, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function (res) {
          // FormSubmit peut répondre 200 sans avoir envoyé : on vérifie « success »
          if (!res || String(res.success) !== 'true') throw new Error('envoi refusé');
          track('formulaire');
          form.innerHTML = '<p class="quickform_title" style="grid-column:1/-1">Demande envoyée ✓<small>On vous rappelle très vite. Urgent ? <a href="' + TEL.href + '">' + TEL.txt + '</a></small></p>';
        })
        .catch(function () {
          form.classList.remove('is-sending'); btn.disabled = false;
          status.innerHTML = 'Envoi impossible pour le moment. Appelez le <a href="' + TEL.href + '">' + TEL.txt + '</a> ou <a href="https://wa.me/' + WA + '" target="_blank" rel="noopener">écrivez-nous sur WhatsApp</a>.';
          status.classList.add('is-error');
        });
    });
  });

  /* --- Suivi des contacts (prêt pour Google Ads / Meta une fois les balises collées) --- */
  function track(label) {
    if (window.dataLayer) window.dataLayer.push({ event: 'contact', contact_type: label });
    if (window.fbq) window.fbq('track', label === 'formulaire' ? 'Lead' : 'Contact');
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="tel:"], a[href*="wa.me"]');
    if (a) track(a.href.indexOf('tel:') === 0 ? 'appel' : 'whatsapp');
  });
})();
