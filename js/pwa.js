(() => {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    });
  }

  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  if (isStandalone) return;

  const isIOS =
    /iP(hone|ad|od)/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  let deferredPrompt = null;
  let btn = null;
  let tip = null;

  function showInstallBtn(onClick) {
    if (btn) return;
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
    btn.addEventListener("click", onClick);
    document.body.appendChild(btn);
  }

  function showIOSTip() {
    if (tip) {
      tip.remove();
      tip = null;
      return;
    }
    tip = document.createElement("div");
    tip.setAttribute("role", "dialog");
    tip.setAttribute("aria-label", "Add to Home Screen on iPhone");
    Object.assign(tip.style, {
      position: "fixed",
      right: "16px",
      bottom: "60px",
      zIndex: "10000",
      width: "min(290px, calc(100vw - 32px))",
      padding: "14px 16px",
      borderRadius: "14px",
      border: "1.5px solid #141414",
      background: "#FFFFFF",
      color: "#141414",
      fontFamily: "Geist, system-ui, sans-serif",
      fontSize: "13px",
      lineHeight: "1.45",
      boxShadow: "0 10px 28px rgba(0,0,0,0.18)"
    });
    tip.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">' +
      '<strong>Add to iPhone Home Screen</strong>' +
      '<button type="button" id="pwaTipClose" style="border:none;background:none;font-size:16px;cursor:pointer;padding:0 4px;color:#555">✕</button>' +
      "</div>" +
      '<ol style="margin:0;padding-left:18px">' +
      "<li>Open this page in <b>Safari</b>.</li>" +
      "<li>Tap the <b>Share</b> button (square with ↑).</li>" +
      "<li>Scroll down and tap <b>Add to Home Screen</b>.</li>" +
      "</ol>";
    document.body.appendChild(tip);
    tip.querySelector("#pwaTipClose").addEventListener("click", () => {
      tip.remove();
      tip = null;
    });
  }

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    showInstallBtn(async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      try {
        await deferredPrompt.userChoice;
      } catch (_) {}
      deferredPrompt = null;
      if (btn) {
        btn.remove();
        btn = null;
      }
    });
  });

  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    if (btn) {
      btn.remove();
      btn = null;
    }
  });

  if (isIOS && !sessionStorage.getItem("pwa-ios-dismissed")) {
    window.addEventListener("load", () => {
      showInstallBtn(showIOSTip);
    });
  }
})();
