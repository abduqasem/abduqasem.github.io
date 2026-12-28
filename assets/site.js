// Theme (light by default), publication filters, BibTeX copy, and ?todo review mode.
(function () {
  var root = document.documentElement, store;
  try { store = window.localStorage; store.getItem('theme'); } catch (e) { store = null; }
  if (store && store.getItem('theme') === 'dark') root.dataset.theme = 'dark';
  if (new URLSearchParams(location.search).has('todo')) root.classList.add('show-todo');

  document.addEventListener('DOMContentLoaded', function () {
    var toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'theme';
    function label() { toggle.textContent = root.dataset.theme === 'dark' ? 'Light mode' : 'Dark mode'; }
    toggle.addEventListener('click', function () {
      if (root.dataset.theme === 'dark') delete root.dataset.theme; else root.dataset.theme = 'dark';
      if (store) store.setItem('theme', root.dataset.theme || 'light');
      label();
    });
    label();
    document.querySelector('.top .wrap').appendChild(toggle);

    document.querySelectorAll('.copy').forEach(function (b) {
      b.hidden = !navigator.clipboard;
      b.addEventListener('click', function () {
        navigator.clipboard.writeText(b.parentNode.querySelector('pre').textContent).then(
          function () { b.textContent = 'Copied'; }, function () { b.textContent = 'Select the text to copy'; });
        setTimeout(function () { b.textContent = 'Copy BibTeX'; }, 2000);
      });
    });

    var bar = document.querySelector('.filters');
    if (!bar) return;
    var pills = bar.querySelectorAll('button'), items = document.querySelectorAll('.pubs [data-topic]'),
        status = document.getElementById('filter-status');
    function show(topic) {
      var n = 0;
      items.forEach(function (li) { li.hidden = topic !== 'all' && li.dataset.topic !== topic; if (!li.hidden) n++; });
      pills.forEach(function (p) { p.setAttribute('aria-pressed', String(p.dataset.show === topic)); });
      status.textContent = 'Showing ' + n + ' of ' + items.length + ' papers.';
    }
    pills.forEach(function (p) { p.addEventListener('click', function () { show(p.dataset.show); }); });
    function fromHash() { var h = location.hash.slice(1); show(h === 'all' || h === 'network' ? h : 'firmware'); }
    window.addEventListener('hashchange', fromHash);
    bar.hidden = false;
    fromHash();
  });
})();
