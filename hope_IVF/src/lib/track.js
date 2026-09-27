// Records conversion events (calls, WhatsApp chats, booking requests).
// Sends to Google Analytics / Tag Manager when they're installed; does nothing otherwise.
export function track(event, params = {}) {
  try {
    if (typeof window.gtag === "function") window.gtag("event", event, params);
    if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event, ...params });
  } catch {
    // Analytics must never break the page.
  }
}

// Tracks every phone and WhatsApp link on the site from one place.
export function trackContactClicks() {
  const onClick = (e) => {
    const link = e.target.closest?.("a[href]");
    if (!link) return;
    const href = link.getAttribute("href");
    const placement = link.dataset.placement || "unknown";
    if (href.startsWith("tel:")) track("call_click", { placement });
    else if (href.includes("wa.me/")) track("whatsapp_click", { placement });
  };
  document.addEventListener("click", onClick);
  return () => document.removeEventListener("click", onClick);
}
