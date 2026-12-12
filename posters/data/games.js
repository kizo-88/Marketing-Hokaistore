// Game data for the poster templates. Each style reads from here.
// Add a game by copying the mlbb block. Prices must come from hokaistore.com.
window.BRAND = {
  name: "HOKAISTORE",
  site: "hokaistore.com",
  wa: "+60 11-3534 7249",
  mark: "../assets/hokai-mark.png",
  qr: "../assets/qr-wa.png",
};

window.GAMES = {
  mlbb: {
    id: "mlbb",
    title: "MOBILE LEGENDS",
    short: "MLBB",
    sub: "BANG BANG",
    logo: "../assets/mlbb-logo.png",
    // hero art per mood; each style picks the one that fits its palette
    art: {
      crimson: "../assets/heroes/mlbb-crimson.png",
      void: "../assets/heroes/mlbb-void.png",
      gold: "../assets/heroes/mlbb-gold.png",
      noir: "../assets/heroes/mlbb-noir.png",
      wind: "../assets/heroes/mlbb-wind.png",
      teal: "../assets/heroes/mlbb-teal.png",
    },
    offer: "TOP UP DIAMOND",
    offerSmall: "TOP UP · HOKAISTORE",
    offerBig: "DIAMONDS",
    offer2: "JOKI RANK",
    tagline: "RANK UP WITHOUT THE GRIND",
    taglineJP: "伝説を掴め",
    blurb:
      "Diamonds land in your account within minutes. Send your User ID and Zone ID, pick a package, pay, and get back to the Land of Dawn. Joki Rank pushes you up star by star: tell us your current rank and your target on WhatsApp.",
    blurb2:
      "Top up only needs your User ID and Zone ID, never your password. Order on hokaistore.com or message us on WhatsApp and we will guide you through it.",
    steps: ["Pick your package", "Send User ID + Zone ID", "Pay and receive"],
    perks: ["FAST", "SAFE", "TRUSTED"],
    packTitle: "JOKI RANK",
    packBig: "PUSH RANK",
    packSub: "PRICE PER RANK · MLBB",
    packCap: "STAR BY STAR · ORDER ON WHATSAPP",
    packNote: "Price is per rank tier unless marked per star. Send your current rank and target on WhatsApp for a quote.",
    // name / detail / price / unit
    packages: [
      { name: "Grandmaster → Epic", detail: "RM0.20 / star", price: "RM5" },
      { name: "Epic → Legend", detail: "RM0.60 / star", price: "RM15" },
      { name: "Legend → Mythic", detail: "RM1.60 / star", price: "RM40" },
      { name: "Mythic → Mythic Honor", detail: "per star", price: "RM4", unit: "/star" },
      { name: "Mythic Honor → Glory", detail: "per star", price: "RM5", unit: "/star" },
      { name: "Mythic Glory +", detail: "per star", price: "RM6", unit: "/star" },
    ],
  },
};
