if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
  const workerUrl = new URL("../service-worker.js", import.meta.url);
  const scopeUrl = new URL("./", workerUrl);
  window.addEventListener("load", () => {
    navigator.serviceWorker.register(workerUrl, { scope: scopeUrl.pathname }).catch(() => {
      // Offline enhancement is optional; the calculator remains fully usable online.
    });
  }, { once: true });
}


let deferredInstallPrompt = null;
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredInstallPrompt = event;
  const button = document.getElementById("pwa-install");
  if (button) button.hidden = false;
});
document.getElementById("pwa-install")?.addEventListener("click", async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  const button = document.getElementById("pwa-install");
  if (button) button.hidden = true;
});
window.addEventListener("appinstalled", () => {
  const status = document.getElementById("pwa-status");
  if (status) status.textContent = document.documentElement.lang === "en" ? "App installed on this device." : document.documentElement.lang === "hi" ? "इस डिवाइस पर ऐप इंस्टॉल हो गया।" : "এই ডিভাইসে App Install হয়েছে।";
});
