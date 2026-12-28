/* About. index.html calls DCAbout.show(language) when it opens. */
{
const T={en:{h1:"About",intro:"Data Canvas follows how a painting is made, session by session. I paint, I record how it changes and how I feel, and I use data to look at the process again.",
 h:["How it works","What is shown and what is private","Data Studio"],
 s:[["Paint","I paint spontaneously, and let the process lead."],["Record","I photograph every session, and answer the same questions about how I was."],["Measure","From each photograph I measure colour, texture and composition, and what changed since the last one."],["Read","I read both records together, and draw them as rings: one for each session."]],
 p:[["You can see",["The photographs of every session and what is measured in them.","How I felt in each session, only as colour. Each colour sums up several answers, or the words of my notes.","General results, in Findings."]],["You will not see",["My answers to the questionnaire or their averages.","My notes.","The date or place of any session."]]],
 d:"Data Canvas is part of Data Studio, my artistic research practice, where information moves between art and science. The relations shown here are never presented as causes.",link:"Visit julietaarco.com",
 c:"Paintings, data and analysis: Julieta Arco. Weather data: Open-Meteo. Economic data: Central Bank of Argentina (BCRA) and other public sources."},
es:{h1:"Acerca de",intro:"Data Canvas sigue cómo se hace una pintura, sesión por sesión. Pinto, registro cómo cambia y cómo me siento, y uso los datos para volver a mirar el proceso.",
 h:["Cómo funciona","Qué se muestra y qué es privado","Data Studio"],
 s:[["Pintar","Pinto de manera espontánea y dejo que el proceso me guíe."],["Registrar","Fotografío cada sesión y respondo las mismas preguntas sobre cómo estaba."],["Medir","En cada fotografía mido el color, la textura y la composición, y lo que cambió desde la anterior."],["Leer","Leo los dos registros juntos y los dibujo como anillos: uno por cada sesión."]],
 p:[["Lo que se ve",["Las fotografías de cada sesión y lo que se mide en ellas.","Cómo me sentía en cada sesión, solo como color. Cada color resume varias respuestas, o las palabras de mis notas.","Resultados generales, en Resultados."]],["Lo que no se ve",["Mis respuestas al cuestionario ni sus promedios.","Mis notas.","La fecha o el lugar de ninguna sesión."]]],
 d:"Data Canvas es parte de Data Studio, mi práctica de investigación artística, donde la información circula entre el arte y la ciencia. Las relaciones que se muestran acá nunca se presentan como causas.",link:"Visitar julietaarco.com",
 c:"Pinturas, datos y análisis: Julieta Arco. Datos del clima: Open-Meteo. Datos económicos: Banco Central de la República Argentina (BCRA) y otras fuentes públicas."}};
/* The four steps, as on julietaarco.com. Both in One 4 illustrates them: a session, its photograph beside how I felt, a detail seen up close, and its rings */
const cell=s=>{const c=(s-1)%5,r=Math.floor((s-1)/5);return `<i style="height:100%;aspect-ratio:.757;background-image:url('img/both-in-one-4-sessions.jpg');background-size:500% 500%;background-position:${c*25}% ${r*25}%"></i>`};
function draw(lang,d){
  const t=T[lang],root=document.getElementById("about"),rings=d?`<svg viewBox="0 0 600 600" aria-hidden="true">${d.rings.map(([n,p,f,dash],i)=>`<polygon points="${p}" fill="${f}" stroke="#1301CD" stroke-width="${i?1.3:4}" ${dash?'stroke-dasharray="2 2.5"':""}/>`).join("")}${(([,p,f])=>`<clipPath id="barkabout"><polygon points="${p}"/></clipPath><polygon points="${p}" fill="none" stroke="${f}" stroke-width="6.4" clip-path="url(#barkabout)"/><polygon points="${p}" fill="none" stroke="#1301CD" stroke-width="4" stroke-linejoin="round"/>`)(d.rings[0])}</svg>`:"",sq=d?`<div class="cellsq">${d.states[0].c.slice(0,16).map(c=>`<b style="background:${c}"></b>`).join("")}</div>`:"",
   lens=`<svg viewBox="0 0 256 210" aria-hidden="true"><image href="img/measure-photo.jpg" width="156.9" height="210"/><rect x="1" y="1" width="154.9" height="208" fill="none" stroke="#1301CD" stroke-width="2"/><path d="M59.8 73.2L152.2 163.0M69.8 50.9L198.3 60.2" stroke="#1301CD" stroke-width="1.4"/><circle cx="68.8" cy="63.9" r="13" fill="none" stroke="#1301CD" stroke-width="3"/><clipPath id="lens"><circle cx="194" cy="120" r="60"/></clipPath><image href="img/measure-detail.jpg" x="134" y="60" width="120" height="120" clip-path="url(#lens)"/><circle cx="194" cy="120" r="60" fill="none" stroke="#1301CD" stroke-width="3"/></svg>`;
  const see=[cell(5),cell(14)+sq,lens,rings];
  root.innerHTML=`<section class="band g first"><div class="wrap"><h1>${t.h1}</h1><p style="max-width:62ch">${t.intro}</p></div></section>
  <section class="band"><div class="wrap"><h2>${t.h[0]}</h2><ol class="steps">${t.s.map(([h,p],i)=>`<li><div class="see">${see[i]}</div><h3><span>${i+1}</span>${h}</h3><p>${p}</p></li>`).join("")}</ol></div></section>
  <section class="band g"><div class="wrap"><h2>${t.h[1]}</h2><div class="plain">${t.p.map(([h,l])=>`<div><h3>${h}</h3><ul>${l.map(x=>`<li>${x}</li>`).join("")}</ul></div>`).join("")}</div></div></section>
  <section class="band"><div class="wrap plain" style="display:block;margin-top:0"><h2>${t.h[2]}</h2><p style="max-width:62ch;margin:18px 0 10px">${t.d}</p><a href="https://www.julietaarco.com">${t.link}</a><p class="note" style="margin-top:28px">${t.c}</p></div></section>`;
}
let L="en",data;
window.DCAbout={show(lang){L=lang;draw(L,data);if(!data)fetch("data/both-in-one-4.json").then(r=>r.json()).then(d=>{data=d;draw(L,data)}).catch(()=>{})},redraw(){}};
}
