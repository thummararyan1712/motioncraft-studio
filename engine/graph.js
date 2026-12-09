/** Cubic Bezier graph math and keyframe tangent utilities. */
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function cubicBezier(t,p0,p1,p2,p3){const u=1-t;return u*u*u*p0+3*u*u*t*p1+3*u*t*t*p2+t*t*t*p3;}
export function evaluateBezierProgress(x,x1=.33,x2=.67){x=clamp(x,0,1);let lo=0,hi=1,t=x;for(let i=0;i<24;i++){t=(lo+hi)/2;const px=cubicBezier(t,0,clamp(x1,0,1),clamp(x2,0,1),1);if(px<x)lo=t;else hi=t;}return cubicBezier(t,0,0,1,1);}
export function createGraphSamples(keyA,keyB,steps=80){const n=Math.max(2,Math.floor(steps));return Array.from({length:n+1},(_,i)=>{const p=i/n;const x=keyA.t+(keyB.t-keyA.t)*p;const y=evaluateBezierProgress(p,keyA.outInfluence??.33,1-(keyB.inInfluence??.33));return {x,y};});}
export function setKeyframeEase(key,mode="ease-in-out"){return {...key,interpolation:mode,ease:mode,outInfluence:key.outInfluence??.33,inInfluence:key.inInfluence??.33};}
export function reverseKeyframes(keys){if(!keys.length)return [];const end=Math.max(...keys.map(k=>k.t));return [...keys].map(k=>({...k,t:end-k.t})).sort((a,b)=>a.t-b.t);}
