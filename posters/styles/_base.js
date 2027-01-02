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
    // news posters: current item from ?id=, and a framed image (blurred fill + contained picture)
    news: () => { const q = new URLSearchParams(location.search); const set = q.get("set"); const L = set === "promo" ? window.PROMOS : set === "socmed" ? window.SOCMED : set === "pack" ? window.PACKS : set === "launch" ? window.LAUNCH : set === "paylater" ? window.PAYLATER : window.NEWS;
      const n = L.find((x) => x.id === q.get("id")) || L[0];
      n.idx = L.indexOf(n) + 1; n.src = "../assets/" + (n.dir || "news") + "/" + (n.img || n.art); return n; },
    nimg: (n, bg = "blur(26px) brightness(.5) saturate(1.2)", fg = "") => `<img src="${n.src}" style="position:absolute;left:-40px;top:-40px;width:calc(100% + 80px);height:calc(100% + 80px);object-fit:cover;filter:${bg}"><img src="${n.src}" style="position:absolute;left:0;top:0;width:100%;height:100%;object-fit:${n.cover ? "cover" : "contain"};object-position:${n.fit || "50% 50%"};${fg}">`,
    // RM price: numbers to 2 decimals, strings as they are
    rm: (p) => (typeof p === "number" ? p.toFixed(2) : p),
    // small line icon for a boosting service (views, likes, saves, shares, followers, comments, reactions, reach)
    icon: (svc, size = 22) => {
      const t = svc.toLowerCase(), k = /comment/.test(t) ? "c" : /react/.test(t) ? "r" : /like/.test(t) ? "l" : /save/.test(t) ? "s" : /share/.test(t) ? "h" : /follow|member/.test(t) ? "f" : /reach|impression|visit/.test(t) ? "g" : "v";
      const d = { v: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', l: '<path d="M12 20s-7-4.4-9.2-8.6C1.2 8.2 3 4.8 6.4 4.8c2.2 0 3.6 1.4 5.6 3.4 2-2 3.4-3.4 5.6-3.4 3.4 0 5.2 3.4 3.6 6.6C19 15.6 12 20 12 20z"/>',
        s: '<path d="M6 3h12v18l-6-4.5L6 21z"/>', h: '<path d="M14 5l7 7-7 7M21 12H9a6 6 0 0 0-6 6"/>', f: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/><path d="M17 8v6M14 11h6"/>',
        c: '<path d="M4 5h16v11H9l-5 4z"/>', r: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>', g: '<path d="M3 20V10M9 20V4M15 20v-7M21 20V8"/>' }[k];
      return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
    },
    // Robux-style coin: hexagon with a square hole (drawn here, not a copied asset)
    robux: (size, fill = "currentColor", css = "") => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" style="${css}"><path fill-rule="evenodd" d="M12 1.6 21 6.8v10.4L12 22.4 3 17.2V6.8z M8.6 8.6h6.8v6.8H8.6z" fill="${fill}" stroke="${fill}" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
    // 5000 -> 5K, 250 -> 250
    qty: (q) => (q >= 1000 ? (q / 1000) + "K" : String(q)),
    // platform icon (from assets/socmed-icons.js) as an inline svg
    pico: (name, size, css = "", fill = "currentColor") => { const d = (window.SOCMED_ICONS || {})[String(name).toLowerCase()];
      return d ? `<svg width="${size}" height="${size}" viewBox="0 0 24 24" style="${css}"><path d="${d}" fill="${fill}"/></svg>` : ""; },
    // platforms on a socmed poster: the row platforms, or the poster id for a one-platform poster
    plats: (n) => { const l = [...new Set(n.rows.map((r) => r[0].toLowerCase()).filter(Boolean))]; return l.length ? l : [n.id]; },
    // faint background platform marks: one big icon for a one-platform poster, a scatter for several
    picoBg: (n, fill, op, spots) => { const l = H.plats(n);
      const pos = l.length === 1 ? [spots.one] : spots.many;
      return pos.slice(0, l.length === 1 ? 1 : pos.length).map((p, i) => `<div class="abs" style="left:${p[0]}px;top:${p[1]}px;opacity:${p[3] || op};transform:rotate(${p[4] || 0}deg);pointer-events:none;z-index:${spots.z || 4};mix-blend-mode:${spots.blend || "normal"}">${H.pico(l.length === 1 ? l[0] : l[i % l.length], p[2], "display:block", fill)}</div>`).join(""); },
    // font size so text of this length fits a width (k = average glyph width / font size)
    fit: (t, max, w, k = 0.55) => Math.min(max, w / (String(t).length * k)),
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
