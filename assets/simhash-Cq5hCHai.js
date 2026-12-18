import{s as e}from"./index-DUOlk8yc.js";import{i as t,n,r,t as i}from"./archetypes-CTWU_fQX.js";function a(e){let t=i[e%i.length],n=i[Math.floor(e/i.length)%i.length],a=e%3==0?[{tick:90,call:`overdrive`},{tick:600,call:`ability`},{tick:300,call:`focus`,part:60}]:void 0;return r({seed:424242+e*7919,arena:0,a:t,b:n,logA:a})}function o(e,r,i=0x811c9dc5){for(let o=e;o<r;o++){let e=a(o);for(;!e.result;)t(e),e.tick%30==0&&(i=Math.imul(i^n(e),16777619)>>>0);i=Math.imul(i^e.result.tick,16777619)>>>0}return i>>>0}function s(){let t=+(new URLSearchParams(location.search).get(`n`)??1e3),n=e(!1);n.style.cssText+=`;background:#13122a;color:#e8e4d8;font:16px/1.5 monospace;padding:24px;white-space:pre-wrap`,n.textContent=`sim2 determinism: ${t} fights
running…`;let r=0,i=0x811c9dc5,a=Date.now(),s=()=>{let e=Math.min(t,r+50);i=o(r,e,i),r=e,n.textContent=`sim2 determinism: ${t} fights
${r} / ${t} done (${((Date.now()-a)/1e3).toFixed(0)} s)`,r<t?setTimeout(s,0):n.textContent=`sim2 determinism: ${t} fights

hash ${(i>>>0).toString(16).padStart(8,`0`)}

${((Date.now()-a)/1e3).toFixed(1)} s
${navigator.userAgent}`};setTimeout(s,50)}export{s as simHash};