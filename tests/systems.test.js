import test from "node:test";import assert from "node:assert/strict";
import {evaluateExpression} from "../engine/expression.js";
import {evaluateBezierProgress,reverseKeyframes,setKeyframeEase} from "../engine/graph.js";
import {normalizeBlendMode,maskContainsPoint,normalizeMasks,applyMaskAlpha} from "../engine/compositing.js";
import {composeTransform,project3D} from "../engine/transform.js";
import {applyPixelEffect} from "../engine/pixel-effects.js";
import {RenderQueue} from "../engine/render-queue.js";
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
 const feather=make();applyMaskAlpha(feather,[{type:"rect",x:0,y:0,width:3,height:1,mode:"add",feather:1}]);assert.ok(feather.data[3]<255);
});
