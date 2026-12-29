{
"use strict";
const SK={hp:"Passada de mà",kp:"Passada de peu",solo:"Solo i bot",catch:"Recepció i captura",def:"Defensa i recuperació",shoot:"Xut i puntuació",move:"Moviment i condició",tact:"Tàctica i decisions"};
const SPACES=[{k:1,n:"Pista poliesportiva",s:"≈ 28 × 15 m"},{k:2,n:"Camp de futbol 7",s:"≈ 50 × 35 m"},{k:3,n:"Mig camp de rugbi",s:"≈ 50 × 70 m"},{k:4,n:"Camp complet",s:"130 × 80 m"}];
const MATS={cons:"Cons i marques",xinglets:"Xinglets de dos colors",porteria:"Porteries (futbol o rugbi)",escala:"Escala d’agilitat o cèrcols",sac:"Escuts de placatge",saquets:"Saquets de llavors"};
const LV=["","Iniciació","Intermedi","Avançat"];
const PH={w:{c:"warm",n:"Escalfament"},s:{c:"skill",n:"Habilitat"},f:{c:"fun",n:"Exercici divertit"},g:{c:"game",n:"Joc condicionat"},c:{c:"cool",n:"Tornada a la calma"}};
/* Franges d’edat: max = durada orientativa, blk = durada màxima d’un bloc tècnic */
const AGES=[null,
 {n:"4–6",max:45,blk:10,tip:"Explicacions molt curtes i tothom amb pilota, millor gran i lleugera. Sense contacte. Si un joc elimina jugadors, que tornin a entrar de seguida."},
 {n:"7–9",max:60,blk:10,tip:"Blocs curts, molts tocs de pilota i equips petits. Sense contacte. Millor sumar punts que eliminar jugadors."},
 {n:"10–12",max:75,blk:15,tip:"Bona edat per polir la tècnica amb les dues mans i les dues cames. Defensa a la pilota, sense càrregues."},
 {n:"13–15",max:90,blk:20,tip:"Es pot introduir la càrrega d’espatlla, de manera progressiva i amb parelles de mida semblant."},
 {n:"16–17",max:90,blk:20,tip:"Tècnica a ritme de partit i més presa de decisions. Vigila la càrrega total de la setmana."},
 {n:"Adults",max:120,blk:20,tip:""}];
/* Claus de cada tècnica, compartides pels exercicis de les fitxes GAA */
const TEC={
vol:["Primers tocs",["Ulls a la pilota fins que és a les mans","Dits oberts i braços que van a buscar la pilota","Prou espai entre jugadors"]],
cos:["Captura al cos",["Avança cap a la pilota","Avantbraços per sota i pilota abraçada al pit","Inclina el tronc per protegir-la"]],
bot:["Bot",["Empeny la pilota amb els dits, no amb el palmell","Bota davant i al costat, amb el cap alt","Mai dos bots seguits en partit"]],
ma:["Passada de mà",["Pilota a la mà de base, davant del cos","Cop net per sota, amb la mà oberta i ferma","Acaba el gest cap al company"]],
baixa:["Captura baixa",["Posa’t darrere de la pilota","Flexiona genolls i esquena, mans avall i dits cap a terra","Porta-la al pit de seguida"]],
punt:["Punt kick",["Pilota a la mà del costat de la cama que xuta","Deixa-la caure, no la llencis, i colpeja amb l’empenya","Punta del peu estirada i cama que segueix cap a l’objectiu"]],
pas:["Canvi de peu",["Recolza fort el peu exterior","Baixa el cos abans del canvi","Accelera a la sortida"]],
bloc:["Bloqueig",["Mans juntes, dits oberts i braços estirats","Entra de costat, no de cara a la cama","Ulls a la pilota i mans on surt del peu"]],
ajup:["Recollida de terra",["Peu de suport al costat de la pilota i genolls flexionats","Punta de l’altre peu sota la pilota per portar-la a les mans","Mans a punt, una a cada banda, i pilota al pit"]],
puny:["Passada de puny",["Pilota estable a la mà de base","Cop curt per sota amb el puny tancat","Pas endavant i gest cap al company"]],
ganxo:["Hook kick",["Posa’t de costat respecte a l’objectiu","Deixa caure la pilota amb la mà del costat que xuta","Cama que creua el cos i peu que envolta la pilota"]],
abast:["Captura amb braços estirats",["Braços estirats cap a la pilota","Dits oberts i polzes junts, en forma de W","Porta-la al pit de seguida"]],
marc:["Marcatge",["Posa’t entre el rival i la porteria","Cos baix, passes curtes i pes al davant dels peus","No agafis ni estiris"]],
carr:["Càrrega d’espatlla",["Sempre espatlla amb espatlla, mai per davant ni per darrere","Un peu a terra i braços recollits","Parelles de mida i força semblants"]],
solo:["Solo",["Deixa caure la pilota amb la mà del costat del peu que toca","Toc amb la punta amunt perquè torni a les mans","Cap alt i pilota a prop"]],
finta:["Finta",["Pas i espatlla cap a un costat per enganyar","Empenta forta cap a l’altre","Pilota lluny del rival i acceleració"]],
alta:["Captura alta",["Llegeix la trajectòria i salta en carrera","Genoll amunt i braços estirats","Captura al punt més alt i aterra equilibrat"]],
toc:["Toc de mà propera",["Corre espatlla amb espatlla","Mà més propera, oberta, i toc a la pilota","Espera el moment del solo o del bot"]],
roll:["Gir sobre el rival",["Peu de suport ferm a prop del defensor","Gira d’esquena protegint la pilota","Surt accelerant amb la pilota a la mà exterior"]],
peu:["Primers tocs amb el peu",["Toca amb l’interior del peu","Braços oberts per mantenir l’equilibri","Aixeca el cap sovint"]]};
EX.forEach(d=>{if(d.t)d.c=TEC[d.t][1]});
const BY=Object.fromEntries(EX.map(d=>[d.id,d]));
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const KEY="gaa-planner-v1";
const state={cfg:null,plan:[],pick:null};

/* ---------- Dibuixos ----------
   Camp de 120 × 90. b/y/k jugador, c con, m marca, o pilota, h cèrcol, l escala (x,y,ample,alt),
   z zona, q cercle, v línia central, g porteria GAA, t diana, x text; p passada, a passada corba, d cursa, e cursa corba. */
const draw=s=>{
  let u="",o="";
  const line=(p,dash)=>`<path d="${p}" fill="none" stroke="#fff" stroke-width="1.3" ${dash?'stroke-dasharray="0.1 2.6" stroke-linecap="round"':""} marker-end="url(#ah)"/>`;
  s.split(" ").forEach(k=>{
    const [nums,tx]=k.slice(1).split(":"),n=nums.split(",").map(Number),[x,y,w,h]=n;
    switch(k[0]){
      case"b":case"y":case"k":{const f={b:"#6db5ea",y:"#ffd21f",k:"#2a5fb0"}[k[0]];
        o+=`<g stroke="#14261b" stroke-width=".5"><path d="M${x-1.6} ${y+3}v5.4M${x+1.6} ${y+3}v5.4" stroke-width="1.5"/><path d="M${x-2.6} ${y+1}h5.2l.4 3.6h-2.6l-.4-1-.4 1h-2.6z" fill="#fff"/><path d="M${x-2.4} ${y-4.4}h4.8l2 5.2-1.6.6-.6-1.4v2h-4.4v-2l-.6 1.4-1.6-.6z" fill="${f}"/><circle cx="${x}" cy="${y-6.8}" r="2.2" fill="#e2b48c"/></g>`;break}
      case"c":o+=`<path d="M${x} ${y-3}l2 5h1v1.2h-6V${y+2}h1z" fill="#ff7a1a" stroke="#fff" stroke-width=".5"/>`;break;
      case"m":o+=`<circle cx="${x}" cy="${y}" r="1.6" fill="#ff7a1a" stroke="#fff" stroke-width=".5"/>`;break;
      case"o":o+=`<circle cx="${x}" cy="${y}" r="2" fill="#fff" stroke="#14261b" stroke-width=".6"/><path d="M${x-1.3} ${y}h2.6M${x} ${y-1.3}v2.6" stroke="#14261b" stroke-width=".35"/>`;break;
      case"h":u+=`<ellipse cx="${x}" cy="${y}" rx="6" ry="5" fill="none" stroke="#0d4a22" stroke-width="1.2"/>`;break;
      case"l":{let r="";for(let i=0;i<=8;i++)r+=`M${x+w*i/8} ${y}v${h}`;u+=`<path d="M${x} ${y}h${w}M${x} ${y+h}h${w}${r}" stroke="#ffe25a" stroke-width="1" fill="none"/>`;break}
      case"z":u+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" fill-opacity=".16" stroke="#fff" stroke-width=".7"/>`;break;
      case"q":u+=`<circle cx="${x}" cy="${y}" r="${w}" fill="none" stroke="#fff" stroke-width=".8"/>`;break;
      case"v":u+=`<path d="M60 4v82" stroke="#fff" stroke-width=".8"/>`;if(x===3)u+=`<rect x="3" y="4" width="114" height="82" fill="none" stroke="#fff" stroke-width=".8"/>`;break;
      case"g":u+=`<path d="M0 ${y+4}h120" stroke="#fff" stroke-width=".7"/><path d="M${x-9} ${y+4}V${y-12}M${x+9} ${y+4}V${y-12}M${x-9} ${y-3}h18" stroke="#fff" stroke-width="1.6" fill="none"/>`;break;
      case"t":o+=`<circle cx="${x}" cy="${y}" r="7" fill="#fff"/><circle cx="${x}" cy="${y}" r="4.6" fill="#d8392b"/><circle cx="${x}" cy="${y}" r="2" fill="#fff"/>`;break;
      case"p":u+=line(`M${x} ${y}L${w} ${h}`);break;
      case"d":u+=line(`M${x} ${y}L${w} ${h}`,1);break;
      case"a":u+=line(`M${x} ${y}Q${n[4]} ${n[5]} ${w} ${h}`);break;
      case"e":u+=line(`M${x} ${y}Q${n[4]} ${n[5]} ${w} ${h}`,1);break;
      case"x":o+=`<text x="${x}" y="${y}" text-anchor="middle" font-family="Barlow,sans-serif" font-weight="700" font-size="6" fill="#0b3a1a" stroke="#d6f3c4" stroke-width="1.6" paint-order="stroke">${esc(tx.replace(/_/g," "))}</text>`;break;
    }
  });
  let st="";for(let i=0;i<10;i+=2)st+=`<rect x="${i*12}" width="12" height="90" fill="#76c81f"/>`;
  return `<svg viewBox="0 0 120 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="120" height="90" fill="#43bd27"/>${st}${u}${o}</svg>`;
};
const picture=d=>{
  if(typeof d.pic==="string")return draw(d.pic);
  const i=ESQUEMES.indexOf(d.pic),k=i%21;
  return `<span class="spr" style="background-image:url(img/esquemes-${Math.floor(i/21)+1}.webp);background-position:${k%3*50}% ${Math.floor(k/3)*100/6}%"></span>`;
};
const picBtn=d=>`<button type="button" class="pic" data-open="${d.id}" aria-label="Amplia l’esquema de ${esc(d.n)}">${picture(d)}</button>`;

/* ---------- Formulari ---------- */
$("#ages").innerHTML=AGES.slice(1).map((a,i)=>`<label><input type="radio" name="age" value="${i+1}"${i===5?" checked":""}><span>${a.n}</span></label>`).join("");
$("#quick").innerHTML=[30,45,60,75,90,120].map(m=>`<button type="button" data-m="${m}">${m}</button>`).join("");
$("#skills").innerHTML=Object.keys(SK).map(k=>`<label class="chip"><input type="checkbox" name="sk" value="${k}"${["hp","kp","shoot"].includes(k)?" checked":""}><span>${SK[k]}</span></label>`).join("");
$("#spaces").innerHTML=SPACES.map(s=>`<label class="opt"><input type="radio" name="sp" value="${s.k}"${s.k===2?" checked":""}><span>${s.n}<small>${s.s}</small></span></label>`).join("");
$("#mats").innerHTML=Object.keys(MATS).map(k=>`<label><input type="checkbox" name="mt" value="${k}"${["cons","xinglets","porteria"].includes(k)?" checked":""}>${MATS[k]}</label>`).join("");
const clampD=v=>Math.max(30,Math.min(150,Math.round((v||90)/5)*5));
const clampP=v=>Math.max(4,Math.min(60,v||16));
const showD=()=>all("#quick button").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.m===+$("#dur").value));
const readCfg=()=>{
  const mat={};all("input[name=mt]").forEach(e=>mat[e.value]=e.checked);
  return{players:clampP(parseInt($("#players").value,10)),skills:all("input[name=sk]:checked").map(e=>e.value),level:+$("input[name=lv]:checked").value,space:+$("input[name=sp]:checked").value,mat,age:+$("input[name=age]:checked").value,dur:clampD(parseInt($("#dur").value,10))};
};
const applyCfg=c=>{
  $("#players").value=c.players;$("#range").value=Math.min(40,c.players);$("#dur").value=c.dur;
  all("input[name=sk]").forEach(e=>e.checked=c.skills.includes(e.value));
  [["lv",c.level],["sp",c.space],["age",c.age]].forEach(([n,v])=>all(`input[name=${n}]`).forEach(e=>e.checked=+e.value===v));
  all("input[name=mt]").forEach(e=>e.checked=!!c.mat[e.value]);
};

