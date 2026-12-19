// Sends one anonymous page-view ping per page load to the site's own counter.
// No cookies, nothing stored in the browser.
(function () {
  try {
    var url = "/.netlify/functions/track";
    var body = new Blob([JSON.stringify({ p: location.pathname })], { type: "application/json" });
    if (!navigator.sendBeacon || !navigator.sendBeacon(url, body)) {
      fetch(url, { method: "POST", keepalive: true, body: "{}" }).catch(function () {});
    }
  } catch (e) {}
})();
