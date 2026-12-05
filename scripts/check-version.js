// Checks that the version is identical in all places and that readme.txt is consistent.
// Usage: node scripts/check-version.js [expected-version]
const fs = require("fs");

const read = (f) => fs.readFileSync(f, "utf8");
const php = read("pgn-viewer-for-lichess.php");
const readme = read("readme.txt");
const pkg = JSON.parse(read("package.json"));
const lock = JSON.parse(read("package-lock.json"));

const found = {
  "package.json": pkg.version,
  "package-lock.json": lock.version,
  "plugin header (Version:)": (php.match(/^\s*\*?\s*Version:\s*(\S+)/m) || [])[1],
  "LPGNV_VERSION": (php.match(/define\(\s*'LPGNV_VERSION'\s*,\s*'([^']+)'/) || [])[1],
  "readme.txt (Stable tag:)": (readme.match(/^Stable tag:\s*(\S+)/m) || [])[1],
  "readme.txt (changelog)": (readme.match(/== Changelog ==\s*=\s*([\d.]+)\s*=?/) || [])[1],
};

const expected = process.argv[2] || pkg.version;
const errors = [];
for (const [where, v] of Object.entries(found)) {
  console.log(`${v === expected ? "ok  " : "FAIL"} ${where}: ${v}`);
  if (v !== expected) errors.push(`${where} is ${v}, expected ${expected}`);
}

const reqHeader = (php.match(/Requires at least:\s*(\S+)/) || [])[1];
const reqReadme = (readme.match(/^Requires at least:\s*(\S+)/m) || [])[1];
if (reqHeader && reqHeader !== reqReadme) errors.push(`Requires at least differs: header ${reqHeader}, readme ${reqReadme}`);
const phpHeader = (php.match(/Requires PHP:\s*(\S+)/) || [])[1];
const phpReadme = (readme.match(/^Requires PHP:\s*(\S+)/m) || [])[1];
if (phpHeader && phpHeader !== phpReadme) errors.push(`Requires PHP differs: header ${phpHeader}, readme ${phpReadme}`);
if (/^= [\d.]+\s*$/m.test(readme)) errors.push("changelog heading without closing '=' (use '= 1.2.3 =')");

if (errors.length) {
  console.error("\nVersion check failed:\n- " + errors.join("\n- "));
  process.exit(1);
}
console.log("\nAll versions consistent: " + expected);
