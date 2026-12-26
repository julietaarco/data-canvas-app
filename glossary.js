/* Glossary. index.html calls DCGlossary.show(language) when it opens. */
{
const T={en:{h1:"Glossary",intro:"The words and measurements used in this app, in plain language.",find:"Search",hint:"e.g. colour, edges, session",see:"See it in Explore",none:"Nothing matches the search.",all:n=>`${n} ${n===1?"result":"results"} in the whole glossary`,fail:"The data could not be loaded. Please try again.",
 g:{w:["Words to know","To read the charts."],a:["Colour and tone","How bright, contrasted and colourful the painting is."],b:["Texture and marks","The surface and the stroke: grain, smoothness and direction."],c:["Complexity and order","How much visual information there is, and how it is organised."],d:["Composition","Where the paint is, and how it fills the format."],s:["Each session","What was painted in a single session, from the photographs before and after it."],o:["Weather and economy","Public data for the day of each session. They are used only in Findings, and no date or place is published."]}},
es:{h1:"Glosario",intro:"Las palabras y mediciones que se usan en esta app, en lenguaje simple.",find:"Buscar",hint:"p. ej. color, bordes, sesión",see:"Verla en Explorar",none:"Nada coincide con la búsqueda.",all:n=>`${n} ${n===1?"resultado":"resultados"} en todo el glosario`,fail:"No se pudieron cargar los datos. Probá de nuevo.",
 g:{w:["Palabras para empezar","Para leer los gráficos."],a:["Color y tono","Qué tan clara, contrastada y colorida es la pintura."],b:["Textura y marcas","La superficie y el trazo: grano, suavidad y dirección."],c:["Complejidad y orden","Cuánta información visual hay y cómo se organiza."],d:["Composición","Dónde está la pintura y cómo ocupa el formato."],s:["Cada sesión","Lo que se pintó en una sola sesión, a partir de las fotografías de antes y después."],o:["Clima y economía","Datos públicos del día de cada sesión. Se usan solo en Resultados, y no se publica ninguna fecha ni lugar."]}}};
const $=i=>document.getElementById(i),flat=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
let D,L="en",root,asked,group="w",text="";
function list(){
  const t=T[L],k=L==="es"?1:0,q=flat(text.trim()),r=D.filter(m=>q?flat(m[1+k]+" "+m[3+k]).includes(q):m[0]===group);
  /* Names that match come before explanations that match */
  if(q)r.sort((a,b)=>flat(b[1+k]).includes(q)-flat(a[1+k]).includes(q));
  $("gfound").textContent=q?(r.length?t.all(r.length):t.none):t.g[group][1];
  $("glist").innerHTML=r.map(m=>`<div><dt>${m[1+k]}</dt><dd>${m[3+k]}</dd>${m[5]?`<dd><a href="#explore" data-m="${m[5]}">${t.see}</a></dd>`:""}</div>`).join("");
  [...$("gg").children].forEach(b=>{const on=!q&&b.dataset.g===group;b.className=on?"on":"";b.setAttribute("aria-pressed",on)});
}
function draw(){
  const t=T[L];
  root.innerHTML=`<section class="band g first"><div class="wrap"><h1>${t.h1}</h1><p>${t.intro}</p><label class="find">${t.find}<input type="search" id="gq" placeholder="${t.hint}" autocomplete="off"></label><div class="chips" id="gg" role="group" aria-label="${t.h1}">${Object.entries(t.g).map(([g,[n]])=>`<button data-g="${g}">${n}</button>`).join("")}</div><p class="found" id="gfound" aria-live="polite"></p><dl class="terms" id="glist"></dl></div></section>`;
  $("gq").value=text;$("gq").oninput=e=>{text=e.target.value;list()};
  $("gg").onclick=e=>{const b=e.target.closest("button");if(b){group=b.dataset.g;text=$("gq").value="";list()}};
  $("glist").onclick=e=>{const a=e.target.closest("[data-m]");if(a)DCExplore.measure(a.dataset.m)};
  list();
}
window.DCGlossary={show(lang){L=lang;root=$("glossary");asked=asked||fetch("data/glossary.json").then(r=>{if(!r.ok)throw 0;return r.json()});
  return asked.then(d=>{D=d;draw()}).catch(()=>{asked=null;root.innerHTML=`<section class="band g first"><div class="wrap"><h1>${T[L].h1}</h1><p>${T[L].fail}</p></div></section>`})},redraw(){}};
}
