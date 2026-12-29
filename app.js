/* Selux Labs as an app. A phone or a laptop can install the website; then it opens in its own window, without the browser's bar.
   Installed on a phone, it gets a bar with its pages at the bottom, like any other app. In a browser nothing looks different. */
(() => {
  const $ = (id) => document.getElementById(id), root = document.documentElement;
  const own = matchMedia("(display-mode: standalone)"), installed = () => own.matches || navigator.standalone === true;

  // ---------- opens without internet, and lets the browser offer Install ----------
  if ("serviceWorker" in navigator && isSecureContext) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));

  // ---------- the bar at the bottom ----------
  const PAGES = [
    ["home", "Home", "M4 11.2 12 4.5l8 6.7M6.5 9.5V19h11V9.5"],
    ["app", "Try it", "M8 3.5h8a1.5 1.5 0 0 1 1.5 1.5v14a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 19V5A1.5 1.5 0 0 1 8 3.5zM10.5 17.8h3"],
    ["learn", "Learn", "M12 6.8C10.4 5.6 8 5 4.5 5v12.6c3.5 0 5.9.6 7.5 1.9 1.6-1.3 4-1.9 7.5-1.900V5c-3.5 0-5.9.6-7.5 1.800zm0 0v12.7"],
    ["guide", "Guide", "M12 20.500a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17zM9.7 9.700a2.35 2.35 0 1 1 3.5 2.050c-.8.45-1.2.9-1.2 1.750M12 16.300v.2"],
    ["", "More", "M5 7.500h14M5 12h14M5 16.500h14"],
  ];
  const bar = document.createElement("div");
  bar.id = "tabs"; bar.setAttribute("role", "navigation"); bar.setAttribute("aria-label", "Pages");
  for (const [page, word, line] of PAGES) {
    const one = document.createElement(page ? "a" : "button");
    if (page) { one.href = "#" + page; one.dataset.go = page; } else { one.type = "button"; one.onclick = () => $("mb").click(); }
    one.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + line + '"/></svg><span>' + word + "</span>";
    bar.append(one);
  }
  const mark = () => {
    const now = (document.querySelector("[data-page]:not([hidden])") || { dataset: {} }).dataset.page || "home", more = $("menu") && !$("menu").hidden;
    const at = now.startsWith("learn") ? "learn" : now;
    for (const one of bar.children) { const on = more ? !one.dataset.go : one.dataset.go === at || (!one.dataset.go && !PAGES.some((p) => p[0] === at)); if (on) one.setAttribute("aria-current", "page"); else one.removeAttribute("aria-current"); }
  };
  const watch = new MutationObserver(mark);
  document.querySelectorAll("[data-page], #menu").forEach((x) => watch.observe(x, { attributes: true, attributeFilter: ["hidden"] }));
  const dress = () => { root.classList.toggle("own", installed()); if (installed() && !bar.isConnected) document.body.append(bar); mark(); ask(); dispatchEvent(new Event("resize")); };

  // ---------- Install, in the menu ----------
  let offer = null; // Chrome's own question, kept until somebody presses Install
  const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const row = document.createElement("div"); row.id = "put"; row.hidden = true;
  row.innerHTML = '<button type="button">Install as an app</button><p></p>';
  function ask() { row.hidden = installed() || !(offer || apple); }
  row.firstChild.onclick = async () => {
    if (offer) { const now = offer; offer = null; now.prompt(); try { await now.userChoice; } catch {} ask(); return; }
    row.lastChild.textContent = "In Safari, tap the Share button, then Add to Home Screen, then Add.";
  };
  if ($("menu")) $("menu").prepend(row);
  addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); offer = e; ask(); });
  addEventListener("appinstalled", () => { offer = null; ask(); });
  own.addEventListener("change", dress);
  dress();
})();
