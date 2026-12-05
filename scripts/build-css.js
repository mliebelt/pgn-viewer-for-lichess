// Copies the CSS of @lichess-org/pgn-viewer to css/lichess-pgn-viewer.css and scopes all rules
// under `.lpv`. The library CSS contains unscoped chessground rules (cg-board, piece, .cg-wrap, ...)
// that otherwise leak into other chess plugins on the same page (see issue #10).
const fs = require("fs");
const postcss = require("postcss");

const SRC = "node_modules/@lichess-org/pgn-viewer/dist/lichess-pgn-viewer.css";
const DEST = "css/lichess-pgn-viewer.css";

const scope = () => ({
  postcssPlugin: "scope-lpv",
  Rule(rule) {
    if (rule.parent && rule.parent.type === "atrule" && /keyframes$/i.test(rule.parent.name)) return;
    if (rule.__scoped) return;
    rule.__scoped = true;
    rule.selectors = rule.selectors.map((sel) => {
      sel = sel.trim();
      if (/^\.lpv/.test(sel)) return sel; // already scoped (.lpv, .lpv--x, .lpv .y)
      if (/^(:root|html|body)\b/.test(sel)) return sel;
      return ".lpv " + sel;
    });
  },
});
scope.postcss = true;

const css = fs.readFileSync(SRC, "utf8").replace(/^﻿/, "");
postcss([scope()])
  .process(css, { from: undefined })
  .then((res) => {
    fs.writeFileSync(DEST, res.css);
    console.log("Wrote " + DEST + " (" + res.css.length + " bytes)");
  });
