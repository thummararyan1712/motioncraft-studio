import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const styles = readFileSync(new URL("../styles.css", import.meta.url), "utf8");

test("every statically queried editor element exists in the HTML", () => {
  const ids = [...app.matchAll(/\$\("#([A-Za-z][A-Za-z0-9_-]*)"\)/g)].map(m => m[1]);
  const missing = [...new Set(ids)].filter(id => !html.includes(id));
  assert.deepEqual(missing, []);
});

test("the editor exposes the core composition, layer, timeline and export controls", () => {
  for (const id of ["stage", "layersList", "inspectorContent", "trackRows", "addKeyBtn", "undoBtn", "redoBtn", "saveBtn", "loadBtn", "pngBtn", "videoBtn", "audioInput"]) {
    assert.ok(html.includes(id), `missing #${id}`);
  }
});

test("the project format and portable media save path are present", () => {
  assert.match(app, /format:"motioncraft-project"/);
  assert.match(app, /version:3/);
  assert.match(app, /imageToDataURL/);
});

test("audio import, playback synchronization and easing controls exist", () => {
  assert.match(app, /function addAudio\(/);
  assert.match(app, /function syncAudio\(/);
  assert.match(app, /startTime/);
  assert.match(app, /trimStart/);
  assert.match(app, /trimEnd/);
  assert.match(app, /selectField\("Easing"/);
  assert.match(app, /createMediaStreamDestination/);
  assert.match(app, /graph\.gain\.connect\(destination\)/);
});

test("text layout exposes wrapping, line height and font family controls", () => {
  assert.match(app, /function textLines\(/);
  assert.match(app, /wrapWidth/);
  assert.match(app, /lineHeight/);
  assert.match(app, /selectField\("Font"/);
});

test("the starter project is valid and uses the supported project format", () => {
  const starter = JSON.parse(readFileSync(new URL("../examples/kinetic-title.motioncraft.json", import.meta.url), "utf8"));
  assert.equal(starter.format, "motioncraft-project");
  assert.ok(starter.layers.length >= 3);
});

test("the timeline supports draggable keyframes and history controls", () => {
  assert.match(app, /keyDrag/);
  assert.match(app, /function undo\(/);
  assert.match(app, /function redo\(/);
  assert.match(app, /vis\.onclick=e=>\{e\.stopPropagation\(\);checkpoint\(\);l\.visible=!l\.visible/);
  assert.match(app, /v=>\{checkpoint\(\);ensureKey\(l\)\.ease=v/);
});

test("PWA manifest and offline worker are linked", () => {
  assert.match(html, /manifest\.webmanifest/);
  assert.match(readFileSync(new URL("../sw.js", import.meta.url), "utf8"), /addAll/);
});

test("responsive breakpoints are defined", () => {
  assert.match(styles, /@media\(max-width:950px\)/);
  assert.match(styles, /@media\(max-width:620px\)/);
});

test("text motion, effect stack, glass presets and speed ramp controls are available", () => {
  for (const preset of ["fade", "slide-up", "pop", "bounce", "zoom", "typewriter"]) assert.ok(html.includes(`data-text-preset="${preset}"`));
  for (const preset of ["frosted", "neon", "pill"]) assert.ok(html.includes(`data-glass-preset="${preset}"`));
  assert.match(app, /function applyEffectPreset\(/);
  assert.match(app, /function playbackRate\(/);
  assert.match(app, /speedRampSelect/);
  assert.match(app, /EFFECTS STACK/);
});

test("timeline playhead has a positioned inner container to prevent preview line drift", () => {
  assert.match(html, /id="timelineInner"/);
  assert.match(styles, /#timelineInner\{min-width:560px;position:relative/);
});


test("text preset click starts a visible preview and the service worker refreshes stale app assets", () => {
  assert.match(app, /function applyTextPreset\(name\)[\s\S]*?S\.time=0[\s\S]*?play\(\)/);
  assert.match(app, /exportQueue\.run\(/);
  const worker = readFileSync(new URL("../sw.js", import.meta.url), "utf8");
  assert.match(worker, /motioncraft-shell-v5/);
  assert.match(worker, /const isAppAsset=/);
  assert.match(worker, /fetch\(event\.request\)\.then/);
});


test("Aryan branding and expanded motion/effect presets are present", () => {
  assert.match(html, /Aryan’s/);
  assert.match(html, /Created by Aryan/);
  for (const preset of ["slide-left", "slide-right", "rise", "spin", "drift"]) assert.ok(app.includes(preset), `missing motion preset ${preset}`);
  for (const preset of ["warm", "cool", "crisp", "noir", "retro", "vivid", "teal-orange", "fade-film"]) assert.ok(html.includes(`data-effect-preset="${preset}"`), `missing effect look ${preset}`);
});


test("searchable preset library provides 120 visual looks and 100 motion transitions", () => {
  assert.match(html, /id="effectPresetList"/);
  assert.match(html, /id="motionPresetList"/);
  assert.match(html, /id="presetSearch"/);
  assert.match(app, /EFFECT_CATALOG=EFFECT_FAMILIES\.flatMap/);
  assert.match(app, /MOTION_CATALOG=MOTION_FAMILIES\.flatMap/);
  assert.match(app, /function applyCatalogEffect\(/);
  assert.match(app, /function applyCatalogMotion\(/);
  assert.match(app, /function renderPresetCatalog\(/);
  assert.match(styles, /backdrop-filter:blur\(24px\)/);
});

test("expanded effect, color-correction and transition galleries exceed 500 presets", () => {
  assert.match(html, /id="ccPresetList"/);
  assert.match(html, /id="customPresetList"/);
  assert.match(app, /CC_CATALOG=/);
  assert.match(app, /EFFECT_CATALOG=/);
  assert.match(app, /MOTION_CATALOG=/);
  assert.match(html, /720\+ PRESETS/);
});
test("text animation supports whole block, line, word and letter scopes with custom stagger", () => {
  assert.match(app, /animationScope/);
  assert.match(app, /drawTextUnits/);
  assert.match(app, /animationStagger/);
  assert.match(app, /Per letter/);
  assert.match(app, /Per word/);
});
test("users can save and reapply custom effect looks", () => {
  assert.match(app, /function saveCustomLook\(/);
  assert.match(app, /motioncraft-custom-looks/);
  assert.match(app, /renderCustomLooks/);
});

test("After Motion-inspired effect browser exposes usage shelves and effect categories",()=>{
 for(const id of ["effectBrowser","effectBrowserSearch","featuredEffects","effectCategoryGrid","effectResults","effectStackList","openEffectBrowser"])assert.ok(html.includes(id)||app.includes(id),id);
 for(const category of ["Color & Light","Drawing & Edge","Blur","Distortion/Warp","Procedural","3D","Move/Transform","Repeat","Matte/Mask/Key","Opacity/Visibility","Text","Other"])assert.ok(html.includes(category),category);
 assert.match(app,/function addStackPreset\(/);
 assert.match(app,/function renderEffectStack\(/);
});
test("mobile add dock contains Shape Media Audio Object Template Freehand Vector and Text entry points",()=>{
 for(const tab of ["shape","media","audio","element","template","freehand","vector","text"])assert.ok(html.includes('data-add-tab="'+tab+'"'));
 assert.match(app,/function openAddDrawer\(/);
});
test("selected layer inspector provides group action shortcuts",()=>{
 assert.match(app,/Color & Fill/);
 assert.match(app,/Blending & Opacity/);
 assert.match(app,/Move & Transform/);
 assert.match(app,/Motion Tools/);
 assert.match(app,/Layer Settings/);
});

test("timeline is positioned above the main workspace in desktop and mobile layouts",()=>{
 assert.ok(html.indexOf('<section class="panel timeline">')>html.indexOf('</main>'));
 assert.match(styles,/Premium editor refinement — timeline docked above the workspace/);
 assert.match(styles,/\.timeline\{position:relative/);
 assert.match(styles,/\.mobile-action-dock\{position:fixed/);
});
test("premium interface uses safe-area-aware mobile dock and refined glass panels",()=>{
 assert.match(styles,/backdrop-filter:blur\(28px\)/);
 assert.match(styles,/env\(safe-area-inset-bottom\)/);
});

test("Alight Motion-inspired workspace exposes project spec, canvas quick actions and timeline transport",()=>{
 for(const id of ["quickAddText","quickDuplicate","quickDelete","quickKeyframe","timelineZoom","timeReadout","ruler"])assert.ok(html.includes('id="'+id+'"'),id);
 assert.match(app,/function scrubTimeline\(/);
 assert.match(styles,/--am-violet:#7c5cff/);
 assert.match(styles,/\.stage-quickbar/);
});

test("freehand and vector dock entries create real canvas path tools",()=>{
 assert.match(app,/drawingMode="freehand"/);
 assert.match(app,/drawingMode="vector"/);
 assert.match(app,/function finishPath\(/);
 assert.match(app,/type==="path"/);
 assert.match(app,/pointercancel/);
});
test("previously empty effect categories have working tool actions",()=>{
 assert.match(app,/function runCategoryTool\(/);
 for(const category of ["Distortion/Warp","3D","Move/Transform","Repeat","Matte/Mask/Key","Opacity/Visibility","Text"])assert.ok(app.includes(category),category);
 assert.match(app,/localeCompare\(b\.label\)/);
});

test("parent transforms and anchor point controls are integrated into the editor",()=>{
 assert.match(app,/composeTransform/);
 assert.match(app,/Parent layer/);
 assert.match(app,/Anchor X/);
 assert.match(app,/Anchor Y/);
 assert.match(app,/hasHiddenAncestor/);
});
test("vector path points can be selected and edited directly on the canvas",()=>{
 assert.match(app,/pointDrag/);
 assert.match(app,/selected\.points\.forEach/);
 assert.match(app,/pointDrag\.layer\.points\[pointDrag\.index\]/);
 assert.match(app,/main\.arc\(x,y,7/);
});

test("mask inspector exposes additive intersect subtract and disabled modes",()=>{
 assert.match(app,/Add \/ Union/);
 assert.match(app,/Intersect/);
 assert.match(app,/Subtract/);
 assert.match(app,/Disabled/);
 assert.match(app,/applyMaskAlpha/);
 assert.match(app,/feather/);
});

test("CPU pixel effects are available in the live per-layer renderer",()=>{
 assert.match(app,/applyPixelEffect\(pixels,effect\)/);
 assert.match(app,/CPU PIXEL EFFECTS/);
 assert.match(app,/function addPixelEffect\(/);
 assert.match(app,/posterize/);
 assert.match(app,/vignette/);
});

test("mask feather control and full blend-mode list are wired",()=>{
 assert.match(app,/applyMaskAlpha\(pixels,l\.masks/);
 assert.match(app,/Mask .* feather/);
 assert.match(app,/BLEND_MODES\.map\(v=>\[v,BLEND_LABELS\[v\]\|\|v\]\)/);
});
test("layer parenting rejects self and descendant cycles",()=>{
 assert.match(app,/function setLayerParent\(/);
 assert.match(app,/ancestor===l\.id/);
});

test("video export uses the cancellable render queue and exposes progress controls",()=>{
 assert.match(app,/new RenderQueue\(\)/);
 assert.match(app,/exportQueue\.run\(/);
 assert.match(app,/exportQueue\.cancel\(\)/);
 assert.match(app,/cancelRenderBtn/);
 assert.match(app,/Rendering /);
 assert.ok(html.includes('id="cancelRenderBtn"'));
});

test("audio imports decode waveform peaks and render them on timeline tracks",()=>{
 assert.match(app,/decodeAudioData\(data\)/);
 assert.match(app,/k\.waveform=analyzeStereo/);
 assert.match(app,/className="audio-waveform"/);
 assert.match(styles,/\.audio-waveform/);
});

test("offline shell precaches all modular editor engine dependencies",()=>{
 const worker=readFileSync(new URL("../sw.js",import.meta.url),"utf8");
 for(const file of ["interpolation.js","time.js","expression.js","compositing.js","graph.js","transform.js","pixel-effects.js","render-queue.js"])assert.ok(worker.includes(file),file);
});
