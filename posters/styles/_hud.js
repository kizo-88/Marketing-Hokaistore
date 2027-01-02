// Shared HUD template for style 2 (purple, serif accents) and style 7 (teal, sans accents).
// Each page sets window.THEME before loading this file.
(function () {
  const T = window.THEME;
  const A = T.accent;
  const line = "rgba(225,225,235,.55)";

  // rectangle with cut corners
  const cut = (x, y, w, h, c) => `M${x + c} ${y} H${x + w - c} L${x + w} ${y + c} V${y + h - c} L${x + w - c} ${y + h} H${x + c} L${x} ${y + h - c} V${y + c} Z`;
  const rr = (x, y, w, h, r, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="none" stroke="${line}" stroke-width="1.5" ${extra}/>`;

  function rails() {
    // decorative side rails left and right
    let s = "";
    for (const side of [0, 1]) {
      const x = side ? 1080 - 52 : 14;
      s += `<path d="${cut(x, 60, 38, 1230, 12)}" fill="none" stroke="${line}" stroke-width="1.5"/>`;
      s += H.rep(4, (i) => `<rect x="${x + 9}" y="${120 + i * 14}" width="20" height="6" fill="${line}"/>`);
      s += H.rep(5, (i) => `<circle cx="${x + 19}" cy="${560 + i * 22}" r="5" fill="${A}"/>`);
      s += H.rep(4, (i) => `<rect x="${x + 9}" y="${1180 + i * 14}" width="20" height="6" fill="${line}"/>`);
      // bracket connectors
      for (const y of [330, 470, 900]) {
        const bx = side ? x - 26 : x + 38;
        s += `<g stroke="${line}" fill="none" stroke-width="1.5"><rect x="${bx}" y="${y}" width="12" height="12"/><rect x="${bx}" y="${y + 18}" width="12" height="12"/><line x1="${bx + 12}" y1="${y + 6}" x2="${bx + 26}" y2="${y + 6}"/><line x1="${bx + 12}" y1="${y + 24}" x2="${bx + 26}" y2="${y + 24}"/></g>`;
      }
    }
    return `<svg class="abs" style="left:0;top:0" width="1080" height="1350">${s}</svg>`;
  }

  function digits(w, h, n) {
    return H.rep(n, () => {
      const x = H.rnd() * w, y = H.rnd() * h, sz = 40 + H.rnd() * 90, o = 0.25 + H.rnd() * 0.6;
      return `<span style="position:absolute;left:${x}px;top:${y}px;font-size:${sz}px;opacity:${o}">${H.rnd() > 0.5 ? 1 : 0}</span>`;
    });
  }

  function artPanel(x, y, w, h, img, imgStyle, inner) {
    const reticle = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${line}" stroke-width="1.4"/><circle cx="${cx}" cy="${cy}" r="${r * 0.7}" fill="none" stroke="${line}" stroke-width="1"/><line x1="${cx - r * 1.2}" y1="${cy}" x2="${cx + r * 1.2}" y2="${cy}" stroke="${line}"/><line x1="${cx}" y1="${cy - r * 1.2}" x2="${cx}" y2="${cy + r * 1.2}" stroke="${line}"/>`;
    return `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px">
      <div class="abs panel-clip" style="inset:0;clip-path:path('${cut(0, 0, w, h, 26)}');background:${T.panelBg}">
        <div class="abs digits" style="inset:0">${digits(w, h, 26)}</div>
        <img class="abs" src="${img}" style="${imgStyle}">
        <div class="abs" style="inset:0;background:radial-gradient(circle at 70% 30%,transparent 40%,rgba(0,0,0,.55))"></div>
      </div>
      <svg class="abs" style="left:0;top:0" width="${w}" height="${h}">
        <path d="${cut(0, 0, w, h, 26)}" fill="none" stroke="${line}" stroke-width="2"/>
        <path d="${cut(14, 14, w - 28, h - 28, 18)}" fill="none" stroke="${line}" stroke-width="1"/>
        <line x1="14" y1="${h * 0.72}" x2="${w * 0.42}" y2="${h * 0.72}" stroke="${line}"/>
        <line x1="${w * 0.42}" y1="${h * 0.72}" x2="${w * 0.42}" y2="${h - 14}" stroke="${line}"/>
        <line x1="${w * 0.12}" y1="${h * 0.72}" x2="${w * 0.12}" y2="${h - 14}" stroke="${line}"/>
        ${rr(w * 0.6, 30, w * 0.36, 70, 10)}
        ${reticle(w * 0.78, h * 0.68, 62)}
        <circle cx="${w * 0.6}" cy="${h * 0.3}" r="34" fill="${A}" opacity=".35"/>
        ${H.rep(3, (i) => rr(w * 0.18 + i * 120, h - 40, 100, 14, 7))}
        <g fill="${line}">${H.rep(3, (i) => `<text x="${w * 0.18 + 8 + i * 120}" y="${h - 29}" font-size="11" font-family="Chakra Petch" letter-spacing="2">${i % 2 ? "&gt;&gt;&gt;&gt;&gt;&gt;&gt;&gt;" : "&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;"}</text>`)}</g>
        <g fill="${line}">${H.rep(9, (i) => `<rect x="${w - 70 + (i % 3) * 9}" y="${70 + Math.floor(i / 3) * 9}" width="6" height="6"/>`)}</g>
        <g fill="${line}">${H.rep(12, (i) => `<rect x="${30 + (i % 3) * 8}" y="${h - 120 + Math.floor(i / 3) * 8}" width="5" height="5"/>`)}</g>
      </svg>
      ${inner || ""}
    </div>`;
  }

  function pillBar(y) {
    const pills = [70, 70, 70, 26, 0, 22, 22, 22, 110, 22, 22, 22, 0, 26, 70, 70, 70];
    let x = 40, s = "";
    pills.forEach((w, i) => {
      if (!w) { x += 18; return; }
      const filled = i >= 5 && i <= 11;
      s += `<rect x="${x}" y="${y}" width="${w}" height="16" rx="8" ${filled ? `fill="${A}"` : `fill="none" stroke="${line}" stroke-width="1.5"`}/>`;
      x += w + 10;
    });
    return `<svg class="abs" style="left:${(1080 - x) / 2}px;top:0" width="${x}" height="1350">${s}</svg>`;
  }

  const brandPill = (b) => `<div class="bpill"><span class="chev">&lt;&lt;&lt;&lt;</span><span class="mk"></span>${b.name}<span class="chev">&gt;&gt;&gt;&gt;</span></div>`;

  function plate(y, h, big1, big2, sub, g, b, rightTop, rightBottom) {
    return `<div class="abs plate" style="left:34px;top:${y}px;width:1012px;height:${h}px">
      <svg class="abs" style="left:0;top:0" width="1012" height="${h}">
        <defs><linearGradient id="pg" x1="0" x2="1"><stop offset="0" stop-color="${T.plateA}"/><stop offset="1" stop-color="${T.plateB}"/></linearGradient></defs>
        <path d="${cut(0, 0, 1012, h, 30)}" fill="url(#pg)" stroke="${line}" stroke-width="1.5"/>
        <rect x="0" y="40" width="10" height="${h - 120}" fill="${A}"/>
        <g fill="${A}">${H.rep(4, (i) => `<rect x="${850 + i * 14}" y="76" width="10" height="10"/><rect x="${857 + i * 14}" y="86" width="10" height="10"/><rect x="${850 + i * 14}" y="96" width="10" height="10"/><rect x="${857 + i * 14}" y="106" width="10" height="10"/>`)}</g>
      </svg>
      <div class="abs" style="left:24px;top:40px;width:40px;height:${h - 150}px;color:#ddd;display:flex;align-items:center">${H.barcode(34, h - 150, "#ddd")}</div>
      <div class="abs vtext" style="left:70px;top:46px;height:${h - 170}px">${g.title} · ${g.sub}</div>
      <div class="abs big" style="left:96px;top:18px">${big1}<br>${big2}</div>
      <div class="abs subt" style="left:100px;top:${h * 0.58}px">${sub}</div>
      <div class="abs body" style="left:100px;top:${h * 0.58 + 44}px;width:430px">${g.blurb}</div>
      <div class="abs" style="left:100px;top:${h - 92}px;display:flex;gap:16px;align-items:center">
        <div class="thumb"><img src="${g.art[T.thumbArt]}"></div>
        <div style="display:grid;grid-template-columns:repeat(3,22px);gap:6px">${H.rep(6, () => `<span style="width:22px;height:18px;border:1.5px solid #ddd;display:block"></span>`)}</div>
        <div style="display:flex;gap:8px">${H.rep(9, () => `<span style="width:12px;height:12px;border-radius:50%;background:${A};display:block"></span>`)}</div>
      </div>
      <div class="abs" style="left:620px;top:20px">${brandPill(b)}</div>
      <div class="abs body" style="left:730px;top:130px;width:250px">${g.blurb2}</div>
      <div class="abs rt" style="right:40px;top:${h - 190}px;text-align:right">${rightTop}</div>
      <div class="abs rt2" style="right:40px;top:${h - 120}px;text-align:right">${rightBottom}</div>
    </div>`;
  }

  window.STYLE = {
    front(g, b) {
      const art = g.art[T.art];
      return `<div class="abs bgblur" style="background-image:url(${art})"></div>
      ${rails()}
      ${artPanel(80, 40, 920, 690, art, "right:-40px;top:-20px;height:820px", `
        <div class="abs cornerT" style="right:60px;top:42px;text-align:right">${T.kicker1}<br><b>${T.kicker2}</b></div>
        <div class="abs vbox" style="left:120px;top:530px">${g.tagline}</div>
        <div class="abs" style="left:150px;top:520px;height:150px;width:1px"></div>`)}
      ${pillBar(752)}
      ${plate(790, 520, T.split(g.title)[0], T.split(g.title)[1], `${g.offer} · ${g.offer2}`, g, b,
        `<span class="chev">&lt;&lt;&lt;&lt;&lt;&lt;</span> ${b.site.toUpperCase()}`, `WA ${b.wa}<div class="qr"><img src="${b.qr}"></div>`)}`;
    },
    news(g, b) {
      const n = H.news();
      const fake = { title: "MOBILE LEGENDS", sub: n.kicker, blurb: n.caption,
        blurb2: "Top up before it drops. Send your User ID + Zone ID on WhatsApp and the diamonds land in minutes.", art: { [T.thumbArt]: n.src } };
      const W = 920, Hh = 690;
      return `<div class="abs bgblur" style="background-image:url(${n.src})"></div>
      ${rails()}
      <div class="abs" style="left:80px;top:40px;width:${W}px;height:${Hh}px">
        <div class="abs" style="inset:0;clip-path:path('${cut(0, 0, W, Hh, 26)}');background:${T.panelBg};overflow:hidden">${H.nimg(n)}</div>
        <svg class="abs" style="left:0;top:0" width="${W}" height="${Hh}">
          <path d="${cut(0, 0, W, Hh, 26)}" fill="none" stroke="${line}" stroke-width="2"/>
          <path d="${cut(14, 14, W - 28, Hh - 28, 18)}" fill="none" stroke="${line}" stroke-width="1"/>
          <g fill="${line}">${H.rep(9, (i) => `<rect x="${W - 60 + (i % 3) * 9}" y="${34 + Math.floor(i / 3) * 9}" width="6" height="6"/>`)}</g>
          <g fill="${A}">${H.rep(5, (i) => `<circle cx="${40 + i * 18}" cy="${Hh - 34}" r="5"/>`)}</g>
        </svg>
        <div class="abs vbox" style="left:-6px;top:${Hh / 2 - 90}px;background:rgba(0,0,0,.6)">${n.kicker}</div>
      </div>
      ${pillBar(752)}
      ${plate(790, 520, `<span style="font-size:${H.fit(n.title, 132, 500, 0.72)}px">${n.title}</span>`, `<span style="font-size:${H.fit(n.tag, 84, 500, 0.62)}px">${n.tag}</span>`,
        `<span style="font-size:${H.fit(n.sub, 30, 560, 0.62)}px">${n.sub}</span>`, fake, b,
        `<span class="chev">&lt;&lt;&lt;&lt;&lt;&lt;</span> ${b.site.toUpperCase()}`, `WA ${b.wa}<div class="qr"><img src="${b.qr}"></div>`)}`;
    },
    packages(g, b) {
      const art = g.art[T.art];
      const n = g.packages.length;
      const cols = n > 8 ? 3 : 2;
      const rows = Math.ceil(n / cols);
      const gh = 640, ch = (gh - (rows - 1) * 14) / rows, fs = ch > 150 ? 1 : ch > 110 ? 0.8 : 0.62;
      const cards = g.packages.map((p, i) => `<div class="pcard" style="height:${ch}px;--fs:${fs}">
          <svg class="abs" style="left:0;top:0" width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 100 100"><path d="M6 0H94L100 8V92L94 100H6L0 92V8Z" fill="rgba(20,18,26,.82)" stroke="${line}" stroke-width=".6" vector-effect="non-scaling-stroke"/></svg>
          <div class="pidx">${H.pad(i + 1)}</div>
          <div class="pname">${p.name}</div><div class="pdet">${p.detail}</div>
          <div class="pprice">${p.price}<small>${p.unit || ""}</small></div>
          <div class="pbar"></div></div>`).join("");
      return `<div class="abs bgblur" style="background-image:url(${art})"></div>
      ${rails()}
      ${artPanel(80, 40, 920, 420, art, "right:-80px;top:-60px;height:700px", `
        <div class="abs cornerT" style="right:60px;top:42px;text-align:right">${g.packSub}<br><b>${b.name}</b></div>
        <div class="abs big" style="left:60px;top:150px;font-size:118px">${T.split(g.packTitle)[0]}<br>${T.split(g.packTitle)[1]}</div>`)}
      ${pillBar(478)}
      <div class="abs" style="left:80px;top:516px;width:920px;display:grid;grid-template-columns:repeat(${cols},1fr);gap:14px">${cards}</div>
      <div class="abs" style="left:34px;top:${516 + rows * (ch + 14) + 10}px;width:1012px;height:${1310 - (516 + rows * (ch + 14) + 10)}px">
        <svg class="abs" style="left:0;top:0" width="1012" height="400"><path d="${cut(0, 0, 1012, 1310 - (516 + rows * (ch + 14) + 10), 22)}" fill="${T.plateA}" stroke="${line}" stroke-width="1.5"/></svg>
        <div class="abs" style="left:24px;top:22px;color:#ddd">${H.barcode(160, 40, "#ddd")}</div>
        <div class="abs" style="left:24px;top:76px">${brandPill(b)}</div>
        <div class="abs body" style="left:220px;top:22px;width:330px">${g.steps.map((s, i) => `<b style="color:${A}">${H.pad(i + 1)}</b> ${s}`).join(" &nbsp; ")}. Price is per tier unless marked per star.</div>
        <div class="abs rt" style="right:150px;top:22px;text-align:right">${b.site.toUpperCase()}</div>
        <div class="abs rt2" style="right:150px;top:70px;text-align:right">WA ${b.wa}</div>
        <div class="abs qr" style="right:30px;top:18px"><img src="${b.qr}"></div>
      </div>`;
    },
  };
})();
