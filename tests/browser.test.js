import test from "node:test";
import assert from "node:assert/strict";
import {createServer} from "node:http";
import {readFile} from "node:fs/promises";
import {extname,join,normalize} from "node:path";
const playwright=await import("playwright").catch(()=>null);
test("browser editor smoke: layers, 3D panel, groups and composition assets", {skip:!playwright}, async()=>{
 const root=process.cwd(),mime={".html":"text/html",".js":"text/javascript",".css":"text/css",".json":"application/json",".svg":"image/svg+xml",".webmanifest":"application/manifest+json"};
 const server=createServer(async(req,res)=>{try{const pathname=decodeURIComponent(new URL(req.url,"http://localhost").pathname),file=normalize(join(root,pathname==="/"?"index.html":pathname));if(!file.startsWith(root))throw Error("bad path");const body=await readFile(file);res.writeHead(200,{"content-type":mime[extname(file)]||"application/octet-stream"});res.end(body);}catch{res.writeHead(404);res.end("not found");}});
 await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
 const browser=await playwright.chromium.launch({headless:true,args:["--use-gl=angle","--use-angle=swiftshader","--enable-webgl"]});
 try{const page=await browser.newPage({viewport:{width:1440,height:1000}}),errors=[];page.on("pageerror",e=>errors.push(e.message));await page.goto("http://127.0.0.1:"+server.address().port,{waitUntil:"networkidle"});await page.locator("#addText").click();await page.locator("#addRect").click();assert.equal(await page.locator(".layer").count(),2);await page.locator(".advanced-panel").filter({hasText:"GROUPS & NESTED COMPOSITIONS"}).locator("summary").click();await page.locator("#createGroupBtn").click();assert.equal(await page.locator("#groupTarget option").count(),2);await page.locator("#createCompositionBtn").click();await page.locator(".advanced-panel").filter({hasText:"3D SCENE"}).locator("summary").click();await page.locator("#add3dCube").click();assert.equal(await page.locator("#scene3dStatus").innerText().then(x=>x.includes("1 mesh")||x.includes("unavailable")),true);assert.deepEqual(errors,[]);}finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
});
