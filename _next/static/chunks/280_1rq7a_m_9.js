(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,15706,78669,36316,3981,e=>{"use strict";let t,a,r,o,i,n;var l=e.i(81323),s=e.i(34562);let u=["TopLeft","TopRight","BottomRight","BottomLeft"],h=e=>"number"==typeof e?e>0:e.some(e=>e.x>0&&e.y>0),d=e=>!!e&&"transparent"!==e&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function f(e,t){let a=[],r=0,o=0;for(let i=0;i<e.length;i++){let n=e[i];"("===n?r++:")"===n?r--:n===t&&0===r&&(a.push(e.slice(o,i)),o=i+1)}return a.push(e.slice(o)),a.map(e=>e.trim()).filter(Boolean)}let c=(e,t)=>e.endsWith("%")?t*parseFloat(e)/100:parseFloat(e)||0;function m(e,t){if(!e)return t/2;let a=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(e);return a?t*Number(a[1])/100+("-"===a[2]?-1:1)*Number(a[3]):/^-?[\d.]/.test(e)?c(e,t):"left"===e||"top"===e?0:"right"===e||"bottom"===e?t:t/2}function p(e,t,a){let[r,o,i,n]=f(e," ");return n?["right"===r?t-m(o,t):m(o,t),"bottom"===i?a-m(n,a):m(n,a)]:(("top"===r||"bottom"===r||"left"===o||"right"===o)&&([r,o]=[o,r]),[m(r,t),m(o,a)])}let g=new WeakMap;function x(e,t=""){let a=g.get(e);if(a&&a.key===t)return a.ok;let r=!1;try{let t=document.createElement("canvas");t.width=t.height=1;let a=t.getContext("2d",{willReadFrequently:!0});a&&(a.drawImage(e,0,0,1,1),a.getImageData(0,0,1,1),r=!0)}catch{}return g.set(e,{key:t,ok:r}),r}let w=new WeakMap;function b(e,t){if(e.complete)return e.naturalWidth>0;if(!t)return!1;let a=w.get(e);if(!a){let t=a=new Set;w.set(e,t),e.addEventListener("load",()=>{w.delete(e),t.forEach(e=>e())},{once:!0})}return a.add(t),!1}let v=new Map;function y(e){let t=v.get(e);return t||(v.size>200&&v.clear(),t=new Image,(e=>{try{let t=new URL(e,location.href);return"data:"===t.protocol||"blob:"===t.protocol||t.origin===location.origin}catch{return!1}})(e)||(t.crossOrigin="anonymous"),t.decoding="async",t.src=e,v.set(e,t)),t}function M(e,t,a,r,o,i,n){let l=n.objectFit,s=o.w,u=o.h;if("fill"!==l){let e=Math.min(o.w/a,o.h/r),t="cover"===l?Math.max(o.w/a,o.h/r):"none"===l?1:"scale-down"===l?Math.min(1,e):e;s=a*t,u=r*t}let[d,f]=p(n.objectPosition,o.w-s,o.h-u),c=h(i)||s>o.w+.5||u>o.h+.5;c&&(e.save(),e.beginPath(),e.roundRect(o.x,o.y,o.w,o.h,i),e.clip()),e.drawImage(t,o.x+d,o.y+f,s,u),c&&e.restore()}let S=new WeakMap,T=!1;function R(e,t){let a=[];for(let r of e){let e=f(r," "),o=[];for(;e.length&&/^-?[\d.]+(%|px)$/.test(e[e.length-1]);)o.unshift(e.pop());if(!e.length)continue;let i=e.join(" ").replace(/currentcolor/gi,t);for(let e of(o.length||a.push({color:i,at:null,px:!1}),o))a.push({color:i,at:parseFloat(e),px:e.endsWith("px")})}return a.length>1?a:null}function E(e,t){let a=/^url\((['"]?)(.*)\1\)$/.exec(e);if(a)return{kind:"url",src:a[2]};let r=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(e);if(!r)return null;let o=!!r[1],i=f(r[3],","),n=i[0]??"",l=n.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),s=""===l&&""!==n;if("linear"===r[2]){let e=Math.PI,a="",r=s;if(/^to\s/.test(l)){let t=/top/.test(l)?"t":/bottom/.test(l)?"b":"",o=/left/.test(l)?"l":/right/.test(l)?"r":"";t&&o?a=t+o:e=({t:0,r:Math.PI/2,b:Math.PI,l:1.5*Math.PI})[t||o]??Math.PI,r=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(l)){let t=parseFloat(l);e=l.endsWith("turn")?t*Math.PI*2:l.endsWith("grad")?t*Math.PI/200:l.endsWith("rad")?t:t*Math.PI/180,r=!0}let n=R(r?i.slice(1):i,t);return n&&{kind:"linear",repeating:o,stops:n,angle:e,corner:a}}let u=s||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(l),[h="",d="center"]=u?l.split(/\s*\bat\s+/):[],c=h.match(/-?[\d.]+(px|%)/g)??[],m=R(u?i.slice(1):i,t);return m&&{kind:"radial",repeating:o,stops:m,circle:/circle/.test(h)||1===c.length,extent:/(closest|farthest)-(side|corner)/.exec(h)?.[0]??"farthest-corner",size:c,at:d}}let k=new Map;function A(e){let t=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e);if(t)return`rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;let a=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(e);return a?`${a[1]} / 0)`:e}function C(e,t,a,r=1){let o=e.map(e=>null===e.at?null:e.px?e.at/Math.max(t,1e-6):e.at/100);null===o[0]&&(o[0]=0),null===o[o.length-1]&&(o[o.length-1]=1);for(let e=1;e<o.length;e++){if(null===o[e]){let t=e;for(;null===o[t];)t++;let a=o[e-1],r=Math.max(o[t],a);for(let i=e;i<t;i++)o[i]=a+(r-a)*(i-e+1)/(t-e+1)}o[e]=Math.max(o[e],o[e-1])}let i=[];e.forEach((t,a)=>{let r=o[a],n=e[a-1],l=e[a+1],s=!d(t.color),u=s&&!!n&&d(n.color),h=s&&!!l&&d(l.color);u&&i.push([r,A(n.color)]),h&&i.push([r,A(l.color)]),u||h||i.push([r,t.color])});let n=i[0][0],l=i[i.length-1][0],s=l-n;if(a&&s>1e-4){let e=Math.floor(-n/s),t=Math.ceil((r-n)/s)-e;if(t>200)return null;let a=i;i=[];for(let r=e;r<e+t;r++)for(let[e,t]of a)i.push([e+r*s,t]);n+=e*s,l=n+t*s}let u=Math.max(l-n,.02/Math.max(t,1e-6));return{from:n,to:n+u,stops:i.map(([e,t])=>[Math.min(1,Math.max(0,(e-n)/u)),t])}}function F(e,t,a,r){if("linear"===t.kind){let o=t.angle;if(t.corner){let e=Math.atan2(r,a);o=({tr:e,br:Math.PI-e,bl:Math.PI+e,tl:-e})[t.corner]??e}let i=Math.sin(o),n=Math.cos(o),l=Math.abs(a*i)+Math.abs(r*n),s=C(t.stops,l,t.repeating);if(!s)return;let u=e=>a/2+i*l*(e-.5),h=e=>r/2-n*l*(e-.5),d=e.createLinearGradient(u(s.from),h(s.from),u(s.to),h(s.to));for(let[e,t]of s.stops)d.addColorStop(e,t);e.fillStyle=d,e.fillRect(0,0,a,r);return}let[o,i]=p(t.at,a,r),n=[Math.abs(o),Math.abs(a-o)],l=[Math.abs(i),Math.abs(r-i)],s=t.extent.startsWith("closest")?Math.min:Math.max,u=s(...n),h=s(...l);if(t.size.length?(u=c(t.size[0],a),h=t.size[1]?c(t.size[1],r):u):t.circle?u=h=t.extent.endsWith("corner")?Math.hypot(u,h):s(u,h):t.extent.endsWith("corner")&&(u*=Math.SQRT2,h*=Math.SQRT2),u<.01||h<.01)return;let d=C(t.stops,u,t.repeating,Math.hypot(Math.max(...n)/u,Math.max(...l)/h));if(!d)return;let f=Math.max(0,u*d.from),m=e.createRadialGradient(0,0,f,0,0,Math.max(u*d.to,f+.001));for(let[e,t]of d.stops)m.addColorStop(e,t);e.save(),e.translate(o,i),e.scale(1,h/u),e.fillStyle=m,e.fillRect(-o,-i*u/h,a,r*u/h),e.restore()}let B=[],P=0,L=["Top","Right","Bottom","Left"],D=(e,t)=>[2*e[0]-t[0],2*e[1]-t[1]],z=e=>e.width<=0||e.height<=0||e.width<=1&&e.height<=1;function U(e,r,o){let{origin:i,region:n,pinnedIn:l,skip:s,onStale:m,cacheKey:g=document.documentElement.className,found:w}=o,v=i.left,R=i.top,A=[],C=e=>!n||e.right>n.left&&e.left<n.right&&e.bottom>n.top&&e.top<n.bottom,U=function(e){let t;if(a?.of===e)return a.is;try{t=Intl.getCanonicalLocales(e)[0]}catch{}return a={of:e,is:t},t}(document.documentElement.lang),I=document.createRange(),_=(t,a,o=!1,i=getComputedStyle(t),n)=>{if(s?.(t))return;let l=i.display;if("none"===l||"hidden"===i.visibility)return;let u=a*Number(i.opacity);if(u<.01)return;let h=o||t===r?"":i.position;if("fixed"===h||"sticky"===h){A.push({element:t,opacity:a}),w?.pinned.push(t);return}let d=()=>{let a=/flex|grid/.test(l),r=[];if("hidden"===i.contentVisibility)return;let o=t instanceof HTMLDetailsElement&&!t.open?t.querySelector(":scope > summary"):void 0;for(let e of t.childNodes){let t;if(void 0!==o&&e!==o)continue;if(!(e instanceof Element)){r.push({node:e,childStyle:null,layer:1,z:0});continue}let i=getComputedStyle(e),n=i.position;if("fixed"!==n&&"sticky"!==n&&"contents"!==i.display&&(z(t=e.getBoundingClientRect())||!C(t)))continue;let[l,s]=function(e,t){let a="static"!==e.position,r=(a||t)&&"auto"!==e.zIndex&&parseInt(e.zIndex,10)||0;return r?[r<0?0:3,r]:[a||"1"!==e.opacity||"none"!==e.transform||"none"!==e.filter||"isolate"===e.isolation||"none"!==(e.backdropFilter||"none")?2:1,0]}(i,a);r.push({node:e,childStyle:i,layer:l,z:s,rect:t})}for(let{node:t,childStyle:a,rect:o}of(r.sort((e,t)=>e.layer-t.layer||e.z-t.z),r))a?_(t,u,!1,a,o):t.nodeType===Node.TEXT_NODE&&(e.globalAlpha=u,function(e,t,a,r,o,i,n,l){let s=t.textContent??"",u=s.replace(/\s+/g," ").trim();if(!u)return;l.selectNodeContents(t);let h=[...l.getClientRects()].filter(e=>e.width>.5);if(!h.some(n))return;let d=a.textTransform;"uppercase"===d?u=u.toLocaleUpperCase(i):"lowercase"===d?u=u.toLocaleLowerCase(i):"capitalize"===d&&(u=u.replace(/(^|\s)(\S)/g,(e,t,a)=>t+a.toUpperCase()));let f="rtl"===a.direction;e.font=`${a.fontStyle} ${a.fontWeight} ${a.fontSize} ${a.fontFamily}`,"letterSpacing"in e&&(e.letterSpacing="normal"===a.letterSpacing?"0px":a.letterSpacing),e.direction=f?"rtl":"ltr",e.textAlign="left",e.fillStyle=a.color,e.textBaseline="alphabetic";let c=e.measureText("Hgİş"),m=c.fontBoundingBoxAscent,p=c.fontBoundingBoxDescent,g=e.measureText(" ").width,x=u.split(" "),w=0;h.forEach((t,a)=>{let i="";if(a===h.length-1)i=x.slice(w).join(" ");else for(;w<x.length;){let a=i?`${i} ${x[w]}`:x[w];if(i&&e.measureText(a).width>t.width+1)break;i=a,w++}if(!i||!n(t))return;let l=0===a&&!f&&/^\s/.test(s)&&t.width-e.measureText(i).width>.5*g?g:0,u=t.top-o+(t.height-(m+p))/2+m;e.fillText(i,t.left-r+l,u)})}(e,t,i,v,R,U,C,I))};if("contents"===l)return void d();let c=n??t.getBoundingClientRect();if(z(c)||!C(c))return;if(w){if(o)w.touched=!0;else if(!w.loose){let e=t.style;w.loose="none"!==i.animationName||"none"!==i.backgroundImage&&i.backgroundAttachment.includes("fixed")||!!e&&!!(e.transform||e.translate||e.rotate||e.scale)}}let m={x:c.left-v,y:c.top-R,w:c.width,h:c.height},p=function(e,t){if(!e||"none"===e)return null;let a=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(e);if(a){let e=new Path2D;return e.addPath(new Path2D(a[1]),new DOMMatrix().translate(t.x,t.y)),e}let r=/^inset\((.*)\)$/s.exec(e);if(!r)return null;let[o,i=""]=r[1].split(/\s+round\s+/),n=(e,t)=>e.endsWith("%")?parseFloat(e)/100*t:parseFloat(e)||0,l=o.trim().split(/\s+/),s=n(l[0],t.h),u=n(l[1]??l[0],t.w),h=n(l[2]??l[0],t.h),d=n(l[3]??l[1]??l[0],t.w),f=Math.max(0,t.w-d-u),c=Math.max(0,t.h-s-h),m=new Path2D;return m.roundRect(t.x+d,t.y+s,f,c,Math.min(i?n(i.trim().split(/\s+/)[0],Math.min(f,c)):0,f/2,c/2)),m}(i.clipPath,m);p&&(e.save(),e.clip(p));try{let a=function(e,t){let a=e.maskImage||e.webkitMaskImage;if(!a||"none"===a||!a.includes("gradient(")||1!==f(a,",").length)return null;let r=e.maskSize||"auto",o=e.maskPosition||"0% 0%";if("auto"!==r&&"auto auto"!==r||!/^(0%|0px) (0%|0px)$/.test(o))return null;let i=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(a)?t.w:t.h,n=a.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(e,t,a,r)=>`${i*Number(t)/100+("-"===a?-1:1)*Number(r)}px`);if(n.includes("calc("))return null;let l=E(n,e.color);return l&&"url"!==l.kind?l:null}(i,m);a?function(e,t,a,r){let o=e.getTransform(),i=Math.max(0,Math.floor(t.x*o.a+o.e)),n=Math.max(0,Math.floor(t.y*o.d+o.f)),l=Math.min(e.canvas.width,Math.ceil((t.x+t.w)*o.a+o.e))-i,s=Math.min(e.canvas.height,Math.ceil((t.y+t.h)*o.d+o.f))-n;if(l<1||s<1)return;let u=B[P]??=[document.createElement("canvas"),document.createElement("canvas")],[h,d]=u.map(e=>(e.width=l,e.height=s,e.getContext("2d")));if(!h||!d)return r();h.drawImage(e.canvas,i,n,l,s,0,0,l,s),e.save(),e.beginPath(),e.rect(t.x,t.y,t.w,t.h),e.clip(),P++;try{r()}finally{P--,e.restore()}d.drawImage(e.canvas,i,n,l,s,0,0,l,s);try{for(let[e,r]of[[h,"destination-out"],[d,"destination-in"]])e.globalCompositeOperation=r,e.setTransform(o.a,0,0,o.d,o.e-i+t.x*o.a,o.f-n+t.y*o.d),F(e,a,t.w,t.h),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-over"}catch{return}e.save(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.filter="none",e.clearRect(i,n,l,s),e.drawImage(u[0],i,n),e.globalCompositeOperation="lighter",e.drawImage(u[1],i,n),e.restore()}(e,m,a,()=>N(t,i,c,m,u,d)):N(t,i,c,m,u,d)}finally{p&&e.restore()}},N=(a,o,i,l,s,w)=>{let A,C=()=>A??=function(e,t,a){let r=e.borderRadius;if(r&&!r.includes("%")&&!r.includes(" ")&&!r.includes("/"))return Math.min(parseFloat(r)||0,t/2,a/2);let o=e.borderTopLeftRadius;return o.includes("%")||o.includes(" ")||o!==e.borderTopRightRadius||o!==e.borderBottomRightRadius||o!==e.borderBottomLeftRadius?u.map(r=>{let[o="0",i=o]=e[`border${r}Radius`].split(" ");return{x:Math.max(0,c(o,t)),y:Math.max(0,c(i,a))}}):Math.min(parseFloat(o)||0,t/2,a/2)}(o,i.width,i.height),B=/blur\(([\d.]+)px\)/.exec(o.backdropFilter);B&&function(e,a,r,o){let i=e.getTransform(),n=i.a,l=i.d,s=Math.max(0,Math.floor(a.x*n+i.e)),u=Math.max(0,Math.floor(a.y*l+i.f)),h=Math.min(e.canvas.width,Math.ceil((a.x+a.w)*n+i.e))-s,d=Math.min(e.canvas.height,Math.ceil((a.y+a.h)*l+i.f))-u;if(h<1||d<1)return;let f=Math.ceil(o*n*3);(t??=document.createElement("canvas")).width=h+2*f,t.height=d+2*f;let c=t.getContext("2d");c&&(c.imageSmoothingEnabled=!1,c.drawImage(e.canvas,s,u,h,d,f,f,h,d),c.drawImage(t,f,f,1,d,0,f,f,d),c.drawImage(t,f+h-1,f,1,d,f+h,f,f,d),c.drawImage(t,0,f,h+2*f,1,0,0,h+2*f,f),c.drawImage(t,0,f+d-1,h+2*f,1,0,f+d,h+2*f,f),e.save(),e.beginPath(),e.roundRect(a.x,a.y,a.w,a.h,r),e.clip(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.clearRect(s,u,h,d),e.filter=`blur(${o*n}px)`,e.drawImage(t,s-f,u-f),e.restore())}(e,l,C(),Number(B[1])),e.globalAlpha=s;let P="text"!==o.backgroundClip,z=P?o.backgroundColor:"";if(P&&d(z)&&(e.beginPath(),e.roundRect(l.x,l.y,l.w,l.h,C()),e.fillStyle=z,e.fill()),P&&"none"!==o.backgroundImage){let t={...l};n&&(t.x=Math.max(l.x,n.left-v),t.y=Math.max(l.y,n.top-R),t.w=Math.min(l.x+l.w,n.right-v)-t.x,t.h=Math.min(l.y+l.h,n.bottom-R)-t.y);let a=o.backgroundAttachment.includes("fixed")?{x:-v,y:-R,w:innerWidth,h:innerHeight}:l;e.save(),e.beginPath(),e.roundRect(l.x,l.y,l.w,l.h,C()),e.clip(),function(e,t,a,r,o){let i,n,l,s=(i=t.backgroundImage,n=/currentcolor/i.test(i)?`${i}|${t.color}`:i,(l=k.get(n))||(k.size>300&&k.clear(),l=f(i,",").map(e=>E(e,t.color)),k.set(n,l)),l),u=f(t.backgroundSize,","),h=f(t.backgroundPosition,","),d=f(t.backgroundRepeat,",");for(let t=s.length-1;t>=0;t--){let i=s[t];if(!i)continue;let n=null,l=a.w,m=a.h;if("url"===i.kind){if(!b(n=y(i.src),o)||!x(n))continue;l=n.naturalWidth,m=n.naturalHeight}let g=u[t%u.length]??"auto";if("cover"===g||"contain"===g){let e=("cover"===g?Math.max:Math.min)(a.w/l,a.h/m);l*=e,m*=e}else{let[e="auto",t="auto"]=f(g," "),r=l/m;"auto"!==e&&(l=c(e,a.w)),"auto"!==t&&(m=c(t,a.h)),n&&"auto"!==e&&"auto"===t&&(m=l/r),n&&"auto"===e&&"auto"!==t&&(l=m*r)}if(!(l>=.5&&m>=.5))continue;let[w,v]=p(h[t%h.length]??"0% 0%",a.w-l,a.h-m),M=d[t%d.length]??"repeat",[S,T=S]=M.split(" "),R="repeat-y"!==M&&"no-repeat"!==S,E="repeat-x"!==M&&"no-repeat"!==T,k=a.x+w,A=a.y+v,C=R?Math.floor((r.x-k)/l):0,B=R?Math.floor((r.x+r.w-k-.01)/l):0,P=E?Math.floor((r.y-A)/m):0,L=E?Math.floor((r.y+r.h-A-.01)/m):0;if(!((B-C+1)*(L-P+1)>400))try{for(let t=P;t<=L;t++)for(let a=C;a<=B;a++)e.save(),e.translate(k+a*l,A+t*m),n?e.drawImage(n,0,0,l,m):F(e,i,l,m),e.restore()}catch{e.restore()}}}(e,o,a,t,m),e.restore()}if("0px"!==o.borderWidth){let t=L.map(e=>({width:parseFloat(o[`border${e}Width`])||0,line:o[`border${e}Style`],color:o[`border${e}Color`]})),[a,r,i,n]=t.map(e=>e.width),s=t.every(e=>e.width===a&&e.line===t[0].line&&e.color===t[0].color),u=[[l.x,l.y],[l.x+l.w,l.y],[l.x+l.w,l.y+l.h],[l.x,l.y+l.h]],f=[[l.x+n,l.y+a],[l.x+l.w-r,l.y+a],[l.x+l.w-r,l.y+l.h-i],[l.x+n,l.y+l.h-i]];t.forEach(({width:t,line:a,color:r},o)=>{if(t>0&&"none"!==a&&d(r)&&(!s||!(o>0))){if(e.save(),e.beginPath(),s){let a,r;e.roundRect(l.x+t/2,l.y+t/2,l.w-t,l.h-t,(a=C(),r=t/2,"number"==typeof a?Math.max(0,a-r):a.map(e=>({x:Math.max(0,e.x-r),y:Math.max(0,e.y-r)}))))}else{let[t,a,r,i]=[u[o],u[(o+1)%4],f[(o+1)%4],f[o]];for(let[o,n]of(h(C())&&(e.roundRect(l.x,l.y,l.w,l.h,C()),e.clip(),e.beginPath()),[D(t,i),D(a,r),D(r,a),D(i,t)]))e.lineTo(o,n);e.clip(),e.beginPath();let n=[(t[0]+i[0])/2,(t[1]+i[1])/2],s=[(a[0]+r[0])/2,(a[1]+r[1])/2];e.moveTo(...D(n,s)),e.lineTo(...D(s,n))}e.lineWidth=t,e.strokeStyle=r,e.setLineDash("dashed"===a?[4,3]:[]),e.stroke(),e.restore()}})}if(a instanceof SVGSVGElement)return void function(e,t,a,r,o,i){if(T)return;let n=`${a}|${i}|${Math.round(r.w)}x${Math.round(r.h)}`,l=S.get(t);if(!l||l.key!==n){let e=t.cloneNode(!0),o=[t,...t.querySelectorAll("*")],i=[e,...e.querySelectorAll("*")];o.forEach((e,t)=>{let a=getComputedStyle(e),r=i[t];r.removeAttribute("class"),r.style.fill=a.fill,r.style.stroke=a.stroke,r.style.animation="none"}),e.setAttribute("xmlns","http://www.w3.org/2000/svg"),e.setAttribute("width",String(r.w)),e.setAttribute("height",String(r.h)),e.style.color=a;let s=new Image;s.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(e))}`,l={key:n,image:s},S.set(t,l)}b(l.image,o)&&(x(l.image)?e.drawImage(l.image,r.x,r.y,r.w,r.h):T=!0)}(e,a,o.color,l,m,g);if(a instanceof HTMLCanvasElement){a.width&&a.height&&x(a)&&e.drawImage(a,l.x,l.y,l.w,l.h);return}if(a instanceof HTMLImageElement){let t=a.currentSrc||a.src;if(!t)return;let r=a.complete&&a.naturalWidth&&x(a,t)?a:y(t);b(r,m)&&x(r,t)&&M(e,r,r.naturalWidth,r.naturalHeight,l,C(),o);return}if(a instanceof HTMLVideoElement){a.readyState>=2&&a.videoWidth&&x(a,a.currentSrc)&&M(e,a,a.videoWidth,a.videoHeight,l,C(),o);return}let U=a!==r&&"visible"!==o.overflow&&a!==document.body&&a!==document.documentElement;U&&(e.save(),e.beginPath(),e.roundRect(l.x,l.y,l.w,l.h,C()),e.clip()),w(),U&&e.restore()};_(r,1);for(let e=0;e<A.length;e++){if(l){let t=A[e].element.getBoundingClientRect();if(!(t.right>l.left&&t.left<l.right&&t.bottom>l.top&&t.top<l.bottom))continue}_(A[e].element,A[e].opacity,!0)}e.globalAlpha=1}function I(e,t,a,r,o){U(e,t,{...o,origin:a,region:{left:a.left-r,top:a.top-r,right:a.left+a.width+r,bottom:a.top+a.height+r}})}function _(e,t,{omega:a,zeta:r},o){let i=e.x-t;if(r>.9995){let r=e.v+a*i,n=Math.exp(-a*o);e.x=t+(i+r*o)*n,e.v=(e.v-a*r*o)*n}else{let n=a*Math.sqrt(1-r*r),l=(e.v+r*a*i)/n,s=Math.exp(-r*a*o),u=Math.cos(n*o),h=Math.sin(n*o),d=(i*u+l*h)*s;e.x=t+d,e.v=s*n*(l*u-i*h)-r*a*d}let n=Math.max(1,Math.abs(t)),l=Math.abs(e.x-t)<5e-4*n&&Math.abs(e.v)<.005*n;return l&&(e.x=t,e.v=0),!l}e.s(["drawAround",0,I,"drawDom",0,U],78669);let N={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},X={...N,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},W={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},O={...N,stack:3.5,hold:.5};({...X,stack:O.stack,hold:O.hold});let $={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},q={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10};function G(e){return Math.min(Math.max(1.2*e,2),6)}let H={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},Y=new WeakSet,K=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function j(e,t,a=.55){return t>0?Math.sign(e)*t*(1-1/(Math.abs(e)*a/t+1)):0}let V=(e,t,a)=>e+(t-e)*a,J=(e,t=0,a=1)=>Math.max(t,Math.min(a,e)),Z=(e,t,a)=>{let r=J((a-e)/(t-e));return r*r*(3-2*r)},Q=(e,t,a)=>[V(e[0],t[0],a),V(e[1],t[1],a),V(e[2],t[2],a)],ee=e=>`rgb(${Math.round(255*e[0])} ${Math.round(255*e[1])} ${Math.round(255*e[2])})`,et=e=>!!e&&"transparent"!==e&&!/rgba\(.*,\s*0\)$/.test(e)&&!/\/\s*0\)$/.test(e);function ea(e){for(let t=e;t;t=t.parentElement){let e=getComputedStyle(t).backgroundColor;if(et(e))return e}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}let er=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],eo=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,ei=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,en=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom
// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each
// (as uRadius and uFieldRadius, which all four equal on every other glass).
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.
uniform vec4 uDrops[4];
uniform float uDropCount;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
// AirXcode: the shared cursor's position projected onto this glass, in design units.
uniform vec2 uCursorRim;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
// An outline (GlassLens.outline): its colour and opacity, and its width.
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the
// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw
// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each
// way, and 1 / (that x the picture's size), to find a pixel in it.
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its
// mip levels are read that many lower.
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, \xd7 this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (\xd7 its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
// How much of the frost this deep in the glass is read from the picture (0 = worked out here).
// Within four of the picture's texels of the rim it is worked out in full: it changes too fast
// there for a smaller picture. The picture fades in over the inner half of that band.
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + Σ r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  float border = min(min(px.x, px.y), min(uSize.x - px.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  // One glass over the other, the upper one's shadow falls across the line between the two, onto
  // the lower one's side, and the shared place (ny) there says "above my middle: no shadow": the
  // shadow would stop at the line. So stacked glasses each cast their own shadow whole, on both
  // sides of the line, as two that have not melted do (see share below). stacked: 0 for glasses
  // side by side, where nothing of this is done, to 1 for one right over the other.
  float stacked = 0.0;
  if (uNearCount > 0.0) {
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      vec4 n = uNear[i];
      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;
      float gapY = abs(n.y) - uHalf.y - n.w;
      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));
    }
    if (stacked > 0.0) {
      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;
      vec2 nearAt = local - vec2(0.0, uShadowOffset);
      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);
      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));
      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));
      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;
      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);
      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
      sh = mix(sh, own, stacked);
    }
  }
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    // (Stacked, each casts its own shadow on both sides: see stacked above.)
    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge
    // (design units), the zoom, and how far apart the colours are read along the pull.
    // The way in from the rim turns smoothly round each corner: that of a shape whose corners
    // are at least as round as the bevel is wide (the field; see uFieldRadius).
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    // (Read apart by under a fifth of a device px, the colours are one reading.)
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted: each colour gathers its own patch, where the weight of its readings lies.
      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      // Seven readings along the bend: red weighted to the far end, blue to the near, green
      // between, each as soft as the readings are apart, so the colours run into each other.
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // (The frost's own pass ends here: where there is no frost, its picture is empty.)
  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.68;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the
  // look goes out (no further than the glass's shorter half): the mirror shows what differs from
  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs
  // from the page's surface by more than a neighbour's colour can reach in through those soft
  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // AirXcode: a localized specular highlight travels along the edge, even when
  // the mouse is outside this surface. Keep the middle of the glass clear.
  vec2 cursorDelta = (local - uCursorRim) / max(28.0, uHalf.y * 1.45);
  float cursorSpot = exp(-dot(cursorDelta, cursorDelta) * 1.65);
  float cursorEdgeD = (dist + rimW * 1.3) / max(rimW * 2.8, 0.75);
  float cursorSoftD = (dist + rimW * 2.0) / max(rimW * 6.0, 2.0);
  float cursorRim = exp(-cursorEdgeD * cursorEdgeD);
  float cursorShoulder = exp(-cursorSoftD * cursorSoftD);
  float cursorSpecular = uLightMix * cursorSpot * (0.40 * cursorRim + 0.055 * cursorShoulder);
  glass = mix(glass, vec3(0.90, 0.96, 1.0), clamp(cursorSpecular * lit, 0.0, 0.52));

  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or
  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker
  // one dims it a little. What lies under the glass itself shows through it and is mirrored
  // nowhere: the tint covers the glass to its edge.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from what is under; hue: that difference at full strength.
  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the colour under the glass is taken out of the glass; then the glass is
  // lifted towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // An outline on the very edge, over that line: what is left of the line shows just inside it.
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge
  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the
  // top, its echo the right side and the bottom; it fades out over the corners between and is a
  // little wider on the two it faces.
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  // ...and the line of a blob with its own glass, in its own shade.
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`;function el(){return void 0===r&&(r=function(){let e,t=document.createElement("canvas"),a=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!a)return null;let o=(e,t)=>{let r=a.createShader(e);return r?(a.shaderSource(r,t),a.compileShader(r),r):null},i=o(a.VERTEX_SHADER,eo),n=o(a.FRAGMENT_SHADER,en),l=a.createProgram();if(!i||!n||!l)return null;if(a.attachShader(l,i),a.attachShader(l,n),a.linkProgram(l),!a.getProgramParameter(l,a.LINK_STATUS)){for(let e of[i,n])a.getShaderParameter(e,a.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",a.getShaderInfoLog(e));return null}a.useProgram(l),a.bindBuffer(a.ARRAY_BUFFER,a.createBuffer()),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),a.STATIC_DRAW);let s=a.getAttribLocation(l,"a");a.enableVertexAttribArray(s),a.vertexAttribPointer(s,2,a.FLOAT,!1,0,0);let u=()=>{let e=document.createElement("canvas");return{canvas:e,ctx:e.getContext("2d")}},h=e=>{a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,e?a.LINEAR_MIPMAP_LINEAR:a.LINEAR)},d=e=>{let t=a.createTexture();return a.bindTexture(a.TEXTURE_2D,t),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,new Uint8Array(4)),h(e),e&&a.generateMipmap(a.TEXTURE_2D),t},f=u(),c=(e,t,r,o)=>e.tex&&e.w===t&&e.h===r?(a.bindTexture(a.TEXTURE_2D,e.tex),!1):(e.tex&&a.deleteTexture(e.tex),e.tex=a.createTexture(),a.bindTexture(a.TEXTURE_2D,e.tex),h(o),a.texStorage2D(a.TEXTURE_2D,o?Math.floor(Math.log2(Math.max(t,r)))+1:1,a.RGBA8,t,r),e.w=t,e.h=r,!0),m=(e,t,r,o)=>{let i=t.width,n=t.height;if(c(e,i,n,r)&&(o=null),o&&f.ctx){let e=Math.min(i,Math.max(f.canvas.width,o.w)),r=Math.min(n,Math.max(f.canvas.height,o.h));(f.canvas.width!==e||f.canvas.height!==r)&&(f.canvas.width=e,f.canvas.height=r),o={x:Math.min(o.x,i-e),y:Math.min(o.y,n-r),w:e,h:r};let l=f.ctx;l.globalCompositeOperation="copy",l.imageSmoothingEnabled=!1,l.drawImage(t,o.x,o.y,o.w,o.h,0,0,o.w,o.h),a.texSubImage2D(a.TEXTURE_2D,0,o.x,n-o.y-o.h,a.RGBA,a.UNSIGNED_BYTE,f.canvas)}else o=null,a.texSubImage2D(a.TEXTURE_2D,0,0,0,a.RGBA,a.UNSIGNED_BYTE,t);return r&&a.generateMipmap(a.TEXTURE_2D),o??null},p=u(),g=u();if(!p.ctx||!g.ctx)return null;let x=new Map,w=0,b=(e,t)=>{let a=u();return a.canvas.width=e,a.canvas.height=t,a},v=new Map,y=u();if(!y.ctx)return null;let M=[],S=new Map,T=new Set,R=document.createElement("canvas"),E=R.getContext("2d",{willReadFrequently:!0}),k=()=>{if(void 0!==e)return e;e=null;let t=o(a.FRAGMENT_SHADER,ei),r=a.createProgram(),n=a.createFramebuffer();return t&&r&&n&&(a.attachShader(r,i),a.attachShader(r,t),a.bindAttribLocation(r,s,"a"),a.linkProgram(r),a.getProgramParameter(r,a.LINK_STATUS))?(a.useProgram(r),a.uniform1i(a.getUniformLocation(r,"uWas"),4),a.uniform1i(a.getUniformLocation(r,"uNext"),5),a.useProgram(l),e={program:r,at:a.getUniformLocation(r,"uMix"),fbo:n,sure:!1}):null},A=e=>{[e.pic,e.next]=[e.next,e.pic],e.since=0},C=!1,F=!1,B={back:d(!0),front:d(!1)};a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,B.front),a.activeTexture(a.TEXTURE0);a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!0),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),a.uniform1i(a.getUniformLocation(l,"uBack"),0),a.uniform1i(a.getUniformLocation(l,"uFront"),1),a.uniform1i(a.getUniformLocation(l,"uAround"),2);a.uniform1i(a.getUniformLocation(l,"uFrostPic"),3);let P=a.getUniformLocation(l,"uFrostPass"),L=0,D={tex:null,fbo:null,w:0,h:0,broken:!1},z=new Map,U=e=>(z.has(e)||z.set(e,a.getUniformLocation(l,e)),z.get(e)??null),I=[],O=[],$=[],H=(e,t,a,r,o)=>{O.push(e),$.push(void 0===a?1:void 0===r?2:void 0===o?3:4),I.push(t,a??0,r??0,o??0)},K=new Map,Q=new WeakMap,ee=new Set,et=window.matchMedia("(prefers-reduced-motion: reduce)"),ea=!1,el=document.createElement("canvas");el.width=el.height=1;let es=el.getContext("2d",{willReadFrequently:!0}),eu=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,eh=new Map,ed={x:0,y:0,smoothX:0,smoothY:0,active:!1,moved:!1,mix:0},ef={x:0,y:0,over:null,id:-1},ec=new Map,em=!1,ep=e=>e.canvas.parentElement,eg=e=>!!e.blob&&Math.abs(ef.x-(e.sx-e.bodyX+e.blob.x))<=e.blob.hx&&Math.abs(ef.y-(e.sy+e.blob.y))<=e.blob.hy,ex=(e,t)=>{if((Math.abs(ef.x-t.sx)>t.hx||Math.abs(ef.y-t.sy)>t.hy)&&!eg(t))return!1;if(t.free)return!0;let a=ep(e);return!!a&&ef.over instanceof Node&&a.contains(ef.over)&&!a.matches(':disabled, [data-disabled], [aria-disabled="true"]')},ew=(e,t,a)=>{let r=ec.get(e);if(!r)return!1;let o=r.press||r.key,i=1*!!o;if(a){let e=r.glow.x!==i;return r.glow.x=i,r.glow.v=0,e}return _(r.glow,i,o?{omega:2*Math.PI/.24,zeta:J(.8,.05,1)}:{omega:2*Math.PI/.42,zeta:1},t)},eb=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",ev=new Map,ey=(e,t=!1)=>{if(t)return{...ey(e),...W};if(e<=0)return N;if(e>=1)return X;let a={...N};for(let t of Object.keys(a))a[t]=V(N[t],X[t],e);return a},eM=(e,t,a,r,o,i=!1,n=!1)=>{let l=ep(e);if(!l)return null;let s=ev.get(e);s||ev.set(e,s={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let u=l.getBoundingClientRect();s.glow.x<.08&&(s.spread.x=s.spread.v=0),s.x=void 0===t?0:J(t-(u.left+u.width/2),-u.width/2,u.width/2),s.y=void 0===a?0:J(a-(u.top+u.height/2),-u.height/2,u.height/2),s.choice=!!r,s.halo=i,s.brief=n,s.height=(r??o??l).offsetHeight,s.small=r?0:1-Z(2,2.4,(o??l).offsetWidth/Math.max(s.height,1));let h=ey(s.small,s.brief);return s.level=Math.min(Math.max(s.glow.x,0)+(r?h.select:1),h.stack),s.hold=h.hold,eZ(),s},eS=(e,t,a)=>{let r=ev.get(e);if(!r)return!1;if(a){let e=0!==r.glow.x;return r.glow.x=r.glow.v=r.spread.x=r.spread.v=r.hold=0,e}let o=-1!==r.by||r.key||r.hold>0,i=r.hold>0;r.hold=Math.max(0,r.hold-t);let n=ey(r.small,r.brief),l=_(r.glow,o?r.level:0,{omega:o?n.riseSpeed:n.fadeSpeed,zeta:1},t),s=_(r.spread,o||r.glow.x>.004?1:0,{omega:n.spreadSpeed,zeta:1},t);return i||l||s&&r.glow.x>.004},eT=e=>{let t=ev.get(e);if(!t||t.glow.x<=.004)return;let a=ey(t.small,t.brief),r=Math.max(.5,e.grow??1),o=J(t.spread.x),i=t.choice?a.selectReach+a.selectSpread*o:a.reach+a.spread*o;return{x:t.x/r,y:t.y/r,r:t.height*i,amount:Math.max(0,t.glow.x)*a.amount,blob:1,halo:t.halo?{around:"body",amount:a.halo}:void 0}},eR=new Map,eE=e=>{let t=eR.get(e);return t||eR.set(e,t={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),t},ek=(e,t)=>{let a=e.getBoundingClientRect();return{x:a.left+a.width/2-t.x.x,y:a.top+a.height/2-t.y.x}},eA=(e,t)=>{t.by=null,e.held=!1},eC=(e,t,a)=>{let r=eR.get(e);if(!r&&void 0===e.grow)return!1;let o=ep(e);if(!o)return!1;let i=r??eE(e);i.by&&(!0!==e.pull||!q.on)&&eA(e,i);let n=1,l=1,s=!1;if(a)i.x.x=i.x.v=i.y.x=i.y.v=i.driftX=i.driftY=0;else if(i.by||0!==i.x.x||0!==i.y.x||0!==i.x.v||0!==i.y.v||0!==i.driftX||0!==i.driftY){let e=Math.max(o.offsetWidth,1),a=Math.max(o.offsetHeight,1),r=Math.max(e,a),u=r<=q.smallUntil,h=0,d=0,f=i.by;if(f){let n=ek(o,i),l=u?f.nowX-f.x-(n.x-f.cx):f.nowX-J(f.nowX,n.x-e/2,n.x+e/2),s=u?f.nowY-f.y-(n.y-f.cy):f.nowY-J(f.nowY,n.y-a/2,n.y+a/2),c=u?q.smallReach+q.smallReachPerPx*r:Math.min(q.reachMax,q.reach+q.reachPerPx*r);h=j(l,c,q.resistance),d=j(s,c,q.resistance),t>0&&(i.driftX+=((n.x-f.lastX)/t-i.driftX)*Math.min(1,t*q.driftIn),i.driftY+=((n.y-f.lastY)/t-i.driftY)*Math.min(1,t*q.driftIn)),f.lastX=n.x,f.lastY=n.y}else i.driftX=1>Math.abs(i.driftX)?0:i.driftX*Math.exp(-t*q.driftOut),i.driftY=1>Math.abs(i.driftY)?0:i.driftY*Math.exp(-t*q.driftOut);let c=f?{omega:2*Math.PI/(q.follow+q.followPerPx*f.size),zeta:1}:{omega:2*Math.PI/q.release,zeta:1-q.releaseBounce},m=_(i.x,h,c,t),p=_(i.y,d,c,t),g=u?q.smallStretchMax:q.stretchMax,x=(e,t,a)=>Math.min(g,q.stretch*Math.abs(e.x)/t+q.stretchPerSpeed*Math.abs(e.v)+q.stretchPerDrift*Math.abs(a)),w=x(i.x,e,i.driftX),b=x(i.y,a,i.driftY);n=(1+w)/Math.sqrt(1+b),l=(1+b)/Math.sqrt(1+w),s=!!f||m||p||0!==i.driftX||0!==i.driftY}let u=Math.abs(i.x.x)>.01||Math.abs(i.y.x)>.01,h=`${i.x.x.toFixed(3)}px`,d=`${i.y.x.toFixed(3)}px`,f=u?i.own?`calc(${i.own[0]} + ${h}) calc(${i.own[1]??"0px"} + ${d})`:`${h} ${d}`:"",c=e.grow??1,m=1e-4>Math.abs(n-1)&&1e-4>Math.abs(l-1),p=m?1===c?"":c.toFixed(4):`${(c*n).toFixed(5)} ${(c*l).toFixed(5)}`;(f!==i.moved||p!==i.scaled)&&(s=!0),f!==i.moved&&(o.style.translate=i.moved=f),p!==i.scaled&&(o.style.scale=i.scaled=p);let g=e.pulled??(e.pulled={x:0,y:0,sx:1,sy:1});return g.x=u?i.x.x:0,g.y=u?i.y.x:0,g.sx=m?1:n,g.sy=m?1:l,s},eF=e=>{let t=ed.smoothX-e.screenX,a=ed.smoothY-e.screenY,r=Math.hypot(t,a),o=e.cursorLight?ed.mix:0;return{aim:o>0&&r>.5?Math.round(360/Math.PI*Math.atan2(a,t))*Math.PI/360:-Math.PI/2,mix:o}},eB=(e,t)=>{let a=!1!==t.pointerLight?J(e.glow.x):0;if(a<=0)return null;let r=.2126*t.surface[0]+.7152*t.surface[1]+.0722*t.surface[2],o=J(1.8*(e.onBlob&&e.blob?Math.max(e.blob.hx,e.blob.hy):Math.max(t.hx,t.hy)),36,180);return[e.x,e.y,o,a*J(V(.16,.3,Z(.25,.6,r)))]},eP=Array.from({length:4},(e,t)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(e=>`${e}[${t}]`)),eL=Array.from({length:4},(e,t)=>`uNearPair[${t}]`),eD=4*eP[0].length+2,ez=e=>e.refraction?e.strength*Math.max(0,e.tune?.mirror??1)*J((1-e.refraction.frost)/.4):0,eU=new Map,eI=new Set,e_=!1,eN=(e,t)=>{let a=ep(e);if(!a||!t||t.width<2||t.height<2)return null;let r=t.scale&&t.scale>0?t.scale:1,o=Math.max(0,Math.min(t.radius,t.hx-.5,t.hy-.5)),i=t.refraction?(t.band??0)*t.unit:0;return{v:e,m:t,host:a,g:r,sx:t.screenX,sy:t.screenY,x:t.screenX+t.bodyX*r,y:t.screenY,hx:Math.max(t.hx,.5*t.unit)*r,hy:Math.max(t.hy,.5*t.unit)*r,r:o*r,fr:Math.min(Math.max(o,i),Math.max(0,Math.min(t.hx,t.hy)-.5))*r,rest:120*t.unit*r,du:t.unit*r}},eX=e=>Number.parseInt(getComputedStyle(e).zIndex)||0,eW=(e,t,a,r,o)=>{let i,n=1/e.du,l=t.m,s=l.refraction,u=l.border?Math.max(0,l.borderWidth??1):0,h=l.border??l.color;o.push((t.x-e.sx)*n,(t.y-e.sy)*n,t.hx*n,t.hy*n),o.push(t.r*n,t.fr*n,Math.max(a*n,.001),Math.max(l.bevel,2)*t.du*n),o.push(l.color[0],l.color[1],l.color[2],s?J(s.frost):0),o.push(h[0],h[1],h[2],u>0?J(l.borderAlpha??1):0),o.push((s?.refract??0)*t.du*n,+!!s,u*t.g*n,eF(l).aim),o.push(l.shadow*l.strength,l.shadowSoftness*t.du*n,l.shadowOffset*t.du*n,t.du*n);let d=(i=l.reflection?J(.55*l.reflection.height,24,96):0,{deep:.58*Math.max(1,Math.min(l.hx,l.hy,i||1/0)),reach:ez(l)>0&&l.reflection?i:0,soft:+i}),f=ez(e.m);o.push(d.deep*t.g*n,d.reach*t.g*n,d.soft*t.g*n,f>0?ez(l)/f:0);let c=l.glow??eT(t.v);c?o.push((t.sx+c.x*t.g-e.sx)*n,(t.sy+c.y*t.g-e.sy)*n,c.r*t.g*n,Math.max(0,c.amount)):o.push(0,0,1,0);let m=ec.get(t.v),p=m?eB(m,l):null;p?o.push((t.sx+p[0]*t.g-e.sx)*n,(t.sy+p[1]*t.g-e.sy)*n,p[2]*t.g*n,p[3]):o.push(0,0,1,0);let[g,x]=[eX(e.host),eX(t.host)];o.push(+(g!==x?x>g:!!(e.host.compareDocumentPosition(t.host)&Node.DOCUMENT_POSITION_FOLLOWING)),r)},eO=(r,o,i,n,s=!1,u=!1)=>{var d,f,p,F;let z,_,N,X,W,q=void 0!==n?n:r.lens(o),G=Q.get(r);if(G||Q.set(r,G={sent:[],box:""}),!q||q.width<2||q.height<2){r.ctx.clearRect(0,0,r.canvas.width,r.canvas.height),G.sent.length=0;return}let Y=`${q.left}|${q.top}|${q.width}|${q.height}`;if(Y!==G.box){G.box=Y;let e=r.canvas.style;e.left=`${q.left}px`,e.top=`${q.top}px`,e.width=`${q.width}px`,e.height=`${q.height}px`}let j=Math.min(window.devicePixelRatio||1,1.25,Math.sqrt(22e4/Math.max(1,q.width*q.height))),V=Math.max(2,Math.round(q.width*j)),Z=Math.max(2,Math.round(q.height*j));(r.canvas.width!==V||r.canvas.height!==Z)&&(r.canvas.width=V,r.canvas.height=Z,G.sent.length=0);let ee=q.unit,et=q.refraction,ea=!0,eo=!!et&&et.paint.length>1,ei=((e,t)=>{let a=e.refraction;if(!a||e.blob?.material||1>J(a.blurMix??1))return 0;let r=Math.max(0,a.blur??0)*Math.min(1,Math.max(.05,e.tune?.frostEdge??1))*t;return r>0?J(Math.floor(Math.log2(.8*r)-.5),0,2):0})(q,j),en=et?.part?((e,t,a,r,o,i)=>{let n=t.refraction;if(!n?.part||i||(n.blur??0)>0||(n.radial??0)>0||n.bezel&&n.bezel.depth>0||n.magnify<=-1||t.blob||t.droplet&&t.droplet.r>0||t.droplets?.length||!0===e.button&&eU.get(e)?.length)return null;let l=t.unit,s=n.magnify>=0?1:1/(1+n.magnify),u=Math.max(t.hx,l/2)+2,h=Math.max(t.hy,l/2)+2,d=Math.abs(n.refract)*(1+.35*Math.abs(n.dispersion))*l,f=Math.max(n.blurCenter,n.blurEdge)+Math.log2(Math.max(l*a/2.27,.001)),c=2**(Math.ceil(Math.max(f,0))+2)+4,m=(e,t,r)=>{let o=Math.max(0,Math.floor(J(e*a,0,r)-c)),i=Math.min(r,Math.ceil(J(t*a,0,r)+c)),n=Math.min(r,32*Math.ceil((i-o)/32));return[Math.max(0,Math.min(o,r-n)),n]},[p,g]=m(t.cx+Math.min(0,s*(t.bodyX-u))-d,t.cx+Math.max(0,s*(t.bodyX+u))+d,r),[x,w]=m(t.cy-s*h-d,t.cy+s*h+d,o);return g*w<.85*r*o?{x:p,y:x,w:g,h:w}:null})(r,q,j,V,Z,ei):null;if(et){let e;(_=v.get(r))||v.set(r,_={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});let t=performance.now(),a=_.w===V&&_.h===Z&&_.skip===ei,o=(e=_.held,!e||!!en&&e.x<=en.x&&e.y<=en.y&&e.x+e.w>=en.x+en.w&&e.y+e.h>=en.y+en.h);ed.active&&Math.abs(ed.x-q.screenX)<=q.width/2+48&&Math.abs(ed.y-q.screenY)<=q.height/2+48&&(_.near=t);let n=u&&t-_.near>600;if(!(ea=!i&&a&&o&&(s||n||t-_.at<120))){let e=ei?Math.max(2,Math.ceil(V/2**ei)):V,r=ei?Math.max(2,Math.ceil(Z/2**ei)):Z,i=((e,t,a,r)=>{let o=`${e}x${t}|${a}x${r}`,i=x.get(o);if(!i){if(x.size>=12){let e="",t=1/0;for(let[a,r]of x)r.used<t&&([e,t]=[a,r.used]);let a=x.get(e);for(let e of a?[a.back,a.front]:[])e&&(e.canvas.width=e.canvas.height=0);x.delete(e)}x.set(o,i={back:b(e,t),front:null,used:0})}return a&&!i.front&&(i.front=b(a,r)),i.used=++w,i})(e,r,eo?V:0,eo?Z:0);i.back.ctx.setTransform(1,0,0,1,0,0),i.back.ctx.clearRect(0,0,e,r),ei?i.back.ctx.setTransform(e/q.width,0,0,r/q.height,0,0):i.back.ctx.setTransform(j,0,0,j,0,0),eo&&i.front&&(i.front.ctx.setTransform(1,0,0,1,0,0),i.front.ctx.clearRect(0,0,V,Z),i.front.ctx.setTransform(j,0,0,j,0,0)),(ea=!1===et.paint(i.back.ctx,(i.front??g).ctx)&&a&&o)||(N=i,_.w=V,_.h=Z,_.skip=ei,_.at=t)}}I.length=O.length=$.length=0;let el=et?J((1-et.frost)/.4):0,es=q.strength*Math.max(0,q.tune?.mirror??1)*el,eu=es>.001?q.reflection:void 0;if(o&&q.reflection&&!eu){let e=S.get(r);e&&(e.due=!0)}let eh=!1,ew=-1;if(eu){let e=S.get(r);e||(k(),S.set(r,e={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),W=e;let t=e,a=J(.55*eu.height,24,96),n=Math.max(2,Math.ceil((q.width+2*a)*.5)),l=Math.max(2,Math.ceil((q.height+2*a)*.5)),s=performance.now();if((o||eu.live&&i||e.w!==n||e.h!==l||e.reach!==a)&&(e.due=!0),e.due&&e.w&&"moving"===r.around&&!eu.live);else if(e.due&&e.w&&C&&!eu.live&&s-e.at<2e3)e.busy=!0;else if(e.due&&e.w&&s-e.at<400)e.timer||(e.timer=window.setTimeout(()=>{t.timer=0,S.get(r)===t&&(r.repaint=!0,eZ())},400-(s-e.at)));else if(e.due){e.due=!1,(y.canvas.width!==n||y.canvas.height!==l)&&(y.canvas.width=n,y.canvas.height=l);let t=y.ctx;t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,n,l),t.setTransform(.5,0,0,.5,.5*a,.5*a),eu.paint(t,a),X=e,e.since&&s-e.since>=e.over&&A(e);let r=Math.max(0,eu.live?400:600),o=null!==e.pic.tex&&e.w===n&&e.h===l&&e.reach===a,i=r>0?(e=>{if(!E)return null;let t=Math.max(1,Math.round(.25*e.width)),a=Math.max(1,Math.round(.25*e.height));return(R.width<t||R.height<a)&&(R.width=Math.max(R.width,t),R.height=Math.max(R.height,a)),E.globalCompositeOperation="copy",E.imageSmoothingQuality="high",E.drawImage(e,0,0,e.width,e.height,0,0,t,a),E.getImageData(0,0,t,a).data})(y.canvas):null;o&&i&&e.glance&&((e,t)=>{if(e.length!==t.length)return!0;for(let a=0;a<e.length;a++)if(Math.abs(e[a]-t[a])>2)return!0;return!1})(i,e.glance)&&k()?(eh=!0,e.since=s,e.over=r,e.even=!!eu.live,e.dx=(q.left-e.left)*.5/n,e.dy=-(.5*(q.top-e.top))/l):o||(e.since=0),e.glance=i,e.w=n,e.h=l,e.at=s,e.left=q.left,e.top=q.top,e.reach=a,M.push(e),ea=!1}if(e.since){ea=!1;let t=(s-e.since)/e.over;ew=t>=1?1:e.even?t:.5-.5*Math.cos(Math.PI*t),t<1&&T.add(r)}H("uAroundBox",(e.left-q.left-e.reach)/ee,(e.top-q.top-e.reach)/ee,e.w/.5/ee,e.h/.5/ee),H("uAroundScale",.5*ee),H("uReach",a/ee)}else H("uAroundBox",0,0,1,1),H("uAroundScale",1),H("uReach",0);H("uTextured",+!!et),H("uRefract",et?.refract??0),H("uMag",et?.magnify??0),H("uDisp",et?.dispersion??0),H("uBlurCenter",et?.blurCenter??0),H("uBlurEdge",et?.blurEdge??0),H("uBlurShift",Math.log2(Math.max(ee*j/2.27,.001))),H("uFrost",et?.frost??0),H("uBackSkip",ei),H("uFrostBlur",Math.max(0,et?.blur??0)/ee),H("uFrostMix",J(et?.blurMix??1));let eb=Math.max(0,et?.radial??0);H("uRadial",eb*window.innerWidth/ee,eb*window.innerHeight/ee);let ev=et?.bezel&&et.bezel.depth>0?et.bezel:void 0;H("uBezel",ev?ev.depth/ee:0,ev?ev.bend/ee:0,ev?J(ev.zoom??1,.25,8):1,ev?Math.max(0,ev.split??0):0),H("uBezelShine",ev?J(ev.shine??0):0),H("uCssPx",1/ee),H("uSize",V,Z),H("uUnit",ee*j),H("uDevicePx",1/(ee*j)),H("uCenter",q.cx/ee,q.cy/ee),H("uHalf",Math.max(q.hx/ee,.5),Math.max(q.hy/ee,.5));let ey=Math.max(0,Math.min(q.radius,q.hx-.5,q.hy-.5)/ee);H("uRadius",ey);let eM=et?ev?ev.depth/ee:q.band??0:0;H("uBand",eM);let eS=e=>Math.min(Math.max(e,eM),Math.max(0,(Math.min(q.hx,q.hy)-.5)/ee));H("uFieldRadius",eS(ey));let[eR,eE,ek,eA]=q.corners?q.corners.map(e=>Math.max(0,Math.min(e,q.hx-.5,q.hy-.5)/ee)):[ey,ey,ey,ey];H("uCorners",eR,eE,ek,eA),H("uFieldCorners",eS(eR),eS(eE),eS(ek),eS(eA)),H("uBodyX",q.bodyX/ee),H("uDrop",(q.droplet?.x??0)/ee,(q.droplet?.r??0)/ee,(q.droplet?.k??0)/ee);let eC=q.droplets,ez=eC?Math.min(er.length,eC.length):0;H("uDropCount",ez);for(let e=0;e<ez;e++)H(er[e],eC[e].x/ee,eC[e].y/ee,eC[e].r/ee,eC[e].k/ee);let eI=q.blob;H("uBlob",(eI?.x??0)/ee,(eI?.y??0)/ee,(eI?.hx??0)/ee,(eI?.hy??0)/ee),H("uBlobShape",(eI?.r??0)/ee,(eI?.k??0)/ee),H("uBlobNeck",(eI?.neck?.x??0)/ee,(eI?.neck?.w??0)/ee),H("uBlobFade",eI?.fade?.amount??0,eI?.fade?.reach??.5);let e_=eI?.material;H("uBlobMat",J(e_?.frost??0),Math.max(0,e_?.blur??0)/ee,Math.max(.05,e_?.bendCurve??1.6),.35*Math.max(.05,e_?.bendDepth??1)),H("uBlobLine",Math.max(0,e_?.borderWidth??0)/ee,J(e_?.borderAlpha??0),+!!e_,J(e_?.borderShade??1));let eN=e_?.color??q.color;H("uBlobLook",eN[0],eN[1],eN[2],Math.max(0,e_?.saturation??q.tune?.saturation??1)),H("uBevel",Math.max(q.bevel,2));let eX=q.tune??{};H("uRim",.55*q.strength*(eX.rim??1)),H("uCaustic",.08*q.strength*(eX.caustic??1)),H("uInner",.1*q.strength*(eX.inner??1)),H("uTopRefl",.3*q.strength*(eX.reflection??1)),H("uTopBase",.02*q.strength*(eX.reflection??1)),H("uRimWidth",Math.max(.05,eX.rimWidth??1)),H("uFresnel",.02*(eX.fresnel??1));let eW=q.reflection?J(.55*q.reflection.height,24,96):0,eO=.58*Math.max(1,Math.min(q.hx,q.hy,eW||1/0))/ee;H("uMirror",J(1)*es,.7*es,eO,J(.65)),H("uSoft",eW/ee);let e$=Math.max(1,.001);H("uSeen",.25/e$,.35/e$,.4/e$,1.8),H("uBounce",.6,J(1)*el),H("uFall",1),H("uUnder",.08,Math.max(.081,.24)),H("uBendCurve",Math.max(.05,eX.bendCurve??1.6)),H("uEdgeBand",.35*Math.max(.05,eX.bendDepth??1)),H("uSaturation",Math.max(0,eX.saturation??1)),H("uFrostEdge",Math.max(.05,eX.frostEdge??1)),H("uShadow",q.shadow*q.strength),H("uShadowSoft",q.shadowSoftness),H("uShadowOffset",q.shadowOffset),H("uShadowFlush",+!!q.shadowFlush),H("uSurface",...q.surface),H("uColor",...q.color),H("uEdgeClear",q.edgeClear),H("uBorder",...q.border??q.color);let eq=q.outline&&q.outline.alpha>0?Math.max(0,q.outline.width):0;H("uBorderWidth",q.border?(Math.max(0,q.borderWidth??1)+eq)/ee:0),H("uOutline",...q.outline?.color??q.color,eq?J(q.outline.alpha):0),H("uOutlineWidth",eq/ee),H("uBorderAlpha",J(q.borderAlpha??1));let{aim:eG,mix:eH}=eF(q);H("uLightDir",Math.cos(eG),Math.sin(eG)),H("uLightMix",eH);let eY=Math.max(.001,(q.scale??1)*ee),eK=J((ed.smoothX-q.screenX)/eY,-q.hx/ee,q.hx/ee),ej=J((ed.smoothY-q.screenY)/eY,-q.hy/ee,q.hy/ee);H("uCursorRim",eH>0?Math.round(4*eK)/4:0,eH>0?Math.round(4*ej)/4:0);let eV=q.glow??eT(r);H("uGlow",(eV?.x??0)/ee,(eV?.y??0)/ee,(eV?.r??0)/ee,Math.max(0,eV?.amount??0)),H("uGlowHalo",eV?.halo?"blob"===eV.halo.around&&eI?2:1:0,J(eV?.halo?.amount??0)),H("uGlowBlob",J(eV?.blob??1));let eJ=ec.get(r),eQ=q.lightOf&&q.lightOf!==r?ec.get(q.lightOf):void 0;if(eQ)eJ={...eQ,x:eQ.x+eQ.sx-eQ.bodyX-q.screenX,y:eQ.y+eQ.sy-q.screenY};else if(!1!==q.pointerLight){if(!eJ){let e=ep(r);eJ={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!e&&"none"===getComputedStyle(e).pointerEvents,sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},ec.set(r,eJ)}eJ.sx=q.screenX+q.bodyX,eJ.sy=q.screenY,eJ.hx=q.hx,eJ.hy=q.hy,eJ.bodyX=q.bodyX,eJ.blob=eI?{x:eI.x,y:eI.y,hx:eI.hx,hy:eI.hy}:null;let e=eJ.press||-1!==ef.id&&ex(r,eJ)&&(e=>{let t=ep(e);for(let[a,r]of ec){let o=ep(a);if(a!==e&&!r.free&&a.visible&&t&&o&&o!==t&&t.contains(o)&&ex(a,r))return!1}return!0})(r);e!==eJ.press&&(em=!0,e&&(eJ.x=ef.x-q.screenX,eJ.y=ef.y-q.screenY,eJ.onBlob=eg(eJ)&&(Math.abs(ef.x-eJ.sx)>eJ.hx||Math.abs(ef.y-eJ.sy)>eJ.hy))),eJ.press=e}let e0=eJ?eB(eJ,q):null;e0?H("uLight",e0[0]/ee,e0[1]/ee,e0[2]/ee,e0[3]):H("uLight",0,0,1,0);let e1=!0===r.button?eU.get(r):void 0,e2=e1?Math.min(4,e1.length/eD):0;H("uNearCount",e2),e2&&H("uNearFade",1);for(let e=0;e<e2;e++){let t=eP[e];for(let a=0;a<t.length;a++){let r=e*eD+4*a;H(t[a],e1[r],e1[r+1],e1[r+2],e1[r+3])}H(eL[e],e1[e*eD+eD-2],e1[e*eD+eD-1])}if(ea&&G.sent.length===I.length&&I.every((e,t)=>e===G.sent[t]))return;G.sent=I.slice(),(t.width<V||t.height<Z)&&(t.width=Math.max(t.width,V),t.height=Math.max(t.height,Z)),a.viewport(0,0,V,Z),a.activeTexture(a.TEXTURE0),_&&N?_.held=m(_.back,N.back.canvas,!0,en):a.bindTexture(a.TEXTURE_2D,_?.back.tex??B.back),a.activeTexture(a.TEXTURE1),_&&N?.front&&eo?m(_.front,N.front.canvas,!1):a.bindTexture(a.TEXTURE_2D,eo&&_?.front.tex||B.front),X&&eh?([X.pic,X.was]=[X.was,X.pic],a.activeTexture(a.TEXTURE5),m(X.next,y.canvas,!0)):X&&(a.activeTexture(X.since?a.TEXTURE5:a.TEXTURE2),m(X.since?X.next:X.pic,y.canvas,!0)),W?.since&&(ew>=1?A(W):(d=W,f=ew,p=V,F=Z,(z=k())?(a.activeTexture(a.TEXTURE4),a.bindTexture(a.TEXTURE_2D,d.was.tex),a.activeTexture(a.TEXTURE5),a.bindTexture(a.TEXTURE_2D,d.next.tex),a.activeTexture(a.TEXTURE2),c(d.pic,d.w,d.h,!0),a.bindFramebuffer(a.FRAMEBUFFER,z.fbo),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,d.pic.tex,0),z.sure||(z.sure=!0,a.checkFramebufferStatus(a.FRAMEBUFFER)===a.FRAMEBUFFER_COMPLETE))?(a.viewport(0,0,d.w,d.h),a.useProgram(z.program),a.uniform4f(z.at,d.dx,d.dy,f,0),a.drawArrays(a.TRIANGLES,0,3),a.bindFramebuffer(a.FRAMEBUFFER,null),a.useProgram(l),a.viewport(0,0,p,F),a.generateMipmap(a.TEXTURE_2D)):(a.bindFramebuffer(a.FRAMEBUFFER,null),e=null,A(d)):A(d))),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,W?.pic.tex||B.back),(()=>{for(let e=0;e<O.length;e++){let t=4*e,r=I[t],o=I[t+1],i=I[t+2],n=I[t+3],l=K.get(O[e]);if(l&&l[0]===r&&l[1]===o&&l[2]===i&&l[3]===n)continue;l?[l[0],l[1],l[2],l[3]]=[r,o,i,n]:K.set(O[e],l=[r,o,i,n]);let s=U(O[e]);1===$[e]?a.uniform1f(s,r):2===$[e]?a.uniform2f(s,r,o):3===$[e]?a.uniform3f(s,r,o,i):a.uniform4f(s,r,o,i,n)}})();let e5=et&&!eI?.material?Math.max(0,et.blur??0)*Math.min(1,Math.max(.05,eX.frostEdge??1))*j:0,e3=e5>=5&&4*q.hx*q.hy*j*j>=15e4?Math.min(3,Math.floor(e5/2.5)):0,e4=e3>=2?Math.ceil(V/e3)+1:0,e6=e3>=2?Math.ceil(Z/e3)+1:0;if(e3>=2&&((e,t)=>{if(D.broken)return!1;if(D.tex&&D.w>=e&&D.h>=t)return!0;let r=Math.max(D.w,e),o=Math.max(D.h,t);return D.tex&&a.deleteTexture(D.tex),D.tex=a.createTexture(),a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,D.tex),h(!1),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA8,r,o),D.fbo??=a.createFramebuffer(),a.bindFramebuffer(a.FRAMEBUFFER,D.fbo),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,D.tex,0),D.broken=a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE,a.bindFramebuffer(a.FRAMEBUFFER,null),D.w=r,D.h=o,!D.broken})(e4,e6)){let e=1/(e3*D.w),t=1/(e3*D.h);a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,B.front),a.bindFramebuffer(a.FRAMEBUFFER,D.fbo),a.invalidateFramebuffer(a.FRAMEBUFFER,[a.COLOR_ATTACHMENT0]),a.viewport(0,0,e4,e6),a.uniform4f(P,1,e3,e,t),a.drawArrays(a.TRIANGLES,0,3),a.bindFramebuffer(a.FRAMEBUFFER,null),a.viewport(0,0,V,Z),a.bindTexture(a.TEXTURE_2D,D.tex),a.uniform4f(P,2,e3,e,t),L=2}else L&&(a.uniform4f(P,0,1,0,0),L=0);let e8=((e,t,a,r,o,i)=>{if(o||i||e.blob||e.droplet&&e.droplet.r>0||e.droplets?.length)return null;let n=e.unit,l=Math.max(e.hx/n,.5),s=Math.max(e.hy/n,.5),u=l,h=s,d=s;if(e.shadow*e.strength>0){let t=e.shadowSoftness,a=e.shadowOffset;if(!(t>0)||!Number.isFinite(a))return null;u=l+1.5*t,h=s+Math.max(0,t-a,1.5*t-1.6*a),d=s+Math.max(0,t+a,1.5*t+1.6*a)}let f=n*t,c=(e.cx+e.bodyX)/n,m=e.cy/n,p=Math.max(0,Math.floor((c-u)*f)-3),g=Math.min(a,Math.ceil((c+u)*f)+3),x=Math.max(0,Math.floor((m-h)*f)-3),w=Math.min(r,Math.ceil((m+d)*f)+3);return g>p&&w>x&&(g-p)*(w-x)<.85*a*r?{x:p,y:x,w:g-p,h:w-x}:null})(q,j,V,Z,e2,!!eV?.halo);e8&&(a.enable(a.SCISSOR_TEST),a.scissor(e8.x,Z-e8.y-e8.h,e8.w,e8.h)),a.drawArrays(a.TRIANGLES,0,3),r.ctx.clearRect(0,0,V,Z),e8?(a.disable(a.SCISSOR_TEST),r.ctx.drawImage(t,e8.x,t.height-Z+e8.y,e8.w,e8.h,e8.x,e8.y,e8.w,e8.h)):r.ctx.drawImage(t,0,t.height-Z,V,Z,0,0,V,Z),r.drawn?.()},e$=new Set,eq=e=>{let t=!1;for(let a of[...e$])a(e)?t=!0:e$.delete(a);return t},eG=!1,eH=0,eY=e=>{let t=eH?Math.min((e-eH)/1e3,1/30):1/60;eH=e,(eG=eq(t))?requestAnimationFrame(eY):eH=0},eK=()=>{!eG&&e$.size&&(eG=!0,requestAnimationFrame(eY))},ej=0,eV=0,eJ=e=>{if(ej=0,ea)return;let t=eV?Math.min((e-eV)/1e3,1/30):1/60;eV=e;let a=et.matches,r=ed.active&&!a?1:0,o=ed.mix;ed.mix+=(r-ed.mix)*Math.min(1,6*t),.002>Math.abs(ed.mix-r)&&(ed.mix=r);let i=ed.x-ed.smoothX,n=ed.y-ed.smoothY,l=!a&&ed.active&&Math.hypot(i,n)>.2,s=1-Math.exp(-(15*t));l?(ed.smoothX+=i*s,ed.smoothY+=n*s):ed.active&&(ed.smoothX=ed.x,ed.smoothY=ed.y);let u=ed.moved||ed.mix!==o||l;ed.moved=!1;let h=ed.mix!==r||l;C=F||h,eq(t)&&(h=C=!0);0;let d=[],f=!1,c=!1,m=e_;for(let e of(e_=!1,ee)){let r=e.step(t,a),o=eC(e,t,a),i=r||o,n=ew(e,t,a),l=eS(e,t,a),s=n||l;(i||s)&&(h=C=!0);let p=!0===e.button;p&&e.visible!==eI.has(e)&&(m=!0);let g=T.delete(e);if(!e.visible)continue;let x=!0===e.repaint;if("changed"===e.around){let t=S.get(e);t&&f?c=!0:(e.around=void 0,t&&(f=g=t.due=!0))}if(i||s||e.dirty||x||u||g){let t=!(i||s||e.dirty||x||u),a=e.dirty;e.dirty=!1,e.repaint=!1;let r=!(i||s||a||x);p?d.push({v:e,refresh:a,repaint:i||a||x,kept:t,lightOnly:r}):eO(e,a,i||a||x,void 0,t,r)}}if(d.length||m){let e=new Map;for(let t of d)e.set(t.v,t.v.lens(t.refresh));let{changed:t,regrouped:a}=(e=>{let t=[],a=new Set;for(let r of ee){if(!0!==r.button||!r.visible)continue;a.add(r);let o=e.get(r);void 0===o&&e.set(r,o=r.lens(!1));let i=eN(r,o);i&&t.push(i)}eI=a;let r=new Set,o=new Set,i=new Set;for(let e of t){let a=[];for(let r of t){if(r===e||e.host.contains(r.host)||r.host.contains(e.host))continue;let t=G(Math.min(e.rest,r.rest));if(t<=0)continue;let o=Math.max(Math.abs(r.x-e.x)-e.hx-r.hx,Math.abs(r.y-e.y)-e.hy-r.hy),i=t*(1-Z(.5,1,o/t));i>.05&&a.push({b:r,gap:o,k:i,join:(1-Z(t/4,t/2,o))*J(.07)})}a.sort((e,t)=>e.gap-t.gap);let n=[],l=[];for(let{b:t,k:r,join:o}of a.slice(0,4))eW(e,t,r,o,n),l.push(t.host);let s=eU.get(e.v);((s?.length??0)!==n.length||n.some((e,t)=>e!==s[t]))&&r.add(e.v),n.length?(eU.set(e.v,n),i.add(e.v)):eU.delete(e.v);let u=e.v.near??[];(u.length!==l.length||l.some(e=>!u.includes(e)))&&(e.v.near=l.length?l:void 0,o.add(e.v))}for(let e of[...eU.keys()])i.has(e)||(eU.delete(e),r.add(e));return{changed:r,regrouped:o}})(e);for(let r of d)eO(r.v,r.refresh,r.repaint||a.has(r.v),e.get(r.v),r.kept,r.lightOnly&&!t.has(r.v)&&!a.has(r.v));for(let r of t)r.visible&&!d.some(e=>e.v===r)&&eO(r,!1,a.has(r),e.get(r))}if(em&&(h=!0),em=!1,h)for(let e of M)e.busy=!0;if(M.length=0,F=h,h)eZ();else{ej||(eV=0);let e=!1;for(let[t,a]of S)a.busy&&(a.busy=!1,a.due=!0,a.at=0,t.repaint=!0,e=!0);e&&eZ()}(T.size||c)&&eZ()},eZ=()=>{ej||ea||(ej=requestAnimationFrame(eJ))},eQ=()=>{for(let e of ee)e.dirty=!0;eZ()},e0={at:0,timer:0,boxes:new Set,beside:new Set},e1=()=>{let e=120-(performance.now()-e0.at);if(e>1){e0.timer=window.setTimeout(e1,e);return}e0.timer=0,e0.boxes.clear();let t=!1;for(let e of e0.beside)ee.has(e)&&(e.around="changed",t=!0);e0.beside.clear(),t&&eZ()};window.addEventListener("scroll",e=>{let t=e.target instanceof Element?e.target:null;if(t&&S.size){if(!e0.boxes.has(t)){let e;for(let[a,r]of(e0.boxes.add(t),S)){if(!a.visible||!r.w||e0.beside.has(a)||t.contains(a.canvas))continue;e??=t.getBoundingClientRect();let o=a.canvas.getBoundingClientRect();e.right>o.left-r.reach&&e.left<o.right+r.reach&&e.bottom>o.top-r.reach&&e.top<o.bottom+r.reach&&(e0.beside.add(a),a.around="moving")}}e0.at=e.timeStamp,e0.timer||(e0.timer=window.setTimeout(e1,120))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",e=>{"mouse"===e.pointerType&&(!ed.active&&ed.mix<.01&&(ed.smoothX=e.clientX,ed.smoothY=e.clientY),ed.x=e.clientX,ed.y=e.clientY,ed.active=!0,ed.moved=!0,eZ())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{ed.active=!1,ed.moved=!0,eZ()}),window.addEventListener("blur",()=>{ed.active=!1,ed.moved=!0,eZ()}),window.addEventListener("pointerdown",e=>{if(!q.on||0!==e.button||et.matches||!(e.target instanceof Node)||Y.has(e))return;let t=null,a=null;for(let r of ee){let o=ep(r);if(!(!0!==r.pull||!o||!o.contains(e.target)||o.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(eR.get(r)?.by)return;(!a||a.contains(o))&&(t=r,a=o)}}if(!t||!a)return;let r=eE(t);if(!r.moved){let e=getComputedStyle(a).translate;r.own=e&&"none"!==e?e.split(" "):null}let o=ek(a,r);r.by={id:e.pointerId,x:e.clientX,y:e.clientY,nowX:e.clientX,nowY:e.clientY,cx:o.x,cy:o.y,lastX:o.x,lastY:o.y,size:Math.max(a.offsetWidth,a.offsetHeight)},r.driftX=r.driftY=0,t.held=!0,eZ()},{passive:!0,capture:!0}),window.addEventListener("pointermove",e=>{for(let t of eR.values())t.by?.id===e.pointerId&&(t.by.nowX=e.clientX,t.by.nowY=e.clientY,eZ())},{passive:!0,capture:!0});let e2=e=>{for(let[t,a]of eR)a.by?.id===e.pointerId&&(eA(t,a),eZ())};window.addEventListener("pointerup",e2,{passive:!0,capture:!0}),window.addEventListener("pointercancel",e2,{passive:!0,capture:!0});let e5=()=>{ed.moved=!0,eZ()};window.addEventListener("pointermove",e=>{e.pointerId===ef.id&&(ef.x=e.clientX,ef.y=e.clientY,ef.over=e.target,e5())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",e=>{0!==e.button||Y.has(e)||(ef.x=e.clientX,ef.y=e.clientY,ef.over=e.target,ef.id=e.pointerId,e5())},{passive:!0,capture:!0});let e3=e=>{if(e.pointerId===ef.id){for(let e of(ef.id=-1,ec.values()))e.press=!1;e5()}};window.addEventListener("pointerup",e3,{passive:!0,capture:!0}),window.addEventListener("pointercancel",e3,{passive:!0,capture:!0}),window.addEventListener("pointerdown",e=>{if(0!==e.button||Y.has(e)||!(e.target instanceof Node))return;let t=e.target instanceof Element?e.target.closest(eb):null,a=t&&!t.matches('[data-disabled], [aria-disabled="true"]')?t:null,r=null,o=null;for(let t of ee){let i=ep(t);!(!i||i.matches(':disabled, [data-disabled], [aria-disabled="true"]'))&&(!0===t.button?(t.pressArea??i).contains(e.target):a&&!1!==t.choices&&t.visible&&i.contains(a))&&(!o||o.contains(i))&&(r=t,o=i)}let i=r&&eM(r,e.clientX,e.clientY,!0===r.button?void 0:a??void 0);i&&(i.by=e.pointerId)},{passive:!0,capture:!0});let e4=e=>{for(let t of ev.values())t.by===e.pointerId&&(t.by=-1,eZ())};window.addEventListener("pointerup",e4,{passive:!0,capture:!0}),window.addEventListener("pointercancel",e4,{passive:!0,capture:!0});let e6=e=>{if(" "!==e.key&&"Enter"!==e.key)return;let t="keydown"===e.type;if(t&&e.repeat)return;if(!t){for(let e of ev.values())e.key=!1;return eZ()}let a=document.activeElement;if(!a)return;let r=a.closest(eb),o=r&&!r.matches('[data-disabled], [aria-disabled="true"]')?r:null,i=null,n=null;for(let e of ee){let t=ep(e);if(!(!t||t.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(!0===e.button){if(!a.contains(e.canvas))continue;let t=eM(e);t&&(t.key=!0)}else o&&!1!==e.choices&&e.visible&&t.contains(o)&&(!n||n.contains(t))&&(i=e,n=t)}if(i&&o){let e=o.getBoundingClientRect(),t=eM(i,e.left+e.width/2,e.top+e.height/2,o);t&&(t.key=!0)}eZ()};window.addEventListener("keydown",e6,!0),window.addEventListener("keyup",e6,!0),window.addEventListener("focusout",()=>{for(let e of ev.values())e.key=!1;eZ()},!0);let e8=e=>{if(" "!==e.key&&"Enter"!==e.key)return;let t="keydown"===e.type;if(t&&(0,e.repeat))return;let a=document.activeElement;for(let[e,r]of ec){let o=t&&!r.free&&!!a&&a.contains(e.canvas);!o||r.key||r.press||(r.x=r.bodyX,r.y=0),r.key=o}eZ()};return window.addEventListener("keydown",e8,!0),window.addEventListener("keyup",e8,!0),window.addEventListener("focusout",()=>{for(let e of ec.values())e.key=!1;eZ()},!0),new MutationObserver(eQ).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(eQ).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",eQ),window.addEventListener("resize",eQ,{passive:!0}),t.addEventListener("webglcontextlost",()=>{for(let e of(ea=!0,ee))e.lost(),e.ctx.clearRect(0,0,e.canvas.width,e.canvas.height);for(let[e,t]of eR){let a=ep(e);e.held=!1,a&&t.moved&&(a.style.translate=""),a&&t.scaled&&(a.style.scale="")}eR.clear(),eK(),r=void 0}),{add:e=>{ee.add(e),e_=!0,eZ()},remove:e=>{ee.delete(e),ec.delete(e),ev.delete(e),!0===e.button&&(e_=!0,eZ()),eU.delete(e),eI.delete(e),e.near=void 0;let t=eR.get(e);if(t){eR.delete(e),e.held=!1;let a=ep(e);a&&t.moved&&(a.style.translate=""),a&&t.scaled&&(a.style.scale="")}let r=S.get(e);r&&(S.delete(e),T.delete(e),clearTimeout(r.timer),a.deleteTexture(r.pic.tex),a.deleteTexture(r.was.tex),a.deleteTexture(r.next.tex));let o=v.get(e);o&&(v.delete(e),a.deleteTexture(o.back.tex),a.deleteTexture(o.front.tex))},wake:eZ,light:(e,t)=>{!0===e.button||t?.press?eM(e,void 0,void 0,void 0,t?.on,t?.press===!0&&!0!==e.button,t?.brief):eM(e,void 0,void 0,t?.on??ep(e)??void 0,void 0,!1,t?.brief)},lit:e=>(ev.get(e)?.glow.x??0)>.004||(ec.get(e)?.glow.x??0)>.004,drive:e=>(e$.add(e),ea?eK():eZ(),()=>void e$.delete(e)),resolveColor:e=>{if(!es)return[1,1,1,1];let t=eu.test(e)&&!/currentcolor/i.test(e),a=t?eh.get(e):void 0;if(a)return[a[0],a[1],a[2],a[3]];let r=document.createElement("span");r.style.color=e,document.body.appendChild(r);let o=getComputedStyle(r).color;r.remove(),es.clearRect(0,0,1,1),es.fillStyle=o,es.fillRect(0,0,1,1);let[i,n,l,s]=es.getImageData(0,0,1,1).data;return t&&(eh.size>400&&eh.clear(),eh.set(e,[i/255,n/255,l/255,s/255])),[i/255,n/255,l/255,s/255]}}}()),r}e.s(["BUD",0,H,"DESIGN_HEIGHT",0,120,"PULL",0,q,"SPRINGS",0,$,"TEMPO_CSS",0,K,"clamp",0,J,"cohesionSoftness",0,G,"getGlassEngine",0,el,"lerp",0,V,"mixRgb",0,Q,"rgbCss",0,ee,"smooth",0,Z,"stepSpring",0,_,"surfaceColorOf",0,ea],36316);let es=new WeakMap,eu=0,eh=0,ed=`
${K}
/* Layered, so a utility class on the host (absolute, fixed) still wins over relative. */
@layer components{:where([data-glass-host]){position:relative;isolation:isolate}}
/* Unlayered on purpose: once the glass draws, it must beat the host's own fill utilities. */
/* No grey flash on a tap: the glass answers the press itself. */
[data-glass-host],[data-glass-anchor]{-webkit-tap-highlight-color:transparent}
[data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
@keyframes glass-marquee{to{transform:translateX(-50%)}}
[data-glass-marquee]{animation:glass-marquee var(--glass-marquee-duration,5s) linear infinite}
/* Swapped labels and icons rise from a soft blur; a check draws itself in. */
@keyframes glass-in{from{opacity:0;filter:blur(3px);transform:translateY(4px)}}
[data-glass-in]{animation:glass-in var(--glass-swap-time,.38s) var(--glass-swap-ease,cubic-bezier(.2,.8,.2,1)) both}
/* What a button says changes letter by letter, each letter out of a blur and the dark (GlassSwap). */
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-draw{from{stroke-dashoffset:25}}
[data-glass-draw]{stroke-dasharray:25;animation:glass-draw .42s cubic-bezier(.65,0,.35,1) .12s both}
@keyframes glass-spin{to{transform:rotate(1turn)}}
[data-glass-spin]{animation:glass-spin .8s linear infinite}
[data-glass-ready] [data-glass-fallback]{visibility:hidden}
/* A hidden fallback stops moving too. Its marquee ran on unseen, on the main thread, and made the browser work out the page's layers again on every frame of anything else on the page. */
[data-glass-ready] [data-glass-fallback] [data-glass-marquee]{animation:none}
/* Reduced motion keeps what is not movement: a swap fades, a spinner breathes instead of turning. */
@keyframes glass-fade{from{opacity:0}}
@keyframes glass-breathe{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){[data-glass-marquee],[data-glass-draw]{animation:none}[data-glass-in],[data-glass-letter]{animation:glass-fade .15s ease-out both}[data-glass-spin]{animation:glass-breathe 1.6s ease-in-out infinite}}
`;function ef(){return(0,l.jsx)("style",{href:"liquid-glass",precedence:"default",children:ed})}new WeakSet,e.s(["GlassLayer",0,function({material:e="clear",droplet:t="none",tint:a=.6,blur:r=0,backdrop:o,live:i=!1,backdropFps:n=0,slack:u=0,except:h,trigger:d,disabled:f=!1,swell:c=!0,pulse:m,pulseHold:p,pull:g=!0,restHeight:x,optics:w}){let b=(0,s.useRef)(null),v=(0,s.useRef)(t);v.current=t;let y=Math.max(0,"number"==typeof u?u:u.x??0),M=Math.max(0,"number"==typeof u?u:u.y??0),S="object"==typeof u&&!!u.fixedWidth,T=(0,s.useRef)({tint:a,blur:r,optics:w,restHeight:x});T.current={tint:a,blur:r,optics:w,restHeight:x};let R=(0,s.useRef)(null);(0,s.useEffect)(()=>R.current?.(),[t,a,r,w,x]);let E=(0,s.useRef)(null),k=(0,s.useRef)(p);k.current=p;let A=(0,s.useRef)(null),C=(0,s.useRef)(t);(0,s.useEffect)(()=>{let e=C.current;C.current=t,e!==t&&"none"!==e&&"none"!==t&&A.current?.()},[t]);let F=(0,s.useRef)(m);return(0,s.useEffect)(()=>{Object.is(F.current,m)||(F.current=m,E.current?.())},[m]),(0,s.useEffect)(()=>{let t=b.current,a=t?.parentElement,r=t?.getContext("2d"),l=f?null:el();if(!t||!a||!r||!l)return;let s="clear"===e,u=0,m=0,p=!1,x=null,w=null,C=[1,1,1],F=[[1,1,1],[1,1,1]],B=null,P=1,L=null,D=!1,z=1,N=!1,X=!1,W=!1,O=!1,Y=!1,K={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},j={x:0,v:0},et={x:0,v:0},er={x:0,v:0},eo={x:1,v:0},ei={x:0,v:0},en=[],ed=[],ef=0,ec=0,em=0,ep=0,eg=[],ex=0,ew=0,eb=0,ev=!1,ey=()=>{ev=!1,O?(et.v+=24,er.v+=20):eb=.16},eM=0,eS=0,eT="",eR="",eE="",ek=e=>{eT!==e&&(eT=e,e?a.style.setProperty("--glass-bend",e):a.style.removeProperty("--glass-bend"))},eA=()=>1+12/Math.max(u,1),eC={canvas:t,ctx:r,dirty:!0,visible:!1,button:c,pull:g&&c,grow:1,step:(e,t)=>{if(t){for(let e of(j.x=et.x=er.x=j.v=et.v=er.v=0,ei.x=p&&"apart"===v.current?1:0,ei.v=0,eg))e.x=ei.x,e.v=0;return ex=+!ei.x,eS=+!!O,ew=eb=eM=0,ev=!1,ek(""),eo.x=1,eC.grow=1,1!==z&&(eC.dirty=!0),z=1,!1}let a=ew>0;ew=Math.max(0,ew-e);let r=eb>0;eb=Math.max(0,eb-e);let o=O||a||r?1:0,n=W||c&&!0===eC.held||a,l=n?Math.min(1.08,eA()):o?Math.min(1.04,eA()):1,h=_(j,+!!n,$.press,e),d=_(et,o,$.hoverX,e),f=_(er,o,$.hoverY,e),g=_(eo,l,$.press,e),x="apart"===v.current&&eC.visible&&!W,w=en.length>0,b=!!p&&_(ei,+!!x,w?x?$.budBody:$.budIn:x?$.dropletOut:$.dropletIn,e);ep=w&&x?ep+e:0;for(let t=0;t<en.length;t++){let a=x&&ep>=H.wait+(t?H.lead+(t-1)*H.stagger:0);(_(eg[t]??={x:0,v:0},+!!a,a?$.budOut:$.budIn,e)||x&&!a)&&(b=!0)}ex=J(ex+(x?-1:1)*e*12),ev&&(x||ei.x<.15)&&ey(),eM=J(eM+(!!a-eM)*Math.min(1,e*(a?30:5))),!a&&eM<.004&&(eM=0),eS=J(eS+(o-eS)*Math.min(1,e*(o>eS?4:12)));let y=.5*eM*.16;ek(eM?`${(1+y*(et.x-eS)*m/Math.max(u,1)).toFixed(4)} ${(1+y*(er.x-eS)).toFixed(4)}`:""),eC.grow=eo.x;let M=1-z>.004;return z=M?z+(1-z)*Math.min(1,14*e):1,h||d||f||g||b||a||r||ev||eM>0||M||s&&i&&eC.visible},lens:e=>{if(e){u=a.offsetWidth,m=a.offsetHeight;let e=getComputedStyle(a),t=e=>e.endsWith("%")?Math.min(u,m)*parseFloat(e)/100:parseFloat(e)||0,r=t(e.borderTopLeftRadius);x=r>=Math.min(u,m)/2-.5?null:r;let o=[r,t(e.borderTopRightRadius),t(e.borderBottomRightRadius),t(e.borderBottomLeftRadius)];w=null!==x&&o.some(e=>Math.abs(e-r)>.01)?o:null;let i=p,n="none"===v.current?[]:[...a.children].filter(e=>e.hasAttribute("data-glass-drop"));p=n.length>0;let h=1===n.length?n[0].dataset.glassDrop:"";en=n.length>1||"above"===h||"beside"===h?n.map(e=>({x:e.offsetLeft+a.clientLeft+e.offsetWidth/2-u/2,y:e.offsetTop+a.clientTop+e.offsetHeight/2-m/2,r:e.offsetWidth/2,el:e})).sort((e,t)=>e.x-t.x).slice(0,4):[],ed.length=0,ef=en.length>1?Math.max(0,u/2-(en[0].x-en[0].r-Math.max(0,en[1].x-en[1].r-en[0].x-en[0].r))):0,ec="above"===h?Math.max(0,-m/2-(en[0].y-en[0].r)):0,em="beside"!==h?0:en[0].x<0?-Math.max(0,-u/2-(en[0].x-en[0].r)):Math.max(0,en[0].x+en[0].r-u/2),p!==i&&l.wake();let d=l.resolveColor(ea(a.parentElement));if(C=[d[0],d[1],d[2]],s){let e=T.current.optics,t=.2126*C[0]+.7152*C[1]+.0722*C[2],r=e?.tintColor||getComputedStyle(a).getPropertyValue("--glass-tint").trim()||(t>.5?"":e?.dark?.tintColor??""),o=r?l.resolveColor(r):null,i=o?[o[0],o[1],o[2]]:t>.5?[1,1,1]:[0,0,0],n=.2126*i[0]+.7152*i[1]+.0722*i[2]>.5?"light":"dark";a.dataset.glassTone!==n&&(a.dataset.glassTone=n),D="dark"===n,F=[i,i];let s=D?{...e,...e?.dark}:e,u=s?.borderColor&&(s.borderAlpha??0)>0?l.resolveColor(s.borderColor):null;B=u?[[u[0],u[1],u[2]],[u[0],u[1],u[2]]]:null,P=u?J((s?.borderAlpha??0)*u[3]):1;let h=(s?.outlineAlpha??0)>0?l.resolveColor(s?.outlineColor||"#000000"):null;L=h?{color:[h[0],h[1],h[2]],alpha:J((s?.outlineAlpha??0)*h[3])}:null,z=1,X=!0}else{let e="glassReady"in a.dataset,t=a.style.transition;a.style.transition="none",e&&delete a.dataset.glassReady;let r=getComputedStyle(a),o=l.resolveColor(r.backgroundColor),i="solid"===r.borderTopStyle&&parseFloat(r.borderTopWidth)||0,n=l.resolveColor(r.borderTopColor),s="none"!==r.backgroundImage||"solid"!==r.borderTopStyle&&"none"!==r.borderTopStyle;e&&(a.dataset.glassReady="",getComputedStyle(a).backgroundColor),a.style.transition=t;let u=Q(C,[o[0],o[1],o[2]],o[3]),h=i>0&&n[3]>.02?Q(u,[n[0],n[1],n[2]],n[3]):null;N=s||o[3]<.02&&!h;let d=X?Q(F[0],F[1],z):u,f=X&&B?Q(B[0],B[1],z):h??u,c=X&&(d.some((e,t)=>Math.abs(e-u[t])>.004)||!!B!=!!h);F=[d,u],B=h?[f,h]:null,z=+!c,X=!0,c&&l.wake()}}if(u<2||m<2)return null;if(N)return Y&&(Y=!1,delete a.dataset.glassReady),null;let r=J(j.x,-.12,1.15),n=Math.max(.5,eo.x),d=V(1,Math.min(1.08,eA()),r)/n,f=.08*m/n,g=en.length>0,b=p?J(ei.x,0,g?1.2:1.06):0,R=g?ef*b:1.25*m*b,E=ec*(1-b),k=Math.abs(em)*(1-b),A=Math.sign(em),_=Math.max(1,T.current.restHeight??m),W=m/2*d+f*er.x,O=(u/2-m/2)*d+f*V(et.x-er.x,.5*et.x,Z(0,.15,b)),$=g?Math.ceil((en[en.length-1].x-(u/2-ef))*H.overshoot)+2:0,el=Math.max(u/2*d+f*et.x,!g&&b>.001?O+W:0),es=eC.pulled?.sx??1,ep=eC.pulled?.sy??1,ew=1===es&&1===ep?0:Math.max(u,m)<=q.smallUntil?q.smallStretchMax:q.stretchMax,eb=c?Math.ceil(G(m)/4)+3:0,ev=T.current.optics,ey=(ev?.shadow??1)>0,eM=(c?34:20.4)*Math.max(.05,ev?.shadowSoftness??1)*1.5,eS=((c?22:11)*Math.max(0,ev?.shadowOffset??1)*1.6+eM)/120,eT=ey&&(ev?.shadowSoftness??1)>1?Math.ceil(_*eM/120)+8:0,ek=ev?.bendMode!=="bezel"?0:void 0===ev.bendDepth?Math.min(.3*Math.min(u,m),36):J(ev.bendDepth)*Math.min(u,m)/2,eB=ek>0?{depth:ek,bend:(ev?.refraction??2)*.5*ek,zoom:ev?.zoom,split:.2*Math.max(0,ev?.dispersion??.6),shine:ev?.rimShine}:void 0,eP=eB&&eB.bend<0?Math.ceil(-eB.bend)+2:0,eL=Math.max(8,Math.ceil(el*(1+ew)-u/2+2),eb,$,eT,eP,em?Math.ceil(Math.abs(em))+10:0),eD=Math.max(10,Math.ceil(W*(1+ew)-m/2+2),eb,Math.ceil(eT/3),eP,ec?Math.ceil(ec)+10:0),ez=Math.max(ey?Math.round(_*Math.max(.8,eS+.08)+4)+8*!!eT:eD,eP),eU=eD+(y>0||M>0?(24-(Math.ceil(m)+eD+ez)%24)%24:0),eI=y>0&&!S?(128-(Math.ceil(u)+2*eL)%128)%128:0,e_=`${eL+u/2}px ${eU+m/2}px`,eN=1===es&&1===ep?"":`${(1/es).toFixed(6)} ${(1/ep).toFixed(6)}`;(eN!==eR||eN&&e_!==eE)&&(t.style.transformOrigin=eE=e_,t.style.scale=eR=eN);let eX=a.getBoundingClientRect(),eW=J(j.x),eO=_/120,e$=V(50.4,62,eW),eq=null===x?999:W/(m/2)*x,eG=w?w.map(e=>W/(m/2)*e):void 0,{tint:eH,blur:eY,optics:eK}=T.current,ej=Math.max(J(eK?.light??1,0,3),1e-4),eV=.34*m*ep*Z(0,.15,b)*(1-Z(.8,1,b)),eJ=Math.hypot(W*ep,R*d*es/2)-W*ep,eZ=g?en.flatMap((e,t)=>{let a=Math.min(eg[t]?.x??0,1+H.overshoot),r=V(H.seed,1,Z(0,Math.min(1,H.grown+t*H.grownStep),a)),o=V(V(en[0].x,e.x,J(H.from)),e.x,a);if(((e,t,a,r)=>{let o=`${t.toFixed(1)}|${a.toFixed(3)}|${r.toFixed(3)}`;if(ed[e]===o)return;ed[e]=o;let i=en[e].el.style;i.setProperty("--glass-drop-x",`${t.toFixed(1)}px`),i.setProperty("--glass-drop-size",a.toFixed(3)),i.setProperty("--glass-drop-out",r.toFixed(3))})(t,o-e.x,r,J(a)),a<=.001)return[];let i=_*H.softness*Z(0,.15,a)*(1-Z(.8,1,a));return[{x:o,y:e.y+E/2,r:e.r*r,k:i*(1-.6*ex)}]}):void 0;return{left:-eL-a.clientLeft,top:-eU-a.clientTop,width:u+2*eL+eI,height:m+eU+ez,unit:eO,cx:eL+u/2,cy:eU+m/2-E/2,hx:((u/2-R/2)*d+f*et.x)*es+k/2,hy:W*ep+E/2,radius:eq,corners:eG,bodyX:-R/2*d*es+A*k/2,droplets:eZ,droplet:!g&&b>.001?{x:O*es,r:W*ep,k:V(eV,Math.min(eV,4*eJ),ex)}:void 0,bevel:(null===x?e$:Math.min(e$,eq/eO*1.2))*Math.max(.05,eK?.bevel??1),band:null===x||p?void 0:.35*e$*Math.max(.05,eK?.bendDepth??1),shadow:.12*V(.55,1,eW)*Math.max(0,eK?.shadow??1)/ej,shadowSoftness:34*V(.6,1,eW)*Math.max(.05,eK?.shadowSoftness??1),shadowOffset:22*V(.5,1,eW)*Math.max(0,eK?.shadowOffset??1),shadowFlush:eK?.shadowFlush,strength:ej,tune:eK&&{rim:eK.rim,rimWidth:eK.rimWidth,fresnel:eK.fresnel,inner:eK.inner,reflection:eK.reflection,caustic:eK.caustic,mirror:eK.mirror,bendCurve:eK.bendCurve,bendDepth:eK.bendDepth,saturation:eK.saturation,frostEdge:eK.frostEdge},color:Q(F[0],F[1],z),border:B?Q(B[0],B[1],z):void 0,borderAlpha:s?P:void 0,borderWidth:s?eK?.borderWidth:void 0,outline:s&&L?{...L,width:Math.max(0,eK?.outlineWidth??1)}:void 0,surface:C,edgeClear:.2,cursorLight:eK?.cursorLight??!0,pointerLight:!0,reflection:s&&eK?.mirror!==0?{height:_,live:i,paint:(e,t)=>{let r=a.getBoundingClientRect(),i={left:r.left+(r.width-u)/2-eL,top:r.top+(r.height-m)/2-eU,width:u+2*eL+eI,height:m+eU+ez};I(e,(o?a.closest(o):null)??document.body,i,t,{skip:e=>e===a||e.hasAttribute("data-glass-skip")||!!h&&e.matches(h),onStale:eF})}}:void 0,refraction:s?{paint:e=>{var t;let r;e.translate(eL,eU);let n=ee(C),s=n!==K.fill;K.fill=n,e.fillStyle=n,e.fillRect(-eL,-eU,u+2*eL+eI,m+eU+ez);let d=(o?a.closest(o):null)??document.body,f=a.getBoundingClientRect(),c=f.left+(f.width-u)/2,p=f.top+(f.height-m)/2,g=e.canvas,x=`${g.width}:${g.height}:${Math.round(2*c)}:${Math.round(2*p)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,w=performance.now();K.ctx||(K.ctx=K.canvas.getContext("2d"));let b={left:c-eL,top:p-eU,right:c+u+eL,bottom:p+m+ez},v=c-K.lx+scrollX-K.sx,S=p-K.ly+scrollY-K.sy,T=K.pinned.filter(e=>{let t=e.getBoundingClientRect();return t.width>0&&t.height>0&&t.right>b.left&&t.left<b.right&&t.bottom>b.top&&t.top<b.bottom}),R=scrollX===K.sx&&scrollY===K.sy?T.every(e=>K.painted.includes(e)):K.rigid&&!T.length&&!K.pins.some(e=>e.right>v-eL&&e.left<v+u+eL&&e.bottom>S-eU&&e.top<S+m+ez),E=!i&&R&&K.size===`${g.width}:${g.height}`&&.05>Math.abs(v)&&.05>Math.abs(S),k=e.getTransform(),A=x!==K.key,F=!i&&K.ex+K.ey>0&&R&&k.a===K.a&&k.d===K.d&&v-eL>K.box.left-.05&&S-eU>K.box.top-.05&&v+u+eL<K.box.right+.05&&S+m+ez<K.box.bottom+.05,B=K.scrolled;K.scrolled=!1,K.near!==eC.near&&(K.near=eC.near,K.stale=!0);let P=w-K.at>(i?12:120),L=E&&B,D=!!K.ctx&&(K.stale||(F?s:A&&!E||P&&!L));if(clearTimeout(K.timer),K.timer=0,K.ctx&&D){K.stale=!1,K.key=x,K.at=w,K.size=`${g.width}:${g.height}`,K.lx=c,K.ly=p,K.sx=scrollX,K.sy=scrollY;let e=i?0:y,t=i?0:M,r=Math.round(e*k.a),o=Math.round(t*k.d);K.ex=r,K.ey=o,K.a=k.a,K.d=k.d,K.e=k.e,K.f=k.f,K.box={left:-eL-e,top:-eU-t,right:u+eL+e,bottom:m+ez+t};let n={left:b.left-e,top:b.top-t,right:b.right+e,bottom:b.bottom+t};(K.canvas.width!==g.width+2*r||K.canvas.height!==g.height+2*o)&&(K.canvas.width=g.width+2*r,K.canvas.height=g.height+2*o);let s=K.ctx;s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,K.canvas.width,K.canvas.height),s.setTransform(k.a,k.b,k.c,k.d,k.e+r,k.f+o);let f={pinned:[],touched:!1,loose:!1};for(let e of(U(s,d,{origin:{left:c,top:p},region:n,pinnedIn:b,skip:e=>e===a||e.hasAttribute("data-glass-skip")||!!eC.near?.includes(e)||!!h&&e.matches(h),onStale:()=>{K.stale=!0,eC.dirty=!0,l.wake()},found:f}),K.pinned=f.pinned,K.rigid=!f.loose,K.painted=[],K.pins=[],f.touched?f.pinned:[])){let t=e.getBoundingClientRect();t.width>0&&t.height>0&&t.right>b.left&&t.left<b.right&&t.bottom>b.top&&t.top<b.bottom&&(K.painted.push(e),K.pins.push({left:t.left-c,top:t.top-p,right:t.right-c,bottom:t.bottom-p}))}}e.save(),e.setTransform(1,0,0,1,0,0);let z=F&&!D,I=z?-Math.round(K.ex+K.a*v+K.e-k.e):-K.ex,_=z?-Math.round(K.ey+K.d*S+K.f-k.f):-K.ey;e.drawImage(K.canvas,I,_),e.restore(),(z?!E||!B&&w-K.at>120:L&&P&&!D)&&(t=e=>K.timer=e,r=()=>{let e=Math.max(eu,eh+120)-performance.now();if(e>0)return t(window.setTimeout(r,e));eu=performance.now()+50,t(0),(()=>{K.stale=!0,eC.repaint=!0,l.wake()})()},t(window.setTimeout(r,120)));let N=`${g.width}:${g.height}:${I}:${_}`,X=N!==K.read;return K.read=N,z&&X&&(eh=w),D||s||X},refract:V(44,37,eW)*Math.max(0,eK?.refraction??1),magnify:Math.max(0,eK?.magnify??0),dispersion:Math.max(0,eK?.dispersion??.12),blurCenter:Math.max(0,eK?.clearBlur??.35),blurEdge:Math.max(0,eK?.clearBlurEdge??2.2),frost:J(D?eK?.dark?.tint??eH:eH),blur:eY,blurMix:eK?.frostMix,radial:eK?.bendMode==="radial"?.065*Math.max(0,eK?.refraction??1):void 0,bezel:eB}:void 0,screenX:eX.left+eX.width/2,screenY:eX.top+eX.height/2,scale:eX.width/Math.max(u*es,.001)}},drawn:()=>{Y||(Y=!0,a.dataset.glassReady="")},lost:()=>{delete a.dataset.glassReady,eC.grow=1}},eF=()=>{eC.dirty=!0,l.wake()};R.current=eF,A.current=()=>{!c||a.matches(":disabled")||(p&&"merged"===v.current&&ei.x>=.15?ev=!0:ey(),eF())},E.current=()=>{!c||a.matches(":disabled")||(O&&(et.v+=24,er.v+=20),ew=Math.max(0,k.current??.16),l.light(eC),eF())},es.set(a,()=>{l.light(eC),eF()});let eB=()=>{!c||a.matches(":disabled, [aria-disabled='true']")||(W=!0,l.wake())},eP=()=>{W=!1,l.wake()},eL=e=>{!c||"mouse"!==e.pointerType||a.matches(":disabled, [aria-disabled='true']")||(O=!0,eF())},eD=()=>{W=!1,O=!1,eF()},ez=(d?a.closest(d):null)??a;ez!==a&&(eC.pressArea=ez),ez.addEventListener("pointerdown",eB),ez.addEventListener("pointerup",eP),ez.addEventListener("pointercancel",eP),ez.addEventListener("pointerenter",eL),ez.addEventListener("pointerleave",eD);let eU=new IntersectionObserver(([e])=>{eC.visible=e.isIntersecting,eF()});eU.observe(a);let eI=new ResizeObserver(eF);eI.observe(a),a.addEventListener("glass-measure",eF);let e_=new MutationObserver(eF);e_.observe(a,{childList:!0,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});let eN=e=>{let r=e.target instanceof Element?e.target:null;if(r)if(r.contains(a))K.stale=!0;else{let e=r.getBoundingClientRect(),a=t.getBoundingClientRect();if(!(e.right>a.left&&e.left<a.right&&e.bottom>a.top&&e.top<a.bottom))return}else K.scrolled=!0;eC.repaint=!0,l.wake()};s&&addEventListener("scroll",eN,{passive:!0,capture:!0}),l.add(eC);let eX=s&&!i&&n>0?window.setInterval(()=>{!eC.visible||document.hidden||document.documentElement.hasAttribute("data-sweep")||document.querySelector('.airx-ip-action button[data-state="pending"]')||(K.stale=!0,eC.repaint=!0,l.wake())},1e3/Math.min(30,n)):0;return()=>{for(let e of(window.clearInterval(eX),l.remove(eC),clearTimeout(K.timer),r.clearRect(0,0,t.width,t.height),eU.disconnect(),eI.disconnect(),a.removeEventListener("glass-measure",eF),e_.disconnect(),removeEventListener("scroll",eN,{capture:!0}),ez.removeEventListener("pointerdown",eB),ez.removeEventListener("pointerup",eP),ez.removeEventListener("pointercancel",eP),ez.removeEventListener("pointerenter",eL),ez.removeEventListener("pointerleave",eD),delete a.dataset.glassReady,delete a.dataset.glassTone,a.style.removeProperty("--glass-bend"),en))for(let t of["--glass-drop-x","--glass-drop-size","--glass-drop-out"])e.el.style.removeProperty(t);t.style.scale="",R.current=null,E.current=null,A.current=null,es.delete(a)}},[e,o,i,n,y,M,S,h,d,f,c,g]),(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(ef,{}),(0,l.jsx)("canvas",{ref:b,"aria-hidden":!0,style:{position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})},"GlassStyles",0,ef],15706);let ec=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,em=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uPage;
uniform vec2  uRes;     // the field, CSS px
uniform float uDpr;
uniform vec2  uO;       // the point, CSS px from the field's top left
uniform float uSpan;    // the length the lean is measured by, CSS px
uniform float uReach;   // where the field ends, CSS px from the point
uniform float uScale;   // 0..1, how hard the page moves, by the span
uniform float uGather;  // 0..1, pull towards the point (a lean its caller drives: up to 2)
uniform float uHaze;    // 0..1, how much the gather softens
uniform float uFront;   // the crest, CSS px from the point
uniform float uWidth;   // crest half-width, CSS px
uniform float uRing;    // 0..1, ripple strength (fades as it travels)
uniform vec2  uLean;    // the pull at the point, and the share of the span it fades over
uniform vec4  uWave;    // the haze, the crest, the trough and the wake, CSS px
uniform float uSplit;   // how far apart the colours are read at the crest, CSS px
uniform vec4  uKeep;    // what is left as it is: its centre and its half size, CSS px (no size: nothing is)
uniform float uKeepR;   // its corner radius, CSS px
uniform float uKeepSoft; // how far in from its edge the picture fades out, CSS px (0: at the edge)

