// Bundles @lichess-org/pgn-viewer into js/lichess-pgn-viewer.js (IIFE, global LichessPgnViewer).
const esbuild = require("esbuild");

esbuild
  .build({
    entryPoints: ["node_modules/@lichess-org/pgn-viewer/dist/main.js"],
    bundle: true,
    format: "iife",
    globalName: "LichessPgnViewer",
    platform: "browser",
    outfile: "js/lichess-pgn-viewer.js",
    footer: {
      js: `
if (typeof exports !== 'undefined') {
    exports.__esModule = true;
    exports.default = LichessPgnViewer;
}
if (typeof window !== 'undefined') {
    window.LichessPgnViewer = LichessPgnViewer;
}`,
    },
  })
  .catch(() => process.exit(1));
