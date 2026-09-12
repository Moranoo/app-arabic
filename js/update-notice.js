// Registers the service worker and shows a small banner when a new version
// has finished installing in the background, letting the user apply it (or
// dismiss it — the dismissal is remembered per version, so it won't nag
// again for the same update, but a later real update still gets announced).
(function () {
  if (!('serviceWorker' in navigator)) return;

  var DISMISS_KEY = 'update-dismissed-version';

  function getVersion(worker) {
    return new Promise(function (resolve) {
      var channel = new MessageChannel();
      channel.port1.onmessage = function (event) { resolve(event.data); };
      worker.postMessage('GET_VERSION', [channel.port2]);
      setTimeout(function () { resolve(null); }, 2000);
    });
  }

  function showBanner(worker, version) {
    if (document.getElementById('update-banner')) return;

    var banner = document.createElement('div');
    banner.id = 'update-banner';
    banner.className = 'update-banner anim-slide-up';

    var text = document.createElement('span');
    text.className = 'update-banner__text';
    text.textContent = 'Une nouvelle version est disponible.';

    var refreshBtn = document.createElement('button');
    refreshBtn.className = 'update-banner__refresh';
    refreshBtn.type = 'button';
    refreshBtn.textContent = 'Mettre à jour';
    refreshBtn.addEventListener('click', function () {
      worker.postMessage('SKIP_WAITING');
      banner.remove();
    });

    var dismissBtn = document.createElement('button');
    dismissBtn.className = 'update-banner__dismiss';
    dismissBtn.type = 'button';
    dismissBtn.setAttribute('aria-label', 'Ne plus afficher');
    dismissBtn.textContent = '✕';
    dismissBtn.addEventListener('click', function () {
      if (version) {
        try { localStorage.setItem(DISMISS_KEY, version); } catch (e) {}
      }
      banner.remove();
    });

    banner.appendChild(text);
    banner.appendChild(refreshBtn);
    banner.appendChild(dismissBtn);
    document.body.appendChild(banner);
  }

  function maybePromptUpdate(worker) {
    getVersion(worker).then(function (version) {
      var dismissed = null;
      try { dismissed = localStorage.getItem(DISMISS_KEY); } catch (e) {}
      if (version && dismissed === version) return;
      showBanner(worker, version);
    });
  }

  window.addEventListener('load', function () {
    navigator.serviceWorker.register('sw.js').then(function (registration) {
      if (registration.waiting) {
        maybePromptUpdate(registration.waiting);
      }

      registration.addEventListener('updatefound', function () {
        var newWorker = registration.installing;
        if (!newWorker) return;
        newWorker.addEventListener('statechange', function () {
          if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
            maybePromptUpdate(newWorker);
          }
        });
      });
    }).catch(function () {});

    var refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    });
  });
})();