/* ---------- Repartiment del temps ---------- */
const r5=x=>Math.round(x/5)*5;
const slotsFor=c=>{
  const T=c.dur,warm=T<45?5:Math.max(10,Math.min(20,r5(T*.16))),cool=T>=120?10:5,fun=T>=120?15:10;
  const R=T-warm-cool-fun,game=R<20?0:Math.max(10,Math.min(30,r5(R*.33)));
  const S=R-game,n=Math.max(1,Math.ceil(S/AGES[c.age].blk));
  const out=[{ph:"w",min:warm}];
  let left=S;for(let i=0;i<n;i++){const m=Math.ceil(left/5/(n-i))*5;out.push({ph:"s",min:m,k:n>1?i+1:0});left-=m}
  out.push({ph:"f",min:fun});if(game)out.push({ph:"g",min:game});out.push({ph:"c",min:cool});
  return out.map(s=>({...s,label:s.k?"Habilitat "+s.k:PH[s.ph].n}));
};

/* ---------- Selecció: l’edat no es relaxa mai ---------- */
const okAge=(d,a)=>d.a[0]<=a&&a<=d.a[1];
const pool=(ph,c,r)=>EX.filter(d=>d.ph.includes(ph)&&okAge(d,c.age)&&(r>=3||(c.players>=d.min&&d.sp<=c.space))&&(r>=1||(d.lv[0]<=c.level&&c.level<=d.lv[1]))&&(r>=2||d.need.every(n=>c.mat[n])));
const overlap=(a,b)=>a.filter(x=>b.includes(x)).length;
const levelOf=(d,ph,c)=>[0,1,2,3].find(r=>pool(ph,c,r).includes(d))??3;
const pickSlot=(i,slots,plan,c)=>{
  const s=slots[i];let want=c.skills.length?c.skills:Object.keys(SK);
  if(s.ph==="s"){const done=plan.filter((p,j)=>p&&j<i&&slots[j].ph==="s").flatMap(p=>BY[p.id].sk),rest=want.filter(k=>!done.includes(k));if(rest.length)want=rest}
  const used=plan.filter((p,j)=>p&&j!==i).map(p=>p.id),cur=plan[i]?.id;
  let spare=null; // el millor sense cap habilitat triada, si no n’hi ha cap que hi encaixi
  for(const same of[false,true])for(let r=0;r<4;r++){
    const p=pool(s.ph,c,r).filter(d=>!used.includes(d.id)&&(same||d.id!==cur));
    if(p.length){const sc=p.map(d=>{const o=overlap(d.sk,want);return[(o?2+o*.25:0)+Math.random(),d]}).sort((a,b)=>b[0]-a[0]);
      const hit={id:sc[0][1].id,r};
      if(sc[0][0]>=2&&(r<2||!spare))return hit;
      spare??=hit}
  }
  return spare;
};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({...state.cfg,plan:state.plan,start:$("#start").value}))}catch(e){}};
const generate=()=>{
  const c=state.cfg=readCfg();$("#dur").value=c.dur;$("#players").value=c.players;showD();
  const s=slotsFor(c),plan=[];s.forEach((_,i)=>plan[i]=pickSlot(i,s,plan,c));
  state.plan=plan;$("#stale").hidden=true;save();render();
};

