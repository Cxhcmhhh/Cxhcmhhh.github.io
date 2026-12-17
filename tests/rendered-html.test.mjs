import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("exports a complete academic homepage", async () => {
  const html = await readFile(new URL("dist/client/index.html", root), "utf8");

  assert.match(html, /<html[^>]*lang="en"/i);
  assert.match(html, /href="#education"/);
  assert.match(html, /About Me/);
  assert.match(html, /Education/);
  assert.match(html, /Publications/);
  assert.match(html, /Academic Service/);
  assert.match(html, /<em>Introduction to Computer Systems<\/em>/);
  assert.match(html, /<em>Multimodal Learning<\/em>/);
  assert.match(html, /id="links-heading">Links/);
  assert.match(html, />GitHub<\/a>/);
  assert.match(html, /smooth-wheel-scroll-[^"']+\.js/);
  assert.match(html, /Wangxuan Institute of Computer Technology/);
  assert.match(html, /Portrait of Xinhao Cai/);
  assert.match(html, /Music-to-Dance Generation via Atomic Movements/);
  assert.match(html, /InteractMove: Text-Controlled Human-Object Interaction/);
  assert.match(html, /Training-free Video Temporal Grounding/);
  assert.match(html, /https:\/\/arxiv\.org\/abs\/2607\.13978/);
  assert.match(html, /https:\/\/cxhcmhhh\.github\.io\/InteractMoveProject\//);
  assert.match(html, /https:\/\/github\.com\/minghangz\/TFVTG/);
  assert.match(html, /\/bibtex\/motiontoperception\.bib/);
  assert.match(html, /\/bibtex\/beyondthebeat\.bib/);
  assert.match(html, /\/bibtex\/atomicdance\.bib/);
  assert.match(html, /\/bibtex\/interactmove\.bib/);
  assert.match(html, /\/bibtex\/tfvtg\.bib/);
  assert.doesNotMatch(html, /codex-preview|Building your site/);
});

test("ships static assets for GitHub Pages", async () => {
  await access(new URL("dist/client/.nojekyll", root));
  await access(new URL(".github/workflows/deploy.yml", root));
  await access(new URL("dist/client/bibtex/motiontoperception.bib", root));
  await access(new URL("dist/client/bibtex/beyondthebeat.bib", root));
  await access(new URL("dist/client/bibtex/atomicdance.bib", root));
  await access(new URL("dist/client/bibtex/interactmove.bib", root));
  await access(new URL("dist/client/bibtex/tfvtg.bib", root));

  const config = await readFile(new URL("next.config.ts", root), "utf8");
  assert.match(config, /output:\s*"export"/);
  assert.match(config, /NEXT_PUBLIC_BASE_PATH/);
});
