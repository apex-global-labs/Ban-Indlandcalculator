let deferredInstallPrompt = null;
let activeRegistration = null;
let reloadAfterUpdate = false;
let updateButton = null;

function localized(key) {
  const language = document.documentElement.lang;
  const copy = {
    bn: {
      available: "নতুন সংস্করণ প্রস্তুত। আপডেট করতে নিচের বোতাম চাপুন।",
      action: "এখন আপডেট করুন",
      installing: "নতুন সংস্করণ চালু হচ্ছে…",
      installed: "এই ডিভাইসে App Install হয়েছে।"
    },
    en: {
      available: "A new version is ready. Choose when to update.",
      action: "Update now",
      installing: "Activating the new version…",
      installed: "App installed on this device."
    },
    hi: {
      available: "नया संस्करण तैयार है। अपडेट का समय आप चुन सकते हैं।",
      action: "अभी अपडेट करें",
      installing: "नया संस्करण सक्रिय हो रहा है…",
      installed: "इस डिवाइस पर ऐप इंस्टॉल हो गया।"
    }
  };
  return (copy[language] || copy.bn)[key];
}

function getUpdateNotice() {
  let notice = document.getElementById("pwa-update-notice");
  if (notice) return notice;
  notice = document.createElement("section");
  notice.id = "pwa-update-notice";
  notice.className = "pwa-update-notice";
  notice.hidden = true;
  notice.setAttribute("aria-labelledby", "pwa-update-message");
  const message = document.createElement("p");
  message.id = "pwa-update-message";
  message.setAttribute("role", "status");
  message.setAttribute("aria-live", "polite");
  const button = document.createElement("button");
  button.type = "button";
  button.className = "secondary-button";
  button.textContent = localized("action");
  button.addEventListener("click", () => {
    const waiting = activeRegistration?.waiting;
    if (!waiting || reloadAfterUpdate) return;
    reloadAfterUpdate = true;
    button.disabled = true;
    message.textContent = localized("installing");
    waiting.postMessage({ type: "SKIP_WAITING" });
  });
  notice.append(message, button);
  const main = document.querySelector("main");
  if (main) main.prepend(notice);
  else document.body.prepend(notice);
  updateButton = button;
  return notice;
}

function showUpdateAvailable(registration) {
  if (!registration.waiting || !navigator.serviceWorker.controller) return;
  const notice = getUpdateNotice();
  notice.querySelector("#pwa-update-message").textContent = localized("available");
  if (updateButton) {
    updateButton.textContent = localized("action");
    updateButton.disabled = false;
  }
  notice.hidden = false;
}

if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
  const workerUrl = new URL("../service-worker.js", import.meta.url);
  const scopeUrl = new URL("./", workerUrl);
  window.addEventListener("load", async () => {
    try {
      activeRegistration = await navigator.serviceWorker.register(workerUrl, { scope: scopeUrl.pathname });
      document.documentElement.dataset.pwaRegistered = "true";
      const watchInstallingWorker = installing => {
        if (!installing) return;
        installing.addEventListener("statechange", () => {
          if (installing.state === "installed" && navigator.serviceWorker.controller) {
            showUpdateAvailable(activeRegistration);
          }
        });
      };
      if (activeRegistration.waiting) showUpdateAvailable(activeRegistration);
      watchInstallingWorker(activeRegistration.installing);
      activeRegistration.addEventListener("updatefound", () => watchInstallingWorker(activeRegistration.installing));
      navigator.serviceWorker.addEventListener("controllerchange", () => {
        if (!reloadAfterUpdate) return;
        reloadAfterUpdate = false;
        window.location.reload();
      });
    } catch {
      // Offline enhancement is optional; the calculator remains fully usable online.
    }
  }, { once: true });
}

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
  if (status) status.textContent = localized("installed");
});