/* ---------- Presentació ---------- */
const fmt=m=>String(Math.floor(m/60)%24).padStart(2,"0")+":"+String(m%60).padStart(2,"0");
const parseT=s=>{const a=(s||"20:00").split(":");return(+a[0]||0)*60+(+a[1]||0)};
const durTxt=m=>m<60?m+" min":Math.floor(m/60)+" h"+(m%60?" "+m%60+" min":"");
const ageTxt=d=>d.a[0]===d.a[1]?AGES[d.a[0]].n+(d.a[0]<6?" anys":""):d.a[1]===6?(d.a[0]===6?"Adults":"Des de "+AGES[d.a[0]].n.split("–")[0]+" anys"):AGES[d.a[0]].n.split("–")[0]+"–"+AGES[d.a[1]].n.split("–")[1]+" anys";
const groupText=(d,P,ph)=>{
  if(!d.g)return`Tot el grup junt (${P} jugadors/es).`;
  let n=Math.max(1,Math.round(P/d.g));if(Math.floor(P/n)<Math.min(d.min,d.g))n=Math.max(1,Math.floor(P/d.g));
  const b=Math.floor(P/n),r=P%n,u=ph==="g"?(n===1?"partit":"partits"):(n===1?"grup":"grups");
  return n===1?`1 ${u} de ${P}.`:r?`${n} ${u}: ${r} de ${b+1} i ${n-r} de ${b}.`:`${n} ${u} de ${b}.`;
};
const lvlHtml=(d,lv)=>{
  const e=d.easy&&`Més fàcil: ${esc(d.easy)}`,h=d.hard&&`Més difícil: ${esc(d.hard)}`;
  if(lv===1&&d.easy)return`<span class="lab">Versió iniciació</span>${esc(d.easy)}`;
  if(lv===3&&d.hard)return`<span class="lab">Versió avançada</span>${esc(d.hard)}`;
  return`<span class="lab">Per ajustar el nivell</span>${[e,h].filter(Boolean).join("<br>")}`;
};
const bodyHtml=(d,c,ph,lv)=>`<div class="bd"><p><span class="lab">Organització</span>${groupText(d,c.players,ph)}</p><p><span class="lab">Com es fa</span>${esc(d.d)}</p><div><span class="lab">Claus per a l’entrenador${d.t?" · "+TEC[d.t][0]:""}</span><ul>${d.c.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div><p class="lvl">${lvlHtml(d,lv)}</p></div>`;
const tagsHtml=(d,c)=>`<div class="tags"><span class="tag">${ageTxt(d)}</span>${d.sk.map(k=>`<span class="tag">${SK[k]}</span>`).join("")}${d.need.map(n=>`<span class="tag${c&&!c.mat[n]?" miss":""}">${c&&!c.mat[n]?"Falta: ":""}${MATS[n]}</span>`).join("")}</div>`;
const render=()=>{
  const c=state.cfg,plan=state.plan,S=slotsFor(c),A=AGES[c.age],notes=[];let t=parseT($("#start").value);
  const t0=t,ds=plan.filter(Boolean).map(p=>BY[p.id]);
  if(c.dur>A.max)notes.push(`Per a ${A.n==="Adults"?"adults":A.n+" anys"}, ${durTxt(c.dur)} és molt: com a orientació, no passis de ${durTxt(A.max)} i afegeix pauses per beure.`);
  let blocks="";
  S.forEach((s,i)=>{
    const p=plan[i],cl="ph-"+PH[s.ph].c;
    if(!p){blocks+=`<article class="blk ${cl}"><p>No hi ha cap més exercici per a «${s.label}» amb aquesta edat.</p></article>`;t+=s.min;return}
    const d=BY[p.id];
    if(!okAge(d,c.age))notes.push(`«${d.n}» no està pensat per a l’edat triada.`);
    else if(p.r===1)notes.push(`«${d.n}» no és exactament del nivell triat; revisa’n les adaptacions.`);
    if(d.need.some(n=>!c.mat[n]))notes.push(`«${d.n}» necessita material que no has marcat.`);
    if(d.sp>c.space||c.players<d.min)notes.push(`«${d.n}» demana més espai o jugadors dels disponibles; adapta’l.`);
    if(s.ph==="s"&&c.skills.length&&!overlap(d.sk,c.skills))notes.push(`A «${s.label}» no hi ha cap de les habilitats triades.`);
    blocks+=`<article class="blk ${cl}"><div class="bh"><div class="tm">${fmt(t)}–${fmt(t+s.min)}<small>${s.min} min</small></div><div class="ti"><span class="kick">${s.label}</span><h3>${esc(d.n)}</h3>${tagsHtml(d,c)}</div></div><div class="two"><div style="display:grid;gap:10px">${picBtn(d)}<div class="acts"><button type="button" class="swap" data-swap="${i}">Canvia’l</button><button type="button" class="swap" data-choose="${i}">Tria’n un</button></div></div>${bodyHtml(d,c,s.ph,c.level)}</div></article>`;
    t+=s.min;
  });
  const mats=["Pilotes",...new Set(ds.flatMap(d=>d.need))].map(k=>MATS[k]||k);
  $("#plan").innerHTML=`<section class="sum"><h2>Sessió de ${durTxt(c.dur)}</h2><div class="facts"><span><b>${A.n}</b>${c.age<6?" anys":""}</span><span><b>${c.players}</b> jugadors/es</span><span><b>${SPACES[c.space-1].n}</b></span><span>Nivell <b>${LV[c.level].toLowerCase()}</b></span><span><b>${fmt(t0)}–${fmt(t0+c.dur)}</b></span></div>
  <div class="bar" role="img" aria-label="Distribució del temps">${S.map(s=>`<div class="ph-${PH[s.ph].c}" style="flex:${s.min}"></div>`).join("")}</div>
  <div class="legend">${S.map(s=>`<span class="ph-${PH[s.ph].c}"><i></i>${s.label} ${s.min}′</span>`).join("")}</div>
  <div class="facts"><span>Habilitats: <b>${[...new Set(ds.flatMap(d=>d.sk))].map(k=>SK[k].toLowerCase()).join(", ")}</b></span></div><div class="facts"><span>Material: <b>${mats.join(", ")}</b></span></div></section>
  ${A.tip?`<p class="agetip"><b>Amb ${A.n} anys:</b> ${A.tip}</p>`:""}${notes.length?`<div class="notes"><b>Avisos</b><ul>${[...new Set(notes)].map(n=>`<li>${esc(n)}</li>`).join("")}</ul></div>`:""}${blocks}`;
};
const put=(i,d)=>{state.plan[i]={id:d.id,r:levelOf(d,slotsFor(state.cfg)[i].ph,state.cfg)};save();render()};

