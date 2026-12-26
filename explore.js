/* The Explore section. index.html calls DCExplore.show(language) when it opens. */
{
const T={
en:{h1:"Explore",intro:"Six paintings, measured session by session. Compare them, and see what a model makes of them. It never learns from the painting it is looking at.",
 h:["Compare the works","What could come next?","How finished does it look?","Can a model finish the painting?"],
 lead:["Each line is a painting. Move over the chart to see a painting at any of its sessions.",
  "The model sees only the first sessions, on the left. The pink area is where it expects the rest: the darker part, 8 times out of 10; the lighter, 9 out of 10.",
  "A model looks at one photograph and says how far along the painting is. The areas show where the answer should fall 8 times out of 10.",
  "The model sees an unfinished session and imagines the end. Drag the line to compare it with the real painting."],
 measure:"Measurement",by:"Along",axis:["Sessions","Progress"],work:"Painting",session:(s,n)=>`Session ${s} of ${n}`,axisS:"session",start:"start",end:"end",
 seen:"Sessions the model sees",reveal:"Show what was really painted",hide:"Hide what was really painted",real:"real",exp:"expected",
 reads:["From the photograph alone","Photograph and session number","Sessions really done"],ln:["photograph","photograph + session","real"],
 cases:["Early","Halfway","Almost done"],from:"What the model sees",left:"Imagined by the model",right:"The real painting",
 dist:"Colour difference with the real painting (ΔE)",dm:"Imagined by the model",da:"The session the model saw",drag:"Line between the model's image and the real painting",
 none:"not measured",blocks:{A:"Colour and tone",B:"Texture and mark-making",C:"Complexity and order",D:"Composition"},fail:"The data could not be loaded. Please try again."},
es:{h1:"Explorar",intro:"Seis pinturas, medidas sesión por sesión. Comparalas, y mirá qué hace un modelo con ellas. Nunca aprende de la pintura que está mirando.",
 h:["Comparar las obras","¿Qué podría venir después?","¿Qué tan terminada se ve?","¿Puede un modelo terminar la pintura?"],
 lead:["Cada línea es una pintura. Recorré el gráfico para ver una pintura en cualquiera de sus sesiones.",
  "El modelo ve solo las primeras sesiones, a la izquierda. La zona rosa es donde espera el resto: la parte más oscura, 8 de cada 10 veces; la más clara, 9 de cada 10.",
  "Un modelo mira una fotografía y dice qué tan avanzada está la pintura. Las zonas muestran dónde debería caer la respuesta 8 de cada 10 veces.",
  "El modelo ve una sesión sin terminar e imagina el final. Arrastrá la línea para compararlo con la pintura real."],
 measure:"Medición",by:"A lo largo de",axis:["Las sesiones","El avance"],work:"Pintura",session:(s,n)=>`Sesión ${s} de ${n}`,axisS:"sesión",start:"inicio",end:"final",
 seen:"Sesiones que ve el modelo",reveal:"Mostrar lo que se pintó de verdad",hide:"Ocultar lo que se pintó de verdad",real:"real",exp:"esperado",
 reads:["Solo con la fotografía","Fotografía y número de sesión","Sesiones hechas de verdad"],ln:["fotografía","fotografía + sesión","real"],
 cases:["Al comienzo","A la mitad","Casi terminada"],from:"Lo que ve el modelo",left:"Imaginada por el modelo",right:"La pintura real",
 dist:"Diferencia de color con la pintura real (ΔE)",dm:"Imaginada por el modelo",da:"La sesión que vio el modelo",drag:"Línea entre la imagen del modelo y la pintura real",
 none:"sin medir",blocks:{A:"Color y tono",B:"Textura y marcas",C:"Complejidad y orden",D:"Composición"},fail:"No se pudieron cargar los datos. Probá de nuevo."}};
const $=i=>document.getElementById(i),N="http://www.w3.org/2000/svg",BLUE="#1301CD",PINK="#C830D6",NAVY="#13056D";
const el=(t,a,p,x)=>{const e=document.createElementNS(N,t);for(const k in a)e.setAttribute(k,a[k]);if(x!=null)e.textContent=x;p&&p.append(e);return e};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
let D,L="en",root;
const A={m:"cmp_coverage",by:0,w:5,s:24},B={m:"cmp_coverage",w:5,o:8,real:false},C={w:5,s:12},E={w:5,c:50,m:"ridge",x:50};
const store={},file=u=>store[u]||(store[u]=fetch(u).then(r=>{if(!r.ok)throw 0;return r.json()}).catch(e=>{delete store[u];throw e}));
const num=(x,d)=>{const t=x.toFixed(d);return L==="es"?t.replace(".",","):t};
const show=(m,x)=>x==null?T[L].none:m==="cmp_coverage"?num(x*100,0)+" %":num(x,Math.abs(x)>=100?0:Math.abs(x)>=10?1:Math.abs(x)>=1?2:3);
const mi=id=>D.metrics.findIndex(m=>m.id===id);
const chips=(id,cur)=>`<div class="chips" id="${id}" role="group" aria-label="${T[L].work}">${D.works.map((w,i)=>`<button data-i="${i}" class="${i===cur?"on":""}" aria-pressed="${i===cur}">${w.name}</button>`).join("")}</div>`;
const press=(id,i)=>[...$(id).children].forEach((b,j)=>{b.className=j===i?"on":"";b.setAttribute("aria-pressed",j===i)});
const options=(cur,f=()=>true)=>Object.entries(T[L].blocks).map(([b,n])=>`<optgroup label="${n}">${D.metrics.filter(m=>m.b===b&&f(m)).map(m=>`<option value="${m.id}" ${m.id===cur?"selected":""}>${m[L]}</option>`).join("")}</optgroup>`).join("");
/* The painting at one session, taken from the sheet of its sessions */
function shot(e,w,s){
  const H=innerWidth<810?240:300,W=e.parentElement.clientWidth,h=Math.min(H,W/w.aspect),b=h*w.aspect,c=(s-1)%w.cols,r=Math.floor((s-1)/w.cols);
  e.style.cssText=`width:${b}px;height:${h}px;background-image:url("img/${w.id}-sessions.jpg");background-size:${w.cols*100}% ${w.rows*100}%;background-position:${w.cols>1?c/(w.cols-1)*100:0}% ${w.rows>1?r/(w.rows-1)*100:0}%`;
  e.setAttribute("aria-label",w.name+", "+T[L].session(s,w.n));
}
const slide=(e,v,a,b)=>{e.min=a;e.max=b;e.value=v;e.style.setProperty("--at",(v-a)/(b-a)*100+"%")};
const follow=(node,f)=>["pointermove","pointerdown"].forEach(t=>node.addEventListener(t,e=>{const b=node.getBoundingClientRect();f(e.clientX-b.left,e.clientY-b.top)}));
const path=p=>{let d="",up=true;for(const q of p){if(!q){up=true;continue}d+=(up?"M":"L")+q[0].toFixed(1)+" "+q[1].toFixed(1);up=false}return d};
const areaOf=(a,b)=>path(a)+path([...b].reverse()).replace("M","L")+"Z";

/* 1. Compare the works */
let pts=[],lines=[];
function compare(){
  const g=$("xa"),w=g.clientWidth,h=g.clientHeight,k=mi(A.m),all=D.works.flatMap(x=>x.v[k]).filter(x=>x!=null),lo=Math.min(...all),hi=Math.max(...all),n=Math.max(...D.works.map(x=>x.n));
  const X=(s,x)=>A.by?8+(s-1)/(x.n-1)*(w-46):8+(s-1)/(n-1)*(w-46),Y=v=>18+(hi-v)/(hi-lo||1)*(h-56);
  g.textContent="";pts=[];lines=[];
  el("line",{class:"axis",x1:0,x2:w,y1:h-26,y2:h-26},g);
  if(A.by){el("text",{x:8,y:h-6},g,T[L].start);el("text",{x:w-38,y:h-6,"text-anchor":"end"},g,T[L].end)}
  else{[1,6,12,18,24].forEach(s=>el("text",{x:X(s,D.works[0]),y:h-6,"text-anchor":s===1?"start":"middle"},g,s===1?T[L].axisS+" 1":s))}
  const tags=[];
  D.works.forEach((x,i)=>{
    const p=x.v[k].map((v,j)=>v==null?null:[X(j+1,x),Y(v)]);p.forEach((q,j)=>q&&pts.push([q[0],q[1],i,j+1]));
    const e=el("path",{d:path(p),fill:"none","stroke-linejoin":"round","stroke-linecap":"round"},g),q=[...p].reverse().find(Boolean);
    tags.push({i,x:q[0]+18,y:q[1]});lines[i]={e};
  });
  if(A.by){tags.sort((a,b)=>a.y-b.y);for(let r=0;r<20;r++)for(let i=1;i<tags.length;i++){const d=tags[i].y-tags[i-1].y;if(d<24){tags[i].y+=(24-d)/2;tags[i-1].y-=(24-d)/2}}const over=tags[5].y-(h-36);if(over>0)tags.forEach(t=>t.y-=over)}
  tags.forEach(t=>{const o=el("g",{},g);el("circle",{cx:t.x,cy:t.y,r:12},o);el("text",{x:t.x,y:t.y+5,"text-anchor":"middle",class:"b"},o,D.works[t.i].name.startsWith("Earth")?"E":D.works[t.i].name.slice(-1));lines[t.i].t=o});
  lines.dot=el("circle",{r:9,fill:PINK,stroke:"#fff","stroke-width":3},g);
  point();
}
function point(){
  const x=D.works[A.w],v=x.v[mi(A.m)][A.s-1],p=pts.find(q=>q[2]===A.w&&q[3]===A.s);
  lines.forEach((l,i)=>{const on=i===A.w;l.e.setAttribute("stroke",on?BLUE:NAVY);l.e.setAttribute("stroke-width",on?4:2);l.e.setAttribute("stroke-opacity",on?1:.28);l.t.children[0].setAttribute("fill",on?BLUE:"#C3C3CC");l.t.children[1].style.fill=on?"#fff":NAVY});
  const g=$("xa"),l=lines[A.w];g.append(l.e,l.t,lines.dot);
  lines.dot.style.display=p?"":"none";if(p){lines.dot.setAttribute("cx",p[0]);lines.dot.setAttribute("cy",p[1])}
  shot($("xap"),x,A.s);$("xac").textContent=x.name;$("xas").textContent=T[L].session(A.s,x.n);$("xav").textContent=show(A.m,v);
  slide($("xar"),A.s,1,x.n);$("xar").setAttribute("aria-valuetext",T[L].session(A.s,x.n));press("xaw",A.w);
}

/* 2. What could come next */
let near={};
function next(){
  const x=D.works[B.w],id=x.id,m=B.m;B.o=clamp(B.o,2,x.n-1);
  press("xbw",B.w);slide($("xbr"),B.o,2,x.n-1);$("xbr").setAttribute("aria-valuetext",T[L].session(B.o,x.n));
  $("xbs").textContent=`${T[L].seen}: ${B.o}`;shot($("xbp"),x,B.o);$("xbc").textContent=T[L].session(B.o,x.n);
  $("xbt").textContent=B.real?T[L].hide:T[L].reveal;$("xbt").setAttribute("aria-pressed",B.real);
  file(`data/next-${id}.json`).then(F=>{
    if(D.works[B.w].id!==id||B.m!==m)return;
    const g=$("xb"),w=g.clientWidth,h=g.clientHeight,v=x.v[mi(m)],O=F[m]||{},key=id+m;
    if(near.key!==key){const a=[...v.filter(q=>q!=null),...Object.values(O).flat().flatMap(q=>[q[1],q[2]])];near={key,lo:Math.min(...a),hi:Math.max(...a)}}
    const X=s=>8+(s-1)*(w-90)/(x.n-1),Y=q=>18+(near.hi-q)/(near.hi-near.lo||1)*(h-56),f=O[B.o]||[],s0=B.o,y0=v[s0-1];
    g.textContent="";
    const cl=el("clipPath",{id:"xbclip"},g);el("rect",{x:0,y:4,width:w,height:h-30},cl);const o=el("g",{"clip-path":"url(#xbclip)"},g);
    const P=i=>[...(y0==null?[]:[[X(s0),Y(y0)]]),...f.map((q,j)=>[X(s0+1+j),Y(q[i])])];
    if(f.length){el("path",{d:areaOf(P(3),P(4)),fill:PINK,"fill-opacity":.14},o);el("path",{d:areaOf(P(1),P(2)),fill:PINK,"fill-opacity":.24},o);el("path",{d:path(P(0)),fill:"none",stroke:PINK,"stroke-width":3.5,"stroke-linejoin":"round"},o)}
    const pt=v.map((q,i)=>q==null?null:[X(i+1),Y(q)]),end=pt[x.n-1];
    if(B.real)el("path",{d:path(pt.slice(s0-1)),fill:"none",stroke:NAVY,"stroke-width":3,"stroke-dasharray":"2 7","stroke-linecap":"round"},o);
    el("path",{d:path(pt.slice(0,s0)),fill:"none",stroke:BLUE,"stroke-width":4,"stroke-linejoin":"round","stroke-linecap":"round"},o);
    el("line",{class:"axis",x1:0,x2:w,y1:h-26,y2:h-26},g);el("line",{x1:X(s0),x2:X(s0),y1:10,y2:h-26,stroke:NAVY,"stroke-width":1.5},g);
    if(y0!=null)el("circle",{cx:X(s0),cy:Y(y0),r:9,fill:BLUE,stroke:"#fff","stroke-width":3},g);
    const mid=(a,b)=>a<b+22;if(X(s0)>X(1)+22)el("text",{x:X(1),y:h-6},g,1);if(X(x.n)-X(s0)>24)el("text",{x:X(x.n),y:h-6,"text-anchor":"middle"},g,x.n);
    el("text",{x:X(s0),y:h-6,"text-anchor":"middle",class:"b",style:"fill:"+BLUE},g,s0);
    if(f.length){let a=clamp(Y(f[f.length-1][0]),18,h-40),b=end&&B.real?end[1]:null;if(b!=null&&Math.abs(a-b)<20){const c=(a+b)/2;if(a<b){a=c-10;b=c+10}else{a=c+10;b=c-10}}
      el("text",{x:X(x.n)+10,y:a+5,class:"b",style:"fill:"+PINK},g,T[L].exp);if(b!=null)el("text",{x:X(x.n)+10,y:b+5,class:"b",style:"fill:"+NAVY},g,T[L].real)}
  }).catch(()=>{$("xbc").textContent=T[L].fail});
}

/* 3. How finished does it look */
function finished(){
  const x=D.works[C.w],g=$("xc"),w=g.clientWidth,h=g.clientHeight;C.s=clamp(C.s,1,x.n);
  const X=s=>50+(s-1)*(w-(w<500?60:214))/(x.n-1),Y=p=>14+(100-p)*(h-52)/100;
  press("xcw",C.w);g.textContent="";
  [0,50,100].forEach(p=>{el("line",{class:"grid",x1:44,x2:X(x.n)+8,y1:Y(p),y2:Y(p)},g);el("text",{x:36,y:Y(p)+5,"text-anchor":"end"},g,p+" %")});
  [[x.p1,BLUE],[x.p2,PINK]].forEach(([p,c])=>{el("path",{d:areaOf(p.map((q,i)=>[X(i+1),Y(q[1])]),p.map((q,i)=>[X(i+1),Y(q[2])])),fill:c,"fill-opacity":.1},g)});
  el("path",{d:`M${X(1)} ${Y(0)}L${X(x.n)} ${Y(100)}`,stroke:NAVY,"stroke-width":2.5,"stroke-dasharray":"2 7","stroke-linecap":"round",fill:"none"},g);
  [[x.p1,BLUE],[x.p2,PINK]].forEach(([p,c])=>el("path",{d:path(p.map((q,i)=>[X(i+1),Y(q[0])])),fill:"none",stroke:c,"stroke-width":3.5,"stroke-linejoin":"round","stroke-linecap":"round"},g));
  const s=C.s,now=[x.p1[s-1][0],x.p2[s-1][0],Math.round((s-1)/(x.n-1)*100)],col=[BLUE,PINK,NAVY];
  el("line",{x1:X(s),x2:X(s),y1:8,y2:h-26,stroke:NAVY,"stroke-width":1.5},g);
  now.forEach((p,i)=>el("circle",{cx:X(s),cy:Y(p),r:8,fill:col[i],stroke:"#fff","stroke-width":3},g));
  if(X(s)>X(1)+22)el("text",{x:X(1),y:h-6},g,1);if(X(x.n)-X(s)>24)el("text",{x:X(x.n),y:h-6,"text-anchor":"middle"},g,x.n);
  el("text",{x:X(s),y:h-6,"text-anchor":"middle",class:"b",style:"fill:"+NAVY},g,s);
  if(w>=500){const t=[[x.p1[x.n-1][0],BLUE,0],[x.p2[x.n-1][0],PINK,1],[100,NAVY,2]].map(([p,c,i])=>({y:Y(p)+5,c,i})).sort((a,b)=>a.y-b.y);for(let r=0;r<12;r++)for(let i=1;i<3;i++){const d=t[i].y-t[i-1].y;if(d<20){t[i].y+=(20-d)/2;t[i-1].y-=(20-d)/2}}const up=Math.max(0,13-t[0].y);t.forEach(q=>el("text",{x:X(x.n)+14,y:q.y+up,class:"b",style:"fill:"+q.c},g,T[L].ln[q.i]))}
  shot($("xcp"),x,s);$("xcc").textContent=T[L].session(s,x.n);
  $("xcv").innerHTML=now.map((p,i)=>`<div><b style="color:${col[i]}">${p} %</b><span>${T[L].reads[i]}</span></div>`).join("");
  slide($("xcr"),s,1,x.n);$("xcr").setAttribute("aria-valuetext",T[L].session(s,x.n));
}

/* 4. Can a model finish the painting */
function size(){const x=D.works[E.w],b=$("xdb"),phone=innerWidth<810,H=phone?460:520,W=Math.min(b.clientWidth,H*x.aspect);$("xd").style.width=$("xdu").style.width=W+"px";$("xd").style.height=W/x.aspect+"px"}
function line(v){E.x=clamp(v,0,100);$("xd").style.setProperty("--x",E.x+"%");$("xd").setAttribute("aria-valuenow",Math.round(E.x))}
function finish(){
  const x=D.works[E.w],id=x.id;press("xdw",E.w);size();line(E.x);
  [...$("xdc").children].forEach(b=>{const on=+b.dataset.c===E.c;b.className=on?"on":"";b.setAttribute("aria-pressed",on)});
  file(`data/finish-${id}.json`).then(F=>{
    if(D.works[E.w].id!==id)return;const c=F.cases[E.c],m=c.m[E.m],top=Math.max(m.d,c.as_is,1);
    $("xdm").src=m.img;$("xdf").src=F.final;$("xds").src=c.input;$("xdm").alt=T[L].left;$("xdf").alt=T[L].right+": "+x.name;$("xds").alt=T[L].from+": "+T[L].session(c.stage,x.n);
    $("xdn").textContent=T[L].session(c.stage,x.n);
    $("xdd").innerHTML=[[T[L].dm,m.d],[T[L].da,c.as_is]].map(([t,d])=>`<div><span>${t}</span><b>${num(d,1)}</b><i style="--w:${d/top*100}%"></i></div>`).join("");
  }).catch(()=>{$("xdn").textContent=T[L].fail});
}

function build(){
  const t=T[L],pic=(id,c="")=>`<div class="shot ${c}"><i id="${id}" role="img"></i></div>`;
  root.innerHTML=`
  <section class="band g first"><div class="wrap"><h1>${t.h1}</h1><p>${t.intro}</p>
    <h2>${t.h[0]}</h2><p class="lead">${t.lead[0]}</p>
    <div class="bar"><label>${t.measure}<select id="xam">${options(A.m)}</select></label><label>${t.by}<select id="xab">${t.axis.map((a,i)=>`<option value="${i}" ${i===A.by?"selected":""}>${a}</option>`).join("")}</select></label></div>
    <p class="note" id="xad" style="margin:-8px 0 24px"></p>${chips("xaw",A.w)}
    <div class="duo"><svg class="graph" id="xa" role="img" aria-label="${t.h[0]}"></svg><div>${pic("xap")}<p class="cap" id="xac"></p><p id="xas"></p><p class="big" id="xav"></p><input type="range" id="xar" aria-label="${t.axisS}"></div></div>
  </div></section>
  <section class="band"><div class="wrap"><h2>${t.h[1]}</h2><p class="lead" style="max-width:66ch">${t.lead[1]}</p>
    <div class="bar"><label>${t.measure}<select id="xbm">${options(B.m,m=>m.fc)}</select></label></div>${chips("xbw",B.w)}
    <div class="duo flip"><div>${pic("xbp","fit")}<p class="cap" id="xbc"></p><label class="rl" id="xbs" for="xbr"></label><input type="range" id="xbr"><button class="pill" id="xbt" style="margin-top:14px"></button></div><svg class="graph" id="xb" role="img" aria-label="${t.h[1]}"></svg></div>
  </div></section>
  <section class="band g"><div class="wrap"><h2>${t.h[2]}</h2><p class="lead" style="max-width:66ch;margin-bottom:28px">${t.lead[2]}</p>${chips("xcw",C.w)}
    <div class="duo"><div><svg class="graph" id="xc" role="img" aria-label="${t.h[2]}"></svg><input type="range" id="xcr" aria-label="${t.axisS}" style="margin-top:16px"><div class="reads" id="xcv"></div></div><div>${pic("xcp","fit")}<p class="cap" id="xcc"></p></div></div>
  </div></section>
  <section class="band"><div class="wrap"><h2>${t.h[3]}</h2><p class="lead" style="max-width:66ch;margin-bottom:28px">${t.lead[3]}</p>${chips("xdw",E.w)}
    <div class="duo flip"><div><p style="font-weight:700;margin-bottom:10px">${t.from}</p><div class="chips" id="xdc" role="group" aria-label="${t.from}">${[10,50,90].map((c,i)=>`<button data-c="${c}">${t.cases[i]}</button>`).join("")}</div><div class="saw" style="margin-top:16px"><img id="xds" alt=""></div><p class="cap" id="xdn"></p>
      <div class="dist"><p style="font-weight:700">${t.dist}</p><div id="xdd" style="display:block;margin:0"></div></div></div>
      <div class="cmpbox" id="xdb"><div class="cmp" id="xd" role="slider" tabindex="0" aria-label="${t.drag}" aria-valuemin="0" aria-valuemax="100"><img id="xdm" alt=""><img id="xdf" class="mine" alt=""><hr></div><div class="under" id="xdu"><span>${t.left}</span><span style="text-align:right">${t.right}</span></div></div></div>
  </div></section>`;
  const say=()=>$("xad").textContent=D.metrics[mi(A.m)]["d"+L];say();
  $("xam").onchange=e=>{A.m=e.target.value;say();compare()};$("xab").onchange=e=>{A.by=+e.target.value;compare()};
  const pick=(id,f)=>$(id).onclick=e=>{const b=e.target.closest("button");if(b)f(b.dataset)};
  pick("xaw",d=>{A.w=+d.i;A.s=D.works[A.w].n;point()});$("xar").oninput=e=>{A.s=+e.target.value;point()};
  follow($("xa"),(x,y)=>{let b,m=1e9;for(const p of pts){const d=(p[0]-x)**2+(p[1]-y)**2;if(d<m){m=d;b=p}}if(b&&(b[2]!==A.w||b[3]!==A.s)){A.w=b[2];A.s=b[3];point()}});
  $("xbm").onchange=e=>{B.m=e.target.value;next()};pick("xbw",d=>{B.w=+d.i;B.o=Math.round(D.works[B.w].n/3);next()});$("xbr").oninput=e=>{B.o=+e.target.value;next()};$("xbt").onclick=()=>{B.real=!B.real;next()};
  follow($("xb"),x=>{const w=D.works[B.w],o=clamp(1+Math.round((x-8)/($("xb").clientWidth-90)*(w.n-1)),2,w.n-1);if(o!==B.o){B.o=o;next()}});
  pick("xcw",d=>{C.w=+d.i;C.s=Math.ceil(D.works[C.w].n/2);finished()});$("xcr").oninput=e=>{C.s=+e.target.value;finished()};
  follow($("xc"),x=>{const w=D.works[C.w],W=$("xc").clientWidth,s=clamp(1+Math.round((x-50)/(W-(W<500?60:214))*(w.n-1)),1,w.n);if(s!==C.s){C.s=s;finished()}});
  pick("xdw",d=>{E.w=+d.i;finish()});pick("xdc",d=>{E.c=+d.c;finish()});
  const q=$("xd"),to=e=>{const b=q.getBoundingClientRect();line((e.clientX-b.left)/b.width*100)};
  q.onpointerdown=e=>{q.setPointerCapture(e.pointerId);to(e)};q.onpointermove=e=>{if(e.buttons)to(e)};
  q.onkeydown=e=>{const d={ArrowLeft:-4,ArrowDown:-4,ArrowRight:4,ArrowUp:4}[e.key];if(d){e.preventDefault();line(E.x+d)}};
}
const draw=()=>{compare();next();finished();finish()};
let wide=0;
addEventListener("resize",()=>{if(D&&root&&!root.hidden&&innerWidth!==wide){wide=innerWidth;draw()}});
window.DCExplore={/* opens on this measurement: used by the glossary */measure(id){A.m=id},show(lang){L=lang;root=$("explore");return file("data/explore.json").then(d=>{D=d;wide=innerWidth;build();draw()}).catch(()=>{if(!D)root.innerHTML=`<section class="band g first"><div class="wrap"><h1>${T[L].h1}</h1><p>${T[L].fail}</p></div></section>`})},redraw(){if(D&&root&&!root.hidden)draw()}};
}
