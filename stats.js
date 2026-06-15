(() => {
  const workerBaseURL = "https://listenara-license-worker.listenara-app.workers.dev";
  const allowedHosts = new Set(["listenara.com", "www.listenara.com"]);
  const allowedEvents = new Set([
    "page_view",
    "download_click",
    "buy_section_view",
    "purchase_agreement",
    "paypal_load",
    "paypal_success",
    "paypal_error"
  ]);
  const sent = new Set();

  if (!allowedHosts.has(window.location.hostname)) {
    window.listenaraStats = { track() {} };
    return;
  }

  function pagePath() {
    return window.location.pathname || "/";
  }

  function track(event, options = {}) {
    if (!allowedEvents.has(event)) {
      return;
    }
    const key = `${event}:${pagePath()}:${options.key || ""}`;
    if (options.once !== false && sent.has(key)) {
      return;
    }
    sent.add(key);

    const body = JSON.stringify({
      event,
      page: pagePath()
    });
    const url = `${workerBaseURL}/stats/event`;

    if (navigator.sendBeacon) {
      const blob = new Blob([body], { type: "application/json" });
      if (navigator.sendBeacon(url, blob)) {
        return;
      }
    }

    fetch(url, {
      method: "POST",
      mode: "cors",
      credentials: "omit",
      keepalive: true,
      headers: {
        "Content-Type": "application/json"
      },
      body
    }).catch(() => {});
  }

  function init() {
    track("page_view", { key: "page" });

    const buySection = document.getElementById("buy");
    if (buySection && "IntersectionObserver" in window) {
      const observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          track("buy_section_view", { key: "buy" });
          observer.disconnect();
        }
      }, { threshold: 0.25 });
      observer.observe(buySection);
    }

    const downloadButton = document.getElementById("downloadButton");
    if (downloadButton) {
      downloadButton.addEventListener("click", () => {
        if (downloadButton.getAttribute("aria-disabled") !== "true") {
          track("download_click", { once: false });
        }
      });
    }

    const purchaseAgreement = document.getElementById("purchaseAgreement");
    if (purchaseAgreement) {
      purchaseAgreement.addEventListener("change", () => {
        if (purchaseAgreement.checked) {
          track("purchase_agreement", { key: "purchase" });
        }
      });
    }
  }

  window.listenaraStats = { track };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
