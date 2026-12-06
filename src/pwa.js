if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
  const workerUrl = new URL("../service-worker.js", import.meta.url);
  const scopeUrl = new URL("./", workerUrl);
  window.addEventListener("load", () => {
    navigator.serviceWorker.register(workerUrl, { scope: scopeUrl.pathname }).then(registration => {
      const language = document.documentElement.lang;
      const copy = language === "en"
        ? { available: "An update is ready.", action: "Update now", dismiss: "Later" }
        : language === "hi"
          ? { available: "एक नया अपडेट उपलब्ध है।", action: "अभी अपडेट करें", dismiss: "बाद में" }
          : { available: "নতুন আপডেট প্রস্তুত।", action: "এখনই আপডেট", dismiss: "পরে" };

      const showUpdate = worker => {
        if (!worker || !navigator.serviceWorker.controller || document.getElementById("pwa-update-notice")) return;
        const notice = document.createElement("section");
        notice.id = "pwa-update-notice";
        notice.className = "pwa-update-notice";
        notice.setAttribute("role", "status");
        notice.setAttribute("aria-live", "polite");
        const message = document.createElement("span");
        message.textContent = copy.available;
        const activate = document.createElement("button");
        activate.type = "button";
        activate.textContent = copy.action;
        const dismiss = document.createElement("button");
        dismiss.type = "button";
        dismiss.textContent = copy.dismiss;
        dismiss.addEventListener("click", () => notice.remove(), { once: true });
        activate.addEventListener("click", () => {
          activate.disabled = true;
          activate.textContent = copy.action;
          reloadAfterActivation = true;
          worker.postMessage({ type: "SKIP_WAITING" });
        }, { once: true });
        notice.append(message, activate, dismiss);
        document.body.append(notice);
        activate.focus();
      };

      let reloadAfterActivation = false;
      navigator.serviceWorker.addEventListener("controllerchange", () => {
        if (!reloadAfterActivation) return;
        reloadAfterActivation = false;
        window.location.reload();
      });
      if (registration.waiting) showUpdate(registration.waiting);
      registration.addEventListener("updatefound", () => {
        const installing = registration.installing;
        if (!installing) return;
        installing.addEventListener("statechange", () => {
          if (installing.state === "installed" && registration.waiting) showUpdate(registration.waiting);
        });
      });
      registration.update().catch(() => {});
    }).catch(() => {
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
