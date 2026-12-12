// Shared loader: style-N.html?game=mlbb&kind=front|packages
// Each style defines window.STYLE = { front(g,b), packages(g,b) } returning HTML.
(function () {
  const q = new URLSearchParams(location.search);
  const g = window.GAMES[q.get("game") || "mlbb"];
  const kind = q.get("kind") || "front";
  window.H = {
    // repeat helper
    rep: (n, f) => Array.from({ length: n }, (_, i) => f(i)).join(""),
    // deterministic pseudo-random so renders are stable
    rnd: (() => { let s = 7; return () => ((s = (s * 9301 + 49297) % 233280) / 233280); })(),
    num: (a, b, dp = 3) => (a + H.rnd() * (b - a)).toFixed(dp),
    pad: (n) => String(n).padStart(2, "0"),
    barcode: (w, h, color = "currentColor") => {
      let x = 0, r = "";
      while (x < w) { const bw = 1 + Math.floor(H.rnd() * 4); if (H.rnd() > 0.35) r += `<rect x="${x}" y="0" width="${bw}" height="${h}" fill="${color}"/>`; x += bw + 1; }
      return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${r}</svg>`;
    },
    // split a price list into n columns
    cols: (arr, n) => { const per = Math.ceil(arr.length / n); return Array.from({ length: n }, (_, i) => arr.slice(i * per, (i + 1) * per)); },
  };
  document.addEventListener("DOMContentLoaded", () => {
    document.body.className = kind;
    document.getElementById("poster").innerHTML = window.STYLE[kind](g, window.BRAND);
    const imgs = [...document.images];
    Promise.all([document.fonts.ready, ...imgs.map((i) => (i.complete ? 0 : new Promise((r) => (i.onload = i.onerror = r))))]).then(() => {
      if (window.STYLE.after) window.STYLE.after(kind);
      document.body.dataset.ready = "1";
    });
  });
})();
