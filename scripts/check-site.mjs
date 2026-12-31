import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const html = readFileSync(resolve(root, "index.html"), "utf8");
const css = readFileSync(resolve(root, "styles.css"), "utf8");
const responsiveCss = readFileSync(resolve(root, "responsive.css"), "utf8");
const playfulCss = readFileSync(resolve(root, "playful.css"), "utf8");
const js = readFileSync(resolve(root, "app.js"), "utf8");
const errors = [];

const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]);
const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
if (duplicateIds.length) errors.push(`Duplicate HTML ids: ${[...new Set(duplicateIds)].join(", ")}`);

const idSet = new Set(ids);
const anchors = [...html.matchAll(/\bhref=["']#([^"']+)["']/g)].map((match) => match[1]);
const missingAnchors = [...new Set(anchors.filter((id) => !idSet.has(id)))];
if (missingAnchors.length) errors.push(`Missing in-page anchor targets: ${missingAnchors.join(", ")}`);

const localRefs = [...html.matchAll(/\b(?:src|href)=["']([^"']+)["']/g)]
  .map((match) => match[1])
  .filter((value) => !/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(value));

for (const ref of localRefs) {
  const pathname = ref.split(/[?#]/, 1)[0];
  if (!pathname) continue;
  if (!existsSync(resolve(root, pathname))) errors.push(`Missing local asset: ${ref}`);
}

for (const link of html.matchAll(/<a\b[^>]*>/gi)) {
  const tag = link[0];
  if (/\btarget=["']_blank["']/i.test(tag) && !/\brel=["'][^"']*noopener[^"']*noreferrer/i.test(tag)) {
    errors.push(`External new-tab link is missing safe rel values: ${tag}`);
  }
}

const imageTags = [...html.matchAll(/<img\b[^>]*>/gi)].map((match) => match[0]);
for (const image of imageTags) {
  if (!/\balt=["'][^"']*["']/i.test(image)) errors.push(`Image is missing an alt attribute: ${image}`);
}

if (!/<html\b[^>]*\blang=["']en["']/i.test(html)) errors.push("Document language is missing.");
if (!/<h1\b/i.test(html) || (html.match(/<h1\b/gi) ?? []).length !== 1) errors.push("The page must contain exactly one H1.");
if (!/<meta\s+name=["']description["']\s+content=["'][^"']+["']/i.test(html)) errors.push("Search description metadata is missing.");
if (!css.includes("@media (prefers-reduced-motion: reduce)")) errors.push("Reduced-motion CSS support is missing.");
if (!playfulCss.includes(".play-world-card") || !playfulCss.includes(".fun-feature-grid")) errors.push("Playful game hub styling is missing.");
const heroAssets = [
  "assets/golden-dreams-hero-desktop.webp",
  "assets/golden-dreams-hero-tablet.webp",
  "assets/golden-dreams-hero-phone.webp"
];
for (const asset of heroAssets) {
  if (!existsSync(resolve(root, asset))) errors.push(`Missing responsive hero background: ${asset}`);
  if (!playfulCss.includes(asset)) errors.push(`Responsive CSS does not use hero background: ${asset}`);
}
for (const media of [
  'media="(min-width: 1021px)"',
  'media="(min-width: 561px) and (max-width: 1020px)"',
  'media="(max-width: 560px)"'
]) {
  if (!html.includes(media)) errors.push(`Missing matching hero image preload: ${media}`);
}

if (!html.includes('href="responsive.css"')) errors.push("Dedicated responsive stylesheet is not linked.");
for (const query of ["@media (max-width: 1080px)", "@media (max-width: 820px)", "@media (max-width: 600px)", "@media (max-width: 380px)", "@media (min-width: 1440px)", "@media (min-width: 1920px)", "@media (min-width: 2560px)"]) {
  if (!responsiveCss.includes(query)) errors.push(`Missing responsive breakpoint: ${query}`);
}
if (!responsiveCss.includes("orientation: landscape")) errors.push("Landscape phone layout is missing.");
if (!responsiveCss.includes("focus-visible")) errors.push("Visible keyboard focus styling is missing.");
if (!js.includes('event.key === "Escape"')) errors.push("Keyboard escape handling for the mobile menu is missing.");
if (!existsSync(resolve(root, "assets/golden-dreams-mark.svg"))) errors.push("Brand mark asset is missing.");

if (errors.length) {
  console.error("Golden Dreams site checks failed:");
  errors.forEach((error) => console.error(`- ${error}`));
  process.exitCode = 1;
} else {
  console.log("Golden Dreams site checks passed.");
  console.log(`Checked ${localRefs.length} local asset references, ${anchors.length} in-page links, ${imageTags.length} images, and external link safety.`);
}
