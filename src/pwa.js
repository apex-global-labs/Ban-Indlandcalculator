const pwaMessages = {
  bn: {
    installed: "এই ডিভাইসে App Install হয়েছে।",
    update: "নতুন সংস্করণ প্রস্তুত। আপডেট প্রয়োগ করতে Reload করুন।",
    reload: "এখন Reload করুন",
    reloading: "নতুন সংস্করণ চালু হচ্ছে…"
  },
  en: {
    installed: "App installed on this device.",
    update: "A new version is ready. Reload to apply the update.",
    reload: "Reload now",
    reloading: "Applying the update…"
  },
  hi: {
    installed: "इस डिवाइस पर ऐप इंस्टॉल हो गया है।",
    update: "नया संस्करण तैयार है। अपडेट लागू करने के लिए रीलोड करें।",
    reload: "अभी रीलोड करें",
    reloading: "नया संस्करण लागू हो रहा है…"
  }
};

function pwaText(key) {
  const language = document.documentElement.lang;
  const messages = pwaMessages[language] || pwaMessages.bn;
  return messages[key];
}

function showPwaUpdate(registration) {
  if (!registration.waiting || !navigator.serviceWorker.controller) return;
  const status = document.getElementById("pwa-status");
  if (!status || status.querySelector("[data-pwa-update]")) return;

  status.textContent = pwaText("update");
  const button = document.createElement("button");
  button.type = "button";
  button.className = "secondary-button";
  button.dataset.pwaUpdate = "true";
  button.textContent = pwaText("reload");
  button.addEventListener("click", () => {
    const waitingWorker = registration.waiting;
    if (!waitingWorker) return;
    button.disabled = true;
    button.textContent = pwaText("reloading");
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      window.location.reload();
    }, { once: true });
    waitingWorker.postMessage({ type: "SKIP_WAITING" });
  }, { once: true });
  status.append(document.createTextNode(" "), button);
}

if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
  const workerUrl = new URL("../service-worker.js", import.meta.url);
  const scopeUrl = new URL("./", workerUrl);
  window.addEventListener("load", () => {
    navigator.serviceWorker.register(workerUrl, { scope: scopeUrl.pathname, updateViaCache: "none" }).then(registration => {
      if (registration.waiting) showPwaUpdate(registration);
      registration.addEventListener("updatefound", () => {
        const installingWorker = registration.installing;
        if (!installingWorker) return;
        installingWorker.addEventListener("statechange", () => {
          if (installingWorker.state === "installed") showPwaUpdate(registration);
        });
      });
      registration.update().then(() => {
        showPwaUpdate(registration);
      }).catch(() => {
        // Update checks are best-effort; the current offline shell remains available.
      });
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
  if (status) status.textContent = pwaText("installed");
});
