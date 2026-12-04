(function () {
  'use strict';

  var SOURCE = 'https://raw.githubusercontent.com/baluard-org/baluard/main/CHANGELOG.md';

  var LABELS = {
    en: { latest: 'Latest' },
    es: { latest: 'Última' },
    fr: { latest: 'Dernière' },
    pt: { latest: 'Mais recente' }
  };

  function resolveSingleVersion() {
    if (window.__baluardChangelogVersion) {
      return window.__baluardChangelogVersion;
    }
    var match = window.location.pathname.match(/^\/changelog\/v?(\d+\.\d+\.\d+(?:-[0-9A-Za-z.]+)?)\/?$/i);
    if (match) { return match[1]; }
    var params = typeof URLSearchParams !== 'undefined' ? new URLSearchParams(window.location.search) : null;
    var q = params ? (params.get('version') || params.get('v')) : null;
    if (q && /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.]+)?$/.test(q)) { return q; }
    return null;
  }

  var singleVersion = resolveSingleVersion();
  var isChangelogPage = Boolean(singleVersion) || /^\/changelog(\/|$)/.test(window.location.pathname);
  if (!isChangelogPage) { return; }

  if (singleVersion) {
    var backLink = document.getElementById('changelog-back');
    if (backLink) {
      backLink.setAttribute('href', '/changelog/');
      backLink.setAttribute('data-i18n', 'changelog-back-all');
      backLink.textContent = '← All releases';
    }
    var milestones = document.getElementById('changelog-milestones');
    if (milestones) { milestones.hidden = true; }
  }

  function esc(s) {
    return s.replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Escape first, then layer inline markdown on top of the escaped text, so
  // no crafted input in the changelog can break out of the generated markup.
  function inline(text) {
    var out = esc(text);
    out = out.replace(/`([^`]+)`/g, function (_, code) {
      return '<code>' + code + '</code>';
    });
    out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (_, label, url) {
      if (!/^(https?:\/\/|#)/.test(url)) { return label; }
      var external = url.charAt(0) !== '#';
      var attrs = external ? ' target="_blank" rel="noopener noreferrer"' : '';
      return '<a href="' + url + '"' + attrs + '>' + label + '</a>';
    });
    return out;
  }

  // Parse the repo changelog shape: `## X.Y.Z - YYYY-MM-DD` sections holding
  // `- ` bullets. [UNRELEASED] stays hidden: it is dev staging, not news.
  function parse(markdown) {
    var sections = [];
    var intro = [];
    var current = null;
    markdown.split(/\r?\n/).forEach(function (line) {
      var h2 = line.match(/^## (\[(UNRELEASED)\]|(\d+\.\d+\.\d+(?:-[0-9A-Za-z.]+)?))(?:\s+-\s+(.*))?$/);
      var bullet = line.match(/^- (.*)$/);
      if (h2) {
        current = {
          version: h2[3] || null,
          unreleased: Boolean(h2[2]),
          date: (h2[4] || '').trim(),
          items: []
        };
        if (!current.unreleased) { sections.push(current); }
        return;
      }
      if (!current) {
        if (line.trim() && !/^#\s/.test(line)) { intro.push(line.trim()); }
        return;
      }
      if (bullet && !current.unreleased) { current.items.push(inline(bullet[1])); }
    });
    return { intro: intro.join(' '), sections: sections };
  }

  function compareSemverDesc(a, b) {
    var pa = a.version.split('-');
    var pb = b.version.split('-');
    var ca = pa[0].split('.').map(Number);
    var cb = pb[0].split('.').map(Number);
    for (var i = 0; i < 3; i++) {
      if (ca[i] !== cb[i]) { return cb[i] - ca[i]; }
    }
    if (!pa[1] && pb[1]) { return -1; }
    if (pa[1] && !pb[1]) { return 1; }
    if (pa[1] && pb[1] && pa[1] !== pb[1]) { return pa[1] < pb[1] ? 1 : -1; }
    return 0;
  }

  function renderSection(s, isLatest, linkVersion) {
    var label = (LABELS[window.__baluardLang] || LABELS.en).latest;
    var id = 'v-' + s.version.replace(/[^0-9A-Za-z.-]/g, '').replace(/\./g, '-');
    var html = '<section class="cl-release" id="' + esc(id) + '">';
    html += '<h2 class="cl-version">';
    if (linkVersion) {
      html += '<a class="cl-number cl-version-link" href="/changelog/' + encodeURIComponent(s.version) + '">' + esc(s.version) + '</a>';
    } else {
      html += '<span class="cl-number">' + esc(s.version) + '</span>';
    }
    if (isLatest) {
      html += '<span class="cl-latest">' + esc(label) + '</span>';
    }
    if (s.date) {
      html += '<span class="cl-date">' + esc(s.date) + '</span>';
    }
    html += '</h2>';
    if (s.items.length) {
      html += '<ul class="cl-items">';
      s.items.forEach(function (item) { html += '<li>' + item + '</li>'; });
      html += '</ul>';
    }
    html += '</section>';
    return html;
  }

  // Keep the list page light: render the newest 10 releases only, with the full
  // history linked at the bottom.
  var MAX_RELEASES = 10;

  function render(parsed) {
    var mount = document.getElementById('changelog-versions');
    if (!parsed.sections.length) {
      throw new Error('no releases parsed from the changelog');
    }
    var sorted = parsed.sections.slice().sort(compareSemverDesc);

    if (singleVersion) {
      var target = singleVersion.toLowerCase();
      var matchIndex = -1;
      for (var i = 0; i < sorted.length; i++) {
        if (sorted[i].version.toLowerCase() === target) {
          matchIndex = i;
          break;
        }
      }
      if (matchIndex === -1) {
        var notFound = document.getElementById('changelog-not-found');
        if (notFound) { notFound.hidden = false; }
        return;
      }
      mount.innerHTML = renderSection(sorted[matchIndex], matchIndex === 0, false);
      return;
    }

    var html = '';
    sorted.slice(0, MAX_RELEASES).forEach(function (s, i) {
      html += renderSection(s, i === 0, true);
    });
    mount.innerHTML = html;
    var full = document.getElementById('changelog-full');
    if (full) { full.hidden = false; }
  }

  function show(which) {
    var loading = document.getElementById('changelog-loading');
    var error = document.getElementById('changelog-error');
    if (which === 'error') {
      loading.hidden = true;
      error.hidden = false;
      return;
    }
    loading.hidden = true;
  }

  var controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  var timer = controller ? setTimeout(function () { controller.abort(); }, 6000) : null;

  fetch(SOURCE, {
    headers: { Accept: 'text/plain' },
    signal: controller ? controller.signal : undefined
  })
    .then(function (response) {
      if (!response.ok) { throw new Error('HTTP ' + response.status); }
      return response.text();
    })
    .then(function (markdown) {
      if (timer) { clearTimeout(timer); }
      render(parse(markdown));
      show('done');
    })
    .catch(function () {
      if (timer) { clearTimeout(timer); }
      show('error');
    });
})();
