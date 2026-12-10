// Screenshots the site chrome (header, sidebar, pages) in every world, light and dark,
// and reports page errors and horizontal overflow - see plan 11.
// Requires a running server (BASE, default http://localhost:3000).
//
//   node scripts/audit-world-chrome.mjs <outDir> [world ...]
//
import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const [outDir, ...only] = process.argv.slice(2);
if (!outDir) {
  console.error("usage: node scripts/audit-world-chrome.mjs <outDir> [world ...]");
  process.exit(1);
}
fs.mkdirSync(outDir, { recursive: true });
const base = process.env.BASE ?? "http://localhost:3000";

const styles = JSON.parse(fs.readFileSync(path.join(process.cwd(), "registry", "styles.json"), "utf8"));
const worlds = Object.entries(styles)
  .filter(([id, s]) => s.status === "available" && (only.length === 0 || only.includes(id)))
  .map(([id, s]) => ({ id, darkOnly: s.modes === "dark" }));

// The pages that show the most chrome. {w} becomes the world id.
const PAGES = [
  ["home", "/"],
  ["component", "/components/button/{w}"],
  ["components", "/components"],
  ["world", "/style/{w}"],
  ["cadence", "/demo/cadence"],
];

let problems = 0;
const browser = await chromium.launch();
for (const { id, darkOnly } of worlds) {
  for (const mode of darkOnly ? ["dark"] : ["light", "dark"]) {
    for (const [name, route] of PAGES) {
      const page = await browser.newPage({ viewport: { width: 1280, height: 860 } });
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.addInitScript(([w, m]) => {
        localStorage.setItem("tou-world", w);
        localStorage.setItem("theme", m);
      }, [id, mode]);
      await page.goto(base + route.replace("{w}", id), { waitUntil: "networkidle" });
      await page.waitForTimeout(400);
      const { world, dark, overflow } = await page.evaluate(() => ({
        world: document.documentElement.dataset.world,
        dark: document.documentElement.classList.contains("dark"),
        overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      }));
      const issues = [
        ...errors,
        ...(world !== id ? [`data-world is "${world}", expected "${id}"`] : []),
        ...(dark !== (mode === "dark") ? [`dark class is ${dark}, expected ${mode === "dark"}`] : []),
        ...(overflow ? ["horizontal overflow"] : []),
      ];
      if (issues.length) {
        problems += issues.length;
        console.error(`✗ ${id} ${mode} ${name}: ${issues.join("; ")}`);
      }
      await page.screenshot({ path: path.join(outDir, `${id}-${mode}-${name}.png`) });
      await page.close();
    }
  }
}
await browser.close();
console.log(problems ? `${problems} problem(s)` : `✓ ${worlds.length} worlds clean, screenshots in ${outDir}`);
process.exit(problems ? 1 : 0);
