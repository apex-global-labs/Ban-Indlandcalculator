if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
  const workerUrl = new URL("../service-worker.js", import.meta.url);
  const scopeUrl = new URL("./", workerUrl);
  window.addEventListener("load", () => {
    navigator.serviceWorker.register(workerUrl, { scope: scopeUrl.pathname }).catch(() => {
      // Offline enhancement is optional; the calculator remains fully usable online.
    });
  }, { once: true });
}
