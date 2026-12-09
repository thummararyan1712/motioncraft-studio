/** Cubic Bezier graph math, editable temporal tangents and keyframe helpers. */
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function cubicBezier(t,p0,p1,p2,p3){const u=1-t;return u*u*u*p0+3*u*u*t*p1+3*u*t*t*p2+t*t*t*p3;}
export function evaluateBezierProgress(x,x1=.33,x2=.67){x=clamp(x,0,1);let lo=0,hi=1,t=x;for(let i=0;i<24;i++){t=(lo+hi)/2;const px=cubicBezier(t,0,clamp(x1,0,1),clamp(x2,0,1),1);if(px<x)lo=t;else hi=t;}return cubicBezier(t,0,0,1,1);}
export function createGraphSamples(keyA,keyB,steps=80){const n=Math.max(2,Math.floor(steps));return Array.from({length:n+1},(_,i)=>{const p=i/n;const x=keyA.t+(keyB.t-keyA.t)*p;const y=evaluateBezierProgress(p,keyA.outInfluence??.33,1-(keyB.inInfluence??.33));return {x,y};});}
export function setKeyframeEase(key,mode="ease-in-out"){return {...key,interpolation:mode,ease:mode,outInfluence:key.outInfluence??.33,inInfluence:key.inInfluence??.33};}
export function normalizeTangent(tangent={},duration=1,valueDelta=0){return {dt:clamp(Number(tangent.dt??duration/3),0,Math.max(.0001,duration)),dv:Number.isFinite(Number(tangent.dv))?Number(tangent.dv):valueDelta/3,mode:["auto","linear","free","broken"].includes(tangent.mode)?tangent.mode:"free"};}
export function setOutgoingTangent(key,tangent,duration=1,valueDelta=0){return {...key,outTangent:normalizeTangent(tangent,duration,valueDelta)};}
export function setIncomingTangent(key,tangent,duration=1,valueDelta=0){return {...key,inTangent:normalizeTangent(tangent,duration,valueDelta)};}
export function evaluateHermiteSegment(a,b,t){const span=Math.max(.000001,b.t-a.t),u=clamp((t-a.t)/span,0,1),v0=Number(a.value??a.y??0),v1=Number(b.value??b.y??0),out=normalizeTangent(a.outTangent,span,v1-v0),inc=normalizeTangent(b.inTangent,span,v1-v0),m0=out.dv/Math.max(.000001,out.dt),m1=inc.dv/Math.max(.000001,inc.dt),u2=u*u,u3=u2*u;return (2*u3-3*u2+1)*v0+(u3-2*u2+u)*span*m0+(-2*u3+3*u2)*v1+(u3-u2)*span*m1;}
export function reverseKeyframes(keys){if(!keys.length)return [];const end=Math.max(...keys.map(k=>k.t));return [...keys].map(k=>({...k,t:end-k.t,inTangent:k.outTangent,outTangent:k.inTangent})).sort((a,b)=>a.t-b.t);}
