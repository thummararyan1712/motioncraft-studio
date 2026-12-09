import test from "node:test";import assert from "node:assert/strict";
import {evaluateExpression} from "../engine/expression.js";
import {evaluateBezierProgress,reverseKeyframes,setKeyframeEase} from "../engine/graph.js";
import {normalizeBlendMode,maskContainsPoint,normalizeMasks,applyMaskAlpha} from "../engine/compositing.js";
import {composeTransform,project3D} from "../engine/transform.js";
import {applyPixelEffect} from "../engine/pixel-effects.js";
import {RenderQueue} from "../engine/render-queue.js";
import {normalizeTangent,setOutgoingTangent,evaluateHermiteSegment} from "../engine/graph.js";
import {mat4Identity,mat4Multiply,perspective,createCubeGeometry} from "../engine/scene3d.js";
import {analyzeStereo,normalizeAudioClip} from "../engine/audio-engine.js";
import {createGroup,createComposition,flattenComposition,validateCompositionGraph} from "../engine/composition.js";
import {RecoveryStore} from "../engine/recovery.js";
test("expression evaluator supports safe math, context and vectors",()=>{assert.equal(evaluateExpression("sin(pi/2)+time",{time:2}),3);assert.deepEqual(evaluateExpression("[value, value*2]",{value:4}),[4,8]);assert.equal(evaluateExpression("wiggle(0, 0, 1, .5, time)",{time:1}),0);});
test("expression evaluator rejects code execution and unknown functions",()=>{assert.throws(()=>evaluateExpression("window.alert(1)"));assert.throws(()=>evaluateExpression("fetch(1)"));});
test("graph utilities evaluate easing and reverse keyframes",()=>{assert.ok(evaluateBezierProgress(.5)>.45&&evaluateBezierProgress(.5)<.55);assert.deepEqual(reverseKeyframes([{t:0,x:1},{t:2,x:3}]).map(k=>k.t),[0,2]);assert.equal(setKeyframeEase({t:0},"hold").ease,"hold");});
test("compositing normalizes blend modes and evaluates masks",()=>{assert.equal(normalizeBlendMode("multiply"),"multiply");assert.equal(normalizeBlendMode("not-real"),"source-over");assert.equal(maskContainsPoint(5,5,normalizeMasks([{x:0,y:0,width:10,height:10} ])),true);assert.equal(maskContainsPoint(50,50,[{x:0,y:0,width:10,height:10}]),false);});
test("hierarchical transform and perspective projection return finite coordinates",()=>{assert.equal(composeTransform({x:10,y:5},{x:2,y:3}).x,12);assert.equal(project3D({x:0,y:0,z:0}).visible,true);});
test("pixel effect pipeline modifies pixels deterministically",()=>{const data={width:1,height:1,data:new Uint8ClampedArray([64,64,64,255])};applyPixelEffect(data,{type:"exposure",amount:1});assert.equal(data.data[0],128);});
test("render queue processes frames and reports completion",async()=>{const q=new RenderQueue();q.add({frames:3});let count=0;await q.run(async()=>{count++;});assert.equal(count,3);assert.equal(q.items[0].status,"completed");});

test("feathered alpha masks apply add, subtract, intersect and opacity",()=>{
 const make=()=>({width:3,height:1,data:new Uint8ClampedArray([255,255,255,255,255,255,255,255,255,255,255,255])});
 const add=make();applyMaskAlpha(add,[{type:"rect",x:0,y:0,width:2,height:1,mode:"add"}]);assert.equal(add.data[3],255);assert.equal(add.data[11],0);
 const subtract=make();applyMaskAlpha(subtract,[{type:"rect",x:1,y:0,width:1,height:1,mode:"subtract"}]);assert.equal(subtract.data[3],255);assert.equal(subtract.data[7],0);
 const intersect=make();applyMaskAlpha(intersect,[{type:"rect",x:0,y:0,width:2,height:1,mode:"add"},{type:"rect",x:1,y:0,width:2,height:1,mode:"intersect"}]);assert.equal(intersect.data[3],0);assert.equal(intersect.data[7],255);
 const opacity=make();applyMaskAlpha(opacity,[{type:"rect",x:0,y:0,width:1,height:1,mode:"add",opacity:.5}]);assert.equal(opacity.data[3],128);
 const feather=make();applyMaskAlpha(feather,[{type:"rect",x:0,y:0,width:3,height:1,mode:"add",feather:2}]);assert.ok(feather.data[3]<255);
});

test("graph tangents normalize, persist and drive Hermite interpolation",()=>{const a=setOutgoingTangent({t:0,value:0},{dt:.5,dv:1},1,2),b={t:1,value:2,inTangent:{dt:.5,dv:1}};assert.equal(a.outTangent.dt,.5);assert.ok(evaluateHermiteSegment(a,b,.5)>0);assert.equal(normalizeTangent({dt:-1},1,1).dt,0);});
test("WebGL scene math builds cube geometry and finite perspective matrices",()=>{const cube=createCubeGeometry(),p=perspective(Math.PI/3,16/9);assert.equal(cube.positions.length,108);assert.equal(cube.normals.length,108);assert.equal(mat4Multiply(mat4Identity(),p).length,16);assert.ok([...p].every(Number.isFinite));});
test("stereo waveform analysis preserves independent left and right peaks",()=>{const channels=[new Float32Array([.1,-.8,.2]),new Float32Array([.6,.2,-.4])],buffer={numberOfChannels:2,length:3,getChannelData:i=>channels[i]};const bars=analyzeStereo(buffer,1);assert.ok(Math.abs(bars[0].left-.8)<1e-6);assert.ok(Math.abs(bars[0].right-.6)<1e-6);});
test("audio clip normalization clamps pan, trim and fades",()=>{const c=normalizeAudioClip({duration:8,trimStart:2,trimEnd:7,volume:4,pan:-3,fadeIn:9});assert.equal(c.volume,2);assert.equal(c.pan,-1);assert.equal(c.trimStart,2);assert.equal(c.fadeIn,5);});
test("groups and nested compositions flatten and reject cycles",()=>{const g=createGroup("A",["layer-a"]);assert.deepEqual(g.children,["layer-a"]);const child=createComposition("child",[{id:"layer-b",type:"text"}]);const root=createComposition("root",[{id:"pre",type:"composition",compositionId:child.id}]);assert.equal(flattenComposition(root,new Map([[child.id,child]])).length,1);assert.throws(()=>validateCompositionGraph([{...root,layers:[{type:"composition",compositionId:root.id}]}]),/cycle/);});
test("recovery snapshots save and restore with storage fallback",async()=>{const values=new Map(),storage={setItem:(k,v)=>values.set(k,v),getItem:k=>values.get(k)||null,removeItem:k=>values.delete(k)};const store=new RecoveryStore({indexedDB:null,storage});await store.save({name:"autosave",layers:[]});assert.equal((await store.load()).name,"autosave");await store.clear();assert.equal(await store.load(),null);});
