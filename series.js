/* Series and techniques. index.html calls DCSeries.show(language) when it opens. */
{
const T={
en:{h1:"Series and techniques",intro:"Six paintings from two series, in pastel and in oil.",
 h:["Two series, two techniques","How each painting is worked","Which paintings evolve alike?"],
 lead:["Sizes are to scale. Choose how to group them.",
  "Each painting sits where its typical session falls: further right, more of the surface worked; further up, stronger marks.",
  n=>`Choose a painting to see the others in order. The number compares how ${n} measurements rose or fell as each one advanced: near 1, they moved in the same way; near 0, they have little in common.`],
 group:"Group by",by:["Series","Technique"],tech:{pastel:"Pastel",oil:"Oil"},mat:{"paper":"on paper","black paper":"on black paper",canvas:"on canvas"},
 ses:n=>`${n} sessions`,x:"Area worked per session",y:"Strength of new marks (ΔE)",a:"Area worked in a typical session",m:"Strength of its new marks (ΔE)",measured:n=>`Measured in ${n} sessions.`,typ:"Typical session: the middle value, with half of its sessions above and half below.",
 work:"Painting",rank:w=>`Compared with ${w}`,fail:"The data could not be loaded. Please try again."},
es:{h1:"Series y técnicas",intro:"Seis pinturas de dos series, en pastel y en óleo.",
 h:["Dos series, dos técnicas","Cómo se trabaja cada pintura","¿Qué pinturas evolucionan parecido?"],
 lead:["Los tamaños están a escala. Elegí cómo agruparlas.",
  "Cada pintura está donde cae su sesión típica: más a la derecha, más superficie trabajada; más arriba, marcas más fuertes.",
  n=>`Elegí una pintura para ver las otras en orden. El número compara cómo subieron o bajaron ${n} mediciones a medida que avanzó cada una: cerca de 1, se movieron igual; cerca de 0, tienen poco en común.`],
 group:"Agrupar por",by:["Serie","Técnica"],tech:{pastel:"Pastel",oil:"Óleo"},mat:{"paper":"sobre papel","black paper":"sobre papel negro",canvas:"sobre lienzo"},
 ses:n=>`${n} sesiones`,x:"Área trabajada por sesión",y:"Fuerza de las marcas nuevas (ΔE)",a:"Área trabajada en una sesión típica",m:"Fuerza de sus marcas nuevas (ΔE)",measured:n=>`Medida en ${n} sesiones.`,typ:"Sesión típica: el valor del medio, con la mitad de sus sesiones por encima y la mitad por debajo.",
 work:"Pintura",rank:w=>`Comparadas con ${w}`,fail:"No se pudieron cargar los datos. Probá de nuevo."}};
const $=i=>document.getElementById(i),COL={pastel:"#C830D6",oil:"#1301CD"};
let D,L="en",root,by=0,at=5,like=2,wide=0,asked;
const num=(x,d)=>{const t=x.toFixed(d).replace(/^-(0[.0]*)$/,"$1");return L==="es"?t.replace(".",","):t.replace("-","−")};
const src=w=>`img/${w.id}.jpg`;
const chips=(id,cur)=>`<div class="chips" id="${id}" role="group" aria-label="${T[L].work}">${D.works.map((w,i)=>`<button data-i="${i}" class="${i===cur?"on":""}" aria-pressed="${i===cur}">${w.name}</button>`).join("")}</div>`;
const press=(id,i)=>[...$(id).children].forEach((b,j)=>{b.className=j===i?"on":"";b.setAttribute("aria-pressed",j===i)});

/* 1. The six paintings at their relative size */
function wall(){
  const t=T[L],W=$("ywall").clientWidth,line=innerWidth>1023,gap=20,mid=60,min=122;
  let s;
  if(line){s=3;const need=()=>D.works.reduce((a,w)=>a+Math.max(min,w.size[0]*s),0)+gap*4+mid;while(need()>W&&s>.5)s-=.01}
  else s=innerWidth>809?1:.95;
  const of=w=>by?w.tech:w.series,g=[...new Set(D.works.map(of))];
  $("ywall").innerHTML=g.map((k,i)=>`<section class="grp" style="margin-left:${i&&line?mid:0}px"><h3>${by?t.tech[k]:k}</h3><ul style="gap:${gap}px">${D.works.filter(w=>of(w)===k).map(w=>{const a=w.size[0]*s,b=w.size[1]*s;
    return `<li><a href="#${w.id}" style="${line?`width:${Math.max(min,a)}px;height:${160*s+126}px`:`--col:${160*s}px`}"><span class="hang"><img src="${src(w)}" alt="" style="width:${a}px;height:${b}px;object-fit:cover"></span><span class="txt"><b>${w.name}</b>${t.tech[w.tech]} ${t.mat[w.support]}<br>${w.size[0]} × ${w.size[1]} cm<br>${t.ses(w.n)}</span></a></li>`}).join("")}</ul></section>`).join("");
  [...$("yby").children].forEach((b,i)=>{b.className=i===by?"on":"";b.setAttribute("aria-pressed",i===by)});
}
/* 2. The typical session of each painting */
function map(){
  const t=T[L],m=$("ymap"),W=m.clientWidth,H=m.clientHeight,mx=13,my=40,long=innerWidth<810?48:72,X=v=>v/mx*W,Y=v=>H-v/my*H;
  m.innerHTML=[0,5,10].map(v=>`<span class="t" style="left:${X(v)}px;top:${H+10}px;transform:translateX(${v?-50:0}%)">${v} %</span>${v?`<i class="ln" style="left:${X(v)}px;top:0;bottom:0;width:1px"></i>`:""}`).join("")
   +[10,20,30,40].map(v=>`<span class="t" style="right:${W+10}px;top:${Y(v)-6}px">${v}</span><i class="ln" style="top:${Y(v)}px;left:0;right:0;height:1px"></i>`).join("")
   +`<b class="ax" style="left:0;top:${H+34}px">${t.x} →</b><b class="ax" style="left:-28px;top:-34px">↑ ${t.y}</b>`
   +D.works.map((w,i)=>`<button data-i="${i}" style="left:${X(w.area)}px;top:${Y(w.marks)}px;--c:${COL[w.tech]}" aria-label="${w.name}"><img src="${src(w)}" alt="" style="width:${w.aspect>1?long:long*w.aspect}px;aspect-ratio:${w.aspect}"><span>${w.name}</span></button>`).join("");
  mark();
}
function mark(){
  const t=T[L],w=D.works[at];press("yaw",at);
  $("ymap").querySelectorAll("button").forEach((b,i)=>{b.className=i===at?"on":"";b.setAttribute("aria-pressed",i===at)});
  $("yap").src=src(w);$("yap").alt=w.name;$("yan").textContent=w.name;$("yat").textContent=t.tech[w.tech]+" "+t.mat[w.support];
  $("yav").innerHTML=`<div><b>${num(w.area,1)} %</b><span>${t.a}</span></div><div><b>${num(w.marks,1)}</b><span>${t.m}</span></div>`;$("yam").textContent=t.measured(w.measured);
}
/* 3. The others, from the most to the least alike */
function rank(){
  const t=T[L],w=D.works[like];press("ylw",like);$("ylp").src=src(w);$("ylp").alt=w.name;$("yln").textContent=w.name;$("ylt").textContent=t.tech[w.tech]+" "+t.mat[w.support];
  $("yl").setAttribute("aria-label",t.rank(w.name));
  $("yl").innerHTML=D.works.map((x,i)=>({x,r:w.like[i],i})).filter(o=>o.i!==like).sort((a,b)=>b.r-a.r).map(({x,r})=>`<li><div class="th"><img src="${src(x)}" alt=""></div><div class="who"><b>${x.name}</b><span>${t.tech[x.tech]}</span></div><div class="bar0"><i style="--w:${Math.max(0,r)*100}%"></i></div><div class="val">${num(r,2)}</div></li>`).join("");
}
function build(){
  const t=T[L];
  root.innerHTML=`
  <section class="band g first"><div class="wrap"><h1>${t.h1}</h1><p>${t.intro}</p>
    <h2>${t.h[0]}</h2><p class="lead" style="margin-bottom:24px">${t.lead[0]}</p>
    <div class="chips" id="yby" role="group" aria-label="${t.group}">${t.by.map(x=>`<button>${x}</button>`).join("")}</div>
    <div class="wall" id="ywall"></div></div></section>
  <section class="band"><div class="wrap"><h2>${t.h[1]}</h2><p class="lead" style="max-width:66ch;margin-bottom:28px">${t.lead[1]}</p>${chips("yaw",at)}
    <div class="duo"><div><div class="map" id="ymap"></div><div class="tkey">${Object.keys(COL).map(k=>`<span><i style="--c:${COL[k]}"></i>${t.tech[k]}</span>`).join("")}</div></div>
    <div><div class="ypic"><img id="yap" alt=""></div><p class="cap" id="yan"></p><p id="yat"></p><div class="two" id="yav"></div><p class="note" id="yam" style="margin-top:16px"></p><p class="note">${t.typ}</p></div></div></div></section>
  <section class="band g"><div class="wrap"><h2>${t.h[2]}</h2><p class="lead" style="max-width:66ch;margin-bottom:28px">${t.lead[2](D.metrics)}</p>${chips("ylw",like)}
    <div class="duo flip same"><div><div class="ypic"><img id="ylp" alt=""></div><p class="cap" id="yln"></p><p id="ylt"></p></div><ol class="rank" id="yl"></ol></div></div></section>`;
  [...$("yby").children].forEach((b,i)=>b.onclick=()=>{by=i;wall()});
  const pick=(id,f)=>$(id).onclick=e=>{const b=e.target.closest("[data-i]");if(b)f(+b.dataset.i)};
  pick("yaw",i=>{at=i;mark()});pick("ymap",i=>{at=i;mark()});pick("ylw",i=>{like=i;rank()});
  $("ymap").onpointerover=e=>{const b=e.target.closest("[data-i]");if(b&&e.pointerType==="mouse"&&+b.dataset.i!==at){at=+b.dataset.i;mark()}};
}
const draw=()=>{wide=innerWidth;wall();map();rank()};
addEventListener("resize",()=>{if(D&&root&&!root.hidden&&innerWidth!==wide)draw()});
window.DCSeries={show(lang){L=lang;root=$("seriesTech");asked=asked||fetch("data/series.json").then(r=>{if(!r.ok)throw 0;return r.json()});
  return asked.then(d=>{D=d;build();draw()}).catch(()=>{asked=null;root.innerHTML=`<section class="band g first"><div class="wrap"><h1>${T[L].h1}</h1><p>${T[L].fail}</p></div></section>`})},redraw(){if(D&&root&&!root.hidden)draw()}};
}
