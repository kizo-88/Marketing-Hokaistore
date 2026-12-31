// Render posters to PNG.
//   node posters/render.js            -> every style, every game
//   node posters/render.js 3 mlbb     -> style 3, mlbb only
//   node posters/render.js 2,5 all
//   node posters/render.js news [ids]  -> news posters (style per item) into final/news/
//   node posters/render.js promo [ids] -> one poster per game into final/games/
//   node posters/render.js socmed [ids] -> social media boosting posters into final/socmed/
//   node posters/render.js pack [ids]   -> monthly boost pack posters into final/monthly/
//   node posters/render.js paylater     -> pay-later promo poster into final/promo/
//   node posters/render.js launch [ids] -> new game launch posters into final/games/<id>-launch.png
const { chromium } = require("playwright");
const path = require("path");
const fs = require("fs");

const root = __dirname;
const allStyles = fs.readdirSync(path.join(root, "styles")).map((f) => (f.match(/^style-(\d+)\.html$/) || [])[1]).filter(Boolean).map(Number).sort((a, b) => a - b);
const sandbox = { window: {} };
require("vm").runInNewContext(fs.readFileSync(path.join(root, "data/games.js"), "utf8"), sandbox);
const allGames = Object.keys(sandbox.window.GAMES);

const [sArg = "all", gArg = "all"] = process.argv.slice(2);
if (sArg === "news") return renderNews(gArg);
if (sArg === "promo") return renderNews(gArg, "promo");
if (sArg === "socmed") return renderNews(gArg, "socmed");
if (sArg === "pack") return renderNews(gArg, "pack");
if (sArg === "launch") return renderNews(gArg, "launch");
if (sArg === "paylater") return renderNews(gArg === "all" ? "all" : gArg || "all", "paylater");
const styles = sArg === "all" ? allStyles : sArg.split(",").map(Number);
const games = gArg === "all" ? allGames : gArg.split(",");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  page.on("pageerror", (e) => console.error("  page error:", e.message));
  for (const s of styles) {
    const outDir = path.join(root, "out", `style-${s}`);
    fs.mkdirSync(outDir, { recursive: true });
    for (const g of games) {
      for (const kind of ["front", "packages"]) {
        const url = "file://" + path.join(root, "styles", `style-${s}.html`) + `?game=${g}&kind=${kind}`;
        await page.goto(url);
        await page.waitForSelector("body[data-ready='1']", { timeout: 60000 });
        await page.waitForTimeout(300);
        const file = path.join(outDir, `${g}-${kind}.png`);
        await page.locator("#poster").screenshot({ path: file });
        console.log("wrote", path.relative(root, file));
      }
    }
  }
  await browser.close();
})();

async function renderNews(arg, set = "news") {
  const sb = { window: {} };
  require("vm").runInNewContext(fs.readFileSync(path.join(root, "data/news.js"), "utf8"), sb);
  if (set === "promo") require("vm").runInNewContext(fs.readFileSync(path.join(root, "data/promos.js"), "utf8"), sb);
  if (set === "socmed") require("vm").runInNewContext(fs.readFileSync(path.join(root, "data/socmed.js"), "utf8"), sb);
  if (set === "pack") require("vm").runInNewContext(fs.readFileSync(path.join(root, "data/packs.js"), "utf8"), sb);
  if (set === "paylater") require("vm").runInNewContext(fs.readFileSync(path.join(root, "data/paylater.js"), "utf8"), sb);
  if (set === "launch") require("vm").runInNewContext(fs.readFileSync(path.join(root, "data/launch.js"), "utf8"), sb);
  const L = { promo: sb.window.PROMOS, socmed: sb.window.SOCMED, pack: sb.window.PACKS, launch: sb.window.LAUNCH, paylater: sb.window.PAYLATER }[set] || sb.window.NEWS;
  const all = L.map((n) => n.id);
  const ids = arg === "all" ? all : arg.split(",");
  const outDir = path.join(root, "final", { promo: "games", socmed: "socmed", pack: "monthly", launch: "games", paylater: "promo" }[set] || "news");
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  page.on("pageerror", (e) => console.error("  page error:", e.message));
  for (const id of ids) {
    await page.goto("file://" + path.join(root, "styles", `style-${L.find((n) => n.id === id).style || 1}.html`) + `?kind=${{ socmed: "smm", pack: "pack", launch: "launch", paylater: "paylater" }[set] || "news"}&set=${set}&id=${id}`);
    await page.waitForSelector("body[data-ready='1']", { timeout: 60000 });
    await page.waitForTimeout(300);
    const file = path.join(outDir, set === "launch" ? `${id}-launch.png` : `${String(all.indexOf(id) + 1).padStart(2, "0")}-${id}.png`);
    await page.locator("#poster").screenshot({ path: file });
    console.log("wrote", path.relative(root, file));
  }
  await browser.close();
}
