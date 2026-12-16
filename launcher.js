// Shared by every tool page. The tool's address comes from the Open button.
(function () {
  var open = document.getElementById('open');
  var params = new URLSearchParams(location.search);
  var fromIcon = params.has('app') || navigator.standalone === true ||
    matchMedia('(display-mode: standalone)').matches;

  if (fromIcon) {
    // Opened from the home screen: hide the setup steps and go to the tool.
    // The Open button stays, in case someone comes back to this page.
    document.getElementById('setup').hidden = true;
    if (!window.mmvOpening) location.replace(open.href);
    return;
  }

  // Mark the address so a saved icon opens the tool, not these steps.
  history.replaceState(null, '', '?app=1');

  var android = /Android/i.test(navigator.userAgent);
  document.getElementById('iphone').hidden = android;
  document.getElementById('android').hidden = !android;

  // Android can offer a real install button. iPhone does not allow one.
  var install = document.getElementById('install'), prompt;
  addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); prompt = e; install.hidden = false;
  });
  install.addEventListener('click', function () {
    if (prompt) { prompt.prompt(); prompt = null; install.hidden = true; }
  });
})();