/* ---------- Biblioteca ---------- */
const opt=(v,n)=>`<option value="${v}">${n}</option>`;
$("#fa").innerHTML=opt("","Totes")+AGES.slice(1).map((a,i)=>opt(i+1,a.n+(i<5?" anys":""))).join("");
$("#fp").innerHTML=opt("","Tots")+Object.keys(PH).map(k=>opt(k,PH[k].n)).join("");
$("#fs").innerHTML=opt("","Totes")+Object.keys(SK).map(k=>opt(k,SK[k])).join("");
const norm=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const library=()=>{
  const q=norm($("#q").value.trim()),a=+$("#fa").value,p=$("#fp").value,k=$("#fs").value,pk=state.pick;
  const L=EX.filter(d=>(!a||okAge(d,a))&&(!p||d.ph.includes(p))&&(!k||d.sk.includes(k))&&(!q||norm(d.n+" "+d.d+" "+(d.t?TEC[d.t][0]:"")).includes(q)));
  $("#count").textContent=L.length?`${L.length} de ${EX.length} exercicis`:"Cap exercici amb aquests filtres. Prova de treure’n algun.";
  $("#pickbar").hidden=pk===null;
  if(pk!==null)$("#picktxt").textContent=`Tria un exercici per a «${slotsFor(state.cfg)[pk].label}»`;
  $("#grid").innerHTML=L.map(d=>`<article class="card">${picBtn(d)}<div><h3>${esc(d.n)}</h3><p>${d.t?TEC[d.t][0]+" · ":""}${ageTxt(d)}</p><div class="acts"><button type="button" class="swap" data-open="${d.id}">Detalls</button>${pk!==null?`<button type="button" class="swap main" data-put="${d.id}">Posa’l</button>`:""}</div></div></article>`).join("");
};
const openEx=id=>{
  const d=BY[id],c=state.cfg,S=slotsFor(c),fit=S.map((s,i)=>[s,i]).filter(([s])=>d.ph.includes(s.ph));
  $("#dlgin").innerHTML=`<div class="dh"><h2 id="dt">${esc(d.n)}</h2><button type="button" class="swap" data-close>Tanca</button></div><div class="pic">${picture(d)}</div>${tagsHtml(d)}${bodyHtml(d,c,d.ph[0],2)}<div class="acts">${fit.map(([s,i])=>`<button type="button" class="swap main" data-put="${id}" data-slot="${i}">Posa’l a ${s.label.toLowerCase()}</button>`).join("")}</div>`;
  $("#dlg").showModal();$("#dlg").scrollTop=0;
};
const route=()=>{
  const ex=location.hash==="#exercicis";
  $("#v-sessio").hidden=ex;$("#v-exercicis").hidden=!ex;
  all(".tabs a").forEach(a=>a.hash===(ex?"#exercicis":"#sessio")?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
  if(ex)library();else{state.pick=null;$("#grid").innerHTML=""}
};
const go=h=>{if(location.hash===h)route();else location.hash=h};

/* ---------- Text per copiar ---------- */
const buildText=()=>{
  const c=state.cfg;let t=parseT($("#start").value);
  const L=["SESSIÓ DE FUTBOL GAÈLIC · "+durTxt(c.dur),`Edat: ${AGES[c.age].n} · Jugadors/es: ${c.players} · Nivell: ${LV[c.level]}`,""];
  slotsFor(c).forEach((s,i)=>{const p=state.plan[i];if(p){const d=BY[p.id];
    L.push(`${fmt(t)}–${fmt(t+s.min)} · ${s.label.toUpperCase()} · ${d.n}`,"Organització: "+groupText(d,c.players,s.ph),d.d,"Claus: "+d.c.join("; ")+".",[d.easy&&"Més fàcil: "+d.easy,d.hard&&"Més difícil: "+d.hard].filter(Boolean).join(" "),"")}
    t+=s.min});
  return L.join("\n");
};
const toast=m=>{$("#toast").textContent=m;setTimeout(()=>$("#toast").textContent="",3500)};
const copyText=()=>{
  const x=buildText(),fb=()=>{const a=$("#copybox");a.value=x;a.hidden=false;a.focus();a.select();toast("Selecciona el text i copia’l.")};
  try{navigator.clipboard.writeText(x).then(()=>toast("Sessió copiada."),fb)}catch(e){fb()}
};

/* ---------- Esdeveniments ---------- */
const stale=()=>{if(state.cfg)$("#stale").hidden=false};
const setP=v=>{v=clampP(v);$("#players").value=v;$("#range").value=Math.min(40,v);stale()};
const setD=v=>{$("#dur").value=clampD(v);showD();stale()};
$("#f").addEventListener("submit",e=>e.preventDefault());
$("#minus").addEventListener("click",()=>setP(+$("#players").value-1));
$("#plus").addEventListener("click",()=>setP(+$("#players").value+1));
$("#dminus").addEventListener("click",()=>setD(+$("#dur").value-5));
$("#dplus").addEventListener("click",()=>setD(+$("#dur").value+5));
$("#quick").addEventListener("click",e=>{const b=e.target.closest("button");if(b)setD(+b.dataset.m)});
$("#dur").addEventListener("change",e=>setD(+e.target.value));
$("#players").addEventListener("change",e=>setP(+e.target.value));
$("#range").addEventListener("input",e=>setP(+e.target.value));
$("#f").addEventListener("change",e=>{if(e.target.id!=="start")stale()});
$("#start").addEventListener("change",()=>{save();render()});
$("#gen").addEventListener("click",()=>{generate();if(innerWidth<900)$("#plan").scrollIntoView()});
$("#copy").addEventListener("click",copyText);
["q","fa","fp","fs"].forEach(i=>$("#"+i).addEventListener("input",library));
$("#pickcancel").addEventListener("click",()=>{state.pick=null;go("#sessio")});
addEventListener("hashchange",route);
document.addEventListener("click",e=>{
  if(e.target===$("#dlg"))return $("#dlg").close();
  const b=e.target.closest("button");if(!b)return;const s=b.dataset;
  if("close"in s)$("#dlg").close();
  else if(s.swap){const i=+s.swap,n=pickSlot(i,slotsFor(state.cfg),state.plan,state.cfg);if(n){state.plan[i]=n;save();render();document.querySelector(`[data-swap="${i}"]`)?.focus({preventScroll:true})}}
  else if(s.choose){state.pick=+s.choose;$("#q").value="";$("#fs").value="";$("#fa").value=state.cfg.age;$("#fp").value=slotsFor(state.cfg)[state.pick].ph;go("#exercicis");scrollTo(0,0)}
  else if(s.put){const i=s.slot?+s.slot:state.pick;if($("#dlg").open)$("#dlg").close();put(i,BY[s.put]);state.pick=null;go("#sessio");all("#plan .blk")[i]?.scrollIntoView({block:"start"})}
  else if(s.open)openEx(s.open);
});

/* Recupera la darrera sessió; accepta també el format antic, sense edat ni durada */
let v=null;try{v=JSON.parse(localStorage.getItem(KEY)||"null")}catch(e){}
if(v&&v.players&&v.mat&&v.skills){
  const c={players:v.players,skills:v.skills,level:v.level||2,space:v.space||2,mat:v.mat,age:v.age||6,dur:clampD(v.dur)};
  applyCfg(c);if(v.start)$("#start").value=v.start;
  if(Array.isArray(v.plan)&&v.plan.length===slotsFor(c).length&&v.plan.every(p=>!p||BY[p.id])){state.cfg=c;state.plan=v.plan}
}
showD();if(state.cfg)render();else generate();
route();
}
