// Pay-later promo poster (style 1, kind=paylater). Render: node posters/render.js paylater -> posters/final/promo/01-paylater.png
// providers: names of the pay-later options hokaistore.com checkout really offers. Leave empty until confirmed;
// the poster then says the options are shown at checkout.
window.PAYLATER = [
  { id: "paylater", style: 1, jp: "後払い",
    kicker: "PAY LATER · HOKAISTORE",
    sub: "Top up now · pay later at checkout · hokaistore.com",
    providers: [],
    steps: [
      ["Pick your top up", "Diamonds, Robux or socmed boosting on hokaistore.com."],
      ["Choose Pay Later", "Select a pay-later option at checkout and get approved by the provider."],
      ["Get it, pay over time", "Your order is delivered. You repay the provider on their schedule."],
    ],
    buy: [["MLBB Diamonds", "from RM4.40", "diamond"], ["Roblox Robux", "from RM1.95", "robux"], ["Socmed Boost", "from RM0.62 / 1K", "boost"]],
    fine: "Pay later is offered by third-party providers, subject to their approval, terms and any fees. Pay on time to avoid late charges." },
];
