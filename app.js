{
"use strict";
/* ---------- catálogo: [id, nombre, músculo principal, lastre?] ---------- */
const CAT=[
["press-banca","Press banca","Pecho"],["press-banca-manc","Press banca con mancuernas","Pecho"],["press-inclinado-maq","Press inclinado en máquina","Pecho"],["press-inclinado-barra","Press inclinado con barra","Pecho"],["press-inclinado-manc","Press inclinado con mancuernas","Pecho"],["press-pecho-maq","Press de pecho en máquina","Pecho"],["cruces-polea-alta","Cruces en polea alta","Pecho"],["cruces-polea-baja","Cruces en polea baja","Pecho"],["peck-deck","Aperturas en máquina","Pecho"],["flexiones","Flexiones","Pecho",1],
["press-militar","Press militar","Hombro"],["press-hombro-manc","Press de hombro con mancuernas","Hombro"],["press-hombro-maq","Press de hombro en máquina","Hombro"],["laterales-polea","Elevaciones laterales en polea","Hombro"],["laterales-manc","Elevaciones laterales con mancuernas","Hombro"],["laterales-maq","Elevaciones laterales en máquina","Hombro"],["posterior-maq","Hombro posterior en máquina","Hombro"],["face-pull","Face pull","Hombro"],
["triceps-tras-nuca-maq","Tríceps tras nuca en máquina","Tríceps"],["fondos-lastrados","Fondos lastrados","Tríceps",1],["triceps-polea","Extensión de tríceps en polea","Tríceps"],["triceps-tras-nuca-polea","Tríceps tras nuca en polea","Tríceps"],["press-frances","Press francés","Tríceps"],["press-cerrado","Press banca agarre cerrado","Tríceps"],
["jalon-pecho","Jalón al pecho","Espalda"],["remo-t","Remo en T","Espalda"],["remo-sentado-cerrado","Remo sentado con agarre cerrado","Espalda"],["dominadas","Dominadas","Espalda",1],["remo-barra","Remo con barra","Espalda"],["remo-manc","Remo con mancuerna","Espalda"],["remo-maq","Remo en máquina","Espalda"],["pullover-polea","Pullover en polea","Espalda"],["encogimientos","Encogimientos de hombros","Espalda"],["hiperextensiones","Extensión lumbar","Espalda",1],
["curl-bayesian","Curl bayesian","Bíceps"],["martillo-polea","Curl martillo en polea","Bíceps"],["predicador-manc","Curl predicador con mancuerna","Bíceps"],["curl-barra","Curl con barra","Bíceps"],["curl-manc","Curl con mancuernas","Bíceps"],["curl-inclinado","Curl inclinado con mancuernas","Bíceps"],["martillo-manc","Curl martillo con mancuernas","Bíceps"],
["sentadilla","Sentadilla con barra","Cuádriceps"],["hack","Sentadilla hack","Cuádriceps"],["prensa","Prensa de piernas","Cuádriceps"],["extension-cuadriceps","Extensión de cuádriceps","Cuádriceps"],["bulgara","Sentadilla búlgara","Cuádriceps"],["zancadas","Zancadas","Cuádriceps"],
["rumano","Peso muerto rumano","Femoral"],["femoral-sentado","Curl femoral sentado","Femoral"],["femoral-tumbado","Curl femoral tumbado","Femoral"],["peso-muerto","Peso muerto","Femoral"],
["hip-thrust","Hip thrust","Glúteo"],["abduccion","Abducción en máquina","Glúteo"],["aduccion","Aducción en máquina","Glúteo"],
["gemelo-pie","Gemelo de pie","Gemelo"],["gemelo-sentado","Gemelo sentado","Gemelo"],
["crunch-polea","Crunch en polea","Abdomen"],["crunch-maq","Crunch en máquina","Abdomen"],["elevacion-piernas","Elevación de piernas","Abdomen",1]
].map(([id,nombre,musculo,l])=>({id,nombre,musculo,lastre:!!l}));
/* técnica: [vídeo de YouTube, duración, canal, cómo se hace, error típico, aviso sobre el vídeo] */
const TEC={
"press-banca":["KhQWlPv38Wg","1:47","Andres Vazquez Personal Trainer",["Junta los omóplatos y apóyalos en el banco. Pies firmes en el suelo.","Baja la barra controlada hasta la mitad del pecho.","Codos algo cerrados, sin abrirlos en cruz.","Empuja hasta estirar los brazos sin despegar el culo del banco."],"Rebotar la barra en el pecho. Si vas pesado y solo, usa los topes de seguridad."],
"press-inclinado-maq":["Q7k-Ught65Q","2:22","Zonapablo",["Ajusta el asiento para que los agarres queden a la altura de la parte alta del pecho.","Espalda pegada al respaldo y hombros hacia atrás.","Empuja sin dar un golpe al final y vuelve despacio."],"Encoger los hombros hacia las orejas al empujar."],
"cruces-polea-alta":["nOswSMok7ww","1:07","Vitar Club",["Un pie delante y el cuerpo un poco inclinado.","Codos un poco doblados, siempre igual durante todo el movimiento.","Lleva las manos hacia abajo y al centro, como un abrazo.","Vuelve despacio hasta notar que el pecho se estira."],"Doblar y estirar los codos: entonces trabaja el brazo y no el pecho."],
"laterales-polea":["OXLuvI4GF7E","1:01","Vitar Club",["Polea abajo, de lado, y coge el agarre con la mano más lejana.","Sube el brazo hacia fuera y un poco hacia delante.","Para a la altura del hombro y baja despacio."],"Usar demasiado peso y ayudarte balanceando el cuerpo."],
"press-militar":["WREUHExSxDc","1:13","Vitar Club",["Barra apoyada arriba del pecho y manos algo más abiertas que los hombros.","Aprieta abdomen y glúteos antes de empujar.","Sube la barra en línea recta, cerca de la cara.","Termina con la barra encima de la cabeza y baja con control."],"Arquear mucho la espalda para ayudarte. Si te pasa, baja el peso."],
"triceps-tras-nuca-maq":["P40-DvgM9qI","1:57","Zonapablo",["Ajusta el asiento para que los codos queden bien apoyados, o a la altura del giro de la máquina.","Deja los codos quietos y apuntando hacia delante.","Dobla hasta notar el tríceps estirado, sin dolor en el codo.","Estira los brazos y vuelve despacio."],"Abrir los codos o moverlos para levantar más peso.","No encontré un vídeo claro en español de la máquina. Este es con polea: el gesto del brazo es el mismo."],
"fondos-lastrados":["OgjaUueRiII","0:59","Vitar Club",["Empieza con los brazos estirados y los hombros lejos de las orejas.","Cuerpo recto si buscas tríceps; inclinado hacia delante trabaja más el pecho.","Baja hasta que el codo haga más o menos un ángulo recto.","Sube sin balancearte."],"Bajar demasiado y cargar el hombro. Añade peso solo cuando te salgan limpios sin él.","El vídeo es sin peso añadido; la técnica es la misma."],
"jalon-pecho":["YhUPIm4scdA","0:38","Vitar Club",["Muslos bien sujetos bajo el rodillo.","Pecho arriba y cuerpo apenas inclinado hacia atrás.","Lleva los codos hacia abajo hasta acercar la barra a la parte alta del pecho.","Sube despacio hasta estirar los brazos."],"Echarte hacia atrás para tirar con el peso del cuerpo."],
"remo-t":["QQWW1b0ilZc","0:54","Vitar Club",["Rodillas algo dobladas y culo hacia atrás.","Espalda recta y abdomen apretado durante toda la serie.","Tira llevando los codos hacia atrás.","Baja con control hasta estirar los brazos."],"Redondear la espalda o levantar el cuerpo en cada tirón."],
"remo-sentado-cerrado":["lp8H3_7WZ4Q","2:02","Zonapablo",["Rodillas un poco dobladas y espalda recta.","Lleva el agarre hacia el ombligo con los codos pegados al cuerpo.","Junta los omóplatos un momento al final.","Vuelve despacio y deja que la espalda se estire."],"Balancearte adelante y atrás para mover más peso."],
"posterior-maq":["T41aqtopLEw","2:00","be Aesthetic by Rodrigo Oscos",["Siéntate mirando al respaldo, con el pecho apoyado.","Agarres a la altura de los hombros.","Abre los brazos hacia atrás con los codos casi fijos.","Vuelve despacio, sin dejar caer el peso."],"Encoger los hombros o usar tanto peso que se despega el pecho."],
"curl-bayesian":["de_Xc1AKulo","1:53","Zonapablo",["Polea abajo y tú de espaldas a ella, un paso por delante.","Empieza con el brazo algo por detrás del cuerpo.","Dobla el codo sin moverlo de su sitio.","Baja despacio hasta estirar el brazo."],"Adelantar el codo al subir: el bíceps trabaja menos."],
"martillo-polea":["gL428OTY9Bo","0:52","Vitar Club",["Polea abajo con cuerda y palmas mirándose.","Codos pegados al cuerpo y quietos.","Sube sin girar las muñecas y baja despacio."],"Balancear la espalda para subir la cuerda."],
"predicador-manc":["f7enLTZ6W4o","0:32","Miguel Camacho",["Axila encajada en el banco y brazo bien apoyado.","Sujétate al banco con la otra mano.","Sube apretando el bíceps.","Baja despacio hasta casi estirar el brazo."],"Dejar caer el peso abajo: es donde más sufre el codo."],
"sentadilla":["HjjLHrW2Www","2:51","CuídatePlus",["Barra sobre la parte alta de la espalda, nunca sobre el cuello.","Pies a la anchura de los hombros y puntas un poco hacia fuera.","Coge aire, aprieta el abdomen y baja con las rodillas hacia las puntas.","Baja hasta donde mantengas la espalda firme y sube empujando con todo el pie."],"Meter las rodillas hacia dentro o levantar los talones. Pon los topes de seguridad."],
"rumano":["UgqrPwoTick","0:40","MH Entrenamiento - Mr. Glúteo",["Rodillas un poco dobladas, casi sin moverlas.","Lleva el culo hacia atrás con la barra pegada a las piernas.","Baja hasta notar estirada la parte de atrás del muslo.","Sube empujando la cadera hacia delante."],"Redondear la espalda por querer llegar al suelo. No hace falta tocarlo."],
"prensa":["KdT2g0iSdG0","0:48","Vitar Club",["Espalda y culo pegados al respaldo.","Pies a la anchura de los hombros, en el centro de la plataforma.","Baja despacio, con las rodillas en la dirección de los pies.","Empuja sin llegar a bloquear las rodillas."],"Bajar tanto que se despega el culo del asiento: ahí sufre la zona lumbar."],
"femoral-sentado":["EXAl2JqGYhk","0:36","MINDIMALFIT",["Rodillas a la altura del punto donde gira la máquina.","Rodillo encima del tobillo y muslos bien sujetos.","Lleva los talones hacia abajo y atrás.","Vuelve despacio hasta casi estirar las piernas."],"Levantar el culo del asiento para tirar más peso."],
"extension-cuadriceps":["gXm7cu8v-Bo","0:54","Manuel Escalera",["Rodillas a la altura del punto donde gira la máquina.","Rodillo justo encima del pie y espalda apoyada.","Estira las piernas y aguanta un segundo arriba.","Baja despacio."],"Lanzar el peso con impulso."],
"gemelo-pie":["HObKQtrmU9g","0:54","Manuel Escalera",["Apoya solo la parte delantera del pie en el escalón.","Baja el talón hasta notar el gemelo estirado.","Sube todo lo que puedas y aguanta un segundo.","Rodillas casi rectas todo el rato."],"Hacer repeticiones cortas y con rebote."]
};
const MUSC=["Pecho","Espalda","Hombro","Bíceps","Tríceps","Cuádriceps","Femoral","Glúteo","Gemelo","Abdomen"];
const TIPOS={n:["","Normal","Cuenta para tus récords"],c:["C","Calentamiento","No cuenta para récords ni para el total"],f:["F","Al fallo","No podías hacer ni una más"],d:["D","Descendente","Bajas el peso y sigues sin descansar"]};
const DESC=[60,90,120,150,180,210,240,300];

/* ---------- utilidades ---------- */
const $=s=>document.querySelector(s);
const NS="http://www.w3.org/2000/svg";
function put(e,kids){for(const k of kids.flat(9)) if(k!=null&&k!==false) e.append(k);return e;}
function h(tag,at={},...kids){
  const e=document.createElement(tag);
  for(const k in at){const v=at[k];if(v==null||v===false) continue;
    if(k.startsWith("on")) e.addEventListener(k.slice(2),v);
    else if(k==="value"||k==="checked"||k==="disabled"||k==="hidden") e[k]=v;
    else if(k==="style") e.style.cssText=v;
    else e.setAttribute(k,v===true?"":v);}
  return put(e,kids);
}
function s(tag,at={},...kids){const e=document.createElementNS(NS,tag);for(const k in at) if(k==="style") e.style.cssText=at[k];else e.setAttribute(k,at[k]);return put(e,kids);}
const IC={pesa:"M6 7v10M3 9.5v5M18 7v10M21 9.5v5M6 12h12",lista:"M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01",reloj:"M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z",lapiz:"M4 20l1-4L16 5l3 3L8 19zM14 7l3 3",sube:"M4 17l6-6 4 4 6-8M15 7h5v5",ok:"M5 12.5l4.5 4.5L19 7.5",mas:"M12 5v14M5 12h14",x:"M6 6l12 12M18 6L6 18",mas3:"M5 12h.01M12 12h.01M19 12h.01",der:"M9 6l6 6-6 6",izq:"M15 6l-6 6 6 6",abajo:"M6 9l6 6 6-6",arriba:"M6 15l6-6 6 6",video:"M4 6h16v12H4zM10.500 9.500v5l4-2.500z",ajustes:"M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4",copa:"M8 4h8v5a4 4 0 0 1-8 0zM8 6H4c0 3 1.500 4.500 4 4.500M16 6h4c0 3-1.500 4.500-4 4.500M12 13v4M8.500 20h7"};
const ic=n=>s("svg",{class:"i",viewBox:"0 0 24 24","aria-hidden":"true"},s("path",{d:IC[n],...(n==="mas3"?{"stroke-width":3.4}:{})}));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const clon=o=>JSON.parse(JSON.stringify(o));
const num=v=>{const x=parseFloat(String(v??"").replace(",","."));return Number.isFinite(x)&&x>=0?x:null;};
const f1=(x,d=2)=>Number(x).toLocaleString("es-ES",{maximumFractionDigits:d});
const kilos=x=>x>=10000?f1(x/1000,1)+"\u00a0t":f1(x,0)+"\u00a0kg";
const mmss=t=>{t=Math.max(0,Math.ceil(t));return Math.floor(t/60)+":"+String(t%60).padStart(2,"0");};
const durTxt=ms=>{const m=Math.max(0,Math.round(ms/60000));return m<60?m+" min":Math.floor(m/60)+" h "+String(m%60).padStart(2,"0")+" min";};
const iso=t=>{const d=new Date(t);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");};
const fecha=(t,o={weekday:"long",day:"numeric",month:"long"})=>{const x=new Date(t).toLocaleDateString("es-ES",o);return x[0].toUpperCase()+x.slice(1);};
const corta=t=>new Date(t).toLocaleDateString("es-ES",{day:"numeric",month:"short"});
const lunes=t=>{const d=new Date(t);d.setHours(0,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return d.getTime();};
const masDias=(t,n)=>{const d=new Date(t);d.setDate(d.getDate()+n);return d.getTime();};
const norm=x=>x.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const pl=(n,a,b)=>n+" "+(n===1?a:b);
const LS={get(k){try{return JSON.parse(localStorage.getItem("entrenos."+k));}catch(_){return null;}},set(k,v){try{localStorage.setItem("entrenos."+k,JSON.stringify(v));}catch(_){}}};

/* ---------- estado y datos ---------- */
const S={view:"entrenar",param:null,act:null,edit:null,draft:null,db:null,listo:false,aviso:"",mes:0,medida:"kg",verHist:30,cambioRutina:null,
  rutinas:[],entrenos:[],propios:[],aj:{meta:3,sonido:true,pantalla:true}};
const base={rutinas:new Map(),entrenos:new Map(),ejercicios:new Map(),app:new Map()};
let cola=LS.get("cola")||{};
const volando=new Set();
const arr=x=>Array.isArray(x)?x:[];
/* lo que hay en el servidor más lo que aún no ha llegado a guardarse */
function vista(c){const m=new Map(base[c]);for(const p in cola){const [k,id]=p.split("/");if(k===c){if(cola[p].d) m.set(id,cola[p].d);else m.delete(id);}}return m;}
function derivar(){
  S.rutinas=[...vista("rutinas")].map(([id,d])=>({...d,id,nombre:String(d.nombre||"Rutina"),ejercicios:arr(d.ejercicios)})).sort((a,b)=>(a.orden||0)-(b.orden||0));
  S.entrenos=[...vista("entrenos")].map(([id,d])=>({...d,id,ejercicios:arr(d.ejercicios).map(e=>({...e,series:arr(e.series)}))})).filter(e=>e.inicio>0).sort((a,b)=>b.inicio-a.inicio);
  S.propios=[...vista("ejercicios")].map(([id,d])=>({...d,id,nombre:String(d.nombre||"Ejercicio")}));
  S.aj={meta:3,sonido:true,pantalla:true,...(vista("app").get("ajustes")||{})};
  const r=vista("app").get("activo");
  if(r&&r.mod>(S.act?S.act.mod:0)){S.act=clon(r);LS.set("activo",S.act);return true;}
  return false;
}
function escribir(path,d){cola[path]={d:d?clon(d):null,n:uid()};LS.set("cola",cola);derivar();vaciar();}
async function vaciar(){
  if(!S.db) return;
  for(const p of Object.keys(cola)){
    if(volando.has(p)) continue;
    volando.add(p);const {d,n}=cola[p];
    (async()=>{
      try{
        await (d?S.db.doc(p).set(d):S.db.doc(p).delete());
        const [c,id]=p.split("/");if(d) base[c].set(id,d);else base[c].delete(id);
        volando.delete(p);
        if(cola[p]&&cola[p].n===n){delete cola[p];LS.set("cola",cola);}else vaciar();
      }catch(e){
        volando.delete(p);
        if(e&&e.code==="quota_exceeded") toast("No caben más datos. Borra entrenos antiguos.");
      }
      avisoPend();
    })();
  }
}
function avisoPend(){
  const n=Object.keys(cola).filter(p=>p!=="app/activo").length,b=$("#pend");
  if(b){b.hidden=!n;b.textContent="Hay cambios que aún no se han guardado del todo. No cierres la app.";}
}
setInterval(vaciar,15000);addEventListener("online",vaciar);
document.addEventListener("visibilitychange",()=>{if(!document.hidden){vaciar();tic();pantalla();}});

const ejer=id=>S.propios.find(e=>e.id===id)||CAT.find(e=>e.id===id)||{id,nombre:"Ejercicio borrado",musculo:"",lastre:false};
const validas=e=>e.series.filter(x=>x.t!=="c"&&num(x.r)>0);
const est=x=>x.r>12?0:x.kg*(1+(x.r===1?0:x.r/30));
const mejor=ss=>ss.reduce((a,x)=>!a||x.kg>a.kg||(x.kg===a.kg&&x.r>a.r)?x:a,null);
const volumen=w=>w.ejercicios.reduce((a,e)=>a+validas(e).reduce((b,x)=>b+(num(x.kg)||0)*num(x.r),0),0);
const nSeries=w=>w.ejercicios.reduce((a,e)=>a+e.series.length,0);
/* veces que se ha hecho un ejercicio, de la más nueva a la más antigua */
function veces(ej,antes=Infinity,sin){const o=[];for(const w of S.entrenos) if(w.inicio<antes&&w.id!==sin){const e=w.ejercicios.find(x=>x.ej===ej&&x.series.length);if(e) o.push({w,e});}return o;}
function comparar(prev,cur){
  const a=mejor(validas(prev)),b=mejor(validas(cur));if(!a||!b) return null;
  const sg=x=>(x>0?"+":"−")+f1(Math.abs(x));
  if(a.kg!==b.kg) return {up:b.kg>a.kg,t:sg(b.kg-a.kg)+" kg"};
  if(a.r!==b.r) return {up:b.r>a.r,t:sg(b.r-a.r)+(Math.abs(b.r-a.r)===1?" repe":" repes")};
  const tot=e=>validas(e).filter(x=>x.kg===a.kg).reduce((q,x)=>q+x.r,0),d=tot(cur)-tot(prev);
  return d?{up:d>0,t:sg(d)+" repes en total"}:{up:false,t:"Igual"};
}
function marcas(ej,antes,sin){let kg=-1,es=0,r=0;for(const v of veces(ej,antes,sin)) for(const x of validas(v.e)){kg=Math.max(kg,x.kg);es=Math.max(es,est(x));r=Math.max(r,x.r);}return {kg,es,r,hay:kg>=0};}
function records(w){
  const o=[];
  for(const e of w.ejercicios){const m=marcas(e.ej,w.inicio,w.id);if(!m.hay) continue;
    const ss=validas(e),b=mejor(ss);if(!b) continue;const d=ejer(e.ej);
    if(b.kg>m.kg) o.push({ej:e.ej,t:"Más peso que nunca",v:f1(b.kg)+" kg × "+b.r});
    else if(!d.lastre){const q=ss.reduce((a,x)=>est(x)>est(a)?x:a,ss[0]);if(est(q)>m.es+.01) o.push({ej:e.ej,t:"Tu mejor serie",v:f1(q.kg)+" kg × "+q.r});}
    else{const q=Math.max(...ss.map(x=>x.r));if(q>m.r) o.push({ej:e.ej,t:"Más repeticiones que nunca",v:q+" repes"});}}
  return o;
}
const minutos=r=>Math.round(r.ejercicios.reduce((a,e)=>a+e.series*(e.desc+40),0)/300)*5;
function siguiente(){
  if(!S.rutinas.length) return null;
  const u=S.entrenos.find(w=>S.rutinas.some(r=>r.id===w.rutina));
  return u?S.rutinas[(S.rutinas.findIndex(r=>r.id===u.rutina)+1)%S.rutinas.length]:S.rutinas[0];
}
const rango=e=>e.min===e.max?String(e.min):e.min+"-"+e.max;

/* ---------- avisos y hojas ---------- */
let tT;
function toast(t,ac){const b=$("#toast");b.replaceChildren(h("span",{},t));if(ac) b.append(h("button",{type:"button",onclick:()=>{b.hidden=true;ac.fn();}},ac.t));b.hidden=false;clearTimeout(tT);tT=setTimeout(()=>b.hidden=true,ac?6000:3200);}
function hoja(tit,...c){
  const d=h("dialog",{"aria-label":tit});
  const cerrar=()=>{d.close();};
  put(d,[h("div",{class:"sh"},h("div",{class:"row top"},h("h2",{tabindex:"-1",autofocus:true},tit),h("button",{class:"ib",type:"button","aria-label":"Cerrar",onclick:cerrar},ic("x"))),c)]);
  d.addEventListener("click",e=>{if(e.target===d) cerrar();});
  d.addEventListener("close",()=>d.remove());
  document.body.append(d);d.showModal();return cerrar;
}
const opc=(t,sub,fn,bad)=>h("button",{class:"item",type:"button",onclick:fn},h("span",{class:"grow",style:bad?"color:var(--bad)":""},h("b",{},t),sub&&h("span",{class:"small muted"},sub)));

/* ---------- navegación ---------- */
const TABS=[["entrenar","Entrenar","pesa"],["rutinas","Rutinas","lista"],["historial","Historial","reloj"],["progreso","Progreso","sube"]];
function ir(v,p=null){S.view=v;S.param=p;pintar();scrollTo(0,0);}
const VISTAS={entrenar:vEntrenar,rutinas:vRutinas,historial:vHistorial,progreso:vProgreso,entreno:vEntreno,editar:vEntreno,resumen:vResumen,rutina:vRutina,ejercicio:vEjercicio};
function pintar(){
  if((S.view==="entreno"&&!(S.act&&S.act.id))||(S.view==="editar"&&!S.edit)||(S.view==="rutina"&&!S.draft)) S.view="entrenar";
  const m=$("#main"),enW=S.view==="entreno"||S.view==="editar",enTab=TABS.some(t=>t[0]===S.view);
  const av=[S.aviso&&h("div",{class:"banner"},S.aviso),h("div",{class:"banner",id:"pend",hidden:true})];
  const cont=!S.listo&&enTab&&!S.rutinas.length&&!S.entrenos.length&&!S.aviso?[h("h1",{},"Entrenos"),h("p",{class:"muted"},"Cargando tus datos…")]:VISTAS[S.view]();
  m.replaceChildren();put(m,enW?[cont[0],av,cont.slice(1)]:[av,cont]);
  m.className=S.act&&S.act.id?"conbarra":"";
  avisoPend();
  $("#tabs").hidden=enW||S.view==="rutina";
  $("#tabs").replaceChildren(h("div",{class:"in"},TABS.map(([id,t,i])=>h("button",{class:"tab",type:"button","aria-current":S.view===id?"page":null,onclick:()=>ir(id)},ic(i),t))));
  barras();
}
function barras(){
  const vivo=S.act&&S.act.id,mini=$("#mini"),r=$("#rest");
  mini.hidden=!vivo||S.view==="entreno"||S.view==="rutina"||S.view==="editar";
  if(!mini.hidden) mini.replaceChildren(h("div",{class:"in"},h("div",{class:"grow"},h("b",{style:"font-weight:600;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"},S.act.nombre),h("span",{class:"small num",id:"mdur"})),h("button",{class:"btn s",type:"button",onclick:()=>ir("entreno")},"Continuar")));
  const d=vivo&&S.act.rest;
  r.hidden=!d||S.view!=="entreno";
  if(!r.hidden) r.replaceChildren(h("div",{class:"in",style:"display:block"},h("div",{id:"pbar"},h("i"))),h("div",{class:"in"},
    h("div",{},h("div",{class:"small muted",id:"rlab"},"Descanso"),h("div",{class:"big num",id:"rnum"})),
    h("button",{type:"button","aria-label":"Quitar 15 segundos",onclick:()=>mover(-15)},"−15"),h("button",{type:"button","aria-label":"Añadir 15 segundos",onclick:()=>mover(15)},"+15"),
    h("button",{type:"button",class:"skip",onclick:quitarDescanso},"Saltar")));
  tic();
}

/* ---------- descanso ---------- */
let actx=null,lock=null;
function despertarAudio(){if(!S.aj.sonido) return;try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state!=="running") actx.resume().catch(()=>{});}catch(_){}}
function pitar(){
  if(!S.aj.sonido||!actx||actx.state!=="running") return;
  [0,.25,.5].forEach(t=>{const o=actx.createOscillator(),g=actx.createGain(),a=actx.currentTime+t;o.frequency.value=880;g.gain.setValueAtTime(.0001,a);g.gain.exponentialRampToValueAtTime(.4,a+.02);g.gain.exponentialRampToValueAtTime(.0001,a+.18);o.connect(g).connect(actx.destination);o.start(a);o.stop(a+.2);});
}
async function pantalla(){
  const q=S.aj.pantalla&&S.act&&S.act.id&&S.act.rest&&!S.act.rest.fuera&&!document.hidden;
  try{if(q&&!lock&&navigator.wakeLock){lock=await navigator.wakeLock.request("screen");lock.addEventListener("release",()=>lock=null);}else if(!q&&lock){const l=lock;lock=null;await l.release();}}catch(_){lock=null;}
}
function descansar(seg){S.act.rest={fin:Date.now()+seg*1000,total:seg};tocar();barras();pantalla();}
function quitarDescanso(){S.act.rest=null;tocar();barras();pantalla();}
function mover(x){const r=S.act.rest;if(!r) return;if(r.fuera){if(x<0) return quitarDescanso();r.fuera=false;r.fin=Date.now();r.total=0;}r.fin+=x*1000;r.total=Math.max(r.total+x,1);tocar();tic();pantalla();}
function tic(){
  const a=S.act;if(!a||!a.id) return;
  const t=durTxt(Date.now()-a.inicio);for(const q of ["#dur","#mdur"]){const e=$(q);if(e&&S.view!=="editar") e.textContent=t;}
  const r=a.rest;if(!r) return;
  const q=(r.fin-Date.now())/1000;
  if(q<=0&&!r.fuera){r.fuera=true;tocar();if(q>-3) pitar();pantalla();if(S.view!=="entreno") toast("Descanso terminado",{t:"Volver",fn:()=>ir("entreno")});}
  const n=$("#rnum");if(!n) return;
  n.textContent=q>0?mmss(q):"¡Vamos!";$("#rlab").textContent=q>0?"Descanso":"Descanso terminado";
  $("#pbar i").style.width=Math.max(0,Math.min(100,q/r.total*100))+"%";
}
setInterval(tic,500);

/* ---------- entreno en marcha ---------- */
let gT;
function tocar(){
  if(S.view==="editar") return;
  S.act.mod=Date.now();LS.set("activo",S.act);
  clearTimeout(gT);gT=setTimeout(()=>escribir("app/activo",S.act),1500);
}
const W=()=>S.view==="editar"?S.edit:S.act;
const serie=(t="n")=>({t,kg:"",r:"",ok:false});
const exNuevo=(id,o={})=>({ej:id,min:o.min||8,max:o.max||12,desc:o.desc||180,nota:"",series:Array.from({length:o.series||3},()=>serie())});
function empezar(r){
  const go=()=>{S.cambioRutina=null;S.act={id:uid(),nombre:r?r.nombre:"Entreno libre",rutina:r?r.id:"",inicio:Date.now(),mod:0,rest:null,ejercicios:r?r.ejercicios.map(e=>exNuevo(e.ej,e)):[]};despertarAudio();S.view="entreno";tocar();ir("entreno");};
  if(S.act&&S.act.id){const c=hoja("Ya tienes un entreno en marcha",h("p",{},"Es «"+S.act.nombre+"». Si empiezas otro, se borra lo que has apuntado en este."),h("button",{class:"btn cta w",type:"button",onclick:()=>{c();ir("entreno");}},"Seguir con el que tengo"),h("button",{class:"btn bad w",type:"button",onclick:()=>{c();go();}},"Borrarlo y empezar otro"));}
  else go();
}
function previas(e){const v=veces(e.ej,W().inicio,W().id)[0];return v?v.e:null;}
/* lo que sale en gris: lo de la última vez, o el peso que acabas de usar hoy */
function gris(e,i,prev){
  const x=e.series[i],ig=y=>(y.t==="c")===(x.t==="c");
  const pos=e.series.slice(0,i).filter(ig).length,ps=prev?prev.series.filter(ig):[];
  const p=ps[pos]||null,u=p||ps[ps.length-1]||null;
  let kg=u?u.kg:null,r=u?u.r:null;
  for(const y of e.series.slice(0,i)) if(ig(y)&&num(y.kg)!=null) kg=num(y.kg);
  if(kg==null&&ejer(e.ej).lastre) kg=0;
  return {p,kg,r};
}
function vEntreno(){
  const w=W(),ed=S.view==="editar";
  const top=h("div",{class:"wtop"},
    h("div",{class:"row"},h("button",{class:"ib",type:"button","aria-label":ed?"Cancelar cambios":"Minimizar",onclick:()=>{if(ed){const id=S.edit.id;S.edit=null;ir("resumen",id);}else ir("entrenar");}},ic(ed?"x":"abajo")),
      h("h2",{class:"grow"},w.nombre),
      h("button",{class:"btn green s",type:"button",onclick:ed?guardarEdicion:terminar},ed?"Guardar":"Terminar")),
    h("div",{class:"stats"},h("div",{},h("span",{},"Duración"),h("b",{id:"dur"},ed?durTxt(w.fin-w.inicio):"")),h("div",{},h("span",{},"Kilos movidos"),h("b",{id:"vol"})),h("div",{},h("span",{},"Series"),h("b",{id:"ns"}))));
  setTimeout(cuentas);
  return [top,w.ejercicios.length?w.ejercicios.map((e,i)=>tarjeta(i)):h("div",{class:"empty"},"Añade el primer ejercicio para empezar."),
    h("button",{class:"btn w",type:"button",onclick:()=>elegir(id=>{w.ejercicios.push(exNuevo(id));tocar();pintar();$("#main").querySelector(".ej:last-of-type")?.scrollIntoView({block:"start"});})},ic("mas"),"Añadir ejercicio"),
    !ed&&h("button",{class:"btn bad w",type:"button",onclick:descartar},"Descartar entreno")];
}
const hechas=w=>({ejercicios:w.ejercicios.map(e=>({...e,series:e.series.filter(x=>x.ok)}))});
function cuentas(){const w=W();if(!w||!$("#vol")) return;const q=hechas(w);$("#vol").textContent=kilos(volumen(q));$("#ns").textContent=nSeries(q)+" de "+nSeries(w);tic();}
function tarjeta(i){
  const w=W(),e=w.ejercicios[i],d=ejer(e.ej),prev=previas(e);
  const re=()=>{tocar();c.replaceWith(tarjeta(i));cuentas();};
  let k=0;
  const filas=e.series.map((x,j)=>{
    const g=gris(e,j,prev),nn=x.t==="c"?"C":(k++,x.t==="n"?String(k):TIPOS[x.t][0]),nom="Serie "+(j+1)+", ";
    const campo=(q,modo,max)=>h("input",{type:"text",inputmode:modo,maxlength:"6",autocomplete:"off",enterkeyhint:"done",id:"s"+i+"-"+j+q,"aria-label":nom+(q==="kg"?"kilos":"repeticiones"),value:x[q],placeholder:g[q]==null?"":f1(g[q]),
      onfocus:ev=>ev.target.select(),onkeydown:ev=>{if(ev.key==="Enter") ev.target.blur();},
      oninput:ev=>{const v=num(ev.target.value);x[q]=v==null?"":(q==="r"?String(Math.min(max,Math.round(v))):v>max?String(max):ev.target.value.trim());if(v!=null&&v>max) ev.target.value=x[q];
        if(q==="r"&&!x.r&&x.ok){x.ok=false;re();return;}
        tocar();if(q==="kg") e.series.forEach((_,z)=>{const n=c.querySelector("#s"+i+"-"+z+"kg"),gg=gris(e,z,prev).kg;if(n) n.placeholder=gg==null?"":f1(gg);});cuentas();}});
    return h("div",{class:"set"+(x.ok?" ok":"")},
      h("button",{class:"n "+x.t,type:"button","aria-label":nom+TIPOS[x.t][1]+". Cambiar tipo o borrar",onclick:()=>tipoSerie(e,j,re)},nn),
      h("button",{class:"ant",type:"button","aria-label":g.p?"La última vez "+f1(g.p.kg)+" kilos por "+g.p.r+". Copiar":"Sin datos de la última vez",onclick:()=>{if(g.p&&!x.ok){x.kg=f1(g.p.kg);x.r=String(g.p.r);re();}}},g.p?f1(g.p.kg)+" × "+g.p.r:"–"),
      campo("kg","decimal",999),campo("r","numeric",200),
      h("button",{class:"ck",type:"button","aria-pressed":String(x.ok),"aria-label":nom+(x.ok?"hecha. Desmarcar":"marcar como hecha"),onclick:()=>marcar(e,x,gris(e,j,prev),re)},ic("ok")));
  });
  const nor=prev?validas(prev):[],kgs=new Set(nor.map(x=>x.kg));
  const lleno=nor.length>=2&&kgs.size===1&&nor.every(x=>x.r>=e.max);
  const c=h("section",{class:"card ej","aria-label":d.nombre},
    h("div",{class:"row"},h("button",{class:"tit",type:"button",onclick:()=>fichaEj(e.ej)},h("h3",{},d.nombre)),h("button",{class:"ib",type:"button","aria-label":"Opciones de "+d.nombre,onclick:()=>menuEj(i)},ic("mas3"))),
    h("div",{class:"chips"},h("span",{class:"chip"},rango(e)+" repes"),h("button",{class:"chip",type:"button",style:"border:0;min-height:32px",onclick:()=>elegirDescanso(e,re)},ic("reloj"),mmss(e.desc)),h("button",{class:"chip",type:"button",style:"border:0;min-height:32px","aria-label":"Técnica de "+d.nombre,onclick:()=>verTecnica(e.ej)},ic("video"),"Técnica")),
    lleno&&h("div",{class:"tip"},"La última vez llegaste a "+e.max+" repes en todas con "+f1(nor[0].kg)+" kg. Prueba a subir un poco el peso."),
    prev&&prev.nota&&h("p",{class:"small muted",style:"margin-top:8px"},"Nota de la última vez: "+prev.nota),
    (e.nota||e.verNota)&&h("textarea",{id:"nota"+i,rows:"1",maxlength:"300",style:"margin-top:8px",placeholder:"Asiento en la posición 4","aria-label":"Nota de "+d.nombre,value:e.nota,oninput:ev=>{e.nota=ev.target.value;tocar();}}),
    h("div",{class:"sets"},h("div",{class:"set h"},h("span",{},"Serie"),h("span",{},"Anterior"),h("span",{},d.lastre?"+ Kg":"Kg"),h("span",{},"Repes"),h("span")),filas),
    h("button",{class:"btn s w",type:"button",style:"margin-top:8px;background:var(--sunk);border:0",onclick:()=>{e.series.push(serie());re();}},ic("mas"),"Añadir serie"));
  return c;
}
function marcar(e,x,g,re){
  if(document.activeElement) document.activeElement.blur();
  const vivo=S.view!=="editar";
  if(x.ok){x.ok=false;re();return;}
  const kg=num(x.kg)??g.kg,r=num(x.r)??g.r;
  if(!(r>0)){toast("Escribe cuántas repeticiones has hecho.");return;}
  if(kg==null){toast("Escribe los kilos. Si es sin peso, pon 0.");return;}
  const m=marcas(e.ej,W().inicio,W().id);
  for(const y of e.series) if(y.ok&&y.t!=="c"){m.kg=Math.max(m.kg,num(y.kg));m.es=Math.max(m.es,est({kg:num(y.kg),r:num(y.r)}));m.r=Math.max(m.r,num(y.r));}
  x.kg=f1(kg).replace(/\./g,"");x.r=String(Math.round(r));x.ok=true;
  if(vivo){S.act.ultima=Date.now();despertarAudio();}
  re();
  if(vivo){descansar(e.desc);
    if(m.hay&&x.t!=="c"){const la=ejer(e.ej).lastre;if(kg>m.kg) toast("Récord: nunca habías levantado "+f1(kg)+" kg aquí");else if(!la&&est({kg,r})>m.es+.01) toast("Récord: es tu mejor serie en este ejercicio");else if(la&&r>m.r) toast("Récord de repeticiones: "+r);}}
}
function tipoSerie(e,j,re){
  const c=hoja("Serie "+(j+1),h("div",{class:"list"},Object.entries(TIPOS).map(([t,[l,n,s]])=>opc((l?l+" · ":"")+n+(e.series[j].t===t?" (ahora)":""),s,()=>{e.series[j].t=t;c();re();})),
    opc("Borrar serie","",()=>{const q=e.series.splice(j,1)[0];c();re();toast("Serie borrada",{t:"Deshacer",fn:()=>{e.series.splice(j,0,q);tocar();pintar();}});},true)));
}
function elegirDescanso(e,re){
  const c=hoja("Descanso entre series",h("p",{class:"muted"},ejer(e.ej).nombre),h("div",{style:"display:grid;grid-template-columns:repeat(4,1fr);gap:8px"},DESC.map(x=>h("button",{class:"btn num"+(x===e.desc?" green":""),type:"button",onclick:()=>{e.desc=x;c();re();}},mmss(x)))));
}
function menuEj(i){
  const l=W().ejercicios,e=l[i],fin=()=>{c();tocar();pintar();},mv=d=>()=>{l.splice(i,1);l.splice(i+d,0,e);fin();};
  const c=hoja(ejer(e.ej).nombre,h("div",{class:"list"},
    opc("Escribir una nota","",()=>{e.verNota=true;fin();$("#nota"+i)?.focus();}),
    opc("Cambiar el nombre","",()=>{c();renombrar(e.ej);}),
    opc("Cambiar por otro ejercicio","Por si la máquina está ocupada",()=>{c();elegir(id=>{l[i]={...exNuevo(id,{min:e.min,max:e.max,desc:e.desc,series:e.series.length})};tocar();pintar();});}),
    i>0&&opc("Subir","",mv(-1)),i<l.length-1&&opc("Bajar","",mv(1)),
    opc("Quitar ejercicio","",()=>{l.splice(i,1);fin();toast("Ejercicio quitado",{t:"Deshacer",fn:()=>{l.splice(i,0,e);tocar();pintar();}});},true)));
}
function cerrarActivo(){clearTimeout(gT);S.act={id:"",mod:Date.now()};LS.set("activo",S.act);escribir("app/activo",S.act);pantalla();}
function descartar(){const c=hoja("¿Descartar el entreno?",h("p",{},"Se borra todo lo que has apuntado hoy. No se puede recuperar."),h("button",{class:"btn w",type:"button",onclick:()=>c()},"Seguir entrenando"),h("button",{class:"btn bad w",type:"button",onclick:()=>{c();cerrarActivo();ir("entrenar");}},"Descartar entreno"));}
const limpiar=w=>w.ejercicios.map(e=>({ej:e.ej,nombre:ejer(e.ej).nombre,nota:(e.nota||"").trim(),min:e.min,max:e.max,desc:e.desc,series:e.series.filter(x=>x.ok).map(x=>({t:x.t,kg:num(x.kg)||0,r:num(x.r)||0}))})).filter(e=>e.series.length);
function terminar(){
  const a=S.act,q=hechas(a),n=nSeries(q),f=nSeries(a)-n;
  if(!n){const c=hoja("Aún no has marcado ninguna serie",h("p",{},"Marca una serie con el tic para poder guardar el entreno."),h("button",{class:"btn cta w",type:"button",onclick:()=>c()},"Seguir entrenando"),h("button",{class:"btn bad w",type:"button",onclick:()=>{c();descartar();}},"Descartar entreno"));return;}
  const nom=h("input",{type:"text",maxlength:"60",value:a.nombre,id:"nomfin"});
  const c=hoja("Terminar entreno",h("label",{class:"f"},"Nombre",nom),h("p",{},"Se guardan "+pl(n,"serie","series")+"."+(f?" "+pl(f,"serie se queda","series se quedan")+" fuera porque no tienen el tic.":"")),
    h("button",{class:"btn cta w",type:"button",onclick:()=>{
      c();
      const fin=a.ultima&&Date.now()-a.ultima>30*60000?a.ultima:Date.now();
      const w={nombre:nom.value.trim()||a.nombre,rutina:a.rutina||"",inicio:a.inicio,fin,ejercicios:limpiar(a)};
      const r=S.rutinas.find(x=>x.id===a.rutina);S.cambioRutina=null;
      if(r){const nu=a.ejercicios.map(e=>({ej:e.ej,series:Math.max(1,e.series.filter(x=>x.t!=="c").length),min:e.min,max:e.max,desc:e.desc}));
        const fr=l=>JSON.stringify(l.map(e=>[e.ej,e.series,e.desc]));if(nu.length&&fr(nu)!==fr(r.ejercicios)) S.cambioRutina={de:a.id,r:{...r,ejercicios:nu}};}
      escribir("entrenos/"+a.id,w);cerrarActivo();ir("resumen",a.id);
    }},"Guardar entreno"),h("button",{class:"btn w",type:"button",onclick:()=>c()},"Seguir entrenando"));
}
function guardarEdicion(){
  const e=S.edit,l=limpiar(e);if(!l.length){toast("Deja al menos una serie marcada.");return;}
  escribir("entrenos/"+e.id,{nombre:e.nombre,rutina:e.rutina,inicio:e.inicio,fin:e.fin,ejercicios:l});S.edit=null;ir("resumen",e.id);toast("Cambios guardados");
}

/* ---------- elegir ejercicio ---------- */
function elegir(fn){
  let mus="";
  const q=h("input",{type:"search",id:"buscar",placeholder:"Press banca","aria-label":"Buscar ejercicio",oninput:()=>lista()}),l=h("div",{class:"list"}),sel=h("select",{"aria-label":"Músculo",onchange:ev=>{mus=ev.target.value;lista();}},h("option",{value:""},"Todos los músculos"),MUSC.map(m=>h("option",{value:m},m)));
  const uso={};for(const w of S.entrenos) for(const e of w.ejercicios) uso[e.ej]=(uso[e.ej]||0)+1;
  const lista=()=>{const t=norm(q.value.trim()),r=[...S.propios,...CAT.filter(e=>!S.propios.some(p=>p.id===e.id))].filter(e=>(!mus||e.musculo===mus)&&t.split(/\s+/).every(p=>norm(e.nombre+" "+e.musculo).includes(p))).sort((a,b)=>(uso[b.id]||0)-(uso[a.id]||0));
    l.replaceChildren(...r.map(e=>opc(e.nombre,e.musculo,()=>{c();fn(e.id);})));
    l.append(opc(q.value.trim()?"Crear «"+q.value.trim()+"»":"Crear un ejercicio nuevo","Si no está en la lista",()=>{c();crearEj(q.value.trim(),mus,fn);}));};
  lista();
  const c=hoja("Elige un ejercicio",q,sel,l);
}
function crearEj(nom,mus,fn){
  const n=h("input",{type:"text",maxlength:"60",value:nom,id:"nejn"}),m=h("select",{id:"nejm"},MUSC.map(x=>h("option",{value:x},x))),l=h("input",{type:"checkbox",id:"nejl"});if(mus) m.value=mus;
  const c=hoja("Ejercicio nuevo",h("label",{class:"f"},"Nombre",n),h("label",{class:"f"},"Músculo principal",m),h("label",{class:"sw"},"Se hace con el peso del cuerpo (los kilos son peso añadido)",l),
    h("button",{class:"btn cta w",type:"button",onclick:()=>{const t=n.value.trim();if(!t){toast("Ponle un nombre.");return;}const id="p-"+uid();escribir("ejercicios/"+id,{nombre:t,musculo:m.value,lastre:l.checked});c();fn(id);}},"Crear ejercicio"));
}

/* el nombre nuevo se guarda con el mismo id, así el historial y los récords siguen unidos */
function renombrar(id){
  const d=ejer(id),o=CAT.find(e=>e.id===id),n=h("input",{type:"text",maxlength:"60",value:d.nombre,id:"nuevonom",enterkeyhint:"done",onkeydown:ev=>{if(ev.key==="Enter") ok();}});
  const pon=t=>{escribir("ejercicios/"+id,{nombre:t,musculo:d.musculo,lastre:!!d.lastre});c();pintar();toast("Nombre cambiado");};
  const ok=()=>{const t=n.value.trim();if(!t){toast("Escribe un nombre.");return;}if(t===d.nombre){c();return;}pon(t);};
  const c=hoja("Cambiar el nombre",h("label",{class:"f"},"Nombre del ejercicio",n),h("p",{class:"small muted"},"Se cambia en toda la app. Tus kilos y récords de este ejercicio se conservan. Si vas a hacer otro ejercicio distinto, quita este y añade el nuevo."),
    h("button",{class:"btn cta w",type:"button",onclick:ok},"Guardar nombre"),o&&o.nombre!==d.nombre&&h("button",{class:"btn w",type:"button",onclick:()=>pon(o.nombre)},"Volver a «"+o.nombre+"»"));
}

/* ---------- pestaña Entrenar ---------- */
function vEntrenar(){
  const r=siguiente(),vivo=S.act&&S.act.id,sem=lunes(Date.now()),es=S.entrenos.filter(w=>w.inicio>=sem),dias=new Set(es.map(w=>iso(w.inicio))),u=S.entrenos[0];
  const o=[h("div",{class:"row"},h("div",{},h("p",{class:"muted small"},fecha(Date.now())),h("h1",{},"Entrenar")),h("button",{class:"ib",type:"button","aria-label":"Ajustes",onclick:ajustes},ic("ajustes")))];
  if(r) o.push(h("section",{class:"hero"},h("div",{},h("p",{class:"muted"},"Te toca"),h("h2",{},r.nombre)),
    h("ul",{},r.ejercicios.map(e=>h("li",{},h("span",{},ejer(e.ej).nombre),h("span",{class:"num"},e.series+" × "+rango(e))))),
    h("p",{class:"muted small"},"Unos "+minutos(r)+" min contando los descansos"),
    h("button",{class:"btn cta w",type:"button",onclick:()=>vivo?ir("entreno"):empezar(r)},vivo?"Continuar entreno":"Empezar entreno")));
  else o.push(h("div",{class:"empty"},h("h2",{style:"color:var(--fg);margin-bottom:6px"},"Crea tu primera rutina"),h("p",{},"Pon tus ejercicios una vez y luego solo tendrás que marcar series. Si tienes una copia, recupérala en Ajustes."),h("button",{class:"btn cta w",type:"button",style:"margin-top:14px",onclick:()=>editarRutina()},"Crear rutina")));
  o.push(h("section",{class:"card col"},h("div",{class:"row"},h("h3",{},"Esta semana"),h("span",{class:"muted num"},dias.size+" de "+pl(S.aj.meta,"día","días"))),semana(sem,dias)));
  const otras=S.rutinas.filter(x=>!r||x.id!==r.id);
  o.push(h("section",{class:"card"},h("h3",{style:"margin-bottom:4px"},"O elige otra"),h("div",{class:"list"},otras.map(x=>h("button",{class:"item",type:"button",onclick:()=>empezar(x)},h("span",{class:"grow"},h("b",{},x.nombre),h("span",{class:"small muted"},pl(x.ejercicios.length,"ejercicio","ejercicios")+", "+ultimaVez(x.id))),ic("der"))),
    h("button",{class:"item",type:"button",onclick:()=>empezar(null)},h("span",{class:"grow"},h("b",{},"Entreno libre"),h("span",{class:"small muted"},"Vas añadiendo ejercicios sobre la marcha")),ic("der")))));
  if(u) o.push(tarjetaW(u,"Último entreno"));
  return o;
}
function semana(l,dias){return h("div",{class:"week"},["L","M","X","J","V","S","D"].map((d,i)=>{const t=masDias(l,i),k=iso(t),on=dias.has(k);return h("div",{},d,h("i",{class:(on?"on ":"")+(k===iso(Date.now())?"hoy":""),"aria-label":fecha(t)+(on?", entrenado":"")},on?ic("ok"):new Date(t).getDate()));}));}
function ultimaVez(id){const w=S.entrenos.find(x=>x.rutina===id);if(!w) return "aún sin hacer";const a=new Date(w.inicio),b=new Date();a.setHours(0,0,0,0);b.setHours(0,0,0,0);const d=Math.round((b-a)/864e5);return d<=0?"hoy":d===1?"ayer":"hace "+d+" días";}
function tarjetaW(w,tit){
  const re=records(w).length,mj=w.ejercicios.filter(e=>{const p=veces(e.ej,w.inicio,w.id)[0];return p&&comparar(p.e,e)?.up;}).length;
  return h("button",{class:"card",type:"button",style:"text-align:left;width:100%",onclick:()=>ir("resumen",w.id)},tit&&h("span",{class:"small muted"},tit),h("h3",{},w.nombre),h("span",{class:"small muted num",style:"display:block;margin:3px 0 8px"},fecha(w.inicio,{weekday:"long",day:"numeric",month:"short"})+" · "+durTxt(w.fin-w.inicio)+" · "+pl(nSeries(w),"serie","series")+" · "+kilos(volumen(w))),
    h("span",{class:"chips"},re>0&&h("span",{class:"chip rec"},pl(re,"récord","récords")),mj>0&&h("span",{class:"chip up"},"Mejoras en "+pl(mj,"ejercicio","ejercicios"))));
}
function ajustes(){
  const g=o=>escribir("app/ajustes",{...S.aj,...o});
  hoja("Ajustes",h("label",{class:"f"},"Días que quieres entrenar a la semana",h("select",{id:"ameta",onchange:e=>{g({meta:+e.target.value});pintar();}},[1,2,3,4,5,6,7].map(n=>h("option",{value:n,selected:n===S.aj.meta},n)))),
    h("label",{class:"sw"},"Sonido al acabar el descanso",h("input",{type:"checkbox",id:"ason",checked:S.aj.sonido,onchange:e=>g({sonido:e.target.checked})})),
    h("label",{class:"sw"},"Pantalla encendida mientras descansas",h("input",{type:"checkbox",id:"apan",checked:S.aj.pantalla,onchange:e=>{g({pantalla:e.target.checked});pantalla();}})),
    h("p",{class:"small muted"},"El sonido solo suena con la app abierta y el iPhone sin silenciar. Con el móvil bloqueado no puede avisarte."),
    ...window.entrenosLocal.ajustes({h,hoja,toast}));
}

/* ---------- rutinas ---------- */
function vRutinas(){
  return [h("h1",{},"Rutinas"),S.rutinas.length>1&&h("p",{class:"muted"},"Van en este orden y te toca la siguiente a la última que hiciste, sea el día que sea."),
    S.rutinas.map((r,i)=>h("section",{class:"card col"},h("div",{class:"row"},h("h2",{class:"grow"},r.nombre),h("button",{class:"ib",type:"button","aria-label":"Opciones de "+r.nombre,onclick:()=>menuRutina(r,i)},ic("mas3"))),
      h("p",{class:"muted"},r.ejercicios.map(e=>ejer(e.ej).nombre).join(", ")||"Sin ejercicios"),h("p",{class:"small muted num"},pl(r.ejercicios.reduce((a,e)=>a+e.series,0),"serie","series")+" · unos "+minutos(r)+" min · "+ultimaVez(r.id)),
      h("div",{class:"row"},h("button",{class:"btn s grow",type:"button",onclick:()=>editarRutina(r)},"Editar"),h("button",{class:"btn green s grow",type:"button",onclick:()=>empezar(r)},"Empezar")))),
    !S.rutinas.length&&h("div",{class:"empty"},"Crea una rutina con los ejercicios de cada día."),
    h("button",{class:"btn w",type:"button",onclick:()=>editarRutina()},ic("mas"),"Crear rutina")];
}
const datosR=r=>({nombre:r.nombre,orden:r.orden,ejercicios:r.ejercicios});
function menuRutina(r,i){
  const mv=d=>()=>{const l=[...S.rutinas];l.splice(i,1);l.splice(i+d,0,r);l.forEach((x,k)=>{if(x.orden!==k) escribir("rutinas/"+x.id,datosR({...x,orden:k}));});c();pintar();};
  const c=hoja(r.nombre,h("div",{class:"list"},i>0&&opc("Poner antes","",mv(-1)),i<S.rutinas.length-1&&opc("Poner después","",mv(1)),
    opc("Hacer una copia","",()=>{escribir("rutinas/"+uid(),datosR({...r,nombre:r.nombre+" (copia)",orden:Math.max(...S.rutinas.map(x=>x.orden||0))+1}));c();pintar();}),
    opc("Borrar rutina","Tus entrenos anteriores no se borran",()=>{escribir("rutinas/"+r.id,null);c();pintar();toast("Rutina borrada",{t:"Deshacer",fn:()=>{escribir("rutinas/"+r.id,datosR(r));pintar();}});},true)));
}
function editarRutina(r){S.draft=r?clon(r):{id:uid(),nombre:"",orden:S.rutinas.reduce((a,x)=>Math.max(a,(x.orden||0)+1),0),ejercicios:[]};ir("rutina");}
function vRutina(){
  const d=S.draft,l=d.ejercicios;
  const n=(e,k,t,max)=>h("label",{class:"f"},t,h("input",{type:"text",inputmode:"numeric",maxlength:"3",value:e[k],onfocus:ev=>ev.target.select(),onchange:ev=>{e[k]=Math.max(1,Math.min(max,Math.round(num(ev.target.value)||e[k])));ev.target.value=e[k];}}));
  return [h("div",{class:"wtop"},h("div",{class:"row"},h("button",{class:"ib",type:"button","aria-label":"Cancelar",onclick:()=>{S.draft=null;ir("rutinas");}},ic("x")),h("h2",{class:"grow"},"Editar rutina"),h("button",{class:"btn green s",type:"button",onclick:()=>{
      if(document.activeElement) document.activeElement.blur();
      if(!d.nombre.trim()){toast("Ponle un nombre a la rutina.");return;}if(!l.length){toast("Añade al menos un ejercicio.");return;}
      l.forEach(e=>{if(e.min>e.max)[e.min,e.max]=[e.max,e.min];});d.nombre=d.nombre.trim();escribir("rutinas/"+d.id,datosR(d));S.draft=null;ir("rutinas");toast("Rutina guardada");}},"Guardar"))),
    h("label",{class:"f"},"Nombre",h("input",{type:"text",id:"rnom",maxlength:"60",placeholder:"Pierna",value:d.nombre,oninput:e=>d.nombre=e.target.value})),
    h("div",{},l.map((e,i)=>{const mv=k=>()=>{l.splice(i,1);l.splice(i+k,0,e);pintar();},nm=ejer(e.ej).nombre;return h("div",{class:"edit"},
      h("div",{class:"row"},h("button",{class:"nomej grow",type:"button","aria-label":"Cambiar el nombre de "+nm,onclick:()=>renombrar(e.ej)},h("b",{},nm),ic("lapiz")),h("button",{class:"ib",type:"button","aria-label":"Subir "+nm,disabled:i===0,onclick:mv(-1)},ic("arriba")),h("button",{class:"ib",type:"button","aria-label":"Bajar "+nm,disabled:i===l.length-1,onclick:mv(1)},ic("abajo")),h("button",{class:"ib",type:"button","aria-label":"Quitar "+nm,onclick:()=>{l.splice(i,1);pintar();toast("Ejercicio quitado",{t:"Deshacer",fn:()=>{if(S.draft===d){l.splice(i,0,e);pintar();}}});}},ic("x"))),
      h("div",{class:"g"},n(e,"series","Series",10),n(e,"min","Repes de",100),n(e,"max","hasta",100),h("label",{class:"f"},"Descanso",h("select",{onchange:ev=>e.desc=+ev.target.value},[...new Set([...DESC,e.desc])].sort((a,b)=>a-b).map(x=>h("option",{value:x,selected:x===e.desc},mmss(x)))))),h("button",{class:"btn s w",type:"button",style:"margin-top:8px;background:var(--sunk);border:0","aria-label":"Técnica de "+nm,onclick:()=>verTecnica(e.ej)},ic("video"),"Técnica"));})),
    h("button",{class:"btn w",type:"button",onclick:()=>elegir(id=>{l.push({ej:id,series:3,min:8,max:12,desc:180});pintar();})},ic("mas"),"Añadir ejercicio")];
}

/* ---------- historial y resumen ---------- */
function vHistorial(){
  const m=new Date();m.setDate(1);m.setHours(0,0,0,0);m.setMonth(m.getMonth()+S.mes);
  const nd=new Date(m.getFullYear(),m.getMonth()+1,0).getDate(),h0=(m.getDay()+6)%7,por={};
  for(const w of S.entrenos){const k=iso(w.inicio);(por[k]=por[k]||[]).push(w);}
  const mv=d=>()=>{S.mes+=d;pintar();};
  const cel=[...Array(h0).fill(0).map(()=>h("i")),...Array(nd).fill(0).map((_,i)=>{const t=new Date(m.getFullYear(),m.getMonth(),i+1),k=iso(t),c=k===iso(Date.now())?"hoy":"",w=por[k];return w?h("button",{type:"button",class:c,"aria-label":fecha(t)+", "+w[0].nombre,onclick:()=>ir("resumen",w[0].id)},i+1):h("i",{class:c},i+1);})];
  return [h("h1",{},"Historial"),
    h("section",{class:"card col"},h("div",{class:"row"},h("button",{class:"ib",type:"button","aria-label":"Mes anterior",onclick:mv(-1)},ic("izq")),h("h3",{},fecha(m,{month:"long",year:"numeric"})),h("button",{class:"ib",type:"button","aria-label":"Mes siguiente",disabled:S.mes>=0,onclick:mv(1)},ic("der"))),
      h("div",{class:"cal"},["L","M","X","J","V","S","D"].map(d=>h("span",{},d)),cel)),
    S.entrenos.length?h("div",{class:"col",id:"hist"},S.entrenos.slice(0,S.verHist).map(w=>tarjetaW(w))):h("div",{class:"empty"},"Aquí saldrá cada entreno que guardes."),
    S.entrenos.length>S.verHist&&h("button",{class:"btn w",type:"button",onclick:()=>{S.verHist+=30;pintar();}},"Ver más entrenos")];
}
addEventListener("claude:export",e=>{if($("#hist")) e.detail.setRows("#hist",S.entrenos.flatMap(w=>w.ejercicios.map(x=>({Fecha:iso(w.inicio),Entreno:w.nombre,Ejercicio:ejer(x.ej).nombre,Series:x.series.map(q=>(q.t==="n"?"":TIPOS[q.t][0]+" ")+f1(q.kg)+" kg × "+q.r).join(", "),Nota:x.nota||""}))));});
function vResumen(){
  const w=S.entrenos.find(x=>x.id===S.param);
  if(!w) return [h("div",{class:"empty"},"Este entreno ya no está."),h("button",{class:"btn w",type:"button",onclick:()=>ir("historial")},"Ir al historial")];
  const re=records(w),cr=S.cambioRutina&&S.cambioRutina.de===w.id?S.cambioRutina.r:null;
  return [h("div",{class:"row"},h("button",{class:"ib",type:"button","aria-label":"Volver",onclick:()=>ir("historial")},ic("izq")),h("span",{class:"muted grow"},fecha(w.inicio)),h("button",{class:"ib",type:"button","aria-label":"Opciones del entreno",onclick:()=>menuW(w)},ic("mas3"))),
    h("section",{class:"hero"},h("h1",{},w.nombre),h("div",{class:"stats"},[["Duración",durTxt(w.fin-w.inicio)],["Kilos movidos",kilos(volumen(w))],["Series",nSeries(w)]].map(([a,b])=>h("div",{},h("span",{class:"muted"},a),h("b",{},b))))),
    cr&&h("section",{class:"card col"},h("h3",{},"Hoy has cambiado la rutina"),h("p",{class:"muted"},"¿Quieres que «"+cr.nombre+"» quede así para la próxima vez?"),h("div",{class:"row"},h("button",{class:"btn s grow",type:"button",onclick:()=>{S.cambioRutina=null;pintar();}},"No, dejarla igual"),h("button",{class:"btn green s grow",type:"button",onclick:()=>{escribir("rutinas/"+cr.id,datosR(cr));S.cambioRutina=null;pintar();toast("Rutina actualizada");}},"Sí, actualizar"))),
    re.length>0&&h("section",{class:"card",style:"background:var(--amber);color:var(--amber-fg);border:0"},h("h3",{style:"margin-bottom:6px"},pl(re.length,"récord","récords")),re.map(r=>h("div",{class:"row",style:"padding:5px 0"},ic("copa"),h("span",{class:"grow"},h("b",{style:"font-weight:600;display:block"},ejer(r.ej).nombre),h("span",{class:"small"},r.t)),h("b",{class:"num"},r.v)))),
    w.ejercicios.map(e=>{const p=veces(e.ej,w.inicio,w.id)[0],c=p&&comparar(p.e,e);let k=0;return h("section",{class:"card"},h("div",{class:"row"},h("button",{class:"ej tit",type:"button",style:"border:0;background:none;padding:0;text-align:left;min-height:44px;flex:1;color:var(--accent)",onclick:()=>ir("ejercicio",e.ej)},h("h3",{},ejer(e.ej).nombre)),c?h("span",{class:"chip"+(c.up?" up":"")},c.t):h("span",{class:"chip"},"Primera vez")),
      e.series.map(x=>h("div",{class:"row num",style:"padding:5px 0;border-top:1px solid var(--line)"},h("span",{class:"muted"},x.t==="c"?"Calentamiento":"Serie "+(++k)+(x.t==="n"?"":" ("+TIPOS[x.t][1].toLowerCase()+")")),h("b",{style:"font-weight:600"},(ejer(e.ej).lastre&&x.kg?"+":"")+f1(x.kg)+" kg × "+x.r))),e.nota&&h("p",{class:"small muted",style:"margin-top:6px"},e.nota));})];
}
function menuW(w){
  const c=hoja(w.nombre,h("div",{class:"list"},opc("Corregir entreno","Cambia kilos, repeticiones o series",()=>{c();S.edit={...clon(w),ejercicios:w.ejercicios.map(e=>({...clon(e),min:e.min||8,max:e.max||12,desc:e.desc||180,series:e.series.map(x=>({t:x.t,kg:f1(x.kg).replace(/\./g,""),r:String(x.r),ok:true}))}))};ir("editar");}),
    opc("Repetir este entreno","Empieza uno nuevo con los mismos ejercicios",()=>{c();empezar({id:w.rutina,nombre:w.nombre,ejercicios:w.ejercicios.map(e=>({ej:e.ej,min:e.min,max:e.max,desc:e.desc,series:Math.max(1,e.series.filter(x=>x.t!=="c").length)}))});}),
    opc("Borrar entreno","",()=>{c();const {id,...d}=w;escribir("entrenos/"+id,null);ir("historial");toast("Entreno borrado",{t:"Deshacer",fn:()=>{escribir("entrenos/"+id,d);pintar();}});},true)));
}

/* ---------- progreso ---------- */
function vProgreso(){
  if(!S.entrenos.length) return [h("h1",{},"Progreso"),h("div",{class:"empty"},"Guarda tu primer entreno y aquí verás tus récords y si vas mejorando.")];
  const sems=new Set(S.entrenos.map(w=>lunes(w.inicio)));let ra=0,t=lunes(Date.now());if(!sems.has(t)) t=masDias(t,-7);while(sems.has(t)){ra++;t=masDias(t,-7);}
  const l=lunes(Date.now()),de=S.entrenos.filter(w=>w.inicio>=l),mu={};
  for(const w of de) for(const e of w.ejercicios){const m=ejer(e.ej).musculo;if(m) mu[m]=(mu[m]||0)+validas(e).length;}
  const mx=Math.max(1,...Object.values(mu)),mes=S.entrenos.filter(w=>iso(w.inicio).slice(0,7)===iso(Date.now()).slice(0,7)).length;
  const ids=[...new Set(S.entrenos.flatMap(w=>w.ejercicios.map(e=>e.ej)))];
  return [h("h1",{},"Progreso"),h("section",{class:"hero"},h("div",{class:"stats"},[["Semanas seguidas",ra],["Este mes",mes],["En total",S.entrenos.length]].map(([a,b])=>h("div",{},h("b",{style:"font-size:2.1rem"},b),h("span",{class:"muted"},a))))),
    h("section",{class:"card"},h("h3",{},"Series por músculo esta semana"),h("p",{class:"small muted",style:"margin:4px 0 8px"},"Cuenta el músculo principal de cada ejercicio, sin calentamientos."),
      Object.keys(mu).length?MUSC.filter(m=>mu[m]).sort((a,b)=>mu[b]-mu[a]).map(m=>h("div",{class:"mbar"},h("span",{},m),h("span",{},h("i",{style:"width:"+mu[m]/mx*100+"%"})),h("b",{},mu[m]))):h("p",{class:"muted"},"Todavía no has entrenado esta semana.")),
    h("section",{class:"card"},h("h3",{style:"margin-bottom:4px"},"Tus ejercicios"),h("div",{class:"list"},ids.map(id=>{const v=veces(id),b=mejor(validas(v[0].e)),c=v[1]&&comparar(v[1].e,v[0].e);return h("button",{class:"item",type:"button",onclick:()=>ir("ejercicio",id)},h("span",{class:"grow"},h("b",{},ejer(id).nombre),h("span",{class:"small muted num"},b?f1(b.kg)+" kg × "+b.r:"Solo calentamiento")),c&&h("span",{class:"chip"+(c.up?" up":"")},c.t),ic("der"));})))];
}
function detalleEj(id){
  const v=veces(id),d=ejer(id);if(!v.length) return [h("div",{class:"empty"},"Aún no has hecho este ejercicio.")];
  const med=d.lastre?{kg:"Peso",r:"Repes"}:{kg:"Peso",es:"Fuerza",vol:"Kilos totales"};if(!med[S.medida]) S.medida="kg";
  const val={kg:e=>mejor(validas(e))?.kg,es:e=>Math.max(0,...validas(e).map(est)),vol:e=>validas(e).reduce((a,x)=>a+x.kg*x.r,0),r:e=>Math.max(0,...validas(e).map(x=>x.r))}[S.medida];
  const pts=v.slice(0,30).reverse().map(x=>({t:x.w.inicio,y:val(x.e)})).filter(p=>p.y!=null),uni=S.medida==="r"?" repes":" kg";
  const exp={kg:"El peso más alto de cada día.",es:"Lo que podrías levantar una sola vez, calculado con tus series. Es orientativo.",vol:"Kilos por repeticiones, sumando todas las series del día.",r:"La serie con más repeticiones de cada día."}[S.medida];
  const m=marcas(id),b=mejor(v.flatMap(x=>validas(x.e))),caja=h("div",{class:"card col"});
  put(caja,[h("div",{class:"seg",role:"group","aria-label":"Qué medir"},Object.entries(med).map(([k,t])=>h("button",{type:"button","aria-pressed":String(k===S.medida),onclick:()=>{S.medida=k;const n=detalleEj(id);caja.replaceWith(n[1]);}},t))),pts.length?grafica(pts,uni):h("p",{class:"muted"},"Sin datos."),h("p",{class:"small muted"},exp)]);
  return [h("section",{class:"hero"},h("div",{class:"stats"},b&&[["Mejor peso",f1(b.kg)+" kg × "+b.r],[d.lastre?"Más repes":"Fuerza",d.lastre?m.r:f1(m.es,1)+" kg"],["Veces",v.length]].map(([a,x])=>h("div",{},h("span",{class:"muted"},a),h("b",{style:"font-size:1.2rem"},x))))),caja,
    h("section",{class:"card"},h("h3",{style:"margin-bottom:6px"},"Todas las veces"),v.slice(0,40).map(({w,e})=>h("div",{style:"padding:9px 0;border-top:1px solid var(--line)"},h("span",{class:"small muted"},fecha(w.inicio,{weekday:"short",day:"numeric",month:"short",year:"numeric"})),h("div",{class:"num",style:"font-weight:500"},e.series.map(x=>(x.t==="n"?"":TIPOS[x.t][0]+" ")+f1(x.kg)+" × "+x.r).join("   ·   ")))))];
}
function grafica(p,uni){
  const Wd=Math.min(560,innerWidth)-66,H=180,L=6,R=Wd-6,T=34,B=H-26;let a=Math.min(...p.map(x=>x.y)),b=Math.max(...p.map(x=>x.y));if(a===b){a=Math.max(0,a-1);b+=1;}
  const X=i=>p.length===1?Wd/2:L+6+(R-L-12)*i/(p.length-1),Y=v=>B-10-(B-T-20)*(v-a)/(b-a);
  const g=s("svg",{class:"chart",viewBox:`0 0 ${Wd} ${H}`,role:"img","aria-label":"De "+f1(p[0].y,1)+uni+" a "+f1(p[p.length-1].y,1)+uni+" en "+p.length+" entrenos"}),lab=s("text",{y:16,style:"fill:var(--fg);font-weight:600;font-size:15px"}),dot=s("circle",{r:6,fill:"var(--cta)",stroke:"var(--surface)","stroke-width":2});
  put(g,[[a,b].map(v=>s("line",{x1:L,x2:R,y1:Y(v),y2:Y(v),stroke:"var(--line)"})),p.length>1&&s("polyline",{points:p.map((q,i)=>X(i)+","+Y(q.y)).join(" "),fill:"none",stroke:"var(--accent)","stroke-width":2.5,"stroke-linejoin":"round","stroke-linecap":"round"}),p.length<=15&&p.map((q,i)=>s("circle",{cx:X(i),cy:Y(q.y),r:3.5,fill:"var(--accent)"})),dot,lab,
    p.length>1&&s("text",{x:L,y:H-6},corta(p[0].t)),s("text",{x:p.length>1?R:Wd/2,y:H-6,"text-anchor":p.length>1?"end":"middle"},corta(p[p.length-1].t))]);
  const pon=i=>{const q=p[i];dot.setAttribute("cx",X(i));dot.setAttribute("cy",Y(q.y));lab.textContent=f1(q.y,1)+uni+", "+corta(q.t);lab.setAttribute("x",i<p.length/2&&p.length>1?L:R);lab.setAttribute("text-anchor",i<p.length/2&&p.length>1?"start":"end");};
  pon(p.length-1);g.addEventListener("pointerdown",e=>{const r=g.getBoundingClientRect(),x=(e.clientX-r.left)*Wd/r.width;let k=0;p.forEach((_,i)=>{if(Math.abs(X(i)-x)<Math.abs(X(k)-x)) k=i;});pon(k);});
  return g;
}
function vEjercicio(){return [h("div",{class:"row"},h("button",{class:"ib",type:"button","aria-label":"Volver",onclick:()=>ir("progreso")},ic("izq")),h("div",{class:"grow"},h("h2",{},ejer(S.param).nombre),h("span",{class:"small muted"},ejer(S.param).musculo))),btnTec(S.param),...detalleEj(S.param)];}
function tecnica(id){
  const t=TEC[id],n=ejer(id).nombre,cat=CAT.find(e=>e.id===id);
  const enlace=(u,x,cl)=>h("a",{class:"btn w "+cl,href:u,target:"_blank",rel:"noopener noreferrer"},ic("video"),x);
  const busca="https://www.youtube.com/results?search_query="+encodeURIComponent("técnica correcta "+n);
  if(!t) return [h("p",{class:"muted"},"Para este ejercicio no he elegido un vídeo. Puedes ver los que hay en YouTube."),enlace(busca,"Buscar en YouTube","green")];
  return [cat&&cat.nombre!==n&&h("p",{class:"small muted"},"Esta es la técnica de «"+cat.nombre+"»."),
    enlace("https://www.youtube.com/watch?v="+t[0],"Ver el vídeo ("+t[1]+")","green"),
    h("p",{class:"small muted"},"Se abre en YouTube. Canal: "+t[2]+"."+(t[5]?" "+t[5]:"")),
    h("ol",{class:"pasos"},t[3].map(x=>h("li",{},x))),
    h("div",{class:"tip",style:"margin:0"},h("b",{},"Error típico: "),t[4]),
    h("p",{class:"small"},h("a",{href:busca,target:"_blank",rel:"noopener noreferrer",style:"color:var(--accent);display:inline-flex;align-items:center;min-height:44px"},"Ver otros vídeos en YouTube"))];
}
const verTecnica=id=>hoja(ejer(id).nombre,...tecnica(id));
const btnTec=id=>h("button",{class:"btn w",type:"button",onclick:()=>verTecnica(id)},ic("video"),"Ver la técnica");
function fichaEj(id){hoja(ejer(id).nombre,btnTec(id),...detalleEj(id));}

/* ---------- arranque ---------- */
async function init(prev){
  if(prev&&prev.view){S.view=prev.view;S.param=prev.param;S.draft=prev.draft;S.edit=prev.edit;}
  S.act=LS.get("activo");derivar();
  if(S.act&&S.act.id&&(!prev||!prev.view)) S.view="entreno";
  pintar();
  const sinCon="No puedo leer tus datos ahora. Cierra la app y vuelve a abrirla.";
  const reloj=setTimeout(()=>{if(!S.listo){S.aviso=sinCon;pintarSiTab();}},10000);
  const c=window.claude;
  const db=c&&typeof c.use==="function"?await c.use("db").catch(()=>null):null;
  if(!db){clearTimeout(reloj);S.aviso="No puedo leer tus datos ahora. Cierra la app y vuelve a abrirla.";pintarSiTab();return;}
  S.db=db;const visto=new Set();
  const ya=k=>{visto.add(k);if(visto.size===4&&!S.listo){S.listo=true;clearTimeout(reloj);S.aviso=window.entrenosLocal.aviso();}};
  const err=()=>{clearTimeout(reloj);S.aviso="No puedo leer tus datos ahora. Cierra la app y vuelve a abrirla.";pintarSiTab();};
  for(const k of ["rutinas","entrenos","ejercicios","app"]) db.collection(k).onSnapshot(q=>{
    base[k]=new Map(q.docs.map(d=>[d.id,d.data()]));if(!q.metadata.fromCache) ya(k);
    const otro=derivar();
    if(otro&&(S.view==="entreno"||S.act.id)&&S.view!=="rutina"&&S.view!=="editar") pintar();else pintarSiTab();
  },err);
  vaciar();
}
/* los datos que llegan solos nunca redibujan una pantalla donde se está escribiendo */
function pintarSiTab(){if(!["entreno","editar","rutina"].includes(S.view)) pintar();}
window.claude?.hot?.snapshot?.(()=>({view:S.view,param:S.param,draft:S.draft,edit:S.edit}));
if(window.claude?.hot?.ready) window.claude.hot.ready(d=>init(d));else init(window.claude?.hot?.data);
}
