import{i as e,t}from"./react-sySUN5R7.js";import{n}from"./profile-E9DERYlP.js";import{n as r,t as i}from"./index-BS-lIeG_.js";import{Ya as a,Za as o,Zn as s}from"./vanilla-Uf2dAWlO.js";import{a as c,r as l,t as u}from"./SceneCanvas-CHuudXS_.js";var d=e(t(),1),f=n();function p(e){let t=i.map(({path:e})=>{let t=document.createElementNS(`http://www.w3.org/2000/svg`,`path`);t.setAttribute(`d`,e);let n=t.getTotalLength();return Array.from({length:720},(e,r)=>t.getPointAtLength(r*n/720))}),n=t.map(()=>new Float32Array(e*3));for(let r=0;r<e;r++){let e=Math.random(),i=e*Math.PI*2,a=Math.random()*Math.PI*2,o=r%12==0?4*Math.random():Math.sqrt(Math.random()),s=Math.cos(a)*o,c=Math.sin(a)*o,l=(Math.random()-.5)*o,u=.33+.08*Math.sin(6*i);n[0][3*r]=.54*(Math.sin(i)+2*Math.sin(2*i))+u*s,n[0][3*r+1]=.54*(Math.cos(i)-2*Math.cos(2*i))-.21+u*c,n[0][3*r+2]=-.72*Math.sin(3*i)+u*l;for(let a=1;a<t.length;a++){let o=t[a][Math.floor(e*t[a].length)];n[a][3*r]=o.x/100+s*.095,n[a][3*r+1]=-o.y/100+c*.095,n[a][3*r+2]=.24*Math.sin(i*3)+l*.45}}return n}var m=`
  attribute vec3 callShape, waitShape, returnShape;
  uniform vec4 weights;
  uniform vec2 cursor;
  uniform float tick, pixelRatio;
  varying vec3 tint;
  void main() {
    vec3 p = position * weights.x + callShape * weights.y + waitShape * weights.z + returnShape * weights.w;
    float seed = fract(sin(dot(position.xy, vec2(12.9898,78.233))) * 43758.5453);
    float scatter = 1.0 - dot(weights, weights);
    p += scatter * vec3(sin(seed*170.), cos(seed*137.), sin(seed*91.)) * 1.5;
    p.xy += .018 * vec2(sin(tick + seed*13.), cos(tick*1.3 + seed*23.));
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vec4 clip = projectionMatrix * mv;
    vec2 delta = clip.xy / clip.w - cursor;
    float proximity = 1. - smoothstep(0., .29, length(delta));
    clip.xy += delta * proximity * clip.w * 1.35;
    gl_Position = clip;
    gl_PointSize = pixelRatio * (1.35 + 2.25 * seed + 1.8 * proximity) * (7. / -mv.z);
    tint = mix(vec3(1.,.40,.18), vec3(.36,.34,1.), smoothstep(-1.5,1.5,p.x-p.y*.48));
    tint += vec3(.22 * seed + .34 * proximity);
    tint *= (.64 + .35 * sin(tick * 1.6 + seed * 23.)) * clamp(1. + p.z*.5, .48, 1.5) * (1. + .55 * weights.x);
  }
`,h=`
  varying vec3 tint;
  void main() {
    float glow = 1. - smoothstep(.08, .5, length(gl_PointCoord - .5));
    gl_FragColor = vec4(tint, glow);
  }
`;function g({index:e,reduced:t}){let n=(0,d.useRef)(null),{gl:r,invalidate:i}=c(),[u,g,_,v]=(0,d.useMemo)(()=>p(window.innerWidth<768?9500:19e3),[]),y=(0,d.useMemo)(()=>({weights:{value:new o(1,0,0,0)},cursor:{value:new a(9,9)},tick:{value:0},pixelRatio:{value:1}}),[]),b=(0,d.useMemo)(()=>new o(0,0,0,0).setComponent(e,1),[e]);return(0,d.useLayoutEffect)(()=>{if(t){let{uniforms:e}=n.current.material;e.weights.value.copy(b),e.cursor.value.set(9,9),n.current.rotation.set(0,0,0),i()}},[b,t,i]),(0,d.useEffect)(()=>{if(t)return;let e=r.domElement,{uniforms:i}=n.current.material,a=t=>{let n=e.getBoundingClientRect();i.cursor.value.set(2*(t.clientX-n.left)/n.width-1,1-2*(t.clientY-n.top)/n.height)},o=()=>i.cursor.value.set(9,9);return e.addEventListener(`pointermove`,a),e.addEventListener(`pointerleave`,o),()=>{e.removeEventListener(`pointermove`,a),e.removeEventListener(`pointerleave`,o)}},[r,t]),l(({clock:e,size:i},a)=>{let{uniforms:o}=n.current.material;if(o.pixelRatio.value=r.getPixelRatio()*Math.min(1,i.width/410),t)return;let c=e.elapsedTime;o.tick.value=c;let l=o.weights.value;l.lerp(b,1-Math.exp(-5*a));let{rotation:u}=n.current,d=o.cursor.value,f=d.x>1?0:d.x*.32;u.y=s.damp(u.y,f+Math.sin(c*.5)*(.12+l.x*.35),4,a),u.x=Math.cos(c*.36)*.12,u.z=l.x*(.4+.2*Math.sin(c*.36))}),(0,f.jsxs)(`points`,{ref:n,frustumCulled:!1,children:[(0,f.jsxs)(`bufferGeometry`,{children:[(0,f.jsx)(`bufferAttribute`,{attach:`attributes-position`,args:[u,3]}),(0,f.jsx)(`bufferAttribute`,{attach:`attributes-callShape`,args:[g,3]}),(0,f.jsx)(`bufferAttribute`,{attach:`attributes-waitShape`,args:[_,3]}),(0,f.jsx)(`bufferAttribute`,{attach:`attributes-returnShape`,args:[v,3]})]}),(0,f.jsx)(`shaderMaterial`,{uniforms:y,vertexShader:m,fragmentShader:h,transparent:!0,depthWrite:!1,blending:2})]})}function _({active:e,index:t,onReady:n}){let i=r();return(0,f.jsx)(u,{active:e,animated:!i,onReady:n,camera:{position:[0,0,7],fov:37},children:(0,f.jsx)(g,{index:t,reduced:i})})}export{_ as default};