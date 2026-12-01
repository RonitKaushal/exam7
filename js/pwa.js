(() => {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    });
  }

  let deferredPrompt = null;
  let btn = null;

  function showInstallBtn() {
    if (btn || window.matchMedia("(display-mode: standalone)").matches || navigator.standalone) return;
    btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "Install App";
    btn.setAttribute("aria-label", "Install Sem 7 Exam on Home Screen");
    Object.assign(btn.style, {
      position: "fixed",
      right: "16px",
      bottom: "16px",
      zIndex: "9999",
      padding: "8px 14px",
      borderRadius: "999px",
      border: "1.5px solid #141414",
      background: "#141414",
      color: "#FAF8F4",
      fontFamily: "Geist, system-ui, sans-serif",
      fontSize: "13px",
      fontWeight: "600",
      cursor: "pointer",
      boxShadow: "0 4px 14px rgba(0,0,0,0.16)"
    });
    btn.addEventListener("click", async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      try {
        await deferredPrompt.userChoice;
      } catch (_) {}
      deferredPrompt = null;
      btn.remove();
      btn = null;
    });
    document.body.appendChild(btn);
  }

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    showInstallBtn();
  });

  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    if (btn) {
      btn.remove();
      btn = null;
    }
  });
})();
