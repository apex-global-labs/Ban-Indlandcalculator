let workspaceLoadPromise;
const root = document.getElementById("workspace");

async function loadWorkspace() {
  if (!workspaceLoadPromise) {
    workspaceLoadPromise = import("./workspace.js").catch(error => {
      workspaceLoadPromise = null;
      const status = document.getElementById("workspace-message");
      if (status) {
        status.textContent = "Workspace could not be loaded. Check your connection and try again.";
        status.dataset.state = "error";
      }
      throw error;
    });
  }
  return workspaceLoadPromise;
}

if (root) {
  root.addEventListener("click", async event => {
    if (window.__landcalcWorkspaceReady) return;
    const target = event.target instanceof Element ? event.target.closest("button") : null;
    if (!target || !root.contains(target)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    try {
      await loadWorkspace();
      target.click();
    } catch {
      // The visible status message explains that the user can retry.
    }
  }, true);

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        observer.disconnect();
        loadWorkspace().catch(() => {});
      }
    }, { rootMargin: "250px 0px" });
    observer.observe(root);
  }

  window.addEventListener("landcalc:result", event => {
    window.__landcalcLastResult = event.detail;
  });
}
