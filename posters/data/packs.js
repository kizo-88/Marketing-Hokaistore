// Monthly boost packs: each tier boosts up to `posts` posts a month.
//   per:  what EVERY post in the limit gets   [qty, service, RM per 1K]
//   once: added once per month                [qty, service, RM per 1K]
// Price = the store's RM-per-1K rates added up (per x posts + once), rounded up to a whole ringgit.
// Rates are from the HokaiStore service list (Dec 2026). Change a rate or qty here and re-render:
//   node posters/render.js pack all   ->  posters/final/monthly/
(function () {
  const total = (t) => t.per.reduce((s, x) => s + (x[0] / 1000) * x[2], 0) * t.posts + (t.once || []).reduce((s, x) => s + (x[0] / 1000) * x[2], 0);
  const P = [
    { id: "ig-monthly", style: 1, platform: "instagram", title: "INSTA", accent: "GRAM", jp: "毎月",
      kicker: "INSTAGRAM MONTHLY PACK · HOKAISTORE",
      sub: "Monthly packs · every post boosted · reel views, likes, saves + followers",
      tiers: [
        { name: "Starter", posts: 4, per: [[5000, "Reel Views", 0.62], [250, "Reel Likes", 5.81], [250, "Saves", 0.68]], once: [[200, "Followers", 56.43]] },
        { name: "Pro", posts: 8, per: [[10000, "Reel Views", 0.62], [500, "Reel Likes", 5.81], [500, "Saves", 0.68]], once: [[500, "Followers", 56.43]] },
        { name: "Viral", posts: 15, per: [[20000, "Reel Views", 0.62], [1000, "Reel Likes", 5.81], [1000, "Saves", 0.68]], once: [[1000, "Followers", 56.43]] },
      ] },
    { id: "fb-monthly", style: 8, platform: "facebook", title: "FACEBOOK", tags: ["MONTHLY", "FACEBOOK", "PAGE", "HOKAISTORE"],
      kicker: "monthly . pack",
      sub: "Facebook Monthly Pack · video views · shares · comments · page followers",
      caption: "Pick a pack, send each post link when you publish, and we boost it. Up to your post limit every month. Comments use your own text.",
      tiers: [
        { name: "Starter", posts: 4, per: [[2000, "Video Views", 1.22], [100, "Post Shares", 4.34]], once: [[200, "Page Followers", 20.07]] },
        { name: "Pro", posts: 8, per: [[5000, "Video Views", 1.22], [200, "Post Shares", 4.34], [10, "Custom Comments", 34.52]], once: [[500, "Page Followers", 20.07]] },
        { name: "Viral", posts: 15, per: [[10000, "Video Views", 1.22], [500, "Post Shares", 4.34], [20, "Custom Comments", 34.52]], once: [[1000, "Page Followers", 20.07]] },
      ] },
    { id: "tt-monthly", style: 1, platform: "tiktok", title: "TIK", accent: "TOK", jp: "毎月",
      kicker: "TIKTOK MONTHLY PACK · HOKAISTORE",
      sub: "Monthly packs · every video boosted · views, likes, saves, shares + followers",
      tiers: [
        { name: "Starter", posts: 4, per: [[5000, "Views", 1.52], [250, "Likes", 2.30], [50, "Saves", 1.28]], once: [[100, "Followers", 118.40]] },
        { name: "Pro", posts: 8, per: [[10000, "Views", 1.52], [500, "Likes", 2.30], [100, "Saves", 1.28], [50, "Shares", 5.72]], once: [[250, "Followers", 118.40]] },
        { name: "Viral", posts: 15, per: [[20000, "Views", 1.52], [1000, "Likes", 2.30], [200, "Saves", 1.28], [100, "Shares", 5.72]], once: [[500, "Followers", 118.40]] },
      ] },
    { id: "threads-monthly", style: 8, platform: "threads", title: "THREADS", tags: ["MONTHLY", "THREADS", "GROW", "HOKAISTORE"],
      kicker: "monthly . pack",
      sub: "Threads Monthly Pack · likes on every post · followers every month",
      caption: "Pick a pack, send each post link when you publish, and we boost it. Up to your post limit every month.",
      tiers: [
        { name: "Starter", posts: 4, per: [[50, "Likes", 38.38]], once: [[100, "Followers", 35.25]] },
        { name: "Pro", posts: 8, per: [[100, "Likes", 38.38]], once: [[300, "Followers", 35.25]] },
        { name: "Viral", posts: 15, per: [[200, "Likes", 38.38]], once: [[1000, "Followers", 35.25]] },
      ] },
  ];
  P.forEach((p) => p.tiers.forEach((t) => { t.raw = total(t); t.price = Math.ceil(t.raw - 1e-9); }));
  window.PACKS = P;
})();
