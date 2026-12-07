const favicons = new Map([
  ["TK", "https://files.sfchronicle.com/devhub-logos/DHlogos-sm.png"],
  ["Seattle", "https://www.seattlepi.com/sites/seattlepi/apple-touch-icon-196x196.png"],
  ["SFC", "https://www.sfchronicle.com/sites/premiumsfgate/favicon-32x32.png"],
  ["Houston", "https://www.houstonchronicle.com/sites/premiumchron/favicon-32x32.png"],
  ["SanAntonio", "https://www.expressnews.com/sites/premiummysa/favicon.ico"],
  ["Albany", "https://www.timesunion.com/sites/timesunion/apple-touch-icon-152x152.png"],
  ["CT", "https://www.ctinsider.com/sites/premiumctpost/favicon-32x32.png"],
  ["Austin", "https://www.statesman.com/sites/statesman/apple-touch-icon-196x196.png"],
  ["Dallas", "https://www.dallasnews.com/sites/dallasnews/apple-touch-icon-196x196.png"],
]);

// Markets without a specific icon use the current host's favicon.
const getFavicon = (marketKey) => favicons.get(marketKey) || "/favicon.ico";

module.exports = { getFavicon };