vec4 page(vec2 p, float lod) {
  return textureLod(uPage, clamp(p / uRes, vec2(0.0), vec2(1.0)), lod);
}

vec4 soft(vec2 p, float r) {
  if (r < 0.4) return page(p, 0.0);
  float lod = max(0.0, log2(r * uDpr / 5.0));
  vec4 acc = page(p, lod);
  for (int i = 1; i < 16; i++) {
    float fi = float(i);
    float a = fi * 2.39996;
    acc += page(p + vec2(cos(a), sin(a)) * sqrt(fi / 16.0) * r, lod);
  }
  return acc / 16.0;
}

void main() {
  vec2 px = vUV * uRes;
  vec2 d = px - uO;
  float dist = length(d);
  vec2 dir = dist > 0.001 ? d / dist : vec2(0.0);
  // The field ends where nothing is moved any more: past it the page itself shows.
  float within = 1.0 - smoothstep(0.6 * uReach, uReach, dist);

  // Gather: read further out near the point, so the page there is drawn in towards it. The
  // softening rings it: the point is where something is about to stand, and the blur comes in around it.
  float near = exp(-dist / (uLean.y * uSpan));
  vec2 move = d * uGather * uLean.x * near;
  float blur = uHaze * uWave.x * uScale * near * near * smoothstep(48.0, 48.0 + 0.22 * uSpan, dist);

  // The crest pushes the page on as it passes and a weaker trough behind it pulls back, so the
  // surface ripples and springs flat. It runs out of the point, every way alike.
  float u = (dist - uFront) / uWidth;
  float crest = exp(-u * u);
  float trough = exp(-pow(abs((u + 2.6) / 1.4), 2.0));
  move -= dir * (crest * uWave.y - trough * uWave.z) * uRing * uScale;
  // Heaviest just behind the crest, easing out ahead of it and over a longer run behind.
  blur += uWave.w * uScale * uRing * exp(-pow(abs((u * 0.5 + 0.2) / 0.9), 2.0));

  move *= within;
  blur *= within;

  // The picture shows only where it differs from the page under it.
  float shown = smoothstep(0.2, 1.2, length(move) + blur);
  // What was pressed is left as it is, live: the page leans in around it.
  if (uKeep.z > 0.0) {
    vec2 q = abs(px - uKeep.xy) - uKeep.zw + uKeepR;
    // (A box of room around what was pressed lets the picture go softly, over its room: light
    // that reaches past the glass, a lit thumb's halo, fades there and is not cut off on a line.)
    shown *= smoothstep(-0.5 - uKeepSoft, 0.5, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uKeepR);
  }
  // Where it does not show, the picture is not read at all. (Only this: the lines above stay as
  // they are written. Keeping the ripple's own lines for when a ripple runs would spare three
  // exponentials a pixel, and the compiler then rounds one value in two million another way.)
  if (shown <= 0.0) {
    outColor = vec4(0.0);
    return;
  }

  vec2 sp = px + move;
  vec4 col = soft(sp, blur);

  // A hairline of colour either side of the crest, as soft as the page around it.
  float split = crest * uRing * uSplit * uScale * within;
  if (split > 0.3) {
    float lod = max(0.0, log2(blur * uDpr / 5.0));
    col.r = page(sp + dir * split, lod).r;
    col.b = page(sp - dir * split, lod).b;
  }

  outColor = vec4(col.rgb * shown, shown);
}`;function ep(){if(void 0!==o)return o;o=null;let e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1}),a=document.createElement("canvas"),r=a.getContext("2d");if(!t||!r)return null;let i=(e,a)=>{let r=t.createShader(e);return r?(t.shaderSource(r,a),t.compileShader(r),r):null},n=i(t.VERTEX_SHADER,ec),l=i(t.FRAGMENT_SHADER,em),s=t.createProgram();if(!n||!l||!s)return null;if(t.attachShader(s,n),t.attachShader(s,l),t.linkProgram(s),!t.getProgramParameter(s,t.LINK_STATUS)){for(let e of[n,l])t.getShaderParameter(e,t.COMPILE_STATUS)||console.warn("[liquid-glass] gather shader failed to compile",t.getShaderInfoLog(e));return null}t.useProgram(s),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let u=t.getAttribLocation(s,"aPos");t.enableVertexAttribArray(u),t.vertexAttribPointer(u,2,t.FLOAT,!1,0,0),t.uniform1i(t.getUniformLocation(s,"uPage"),0);let h={};for(let e of["uRes","uDpr","uO","uSpan","uReach","uScale","uGather","uHaze","uFront","uWidth","uRing","uLean","uWave","uSplit","uKeep","uKeepR","uKeepSoft"])h[e]=t.getUniformLocation(s,e);return e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-glass-gather",""),e.style.cssText="position:fixed;z-index:2147482999;pointer-events:none;margin:0",e.addEventListener("webglcontextlost",()=>{eg?.end(),o=null}),o={canvas:e,gl:t,at:h,tex:null,tw:0,th:0,picture:a,ctx:r}}let eg=null;function ex(e,t,a,r){if(!(!document.hidden&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&el()&&ep()))return null;let o=el(),i=ep();if(!o||!i)return null;let{canvas:n,gl:l,at:s,picture:u,ctx:h}=i,d=Math.max(120,t.span??420),f=1.15*d,c=Math.max(0,Math.floor(e.x-f)),m=Math.max(0,Math.ceil(t.above??0),Math.floor(e.y-f)),p=Math.min(innerWidth,Math.ceil(e.x+f)),g=Math.min(innerHeight,Math.ceil(e.y+f)),x=p-c,w=g-m;if(x<8||w<8)return null;let b=Math.min(1,devicePixelRatio||1,Math.sqrt(65e4/Math.max(1,x*w))),v=eg?.gather??0;eg?.end();let y=e=>e.hasAttribute("data-glass-skip")||!!t.skip?.(e),M=!1,S=()=>{M=!1,h.setTransform(b,0,0,b,0,0),h.fillStyle=ea(document.body),h.fillRect(0,0,x,w),U(h,document.body,{origin:{left:c,top:m},region:{left:c,top:m,right:p,bottom:g},skip:y,onStale:()=>void(M=!0)}),l.texSubImage2D(l.TEXTURE_2D,0,0,0,l.RGBA,l.UNSIGNED_BYTE,u),l.generateMipmap(l.TEXTURE_2D)};u.width=Math.round(x*b),u.height=Math.round(w*b),n.width=u.width,n.height=u.height,n.style.left=`${c}px`,n.style.top=`${m}px`,n.style.width=`${x}px`,n.style.height=`${w}px`,l.viewport(0,0,n.width,n.height),l.activeTexture(l.TEXTURE0),i.tex&&i.tw===u.width&&i.th===u.height?l.bindTexture(l.TEXTURE_2D,i.tex):(i.tex&&l.deleteTexture(i.tex),i.tex=l.createTexture(),l.bindTexture(l.TEXTURE_2D,i.tex),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MAG_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR_MIPMAP_LINEAR),l.texStorage2D(l.TEXTURE_2D,Math.floor(Math.log2(Math.max(u.width,u.height)))+1,l.RGBA8,u.width,u.height),i.tw=u.width,i.th=u.height),S();let T=performance.now(),R=J(d/600,.25,1),E=.5*f/Math.sqrt(28);l.uniform2f(s.uRes,x,w),l.uniform1f(s.uDpr,b),l.uniform2f(s.uO,e.x-c,e.y-m),l.uniform1f(s.uSpan,d),l.uniform1f(s.uReach,f),l.uniform1f(s.uScale,R),l.uniform1f(s.uWidth,E);let k=.45*d,A=(t.haze??16)*R;l.uniform2f(s.uLean,.16,.45),l.uniform4f(s.uWave,t.haze??16,22,8,14),l.uniform1f(s.uSplit,2);let C=t.keep&&parseFloat(getComputedStyle(t.keep).borderTopLeftRadius)||0,F=Math.max(0,t.soft??0),B="",P=()=>{let e=t.keep?.getBoundingClientRect(),a=e?`${e.left},${e.top},${e.width},${e.height}`:"";if(!e||a===B)return;B=a,l.uniform4f(s.uKeep,e.left+e.width/2-c,e.top+e.height/2-m,e.width/2,e.height/2),l.uniform1f(s.uKeepR,Math.min(e.width/2,e.height/2,C));let r=t.keep instanceof HTMLElement&&t.keep.offsetWidth?e.width/t.keep.offsetWidth:1;l.uniform1f(s.uKeepSoft,F*r)};l.uniform4f(s.uKeep,0,0,0,0),l.uniform1f(s.uKeepR,0),l.uniform1f(s.uKeepSoft,0),P();let L=performance.now(),D=!1,z=()=>{},I=()=>{D||(D=!0,z(),removeEventListener("scroll",_,{capture:!0}),removeEventListener("resize",I),n.remove(),eg===N&&(eg=null))},_=()=>{r?.()||I()},N={end:I,gather:v};eg=N;let X=!0;return addEventListener("scroll",_,{capture:!0,passive:!0}),addEventListener("resize",I),l.clearColor(0,0,0,0),l.clear(l.COLOR_BUFFER_BIT),document.body.appendChild(n),z=o.drive(()=>{if(D)return!1;let o=performance.now();!r?.()&&(M?S():o-T>=120&&(T=o,document.getAnimations().some(e=>{if("running"!==e.playState)return!1;let t=e.effect?.target;if(!t)return!1;for(let e=t;e;e=e.parentElement)if(y(e))return!1;let a=t.getBoundingClientRect();return a.width>0&&a.height>0&&a.right>c&&a.left<p&&a.bottom>m&&a.top<g})&&S())),t.keep?.isConnected&&!r?.()&&P();let i=a(o-L,v,f);if(!i)return I(),!1;N.gather=i.gather;let u=i.ring>0?f:function(e,t,a,r){let o=r=>r*e*Math.exp(-r/a)+t*Math.exp(-2*r/a);if(e*a/Math.E+t*Math.exp(-96/a)<.19)return 0;if(o(r)>=.19)return r;let i=Math.min(a,r);if(.19>o(i))return i;let n=r;for(let e=0;e<24;e++){let e=(i+n)/2;o(e)>=.19?i=e:n=e}return n}(.16*Math.abs(i.gather),Math.abs(i.haze)*A,k,f);if(u<=0)return X||(X=!0,l.clearColor(0,0,0,0),l.clear(l.COLOR_BUFFER_BIT)),!0;X=!1,l.uniform1f(s.uGather,i.gather),l.uniform1f(s.uHaze,i.haze),l.uniform1f(s.uFront,i.front),l.uniform1f(s.uRing,i.ring),l.clearColor(0,0,0,0),l.clear(l.COLOR_BUFFER_BIT);let h=Math.max(0,Math.floor((e.x-c-u-1)*b)),d=Math.min(n.width,Math.ceil((e.x-c+u+1)*b)),x=Math.max(0,Math.floor((e.y-m-u-1)*b)),w=Math.min(n.height,Math.ceil((e.y-m+u+1)*b)),R=d-h<n.width||w-x<n.height;return R&&(l.enable(l.SCISSOR_TEST),l.scissor(h,n.height-w,Math.max(0,d-h),Math.max(0,w-x))),l.drawArrays(l.TRIANGLES,0,3),R&&l.disable(l.SCISSOR_TEST),!0}),{end:I,canvas:n}}let ew={colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},eb={colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]};function ev(e){return e.anticipation+Math.max(.6*e.travel,e.linger+e.rimFade,e.linger+e.hairlineLinger+e.hairlineFade,e.particleLife)}function ey(e,t,a,r){let o=(e,t,a)=>{let r=1-e;return 3*r*r*e*t+3*r*e*e*a+e*e*e};return i=>{if(i<=0)return 0;if(i>=1)return 1;let n=0,l=1;for(let t=0;t<24;t++){let t=(n+l)/2;o(t,e,a)<i?n=t:l=t}return o((n+l)/2,t,r)}}let eM=ey(.22,1,.36,1),eS=[.22,1,.36,1],eT=eM,eR=ey(.42,0,.58,1),eE=(e,t,a)=>{let r=Math.min(Math.max((a-e)/(t-e),0),1);return r*r*(3-2*r)};function ek(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}let eA=new Float32Array(21),eC=(e,t,a)=>{let r=43758.5453*Math.sin(e*t+a);return r-Math.floor(r)},eF=(e,t,a)=>{let r=43758.5453*Math.sin(12.9898*e+78.233*t+37.719*a);return r-Math.floor(r)};function eB(e){let t=e=>{let t=e/255;return t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)},[a,r,o]=[t(e[0]),t(e[1]),t(e[2])],i=Math.cbrt(.4122214708*a+.5363325363*r+.0514459929*o),n=Math.cbrt(.2119034982*a+.6806995451*r+.1073969566*o),l=Math.cbrt(.0883024619*a+.2817188376*r+.6299787005*o);return[.2104542553*i+.793617785*n-.0040720468*l,1.9779984951*i-2.428592205*n+.4505937099*l,.0259040371*i+.7827717662*n-.808675766*l]}let eP=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,eL=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uStep;
uniform float uSigma;
out vec4 outColor;
void main() {
  float r = ceil(uSigma * 3.0);
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (float i = -48.0; i <= 48.0; i += 1.0) {
    if (abs(i) > r) continue;
    float w = exp(-0.5 * i * i / (uSigma * uSigma));
    acc += texture(uTex, vUv + uStep * i) * w;
    wsum += w;
  }
  outColor = acc / wsum;
}`,eD=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,ez=`#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uPx;
uniform float uF[19];
uniform sampler2D uC0;
uniform sampler2D uC1;
uniform sampler2D uC2;
uniform sampler2D uR0;
uniform sampler2D uR1;
uniform sampler2D uR2;
uniform int uContent;
uniform int uRevealed;
uniform int uLens;
uniform int uLive;
uniform int uSame;
uniform int uRound;
uniform float uFloor;
uniform float uRelease;
uniform float uAmplitude;
uniform float uLensWidth;
uniform float uAberration;
uniform float uBlur;
uniform float uBlurAhead;
uniform float uBlurBehind;
uniform float uNear;
uniform vec3 uPal[9];
uniform int uPalCount;
uniform vec3 uAhead;
uniform vec3 uBehind;
uniform float uLead;
uniform float uTail;
uniform float uStrength;
uniform float uRimWidth;
uniform float uRimSoftness;
uniform float uCorner;
uniform float uUneven;
uniform float uPulse;
uniform float uHairW;
uniform float uHairO;
uniform float uHairWhite;
uniform vec3 uLumps[7];
out vec4 outColor;

const float coverZone = 60.0;
const float PI = 3.14159265;

struct Field { float d; vec2 n; vec2 q; vec2 raw; float g; };

float heldAt(vec2 p) {
  if (uF[16] <= 0.0) return 1.0;
  return smoothstep(uF[16] * 0.9, uF[16] * 1.8, length(p - vec2(uF[0], uF[1])));
}

Field fieldAt(vec2 p) {
  vec2 raw = p - vec2(uF[0], uF[1]);
  float cs = cos(uF[14]), sn = sin(uF[14]);
  vec2 q = vec2(cs * raw.x + sn * raw.y, -sn * raw.x + cs * raw.y);
  float spine = uF[2], radius = uF[3], squash = uF[4], time = uF[5], swell = uF[7];
  float mx = q.x * squash;
  vec2 v = vec2(max(abs(mx) - spine, 0.0), q.y);
  float l = max(length(v), 1e-3);
  vec2 grad = vec2(v.x * sign(q.x) * squash, v.y) / l;
  float g = max(length(grad), 1e-3);
  float bend;
  if (uF[15] > 0.5) {
    float a = atan(q.y, q.x);
    bend = 0.62 * sin(2.0 * a + time * 1.1) + 0.38 * sin(3.0 * a - time * 1.5 + 1.7);
  } else {
    float s = mx * 0.0058;
    bend = 0.62 * sin(s + time * 1.1) + 0.38 * sin(s * 2.1 - time * 1.5 + 1.7);
  }
  vec2 n = grad / g;
  Field o;
  o.d = (l - radius) / g + swell * bend;
  o.n = vec2(cs * n.x - sn * n.y, sn * n.x + cs * n.y);
  o.q = q;
  o.raw = raw;
  o.g = g;
  return o;
}

/* The progressive blur, as the stacked blurred copies: near over sharp, far
   over that, each taking over where the last ends.

   Every read names its level. These calls sit inside branches that differ
   from one pixel to the next, where the derivatives a plain texture() picks
   its mip level from are undefined: along each branch's boundary it would
   read a far smaller level, and draw the boundary as a thin dotted line. */
vec3 side(sampler2D a, sampler2D b, sampler2D c, vec2 s, float tn, float tf) {
  vec2 uv = clamp(s, vec2(0.5), uSize - 0.5) / uSize;
  vec3 col = textureLod(a, uv, 0.0).rgb;
  if (tn > 0.0) col = mix(col, textureLod(b, uv, 0.0).rgb, tn);
  if (tf > 0.0) col = mix(col, textureLod(c, uv, 0.0).rgb, tf);
  return col;
}

const vec3 spectrum[5] = vec3[5](
  vec3(0.571, 0.0, 0.0), vec3(0.343, 0.206, 0.0), vec3(0.086, 0.588, 0.086), vec3(0.0, 0.206, 0.343), vec3(0.0, 0.0, 0.571)
);

vec3 lensed(int which, vec2 s, vec2 split, float tn, float tf) {
  if (dot(split, split) < 0.0625) {
    return which == 0 ? side(uC0, uC1, uC2, s, tn, tf) : side(uR0, uR1, uR2, s, tn, tf);
  }
  vec3 o = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float along = float(i) / 4.0 * 2.0 - 1.0;
    vec3 c = which == 0 ? side(uC0, uC1, uC2, s + split * along, tn, tf) : side(uR0, uR1, uR2, s + split * along, tn, tf);
    o += c * spectrum[i];
  }
  return o;
}

float continuousRectSDF(vec2 p, vec2 halfSize, float radius) {
  float a = min(radius * 1.528665, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - a);
  if (q.x <= 0.0 || q.y <= 0.0) return max(abs(p.x) - halfSize.x, abs(p.y) - halfSize.y);
  const float n = 3.26;
  vec2 u = q / a;
  float norm = pow(pow(u.x, n) + pow(u.y, n), 1.0 / n);
  vec2 gg = pow(u / max(norm, 1e-4), vec2(n - 1.0));
  return (norm - 1.0) * a / max(length(gg), 1e-3);
}

/* The area's edge: the continuous corners of an iOS screen, or the circular
   ones CSS draws. */
float edgeSDF(vec2 p, vec2 halfSize, float radius) {
  if (uRound == 0) return continuousRectSDF(p, halfSize, radius);
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 perimeterAt(vec2 p, vec2 halfSize, float r) {
  float ex = max(halfSize.x - r, 0.0);
  float ey = max(halfSize.y - r, 0.0);
  float arc = 0.5 * PI * r;
  float P = 4.0 * (ex + ey + arc);
  float ax = abs(p.x), ay = abs(p.y);
  if (ax > ex && ay > ey) {
    vec2 v = p - vec2(sign(p.x) * ex, sign(p.y) * ey);
    float a, base;
    if (p.x >= 0.0 && p.y < 0.0) { a = atan(v.x, -v.y); base = ex; }
    else if (p.x >= 0.0) { a = atan(v.y, v.x); base = ex + arc + 2.0 * ey; }
    else if (p.y >= 0.0) { a = atan(-v.x, v.y); base = 3.0 * ex + 2.0 * arc + 2.0 * ey; }
    else { a = atan(-v.y, -v.x); base = 3.0 * ex + 3.0 * arc + 4.0 * ey; }
    return vec2(base + r * clamp(a, 0.0, 0.5 * PI), P);
  }
  bool sideHit = ax > ex ? true : (ay > ey ? false : (halfSize.x - ax) < (halfSize.y - ay));
  if (sideHit) return vec2(p.x >= 0.0 ? ex + arc + (p.y + ey) : 3.0 * ex + 3.0 * arc + 2.0 * ey + (ey - p.y), P);
  return vec2(p.y < 0.0 ? (p.x >= 0.0 ? p.x : P + p.x) : ex + 2.0 * arc + 2.0 * ey + (ex - p.x), P);
}

float rimThickness(float s, float P) {
  float t = 0.08;
  for (int i = 0; i < 7; i++) {
    float ds = s - uLumps[i].x;
    ds -= P * floor(ds / P + 0.5);
    float k = ds / uLumps[i].y;
    t += uLumps[i].z * exp(-k * k);
  }
  return t / 1.0498;
}

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }

vec3 paletteAt(float u) {
  float x = fract(u) * float(uPalCount);
  int i = min(int(x), uPalCount - 1);
  int j = i + 1 == uPalCount ? 0 : i + 1;
  float m = fract(x);
  m = m * m * (3.0 - 2.0 * m);
  return mix(uPal[i], uPal[j], m);
}

vec3 oklabToSRGB(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  vec3 lin = clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0, 1.0);
  return mix(12.92 * lin, 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), lin));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) * (uSize.x / uPx.x);

  if (uLive == 0) {
    outColor = vec4(uRevealed == 1 ? textureLod(uR0, p / uSize, 0.0).rgb : textureLod(uC0, p / uSize, 0.0).rgb, 1.0);
    return;
  }

  Field w = fieldAt(p);
  float energy = uF[6], gravity = uF[10];
  float held = heldAt(p);

  // ─── The two screens, through the swell (waveLens) ───
  vec2 s = p;
  vec2 split = vec2(0.0);
  if (uLens == 1) {
    float u = w.d / (uLensWidth * (w.d > 0.0 ? 0.85 : 1.5));
    float lift = exp(-u * u);
    float r = max(length(w.raw), 1.0);
    vec2 swollen = w.n * energy * uAmplitude * lift * held;
    vec2 inward = w.raw / r;
    s = p - swollen + inward * gravity * exp(-r / 900.0) * held;
    split = (swollen - inward * gravity * exp(-r / 240.0) * held) * uAberration;
  }
  // The progressive blur, read where the pixel is (waveBlurMask).
  float bu = w.d / (w.d > 0.0 ? uBlurAhead : uBlurBehind);
  float radius = energy * uBlur * exp(-bu * bu) * held;
  float tn = clamp(radius / max(uNear, 1e-3), 0.0, 1.0);
  tn = tn * tn * (3.0 - 2.0 * tn);
  float tf = clamp((radius - uNear) / max(uBlur - uNear, 1e-3), 0.0, 1.0);
  tf = tf * tf * (3.0 - 2.0 * tf);

  float cover = 1.0;
  if (uContent == 1 && uF[17] > 0.5) cover = smoothstep(-coverZone, coverZone, w.d);
  if (uContent == 0) cover = 0.0;

  // How much of this pixel the canvas owns. All of it when opaque; over a
  // page, only what the wave changes: where the lens moves, splits or blurs
  // the screen, and where the revealed screen has taken over from the
  // content the page is still showing. Each reaches 1 well before its
  // effect can be seen, so the hand-over to the page has no seam.
  float own = uFloor;
  if (own < 1.0) {
    float moved = max(smoothstep(0.03, 0.4, length(s - p)), smoothstep(0.03, 0.4, length(split)));
    own = max(own, max(moved, smoothstep(0.0, 0.6, radius)));
    // (Ours, for a whole page: behind the front the page itself is the revealed screen already, so
    // the canvas lets go of it uRelease points behind the front. 0: it keeps all of it, as the package does.)
    float kept = uRelease > 0.0 ? smoothstep(-uRelease - 40.0, -uRelease, w.d) : 1.0;
    if (uSame == 0 && uContent == 1) own = max(own, (1.0 - smoothstep(0.9, 1.0, cover)) * kept);
  }

  vec3 col = vec3(0.0);
  if (own > 0.0) {
    if (uSame == 1) {
      col = lensed(0, s, split, tn, tf);
    } else {
      bool showRevealed = uRevealed == 1 && w.d <= coverZone + 6.0 && cover < 1.0;
      if (showRevealed) col = lensed(1, s, split, tn, tf);
      if (cover > 0.0) col = mix(col, lensed(0, s, split, tn, tf), cover);
    }
  }

  // ─── The colour (waveBand) ───
  float d = w.d, time = uF[5], glow = uF[11], rim = uF[13];
  vec2 c = p - uSize * 0.5;
  float inset = max(-edgeSDF(c, uSize * 0.5, uCorner), 0.0);
  bool nearEdge = rim > 0.0 && inset < max(uRimWidth * 2.2 * (1.0 + 1.9 * uUneven), uHairW * 0.5 + 0.75);
  if (glow <= 0.0 && !nearEdge) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  bool ring = uF[15] > 0.5;
  float turn = atan(w.q.y, w.q.x);
  float along = w.q.x * 0.0068;
  float lobes = ring
    ? 0.5 + 0.5 * sin(2.0 * turn + time * 1.4) * cos(turn - time * 0.7 + 1.2)
    : 0.5 + 0.5 * sin(along * 1.3 + time * 1.4) * cos(along * 0.6 - time * 0.7 + 1.2);
  float bandA = 0.0;
  if (glow > 0.0 && d < uLead) {
    if (d >= 0.0) {
      float k = 1.0 - d / uLead;
      bandA = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
    } else {
      bandA = pow(1.0 - clamp(-d / (uTail * mix(0.6, 1.3, lobes)), 0.0, 1.0), 2.3);
    }
    bandA *= glow * uStrength * mix(0.6, 1.0, exp(-inset / 140.0)) * held;
  }
  float aroundA = atan(c.y / uSize.y, c.x / uSize.x);
  float rimA = 0.0;
  float hairA = 0.0;
  float shimmer = 0.5;
  if (nearEdge) {
    vec2 edge = perimeterAt(c, uSize * 0.5, uCorner);
    float thickness = 1.0;
    if (uUneven > 0.0) thickness = max(1.0 + (rimThickness(edge.x, edge.y) - 1.0) * uUneven, 0.04);
    float hk = inset / (uRimWidth * thickness);
    float hug = exp(-hk * hk);
    float reached = 1.0 - smoothstep(-uLead * 0.7, uLead * 0.5, d);
    float kept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[12]) / w.g);
    shimmer = 0.5 + 0.5 * sin(time * 3.4 - edge.x / edge.y * 4.0 * PI);
    rimA = hug * reached * kept * rim * mix(1.0, 0.7 + 0.3 * shimmer, uPulse);
    if (uHairW > 0.0) {
      float line = 1.0 - smoothstep(uHairW * 0.5, uHairW * 0.5 + 0.75, inset);
      float hairKept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[18]) / w.g);
      hairA = line * reached * hairKept * rim * uHairO
        * mix(0.5, 1.0, smoothstep(0.1, 1.5, thickness))
        * mix(1.0, 0.55 + 0.45 * shimmer, uPulse);
    }
  }
  float a = 1.0 - (1.0 - bandA) * (1.0 - rimA);
  float total = 1.0 - (1.0 - a) * (1.0 - hairA);
  if (total <= 0.0005) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  float flow = 0.62 + (ring ? turn / (2.0 * PI) : along * 0.2) + time * 0.13 + d * 0.0015 + (ring ? 0.0 : 0.05 * sin(w.q.y * 0.009 + time));
  vec3 lab = paletteAt(flow);
  lab = mix(lab, uAhead, 0.5 * exp(-pow(abs((d - 30.0) / 50.0), 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow(abs((d + 84.0) / 72.0), 2.0)));
  lab.yz *= 1.22;
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * exp(-pow(abs((d + 8.0) / 26.0), 2.0)));
  vec3 rimLab = paletteAt(aroundA / (2.0 * PI) + time * (0.12 + 0.25 * uPulse) + inset * 0.0012);
  rimLab.yz *= 1.1;
  lab = mix(lab, rimLab, rimA / (rimA + bandA + 1e-4));
  vec3 rgb = oklabToSRGB(lab);
  if (hairA > 0.0) {
    vec3 hair = mix(oklabToSRGB(rimLab), vec3(1.0), uHairWhite * (0.5 + 0.5 * shimmer));
    rgb = (rgb * a * (1.0 - hairA) + hair * hairA) / total;
  }
  float noise = dither(gl_FragCoord.xy) * 2.0 / 255.0;
  // The colour over the screens, as the band view over the transition —
  // premultiplied, so it lies as well over the page where the canvas is clear.
  float over = clamp(total + noise, 0.0, 1.0);
  outColor = vec4(col * own * (1.0 - over) + clamp(rgb + noise, 0.0, 1.0) * over, 1.0 - (1.0 - own) * (1.0 - over));
}`,eU=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,eI=`#version 300 es
precision highp float;
in float vA;
uniform float uScale;
uniform float uPoint;
out vec4 outColor;
void main() {
  float a = fract(vA);
  float size = floor(vA) / 10.0;
  float r = length(gl_PointCoord - 0.5) * uPoint;
  float edge = size * uScale * 0.5;
  float cov = clamp(edge - r + 0.5, 0.0, 1.0);
  outColor = vec4(vec3(1.0) * a * cov, a * cov);
}`;function e_(e,t,a){let r=e.createShader(t);if(e.shaderSource(r,a),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw Error(`${t===e.VERTEX_SHADER?"vertex":"fragment"} shader: ${e.isContextLost()?"context lost":e.getShaderInfoLog(r)}`);return r}function eN(e,t,a){let r=e.createProgram();if(e.attachShader(r,e_(e,e.VERTEX_SHADER,t)),e.attachShader(r,e_(e,e.FRAGMENT_SHADER,a)),e.bindAttribLocation(r,0,"aPos"),e.bindAttribLocation(r,0,"aDot"),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw Error(e.getProgramInfoLog(r)||"link");let o=new Map;return{p:r,loc:t=>(o.has(t)||o.set(t,e.getUniformLocation(r,t)),o.get(t))}}let eX=["uC0","uC1","uC2","uR0","uR1","uR2"];function eW(e){return{w:e.naturalWidth||e.videoWidth||e.displayWidth||e.width||1,h:e.naturalHeight||e.videoHeight||e.displayHeight||e.height||1}}class eO{canvas;gl;quad;dots;main;blur;copy;dot;screens;blank;sizePt;farBlur;field;dotsSize;pal;palKey;ahead;behind;alpha;ok;constructor(e,t={}){this.canvas=e,this.screens={content:null,revealed:null},this.blank=null,this.sizePt={w:1,h:1},this.farBlur=-1,this.field=new Float32Array(19),this.dotsSize=0,this.pal=new Float32Array(27),this.palKey=null,this.ahead=new Float32Array(3),this.behind=new Float32Array(3),this.scratches=new Map,this.alpha=!!t.alpha;const a=e.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(this.ok=!!a,this.gl=a,!a){this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null;return}this.main=eN(a,eP,ez),this.blur=eN(a,eP,eL),this.copy=eN(a,eP,eD),this.dot=eN(a,eU,eI),this.quad=a.createBuffer(),a.bindBuffer(a.ARRAY_BUFFER,this.quad),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),a.STATIC_DRAW),this.dots=a.createBuffer()}get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(e){return!!this.screens[e]}texture(e,t,a,r=!1){let o=this.gl,i=o.createTexture();return o.bindTexture(o.TEXTURE_2D,i),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a?o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,a):o.texImage2D(o.TEXTURE_2D,0,o.RGBA,e,t,0,o.RGBA,o.UNSIGNED_BYTE,null),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,r?o.LINEAR_MIPMAP_LINEAR:o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),r&&o.generateMipmap(o.TEXTURE_2D),i}target(e,t){let a=this.gl,r=this.texture(e,t),o=a.createFramebuffer();return a.bindFramebuffer(a.FRAMEBUFFER,o),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,r,0),{tex:r,fb:o,w:e,h:t}}drop(e){e&&(this.gl.deleteTexture(e.tex),this.gl.deleteFramebuffer(e.fb))}quadDraw(e){let t=this.gl;t.useProgram(e.p),t.bindBuffer(t.ARRAY_BUFFER,this.quad),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),t.drawArrays(t.TRIANGLE_STRIP,0,4)}blurred(e,t,a,r,o){let i=this.gl,n=r*(t/this.sizePt.w),l=Math.max(1,Math.round(n/5)),s=Math.max(1,Math.round(t/l)),u=Math.max(1,Math.round(a/l)),h=o;h&&h.w===s&&h.h===u||(this.drop(h),h=this.target(s,u));let d=this.scratch(s,u);return i.viewport(0,0,s,u),i.bindFramebuffer(i.FRAMEBUFFER,h.fb),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,e),i.useProgram(this.copy.p),i.uniform1i(this.copy.loc("uTex"),0),i.uniform1f(this.copy.loc("uLod"),Math.log2(l)),this.quadDraw(this.copy),i.useProgram(this.blur.p),i.uniform1i(this.blur.loc("uTex"),0),i.uniform1f(this.blur.loc("uSigma"),Math.max(n/l,.01)),i.bindFramebuffer(i.FRAMEBUFFER,d.fb),i.bindTexture(i.TEXTURE_2D,h.tex),i.uniform2f(this.blur.loc("uStep"),1/s,0),this.quadDraw(this.blur),i.bindFramebuffer(i.FRAMEBUFFER,h.fb),i.bindTexture(i.TEXTURE_2D,d.tex),i.uniform2f(this.blur.loc("uStep"),0,1/u),this.quadDraw(this.blur),i.bindFramebuffer(i.FRAMEBUFFER,null),h}scratches;scratch(e,t){let a=`${e}x${t}`,r=this.scratches.get(a);return r||(r=this.target(e,t),this.scratches.set(a,r)),r}setScreen(e,t,a,r,o="content"){if(!this.ok)return;let i=this.gl,{w:n,h:l}=eW(e);this.sizePt.w=t,this.sizePt.h=a;let s=this.screens[o];s&&(s.w!==n||s.h!==l)&&(this.dropScreen(s),s=null),s?(i.bindTexture(i.TEXTURE_2D,s.sharp),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,e),i.generateMipmap(i.TEXTURE_2D)):s={sharp:this.texture(n,l,e,!0),near:null,far:null,w:n,h:l},s.near=this.blurred(s.sharp,s.w,s.h,7,s.near),s.far=this.blurred(s.sharp,s.w,s.h,Math.max(r,7),s.far),this.screens[o]=s,this.farBlur=r}setSize(e,t){this.sizePt.w=Math.max(e,1),this.sizePt.h=Math.max(t,1)}clearScreen(e){this.ok&&(this.dropScreen(this.screens[e]),this.screens[e]=null)}dropScreen(e){e&&(this.gl.deleteTexture(e.sharp),this.drop(e.near),this.drop(e.far))}patchScreen(e,t,a,r){if(!this.ok)return;let o=this.screens[e];if(!o)return;let{w:i,h:n}=eW(t);if(a<0||r<0||a+i>o.w||r+n>o.h)return;let l=this.gl;l.bindTexture(l.TEXTURE_2D,o.sharp),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),l.texSubImage2D(l.TEXTURE_2D,0,a,r,l.RGBA,l.UNSIGNED_BYTE,t),l.generateMipmap(l.TEXTURE_2D)}reblur(e){if(!this.ok)return;let t=this.screens[e];t&&(t.near=this.blurred(t.sharp,t.w,t.h,7,t.near),t.far=this.blurred(t.sharp,t.w,t.h,Math.max(this.farBlur,7),t.far))}setBlur(e){if(this.ok&&e!==this.farBlur)for(let t of(this.farBlur=e,[this.screens.content,this.screens.revealed]))t&&(t.far=this.blurred(t.sharp,t.w,t.h,Math.max(e,7),t.far))}clear(){if(!this.ok)return;let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,this.canvas.width,this.canvas.height),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){let e=this.gl;this.blank=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.blank),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST)}return this.blank}render(e,t,a,r,o={}){if(!this.ok)return;let i=this.screens.content;if(!i&&!this.alpha)return;if(!e&&this.alpha)return void this.clear();let n=o.same?i:this.screens.revealed??i,l=this.gl,s=this.canvas.width,u=this.canvas.height;l.bindFramebuffer(l.FRAMEBUFFER,null),l.viewport(0,0,s,u),l.disable(l.BLEND);let h=this.main;l.useProgram(h.p);let d=i?null:this.blankTexture();for(let e=0;e<6;e++){let t=e<3?i:n,a=t?e%3==0?t.sharp:e%3==1?t.near.tex:t.far.tex:d;l.activeTexture(l.TEXTURE0+e),l.bindTexture(l.TEXTURE_2D,a),l.uniform1i(h.loc(eX[e]),e)}l.uniform2f(h.loc("uSize"),this.sizePt.w,this.sizePt.h),l.uniform2f(h.loc("uPx"),s,u);let f=!!e;if(l.uniform1i(h.loc("uLive"),+!!f),!e){l.uniform1i(h.loc("uRevealed"),0),this.quadDraw(h);return}let c=i?Math.min(Math.max(o.gain??1,0),1):0,m=e.energy*c,p=e.gravity*c,g=this.field;g[0]=e.ox,g[1]=e.oy,g[2]=e.spine,g[3]=e.radius,g[4]=e.squash,g[5]=e.time,g[6]=m,g[7]=e.swell,g[8]=e.width,g[9]=e.height,g[10]=p,g[11]=e.glow,g[12]=e.clearRadius,g[13]=e.rim,g[14]=e.tilt,g[15]=+!!e.ring,g[16]=e.hold,g[17]=+!!e.launched,g[18]=e.hairClearRadius,l.uniform1fv(h.loc("uF"),g);let x=m>0;l.uniform1i(h.loc("uContent"),+!e.hasCleared),l.uniform1i(h.loc("uRevealed"),+!!e.launched),l.uniform1i(h.loc("uLens"),x||p>0?1:0),l.uniform1i(h.loc("uSame"),o.same||n===i?1:0),l.uniform1i(h.loc("uRound"),+!!o.round),l.uniform1f(h.loc("uFloor"),Math.min(Math.max(o.floor??+!this.alpha,0),1)),l.uniform1f(h.loc("uRelease"),Math.max(o.release??0,0)),l.uniform1f(h.loc("uAmplitude"),t.amplitude),l.uniform1f(h.loc("uLensWidth"),t.lensWidth),l.uniform1f(h.loc("uAberration"),t.aberration),l.uniform1f(h.loc("uBlur"),x?Math.max(t.blur,7):0),l.uniform1f(h.loc("uBlurAhead"),t.blurAhead),l.uniform1f(h.loc("uBlurBehind"),t.blurBehind),l.uniform1f(h.loc("uNear"),7);let w=Math.min(t.palette.colors.length,9);if(this.palKey!==t.palette){this.palKey=t.palette;for(let e=0;e<w;e++)this.pal.set(eB(t.palette.colors[e]),3*e);this.ahead.set(eB(t.palette.ahead)),this.behind.set(eB(t.palette.behind))}if(l.uniform3fv(h.loc("uPal"),this.pal),l.uniform1i(h.loc("uPalCount"),Math.max(w,1)),l.uniform3fv(h.loc("uAhead"),this.ahead),l.uniform3fv(h.loc("uBehind"),this.behind),l.uniform1f(h.loc("uLead"),t.lead),l.uniform1f(h.loc("uTail"),t.tail),l.uniform1f(h.loc("uStrength"),t.strength),l.uniform1f(h.loc("uRimWidth"),t.rimWidth),l.uniform1f(h.loc("uRimSoftness"),t.rimSoftness),l.uniform1f(h.loc("uCorner"),t.cornerRadius),l.uniform1f(h.loc("uUneven"),t.rimUnevenness),l.uniform1f(h.loc("uPulse"),t.rimPulse),l.uniform1f(h.loc("uHairW"),t.hairlineWidth),l.uniform1f(h.loc("uHairO"),t.hairlineOpacity),l.uniform1f(h.loc("uHairWhite"),t.hairlineWhite),l.uniform3fv(h.loc("uLumps"),a),this.quadDraw(h),r&&r.count>0){let e=this.dot;l.enable(l.BLEND),l.blendFunc(l.ONE,l.ONE_MINUS_SRC_ALPHA),l.useProgram(e.p),l.uniform2f(e.loc("uSize"),this.sizePt.w,this.sizePt.h);let a=s/this.sizePt.w;l.uniform1f(e.loc("uScale"),a),l.uniform1f(e.loc("uPoint"),Math.ceil((t.particleSize+1)*a)+2),l.bindBuffer(l.ARRAY_BUFFER,this.dots),this.dotsSize<r.data.length&&(l.bufferData(l.ARRAY_BUFFER,r.data.byteLength,l.DYNAMIC_DRAW),this.dotsSize=r.data.length),l.bufferSubData(l.ARRAY_BUFFER,0,r.data,0,3*r.count),l.enableVertexAttribArray(0),l.vertexAttribPointer(0,3,l.FLOAT,!1,0,0),l.drawArrays(l.POINTS,0,r.count),l.disable(l.BLEND)}}prime(e,t,a,r,o={}){if(!this.ok)return;let i=this.gl;i.enable(i.SCISSOR_TEST),i.scissor(0,0,1,1),this.render(e,t,a,r,o),i.disable(i.SCISSOR_TEST),this.clear()}dispose(){if(!this.ok)return;let e=this.gl;for(let t of(this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&e.deleteTexture(this.blank),this.blank=null,this.scratches.values()))this.drop(t);for(let t of(this.scratches.clear(),[this.main,this.blur,this.copy,this.dot]))e.deleteProgram(t.p);e.deleteBuffer(this.quad),e.deleteBuffer(this.dots)}}let e$=["top","bottom","left","right","center"],eq={look:"wave",wave:{},letGo:240,from:"top",colors:null,edge:0,tones:1,soft:0,dusk:0,wake:600,line:30,dots:.5,linger:.5,drag:.2,dragCurve:3,dragHaze:1,warm:3e3,gather:1500,hold:1.35,strike:1.8,sink:0,beat:0,snap:700,ripple:1,rippleRun:900,release:1200,run:1700,ramp:140,peek:.08,tight:15,curve:.4,alpha:1.1,brightness:1.8,dim:1.8,swell:.3,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},eG=`
html[data-sweep] { view-transition-name: root !important; }
html[data-sweep] [data-sweep-unnamed] { view-transition-name: none !important; }
html[data-sweep] [data-glass-gather] { view-transition-name: sweep-lean !important; }
html[data-sweep] [data-sweep-band] { view-transition-name: sweep-band !important; }
html[data-sweep] [data-sweep-kept] { view-transition-name: sweep-keep !important; }
@keyframes sweep-hold { from { opacity: 1; } to { opacity: 1; } }
html[data-sweep]::view-transition { pointer-events: none; }
html[data-sweep]::view-transition-group(*) { animation: sweep-hold 86400s linear both; }
html[data-sweep]::view-transition-image-pair(*) { isolation: auto; }
html[data-sweep]::view-transition-old(*),
html[data-sweep]::view-transition-new(*) { animation: none; mix-blend-mode: normal; opacity: 1; }
html[data-sweep]::view-transition-old(root) { z-index: 2; }
html[data-sweep]::view-transition-new(root) { z-index: 1; }
html[data-sweep]::view-transition-group(sweep-lean) { z-index: 2147483645; }
html[data-sweep]::view-transition-group(sweep-band) { z-index: 2147483646; }
html[data-sweep]::view-transition-group(sweep-keep) { z-index: 2147483647; }
html[data-sweep]::view-transition-old(sweep-lean),
html[data-sweep]::view-transition-old(sweep-band),
html[data-sweep]::view-transition-old(sweep-keep) { display: none; }
html[data-sweep]::view-transition-old(sweep-keep):only-child { display: block; }
`,eH=["pointerdown","wheel","keydown"],eY=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,eK=`
precision mediump float;
uniform vec2  uRes;
uniform float uTime;
uniform float uProgress;    // 0..1 along the travel
uniform float uAlpha;
uniform float uTight;
uniform vec2  uTravel;      // where the crest starts and ends, in screens from the side it leaves
uniform float uFrom;        // 0 top, 1 bottom, 2 left, 3 right, 4 a ring from uOrigin
uniform vec2  uOrigin;      // where the ring opens, in pixels from the top left corner
uniform float uEdge;        // how far in from the edges its colour is left, in pixels (0: none)
uniform float uWake;        // how long the wake behind the front is, in pixels (0: a crest)
uniform float uLine;        // how thick the pale line at the front is, in pixels
uniform float uDots;        // how many specks of light the wake carries, 0..1
uniform float uDpr;
uniform float uLinger;      // how far past an edge the front is when its colour has gone, in screens
uniform vec4  uUnder;       // what a ring comes out from under: its centre and half size, in pixels (no size: nothing)
uniform float uUnderR;      // its corner radius, in pixels
uniform float uUnderA;      // 0..1, how much of it is still kept clear of the band
uniform float uDusk;        // 0..1, how much the page away from uOrigin darkens (while it leans in)
uniform float uTones;       // how far the colours run across the band and along it
uniform float uStops;       // 1: four colours of its own, 0: the palette
uniform vec3  uC0;
uniform vec3  uC1;
uniform vec3  uC2;
uniform vec3  uC3;
uniform float uHue;
uniform float uBrightness;
uniform float uSwell;
uniform float uCurve;       // how far the ends trail the middle, in screen heights
uniform float uCenter;      // where the curve centres, 0..1 across
uniform vec3  uPalA;
uniform vec3  uPalB;
uniform vec3  uPalC;
uniform vec3  uPalD;

#define PI 3.14159265359

vec3 pal(float t) {
  if (uStops < 0.5) return uPalA + uPalB * cos(2.0 * PI * (uPalC * t + uPalD));
  // Four colours in a ring, each run into the next.
  float f = fract(t) * 4.0;
  float k = smoothstep(0.0, 1.0, fract(f));
  if (f < 1.0) return mix(uC0, uC1, k);
  if (f < 2.0) return mix(uC1, uC2, k);
  if (f < 3.0) return mix(uC2, uC3, k);
  return mix(uC3, uC0, k);
}

// The page under the band darkens a little while it leans in, least at the point it leans towards.
vec4 dusked(vec4 c) {
  if (uDusk <= 0.0) return c;
  vec2 at = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float near = exp(-distance(at, uOrigin) / (0.45 * min(uRes.x, uRes.y)));
  return vec4(c.rgb, c.a + (1.0 - c.a) * uDusk * (1.0 - near));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 s = vec2(uv.x, 1.0 - uv.y);   // from the top left corner
  // What a ring comes out from under is left clear: the band is drawn around it, not over it.
  float clear = 1.0;
  if (uUnder.z > 0.0) {
    vec2 q = abs(s * uRes - uUnder.xy) - uUnder.zw + uUnderR;
    float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uUnderR;
    clear = mix(1.0, smoothstep(-0.5 * uDpr, 0.5 * uDpr, edge), uUnderA);
  }
  float pos = uTravel.x + uProgress * (uTravel.y - uTravel.x);
  float cross = s.x;
  float unit = uRes.y;   // what d is measured in, in pixels
  float d;
  if (uFrom > 3.5) {
    // A ring: how far out from where it opened, in screen heights.
    d = distance(s * uRes, uOrigin) / uRes.y - pos;
  } else {
    // A band: away from the side it leaves, down the screen from the top.
    bool sideways = uFrom > 1.5;
    float axis = sideways ? s.x : s.y;
    if (sideways) cross = s.y;
    if (mod(uFrom, 2.0) > 0.5) axis = 1.0 - axis;
    float shape = sideways ? uRes.x / uRes.y : uRes.y / uRes.x;
    if (sideways) unit = uRes.x;

    // The ends trail the middle on a parabola.
    float c = (cross - uCenter) / 0.5;
    float cc = clamp(c, -1.0, 1.0);
    d = axis - pos + uCurve * cc * cc;
    // Measured square to the band, not along its travel: its slanted ends would come out thinner.
    // Past the end of the curve (a band centred on something near a side of the screen runs
    // straight from there on) the measure is let go over a quarter of the screen, not at once:
    // the band would change its width along a line.
    float bend = 2.0 * uCurve * cc / 0.5 * (1.0 - smoothstep(1.0, 1.5, abs(c))) * shape;
    d /= sqrt(1.0 + bend * bend);
  }
  if (uWake > 0.5 && uStops > 0.5) {
    // A front with a wake. From the front back: a pale line, the light colour, the vivid one,
    // then the deep one thinning out; ahead of it, a faint dark haze.
    float far = d * unit;
    vec2 at = s * uRes;
    float turn = uFrom > 3.5 ? atan(at.y - uOrigin.y, at.x - uOrigin.x) / (2.0 * PI) : cross;
    float uneven = 1.0 + uTones * (sin(turn * 2.0 * PI * 3.0 + uTime * 0.6) * 0.18 + sin(turn * 2.0 * PI * 7.0 - uTime * 0.4) * 0.08);
    float b = max(-far, 0.0) / (uWake * uneven);
    float a = max(far, 0.0) / (uWake * 0.3);
    vec3 wakeCol = b < 0.07 ? mix(uC3, uC2, b / 0.07) : b < 0.22 ? mix(uC2, uC1, (b - 0.07) / 0.15) : mix(uC1, uC0, clamp((b - 0.22) / 0.4, 0.0, 1.0));
    float wakeA = step(far, 0.0) * min(0.9 * exp(-b * 4.5) + 0.35 * (1.0 - smoothstep(0.35, 1.0, b)), 1.0);
    float hazeA = step(0.0, far) * 0.45 * exp(-a * a * 1.6);
    vec3 rgb = uC0 * 0.45 * hazeA + wakeCol * wakeA;
    float alpha = hazeA + wakeA;

    // Specks of light in the wake, each in a cell of its own, coming and going.
    vec2 cell = floor(at / (16.0 * uDpr));
    float h = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
    vec2 spot = (cell + 0.2 + 0.6 * vec2(fract(h * 17.0), fract(h * 71.0))) * 16.0 * uDpr;
    float speck = step(1.0 - uDots * 0.35, h) * (1.0 - smoothstep(0.5 * uDpr, 1.5 * uDpr, distance(at, spot)));
    speck *= (0.5 + 0.5 * sin(uTime * 3.0 + h * 40.0)) * step(far, 0.0) * (1.0 - smoothstep(0.1, 1.0, b));
    rgb = rgb * (1.0 - speck) + vec3(speck);
    alpha = alpha * (1.0 - speck) + speck;

    // The colour it leaves on the edges of the screen: pale as it arrives, then vivid, then deep, then gone.
    float behindIt = max(-d, 0.0);
    float inset = min(min(at.x, uRes.x - at.x), min(at.y, uRes.y - at.y)) / max(uEdge, 1.0);
    float age = clamp(behindIt / uLinger, 0.0, 1.0);
    vec3 rimCol = age < 0.12 ? mix(uC3, uC2, age / 0.12) : age < 0.4 ? mix(uC2, uC1, (age - 0.12) / 0.28) : mix(uC1, uC0, (age - 0.4) / 0.6);
    rimCol = mix(rimCol, uC0, clamp(inset * 0.6, 0.0, 1.0));
    float rimA = exp(-inset * inset) * smoothstep(0.0, 0.04, behindIt) * (1.0 - smoothstep(0.55, 1.0, age)) * step(0.5, uEdge);
    rgb = rgb * (1.0 - rimA) + rimCol * rimA;
    alpha = alpha * (1.0 - rimA) + rimA;

    // The line at the front, over all of it.
    float line = 0.85 * exp(-far * far / (uLine * uLine));
    rgb = rgb * (1.0 - line) + mix(uC3, vec3(1.0), 0.6) * line;
    alpha = alpha * (1.0 - line) + line;

    float k = min(uAlpha, 1.0);
    gl_FragColor = dusked(vec4(rgb * uBrightness * k, alpha * k) * clear);
    return;
  }

  float band = exp(-d * d * uTight);

  // The slope of the crest, as if it stood up from the page: the colours turn with it.
  float slope = -2.0 * d * uTight * band;
  vec3 N = normalize(vec3(0.0, -slope * 0.18, 1.0));

  // A short, faint wake behind the crest, and a halo while it is mid-screen.
  float behind = max(-d, 0.0);
  float trail = smoothstep(0.0, 0.08, behind) * (1.0 - smoothstep(0.12, 0.65, behind)) * 0.10;
  float halo = exp(-d * d * 2.5) * 0.05 * 4.0 * uProgress * (1.0 - uProgress);
  // The colour it leaves on the edges of the screen, where it has passed.
  vec2 px = s * uRes;
  float inset = min(min(px.x, uRes.x - px.x), min(px.y, uRes.y - px.y)) / max(uEdge, 1.0);
  float rim = exp(-inset * inset) * smoothstep(0.0, 0.12, behind) * step(0.5, uEdge);
  float intensity = clamp(max(band, trail) + halo * (1.0 - band) + rim, 0.0, 1.0);

  float ripple = sin(cross * 12.0 + uv.y * 3.0 + uTime * 0.40) * 0.015;
  float t = N.y * 0.08 + uv.y * 0.90 + cross * 0.16 + ripple + uHue + uTime * 0.04;
  // Several tones at once: the colours run across the band, front to back, and drift along it.
  float along = uFrom > 3.5 ? atan(s.y * uRes.y - uOrigin.y, s.x * uRes.x - uOrigin.x) / (2.0 * PI) : cross;
  t += uTones * (d * 2.4 + sin(along * 2.0 * PI * 2.0 + uTime * 0.30) * 0.14 + sin(along * 2.0 * PI * 5.0 - uTime * 0.22) * 0.06);
  // Neighbouring hues run into one another instead of standing in lanes (less so with tones on: they would run into one).
  float near = mix(0.18, 0.05, clamp(uTones, 0.0, 1.0));
  vec3 col = (pal(t) * 0.50 + pal(t - near) * 0.25 + pal(t + near) * 0.25) * uBrightness;

  vec3 H = normalize(normalize(vec3(0.35, 0.55, 0.9)) + vec3(0.0, 0.0, 1.0));
  float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 3.0);
  float spec = pow(clamp(dot(N, H), 0.0, 1.0), 80.0);

  // Weaker as it comes on and as it leaves the screen.
  float entry = mix(0.2, 1.0, 4.0 * uProgress * (1.0 - uProgress));
  float bodyA = intensity * uAlpha * entry;
  float high = band * uAlpha * entry * uSwell;
  vec3 emit = (col * fresnel * 0.55 + vec3(spec) * 1.1) * high;
  gl_FragColor = dusked(vec4(col * bodyA + emit, min(bodyA + (fresnel * 0.4 + spec * 0.9) * high, 1.0)) * clear);
}`;function ej(){if(void 0!==i)return i;i=null;let e=document.createElement("canvas"),t=e.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0,depth:!1,stencil:!1});if(!t)return null;let a=(e,a)=>{let r=t.createShader(e);return r?(t.shaderSource(r,a),t.compileShader(r),r):null},r=a(t.VERTEX_SHADER,eY),o=a(t.FRAGMENT_SHADER,eK),n=t.createProgram();if(!r||!o||!n)return null;if(t.attachShader(n,r),t.attachShader(n,o),t.linkProgram(n),!t.getProgramParameter(n,t.LINK_STATUS))return console.warn("[sweep] the band shader failed to compile",t.getShaderInfoLog(o)),null;t.useProgram(n),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);let l=t.getAttribLocation(n,"a");t.enableVertexAttribArray(l),t.vertexAttribPointer(l,2,t.FLOAT,!1,0,0);let s={};for(let e of["uRes","uTime","uProgress","uAlpha","uTight","uTravel","uHue","uBrightness","uSwell","uCurve","uCenter","uFrom","uOrigin","uEdge","uWake","uLine","uDots","uDpr","uLinger","uUnder","uUnderR","uUnderA","uDusk","uTones","uStops","uC0","uC1","uC2","uC3","uPalA","uPalB","uPalC","uPalD"])s[e]=t.getUniformLocation(n,e);return e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-sweep-band",""),e.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0",e.addEventListener("webglcontextlost",()=>{e.remove(),i=void 0}),eV(),i={canvas:e,gl:t,at:s,hue:.4*Math.random(),born:performance.now()}}function eV(){if(document.querySelector("style[data-sweep-css]"))return;let e=document.createElement("style");e.setAttribute("data-sweep-css",""),e.textContent=eG,document.head.appendChild(e)}function eJ(e){let t=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_ELEMENT),a=t.nextNode();for(;a;){let r=!0;if(!e.has(a)&&!a.hasAttribute("data-glass-gather")&&!a.hasAttribute("data-sweep-band")){let t=getComputedStyle(a),o=t.getPropertyValue("view-transition-name");o&&"none"!==o&&(a.setAttribute("data-sweep-unnamed",""),e.add(a)),r="none"!==t.display}a=r?t.nextNode():function(e){do if(e.nextSibling())return e.currentNode;while(e.parentNode())return null}(t)}}function eZ(e){for(let t of e)t.removeAttribute("data-sweep-unnamed");e.clear()}let eQ={anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0};function e0(){if(void 0!==n)return n;n=null;let e=document.createElement("canvas"),t=new eO(e,{alpha:!0});if(!t.ok)return null;e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.setAttribute("data-sweep-band",""),e.style.cssText="position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";let a=()=>{let e=document.createElement("canvas");return e.setAttribute("aria-hidden","true"),e.setAttribute("data-glass-skip",""),e.style.cssText="position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none",e},r={canvas:e,renderer:t,pictures:[a(),a()],cut:null};e.addEventListener("webglcontextlost",()=>{for(let t of(e.remove(),r.pictures))t.remove();n=void 0}),eV();try{let e=document.createElement("style");e.setAttribute("data-sweep-cut",""),document.head.appendChild(e);let t=e.sheet;t&&(t.insertRule("html[data-sweep]::view-transition-old(root) {}",0),t.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}",1),r.cut=[t.cssRules[0],t.cssRules[1]])}catch{}return n=r,r}let e1=(e,t,a)=>[e[0]+(t[0]-e[0])*a,e[1]+(t[1]-e[1])*a,e[2]+(t[2]-e[2])*a],e2=e=>e*e*(3-2*e),e5=e=>1-(1-e)**3,e3=e=>{let t=e.replace("#",""),a=parseInt(3===t.length?t.replace(/./g,"$&$&"):t,16)||0;return[(a>>16)/255,(a>>8&255)/255,(255&a)/255]},e4=e=>new Promise(t=>setTimeout(t,e));function e6(e){let t=t=>{if(r(),t.target!==document.documentElement)return;let a=document.elementFromPoint(e.clientX,e.clientY);a instanceof HTMLElement&&a!==document.documentElement&&(t.stopImmediatePropagation(),a.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({preventScroll:!0}),a.click())},a=setTimeout(()=>r(),1500),r=()=>{clearTimeout(a),removeEventListener("click",t,!0)};addEventListener("click",t,!0)}let e8=!1,e7=()=>"u">typeof document&&!document.hidden&&"function"==typeof document.startViewTransition&&!matchMedia("(prefers-reduced-motion: reduce)").matches,e9=(e,t,a,r)=>(function(e,t={}){let a=0,r=0,o=0,i=0,n=!1,l=ex(e,t,(e,t,n)=>({gather:a,haze:r,front:o*n,ring:i}),()=>n);return l&&{lean:(e,t=e)=>{a=J(e,0,2),r=J(t)},ripple:(e,t)=>{o=J(e),i=J(t,0,2)},still:()=>void(n=!0),end:l.end,canvas:l.canvas}})(e,{span:t??Math.min(innerWidth,innerHeight),keep:a,soft:te(a),above:r,skip:a&&(e=>e===a)}),te=e=>{if(!e?.hasAttribute("data-sweep-keep"))return 0;let t=getComputedStyle(e);return Math.max(0,Math.min(parseFloat(t.paddingTop),parseFloat(t.paddingRight),parseFloat(t.paddingBottom),parseFloat(t.paddingLeft))||0)};function tt(e,t,a,r){let o=a>0&&e instanceof HTMLElement?e:null;if(!o)return{to:e=>{},end:()=>{}};let i=o.getBoundingClientRect(),n={origin:o.style.transformOrigin,transform:o.style.transform};return o.style.transformOrigin=`${t.x-i.left}px ${t.y-i.top}px`,{to:e=>void(o.style.transform=`scale(${(1/(1+.16*a*Math.max(0,e-r))).toFixed(4)})`),end:()=>{o.style.transformOrigin=n.origin,o.style.transform=n.transform}}}let ta=null;function tr(e,t=eq.from){let a=e.getBoundingClientRect(),r="center"===t&&e.matches('[role="slider"]'),o={x:r?a.right-a.height/2:a.left+a.width/2,y:a.top+a.height/2},i=0;for(let e of document.querySelectorAll("[data-sweep-above]"))i=Math.max(i,e.getBoundingClientRect().bottom);let n=i<o.y?i:0,l="top"===t?{x:o.x,y:n}:"bottom"===t?{x:o.x,y:innerHeight}:"left"===t?{x:0,y:o.y}:"right"===t?{x:innerWidth,y:o.y}:o,s="center"===t&&i<o.y?(o.y-i)/1.15:1/0,u=r&&e.querySelector('[data-glass-slide="disc"]')||e;return{at:l,keep:e.closest("[data-sweep-keep]")??e,under:u,span:Math.min(innerWidth,innerHeight,s),above:n,from:t}}e.s(["pullPage",0,function(e,t=eq.from){let a=!1,r=!1,o=null,i=()=>{},n=()=>{},l=eq.warm>0?window.setTimeout(()=>void(n=function(e,t=eq.from){let a=0,r=0,o=!1,i=[()=>{if(!e?.isConnected)return;let{at:a,keep:r,span:o,above:i}=tr(e,t);!function(e,t={}){eg||ex(e,t,()=>null)?.end()}(a,{span:o??Math.min(innerWidth,innerHeight),keep:r,soft:te(r),above:i,skip:r&&(e=>e===r)})},()=>void("wave"===eq.look&&e0()||ej())],n=()=>{if(o)return;let e=!e8&&!ta&&e7()&&el()?i.shift():void 0;if(e){try{e()}catch{}i.length&&l()}},l=()=>{"function"==typeof requestIdleCallback?r=requestIdleCallback(n,{timeout:2e3}):a=window.setTimeout(n,120)};return l(),()=>{o=!0,window.clearTimeout(a),r&&"function"==typeof cancelIdleCallback&&cancelIdleCallback(r)}}(e,t)),eq.warm):0,s=()=>{window.clearTimeout(l),n()},u=()=>{o&&ta===o&&(ta=null,o.lean.end()),o=null},h=()=>{if(o&&ta!==o)o=null;else{let r=J(Number(e.getAttribute("aria-valuenow"))/100||0);if(!o&&r>0&&eq.drag>0){let{at:r,keep:i,span:n,above:l}=tr(e,t),s=e9(r,n,i,l);s?o=ta={lean:s,gather:0,haze:0}:a=!1}if(o&&(r<=0&&!a||!o.lean.canvas.isConnected)&&(u(),a=!1),o){let e=r**Math.max(.05,eq.dragCurve);return o.gather=eq.drag*e,o.haze=eq.dragHaze*e,o.lean.lean(o.gather,o.haze),!0}if(a)return!0}return r=!1},d=()=>{if(a=!0,s(),r||!e7()||e8)return;let e=el();e&&(r=!0,i=e.drive(h))},f=()=>void(a=!1),c=["pointerdown","keydown"],m=["pointerup","pointercancel","keyup","blur"];for(let t of c)e.addEventListener(t,d);for(let t of m)e.addEventListener(t,f);return()=>{for(let t of c)e.removeEventListener(t,d);for(let t of m)e.removeEventListener(t,f);s(),i(),u()}},"sweepFrom",0,tr,"sweepPage",0,function({at:e,keep:t,under:a=t,span:r,above:o,tune:i,work:n,change:l,...s}){let u={...eq,...i},h=s.from??u.from,d=void 0!==s.colors?s.colors:u.colors,f=ta;ta=null;let c=e7()&&!e8?el():null,m=c&&"wave"===u.look?e0():null;if(c&&m)return function({point:e,keep:t,under:a,span:r,above:o,work:i,change:n,S:l,from:s,colors:u,taken:h,engine:d,w:f}){let c,m;e8=!0;let p=t instanceof HTMLElement?t:null,g=p?.contains(document.activeElement)?document.activeElement:null;p&&(p.inert=!0);let x=()=>{p&&p.inert&&(p.inert=!1,g?.isConnected&&document.activeElement===document.body&&g.focus({preventScroll:!0}))},{canvas:w,renderer:b,pictures:v}=f,y=document.documentElement,M=innerWidth,S=innerHeight,T=h?.lean.canvas.isConnected?h:null,R=T?T.lean:e9(e,r,t,o),E=T?.gather??0,k=T?.haze??0,A=tt(t,e,l.sink,E),C="center"===s,F=C?"center":"left"===s||"right"===s?"horizontal":"vertical",B="right"===s,P="top"===s,L=J(Math.sqrt(M*S/334836),.6,2.2),D=M/L,z=S/L,I=(m={type:F,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:ew},"center"!==F?m:{...m,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:eb,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11});for(let[e,t]of Object.entries({...eQ,...l.wave}))"number"==typeof t&&Number.isFinite(t)&&(I[e]=t);I.palette=function(e,t){if(e){let[t,a,r,o]=[0,1,2,3].map(t=>(e=>{let[t,a,r]=e3(e);return[255*t,255*a,255*r]})(e[t%e.length]));return{colors:[a,r,t,o,a,e1(r,o,.5),e1(a,t,.5)],ahead:o,behind:t}}let a=e=>[0,1,2].map(a=>255*J(t.a[a]+t.b[a]*Math.cos(2*Math.PI*(t.c[a]*e+t.d[a]))));return{colors:[0,1,2,3,4,5,6].map(e=>a(e/7)),ahead:e1(a(.2),[255,255,255],.45),behind:e1(a(.7),[0,0,0],.3)}}(u,l.palette),I.cornerRadius=0,I.hairlineWidth/=Math.sqrt(L),I.particleSize/=Math.sqrt(L);let _=ev(I),N=function(e){let t=[];for(let a=0;a<Math.round(e.particleCount);a++){let r=a+1,o=e=>r*e%1,i=o(.5497004779);t.push({index:r,column:(2*o(.7548776662)-1)*.92,heading:2*o(.7548776662)*Math.PI,pace:.35+.72*Math.sqrt(o(.8191725134)),drift:15+50*o(.6710436067),sway:3+11*o(.4142135624),swayRate:2.5+3.5*o(.7320508076),twinkleRate:8+12*o(.2360679775),phase:2*o(.6180339887)*Math.PI,life:e.particleLife*(.4+.6*o(.6457513111)),size:e.particleSize*(.55+.45*i*i),brightness:.3+.7*o(.6055512755),hop:.16+.14*o(.1231056256),hopOffset:o(.472135955)})}return t}(I),X={data:new Float32Array(3*N.length),count:0},W=ek(),O={x:0,y:0,a:0},$=C&&a?.isConnected?a.getBoundingClientRect():null,q=B?M-e.x:e.x,G=P?S-e.y:e.y;if(C)c=$&&$.width>0?{x:$.left,y:$.top,w:$.width,h:$.height}:{x:q-29*L,y:G-29*L,w:58*L,h:58*L};else if("horizontal"===F){let e=Math.min(.5*S,240*L);c={x:-20*L,y:G-e/2,w:40*L,h:e}}else{let e=Math.min(M-48*L,345*L);c={x:q-e/2,y:S-20*L,w:e,h:40*L}}let H={x:c.x/L,y:c.y/L,w:c.w/L,h:c.h/L},Y=Math.min(1,devicePixelRatio||1,Math.sqrt(85e4/(M*S))),K=Math.max(1,Math.round(M*Y)),j=Math.max(1,Math.round(S*Y)),V=e=>e.hasAttribute("data-glass-skip")||e===t,Z=(e,t)=>{let a=v[e];a.isConnected||document.body.appendChild(a),(a.width!==K||a.height!==j)&&(a.width=K,a.height=j);let r=a.getContext("2d");return!!r&&(r.setTransform(B?-Y:Y,0,0,P?-Y:Y,B?K:0,P?j:0),r.globalAlpha=1,r.fillStyle=ea(document.body),r.fillRect(0,0,M,S),U(r,document.body,{origin:{left:0,top:0},region:{left:0,top:0,right:M,bottom:S},skip:V}),b.setScreen(a,D,z,I.blur,t),!0)};w.width=K,w.height=j,w.style.width=`${M}px`,w.style.height=`${S}px`,w.style.transform=B||P?`scale(${B?-1:1}, ${P?-1:1})`:"",b.clear();let Q=(e=0,t=0)=>{let a=W.radius-60;if(a<=0)return"none";let r=[],o=(a,o)=>r.push(`${(a-e).toFixed(1)}px ${(o-t).toFixed(1)}px`);for(let[e,t]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])o(e*M,t*S);let i=Math.cos(W.tilt),n=Math.sin(W.tilt);for(let e=0;e<=56;e++){let t=e/56*Math.PI*2,r=((Math.cos(t)>=0?W.spine:-W.spine)+a*Math.cos(t))/W.squash,l=a*Math.sin(t),s=(W.ox+i*r-n*l)*L,u=(W.oy+n*r+i*l)*L;o(B?M-s:s,P?S-u:u)}return`polygon(evenodd, ${r.join(", ")})`},ee=60+I.swell+12,et="waiting",er=performance.now(),eo=0,ei=0,en=0,el=1,es={gather:E,haze:k},eu=!1,eh=null,ed=null,ef=new Set,ec=()=>{for(let e of f.cut??[])e.style.clipPath=""},em=()=>{let e=!!eh&&!W.hasCleared;eh?.skipTransition(),R?.end(),R=null,x(),e&&eu&&(eu=!1,Z(1,"content"))},ep=e=>{em(),e instanceof PointerEvent&&e.isPrimary&&0===e.button&&e6(e)},eg=()=>{for(let e of(eh=null,ed?.cancel(),ed=null,ec(),eH))removeEventListener(e,ep,!0);y.removeAttribute("data-sweep"),eZ(ef),t?.removeAttribute("data-sweep-kept"),"run"===et&&em()},ex=()=>{en=performance.now(),el=es.gather,et="run"},eB=e=>e.catch(()=>{}).then(()=>{em(),eu=!1,Z(0,"content"),requestAnimationFrame(ex)}),eP=()=>{R?.end(),R=null,A.end(),eh?.skipTransition(),ec(),b.lost||b.clear(),w.remove(),e8=!1,x()};Promise.all([i,e4(l.gather)]).then(()=>l.beat>0?e4(l.beat):void 0).then(()=>{eo=performance.now(),ei=es.gather,et="snap"},eP);let eL=$?Math.max(...[$.left,$.right].flatMap(e=>[$.top,$.bottom].map(t=>Math.hypot(e-($.left+$.width/2),t-($.top+$.height/2))))):0;return d.drive(()=>{if(!e8)return!1;let e=performance.now(),{gather:a,haze:r}=es;if("waiting"===et||"snap"===et){let o=J((e-er)/(l.gather+l.beat));if(a=E+Math.max(0,l.hold-E)*e2(o)*o,r=k,"snap"===et){let o=Math.max(l.strike,ei),i=o>0?l.snap*(1-ei/o):0,s=i>0?J((e-eo)/i):1;if(a=ei+(o-ei)*e5(s),r=k+(1-k)*e2(s),s>=1){let e,o,i;return es={gather:a,haze:r},R?.lean(a,r),A.to(a),et="turn",R?.still(),Z(0,"content"),document.body.appendChild(w),eJ(ef),y.setAttribute("data-sweep",""),$&&t?.setAttribute("data-sweep-kept",""),e=Promise.resolve(),o=!1,eh=i=document.startViewTransition(async()=>{e=Promise.resolve().then(n),(o=!await Promise.race([e.then(()=>!0,()=>!0),e4(200).then(()=>!1)]))||(eu=Z(1,"revealed"),eJ(ef))}),i.finished.catch(()=>{}).then(eg),i.ready.then(()=>{if(o){i.skipTransition(),eB(e);return}if($)try{(ed=y.animate({opacity:[1,0]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"})).pause()}catch{}for(let e of eH)addEventListener(e,ep,{capture:!0,passive:!0});ex()},()=>void eB(e)),!0}}}else if("run"===et){if(b.lost)return eP(),!1;let t=e-en,o=J(t/(1e3*_)),i=Math.max(0,1-t/Math.max(1,l.letGo))**2;if(a=el*i,r=Math.min(1,el)*i,o>=1)return eP(),!1;if(!function(e,t,a,r,o,i){let n,l,s,u,h=ev(o),d=Math.min(Math.max(e,0),1)*h,f=d-o.anticipation,c=eE(0,Math.max(o.anticipation,.001),d),m=Math.min(Math.max(f/o.travel,0),1),p=(n=o.easeX1??.22,l=o.easeY1??1,s=o.easeX2??.36,u=o.easeY2??1,.22===n&&1===l&&.36===s&&1===u?eM:((n!==eS[0]||l!==eS[1]||s!==eS[2]||u!==eS[3])&&(eS=[n,l,s,u],eT=ey(Math.min(Math.max(n,0),1),l,Math.min(Math.max(s,0),1),u)),eT))(m),g="center"===o.type,x="horizontal"===o.type,w=g?1:1.4,b=t.x+t.w/2,v=t.y+t.h/2,y=Math.min(t.w,t.h)/2,M=x?t.h:t.w,S=g?0:Math.max(0,M/2-y),T=x?Math.PI/2:0,R=Math.cos(T),E=Math.sin(T),k=0*M/2*o.orientation,A=0*o.orientation*.45,C=T+A,F=eE(0,.45,p),B=Math.cos(C),P=Math.sin(C),L=0;for(let e=0;e<4;e++){let t=(1&e?a:0)-b-k*R,o=(2&e?r:0)-v-k*E;L=Math.max(L,Math.hypot((B*t+P*o)*w,-P*t+B*o))}let D=L+(o.swell+60)*w,z=1-eE(.2,.55,m),U=y+Math.max(o.launchGap,0),I=f<0?U+o.inhale*(1-c):U+(D+100-U)*p,_=Math.min(.5*Math.max(o.gatherGlow,0),1),N=y-o.rimSoftness,X=L+(o.rimSoftness+o.swell)*w,W=i??ek(),O=eE(0,.1,p);W.ox=b+k*O*R,W.oy=v+k*O*E,W.tilt=T+A*O,W.spine=S*(1-F),W.radius=I,W.moved=p,W.squash=1+(w-1)*eE(0,.5,p),W.time=d,W.energy=eE(0,.05,m)*z,W.swell=o.swell*eE(0,.3,p),W.width=a,W.height=r,W.gravity=o.pull*c*(1-eE(0,.22,f)),W.glow=f<0?_*c:(_+(1-_)*eE(0,.07,m))*z,W.clearRadius=N+(X-N)*eR((f-o.linger)/Math.max(o.rimFade,.01)),W.hairClearRadius=N+(X-N)*eR((f-o.linger-o.hairlineLinger)/Math.max(o.hairlineFade,.01)),W.rim=o.rimStrength*eE(0,.1,m)*(1-eE(.9,1,d/h)),W.sparkle=eE(0,.35*Math.max(o.anticipation,.001),d),W.flying=Math.max(f,0),W.launched=f>0,W.hasCleared=I>D,W.ring=g,W.sideways=x,W.hold=g?y:0}(o,H,D,z,I,W),eh){if(W.hasCleared)em();else if(f.cut){f.cut[0].style.clipPath=Q();let e=R?.canvas.getBoundingClientRect();f.cut[1].style.clipPath=e?Q(e.left,e.top):""}ed&&(ed.currentTime=1e3*e2(J((W.radius*L-eL-24)/(.3*S))))}let n=0;for(let e of N)!function(e,t,a,r,o={x:0,y:0,a:0}){let i=.5+.5*Math.sin(t.time*e.twinkleRate+e.phase),n=e.brightness*(.7+.3*i),l=Math.min(Math.max(r.particleSpread,0),1),s=a.x+a.w/2,u=a.y+a.h/2;if(!t.launched){let i=t.time/e.hop+e.hopOffset,l=Math.floor(i),h=i-l,d=eE(0,.25,h)*(1-eE(.55,1,h)),f=1-eE(.75*r.anticipation,r.anticipation,t.time),c=t.sparkle*d*f*n*r.gatherDots;if(t.ring){let t=2*eF(e.index,l,1)*Math.PI,i=Math.min(a.w,a.h)/2+r.particleGap+r.particleFlight,n=i+Math.max(r.particleReach-i,0)*eF(e.index,l,2)-r.particleFlight*h*h;return o.x=s+Math.cos(t)*n,o.y=u+Math.sin(t)*n,o.a=c}let m=(t.sideways?a.h:a.w)/2,p=(t.sideways?a.w:a.h)/2,g=(2*eF(e.index,l,1)-1)*(m+24),x=r.particleGap+r.particleFlight,w=x+Math.max(r.particleReach-x,0)*eF(e.index,l,2),b=Math.min(a.w,a.h)/2,v=p+w,y=Math.min(Math.max(g,-m+b),m-b),M=t.sideways?s+v:s+g,S=t.sideways?u+g:u-v,T=(t.sideways?s+p:s+y)-M,R=(t.sideways?u+y:u-p)-S,E=Math.max(Math.hypot(T,R),1),k=r.particleFlight*h*h;return o.x=M+T/E*k,o.y=S+R/E*k,o.a=c}let h=(1-eE(.55*e.life,e.life,t.flying))*n,d=e.sway*Math.sin(e.swayRate*t.flying+e.phase)*Math.min(t.flying/.25,1);if(t.ring){let r=Math.min(a.w,a.h)/2,i=r+((t.radius-r)*e.pace+e.drift*t.flying)*l,n=Math.cos(e.heading),s=Math.sin(e.heading);return o.x=t.ox+n*i-s*d,o.y=t.oy+s*i+n*d,o.a=h}let f=Math.min(a.w,a.h)/2,c=1+.22*t.moved*e.pace*l,m=e.column*(t.sideways?a.h:a.w)/2*c+d,p=(f+(t.radius-f)*e.pace*l)*(1-.3*e.column*e.column)+e.drift*t.flying*l,g=Math.cos(t.tilt),x=Math.sin(t.tilt);o.x=t.ox+g*m+x*p,o.y=t.oy+x*m-g*p,o.a=h}(e,W,H,I,O),!(O.a<=.002)&&(X.data[3*n]=O.x,X.data[3*n+1]=O.y,X.data[3*n+2]=Math.floor(10*e.size)+Math.min(O.a,.999),n++);X.count=n,b.setSize(D,z),b.setBlur(I.blur),b.render(W,I,function(e,t,a,r){let o=4*(Math.max(t/2-0,0)+Math.max(a/2-0,0)+.5*Math.PI*0);for(let t=0;t<7;t++){let a=eC(t,12.9898,1.3),i=eC(t,78.233,4.1),n=eC(t,39.425,2.7),l=o*(t+.35*a)/7+e*(-22+44*i)*(1+2*r),s=o/7*(.2+.25*n),u=(.25+.3*r)*Math.sin(e*(1.1+1.2*a)*(1+r)+2.4*t);eA[3*t]=l,eA[3*t+1]=s,eA[3*t+2]=(.2+2.6*i)*(1+u)}return eA}(o*_,D,z,I.rimPulse),X,{floor:0,gain:1,round:!0,same:!eu,release:eu?ee:0})}return es={gather:a,haze:r},R?.lean(a,r),A.to(a),!0}),!0}({point:e,keep:t,under:a,span:r,above:o,work:n,change:l,S:u,from:h,colors:d?.length?d:null,taken:f,engine:c,w:m});let p=c&&ej();if(!c||!p)return f?.lean.end(),!1;e8=!0;let g=t instanceof HTMLElement?t:null,x=g?.contains(document.activeElement)?document.activeElement:null;g&&(g.inert=!0);let{canvas:w,gl:b,at:v}=p,y=document.documentElement,M=innerWidth,S=innerHeight,T=Math.min(1,devicePixelRatio||1,Math.sqrt(85e4/Math.max(1,M*S))),R=f?.lean.canvas.isConnected?f:null,E=R?R.lean:e9(e,r,t,o),k=R?.gather??0,A=R?.haze??0,C=tt(t,e,u.sink,k),F=d?.length?d:null,B="center"===h,P="left"===h||"right"===h,L="bottom"===h||"right"===h,D=u.wake>0&&!!F,z=Math.max(.2,u.linger),I=D?z:Math.max(.2,Math.sqrt(4.6/u.tight)),_=Math.hypot(Math.max(e.x,M-e.x),Math.max(e.y,S-e.y))/S,N=B?{start:0,end:_+I}:{start:-.2,end:1+I+u.curve},X=J(P?e.y/S:e.x/M),W=(e,t)=>{let a=L?1-t:t;return P?[a*M,e*S]:[e*M,a*S]},O=(t,a=0,r=0)=>{let o=N.start+(N.end-N.start)*t,i=[],n=(e,t)=>i.push(`${(e-a).toFixed(1)}px ${(t-r).toFixed(1)}px`);if(B){for(let[e,t]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])n(e*M,t*S);for(let t=0;t<=48;t++){let a=t/48*Math.PI*2;n(e.x+Math.cos(a)*o*S,e.y+Math.sin(a)*o*S)}return`polygon(evenodd, ${i.join(", ")})`}for(let e=0;e<=32;e++){let t=-.02+1.04*e/32,a=J((t-X)/.5,-1,1);n(...W(t,o-u.curve*a*a))}return n(...W(1.02,o+3)),n(...W(-.02,o+3)),`polygon(${i.join(", ")})`},$=P?M:S,q=B?0:.5*Math.max(0,u.soft)*$/Math.sqrt(u.tight),G=q>0?function({zone:e,along:t,lag:a,center:r,sideways:o,far:i}){let n=a+e,l=Math.ceil((n+e+1.5*t)/4),s=4*l,u=document.createElement("canvas");u.width=o?l:96,u.height=o?96:l;let h=u.getContext("2d");if(!h)return null;let d=h.createImageData(u.width,u.height);for(let t=0;t<96;t++){let s=J(((t+.5)/96-r)/.5,-1,1),h=n-a*s*s;for(let a=0;a<l;a++){let r=J(((a+.5)*4-h+e)/(2*e)),n=i?l-1-a:a;d.data[(o?t*u.width+n:n*u.width+t)*4+3]=Math.round(255*r*r*(3-2*r))}}h.putImageData(d,0,0);let f=u.toDataURL("image/png"),c=new Image;return c.src=f,c.decode?.().catch(()=>{}),{url:f,length:s,crest:n,read:c}}({zone:q,along:$,lag:u.curve*$,center:X,sideways:P,far:L}):null,H=((B?_:1+u.curve+q/$)-N.start)/(N.end-N.start);w.width=Math.round(M*T),w.height=Math.round(S*T),w.style.width=`${M}px`,w.style.height=`${S}px`,b.viewport(0,0,w.width,w.height),b.uniform2f(v.uRes,w.width,w.height),b.uniform1f(v.uTight,u.tight),b.uniform2f(v.uTravel,N.start,N.end),b.uniform1f(v.uHue,p.hue),b.uniform1f(v.uBrightness,"dark"===y.getAttribute("data-theme")?u.dim:u.brightness),b.uniform1f(v.uSwell,u.swell),b.uniform1f(v.uCurve,u.curve),b.uniform1f(v.uCenter,X),b.uniform1f(v.uFrom,e$.indexOf(h)),b.uniform2f(v.uOrigin,e.x*T,e.y*T),b.uniform1f(v.uEdge,u.edge*T),b.uniform1f(v.uTones,u.tones),b.uniform1f(v.uWake,u.wake*T),b.uniform1f(v.uLine,Math.max(.5,u.line)*T),b.uniform1f(v.uDots,u.dots),b.uniform1f(v.uDpr,T),b.uniform1f(v.uLinger,z);let Y=B&&a?a.getBoundingClientRect():null,K=()=>{let e=a?.isConnected?a.getBoundingClientRect():null;if(!a||!e||e.width<=0)return;let t=Math.min(e.width/2,e.height/2,parseFloat(getComputedStyle(a).borderTopLeftRadius)||0);b.uniform4f(v.uUnder,(e.left+e.width/2)*T,(e.top+e.height/2)*T,e.width/2*T,e.height/2*T),b.uniform1f(v.uUnderR,t*T)};b.uniform4f(v.uUnder,0,0,0,0),Y&&K();let j=Y?Math.max(Math.hypot(Y.left-e.x,Y.top-e.y),Math.hypot(Y.right-e.x,Y.top-e.y),Math.hypot(Y.left-e.x,Y.bottom-e.y),Math.hypot(Y.right-e.x,Y.bottom-e.y)):0,V=[(j+24)/(N.end*S),(j+24)/(N.end*S)+.3/N.end].map(e=>J(e,0,.98));if(b.uniform1f(v.uStops,+!!F),F)for(let e=0;e<4;e++)b.uniform3f(v[`uC${e}`],...e3(F[e%F.length]));let{a:Z,b:Q,c:ee,d:et}=u.palette;b.uniform3f(v.uPalA,Z[0],Z[1],Z[2]),b.uniform3f(v.uPalB,Q[0],Q[1],Q[2]),b.uniform3f(v.uPalC,ee[0],ee[1],ee[2]),b.uniform3f(v.uPalD,et[0],et[1],et[2]),b.clearColor(0,0,0,0),b.clear(b.COLOR_BUFFER_BIT),document.body.appendChild(w);let er=u.hold>=u.strike,eo="waiting",ei=performance.now(),en=0,es=0,eu=0,eh=1,ed=1,ef={gather:k,haze:A,progress:0,strength:0},ec=null,em=[],ep=new Set,eg=()=>{ec?.skipTransition(),E?.end(),E=null},ex=e=>{eg(),e instanceof PointerEvent&&e.isPrimary&&0===e.button&&e6(e)},eB=()=>{for(let e of(ec=null,em))e.cancel();for(let e of(em=[],eH))removeEventListener(e,ex,!0);y.removeAttribute("data-sweep"),eZ(ep),t?.removeAttribute("data-sweep-kept"),"run"===eo&&eg()},eP=()=>{eu=performance.now(),eh=ef.strength,ed=ef.gather,eo="run"},eL=()=>{E?.end(),E=null,C.end(),ec?.skipTransition(),w.remove(),e8=!1,g&&(g.inert=!1,x?.isConnected&&document.activeElement===document.body&&x.focus({preventScroll:!0}))};return Promise.all([n,e4(u.gather)]).then(()=>u.beat>0?e4(u.beat):void 0).then(()=>{en=performance.now(),es=ef.gather,eo="snap"},eL),c.drive(()=>{if(!e8)return!1;let e=performance.now(),{gather:a,haze:r,progress:o,strength:i}=ef,n={along:0,ring:0};if("waiting"===eo||"snap"===eo){let n=J((e-ei)/(u.gather+u.beat));if(a=k+Math.max(0,u.hold-k)*e2(n)*n,r=er?Math.max(A,Math.min(1,a)):A,i=(er?1:.55)*e2(n),o=u.peek*e2(n),"snap"===eo){let o,n,s,h=Math.max(u.strike,es),d=h>0?u.snap*(1-es/h):0,f=d>0?J((e-en)/d):1;a=es+(h-es)*e5(f),r=A+(1-A)*e2(f),i=Math.max(i,e2(f)),f>=1&&(eo="turn",E?.still(),eJ(ep),y.setAttribute("data-sweep",""),Y&&t?.setAttribute("data-sweep-kept",""),o=Promise.resolve(),n=!1,ec=s=document.startViewTransition(async()=>{o=Promise.resolve().then(l),(n=!await Promise.race([o.then(()=>!0,()=>!0),e4(200).then(()=>!1)]))||eJ(ep)}),s.finished.catch(()=>{}).then(eB),s.ready.then(()=>{if(n){s.skipTransition(),o.catch(()=>{}).then(()=>{eg(),requestAnimationFrame(eP)});return}let e=(e,t=0,a=0)=>void(((e,t=0,a=0)=>{if(!G)return!1;try{let r=e=>{let r=(N.start+(N.end-N.start)*e)*$-G.crest,o=L?$-r-G.length:r;return P?`${(o-t).toFixed(1)}px ${-a}px`:`${-t}px ${(o-a).toFixed(1)}px`},o=P?`${G.length}px ${S}px`:`${M}px ${G.length}px`,i=`url("${G.url}")`,n=y.animate({maskImage:[i,i],maskSize:[o,o],maskRepeat:["no-repeat","no-repeat"],maskPosition:[r(0),r(1)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:e});return n.pause(),em.push(n),!0}catch{return!1}})(e,t,a)||((e,t=0,a=0)=>{try{let r=y.animate({clipPath:[O(0,t,a),O(1,t,a)]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:e});r.pause(),em.push(r)}catch{}})(e,t,a));e("::view-transition-old(root)");let t=E?.canvas.getBoundingClientRect();if(t&&e("::view-transition-new(sweep-lean)",t.left,t.top),Y)try{let e=y.animate({opacity:[1,1,0,0],offset:[0,V[0],V[1],1]},{duration:1e3,fill:"both",easing:"linear",pseudoElement:"::view-transition-old(sweep-keep)"});e.pause(),em.push(e)}catch{}for(let e of eH)addEventListener(e,ex,{capture:!0,passive:!0});eP()},()=>o.catch(()=>{}).then(()=>{eg(),eP()})))}}else if("run"===eo){let t=e-eu,l=J(t/u.run),s=Math.max(0,1-t/u.release)**2;a=ed*s,r=Math.min(1,ed)*s;let h=u.rippleRun>0?J(t/u.rippleRun):1;for(let e of(n={along:.08+.92*(1-(1-h)**2.4),ring:u.ripple*(1-h)**1.2*e2(J(t/u.ramp))},o=u.peek+(1-u.peek)*(1-(1-l)**2.4),i=(D?1-e2(J((l-.7)/.3)):(1-l)**1.2)*(eh+(1-eh)*e2(J(t/u.ramp))),em))e.currentTime=1e3*J(o);if(ec&&o>=H&&eg(),l>=1)return eL(),!1}return ef={gather:a,haze:r,progress:o,strength:i},E?.lean(a,r),C.to(a),E?.ripple(n.along,n.ring),b.uniform1f(v.uTime,(e-p.born)/1e3),b.uniform1f(v.uProgress,o),b.uniform1f(v.uAlpha,J(i*u.alpha,0,1.5)),b.uniform1f(v.uUnderA,"run"===eo?1-e2(J((o-V[0])/Math.max(.001,V[1]-V[0]))):1),b.uniform1f(v.uDusk,J(u.dusk)*J(a)),Y&&K(),b.clear(b.COLOR_BUFFER_BIT),b.drawArrays(b.TRIANGLE_STRIP,0,4),!0}),!0}],3981)}]);