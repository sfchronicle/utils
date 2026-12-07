const assert = require("node:assert/strict");
const { getFavicon } = require("./index");

assert.equal(getFavicon("SFC"), "https://www.sfchronicle.com/sites/premiumsfgate/favicon-32x32.png");
assert.equal(getFavicon("CT"), "https://www.ctinsider.com/sites/premiumctpost/favicon-32x32.png");
assert.equal(getFavicon("Texcom"), "/favicon.ico");
assert.equal(getFavicon("Midcom"), "/favicon.ico");
assert.equal(getFavicon("unknown"), "/favicon.ico");
