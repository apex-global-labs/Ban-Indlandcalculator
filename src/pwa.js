if ("serviceWorker" in navigator && location.protocol === "https:") {
  const workerUrl = new URL("../service-worker.js", import.meta.url);
  const scopeUrl = new URL("../", workerUrl);
  window.addEventListener("load", () => {
    navigator.serviceWorker.register(workerUrl, { scope: scopeUrl.pathname }).catch(() => {
      // Offline enhancement is optional; the calculator remains fully usable online.
    });
  }, { once: true });
}
