// One "buy on hokaistore.com" poster per game (rendered with the news layouts).
// Render: node posters/render.js promo [ids]  -> final/games/
// Art: official Google Play / Steam / App Store store images, saved in assets/games/.
window.PROMOS = [
  { id: "mlbb", unit: "DIAMONDS", idHint: "User ID + Zone ID", style: 3, dir: "games", img: "mlbb.jpg", title: "MLBB", sub: "Mobile Legends: Bang Bang", tag: "DIAMONDS", kicker: "TOP UP · MOBILE LEGENDS",
    caption: "Top up MLBB diamonds on hokaistore.com. Enter your User ID and Zone ID, pay online, and the diamonds land in minutes." },
  { id: "pubgm", unit: "UC", idHint: "Player ID", style: 8, dir: "games", img: "pubgm.jpg", title: "PUBG", sub: "PUBG Mobile · Unknown Cash", tag: "UC", kicker: "TOP UP · PUBG MOBILE",
    caption: "Get PUBG Mobile UC on hokaistore.com. Enter your Player ID, pick your UC pack and pay online." },
  { id: "freefire", unit: "DIAMONDS", idHint: "Player ID", style: 4, dir: "games", img: "freefire.jpg", title: "FREE FIRE", sub: "Garena Free Fire Diamonds", tag: "DIAMONDS", kicker: "TOP UP · FREE FIRE",
    caption: "Top up Free Fire diamonds on hokaistore.com. Enter your Player ID, choose a pack and pay online." },
  { id: "efootball", unit: "COINS", idHint: "account details", style: 4, dir: "games", img: "efootball.jpg", title: "eFOOTBALL", sub: "eFootball Coins", tag: "COINS", kicker: "TOP UP · eFOOTBALL",
    caption: "Buy eFootball coins on hokaistore.com and sign the players you want. Pick your pack and pay online." },
  { id: "fcmobile", unit: "FC POINTS", idHint: "account details", style: 8, dir: "games", img: "fcmobile.jpg", title: "FC MOBILE", sub: "EA SPORTS FC Mobile Points", tag: "FC POINTS", kicker: "TOP UP · FC MOBILE",
    caption: "Top up EA SPORTS FC Mobile points on hokaistore.com and build your Ultimate Team. Pick your pack and pay online." },
  { id: "gta", unit: "SHARK CARDS", idHint: "account details", style: 3, dir: "games", img: "gta.jpg", title: "GTA ONLINE", sub: "Grand Theft Auto Online · Shark Card", tag: "SHARK CARD", kicker: "TOP UP · GTA ONLINE",
    caption: "Get GTA Online Shark Cards on hokaistore.com for in-game cash. Pick your card and pay online." },
  { id: "roblox", unit: "ROBUX", idHint: "Roblox username", style: 5, dir: "games", img: "roblox.jpg", title: "ROBLOX", sub: "Robux for every experience", tag: "ROBUX", kicker: "TOP UP · ROBLOX",
    caption: "Buy Robux on hokaistore.com for avatars, passes and items. Pick your Robux pack and pay online." },
];
