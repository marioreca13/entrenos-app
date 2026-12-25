/* Guarda los datos en este dispositivo (localStorage) y añade la copia de seguridad.
   Ofrece a la app la misma interfaz de datos que usa dentro de Claude. */
(function(){
"use strict";
/* si otra web intenta mostrar la app dentro de la suya, no se enseña nada */
if(window.top!==window.self){document.documentElement.hidden=true;throw new Error("Entrenos no se abre dentro de otra web");}
const K="entrenos.datos",COLS=["rutinas","entrenos","ejercicios","app"];
const leer=()=>{const t=localStorage.getItem(K);return t?JSON.parse(t):null;};
const guardar=d=>{try{localStorage.setItem(K,JSON.stringify(d));}catch(_){throw {code:"quota_exceeded"};}};
const separar=p=>{const i=p.indexOf("/");return [p.slice(0,i),p.slice(i+1)];};
let datos=null,roto=false;
try{datos=leer();}catch(_){roto=true;}
async function cargar(){
  if(roto) throw {code:"unavailable"};
  const n=datos||{rutinas:{},entrenos:{},ejercicios:{},app:{}};
  const vacia=!Object.keys(n.rutinas||{}).length&&!Object.keys(n.entrenos||{}).length;
  const r=vacia&&!localStorage.getItem("entrenos.enlace")?enlace():null;
  if(datos&&!r) return;
  const m=r?{...n,rutinas:r}:n;guardar(m);datos=m;
  if(r) localStorage.setItem("entrenos.enlace","1");
}
let listo=null;const abrir=()=>listo||(listo=cargar().catch(e=>{listo=null;throw e;}));
async function cambiar(p,v){
  await abrir();const [c,id]=separar(p),n={...datos,[c]:{...datos[c]}};
  if(v) n[c][id]=JSON.parse(JSON.stringify(v));else delete n[c][id];
  guardar(n);datos=n;
}
const db={
  doc:p=>({set:v=>cambiar(p,v),delete:()=>cambiar(p,null)}),
  collection:c=>({onSnapshot(ok,mal){abrir().then(()=>ok({docs:Object.entries(datos[c]||{}).map(([id,v])=>({id,data:()=>v})),metadata:{fromCache:false}}),mal);return()=>{};}})
};
window.claude={use:async n=>n==="db"?db:null};

const instalada=()=>navigator.standalone===true||matchMedia("(display-mode: standalone)").matches;
const iphone=/iPhone|iPad/.test(navigator.userAgent);
const obj=x=>x&&typeof x==="object"&&!Array.isArray(x);
/* de una copia solo se aceptan los campos que usa la app, con el tipo y los límites correctos */
const nu=(v,d,a,b)=>{const x=typeof v==="string"?parseFloat(v.replace(",",".")):v;return typeof x==="number"&&Number.isFinite(x)?Math.min(b,Math.max(a,x)):d;};
const tx=(v,d,n)=>typeof v==="string"?v.slice(0,n):d;
const lis=v=>(Array.isArray(v)?v:[]).filter(obj);
const rango=e=>({min:nu(e.min,8,1,1000),max:nu(e.max,12,1,1000),desc:nu(e.desc,180,0,3600)});
const LIMPIA={
  rutinas:v=>({nombre:tx(v.nombre,"Rutina",200),orden:nu(v.orden,0,0,1e6),ejercicios:lis(v.ejercicios).filter(e=>typeof e.ej==="string").map(e=>({ej:e.ej,series:Math.round(nu(e.series,3,1,50)),...rango(e)}))}),
  entrenos:v=>{const inicio=nu(v.inicio,0,0,864e13);if(!inicio) return null;
    return {nombre:tx(v.nombre,"Entreno",200),rutina:tx(v.rutina,"",100),inicio,fin:nu(v.fin,inicio,inicio,864e13),ejercicios:lis(v.ejercicios).filter(e=>typeof e.ej==="string").map(e=>({ej:e.ej,nombre:tx(e.nombre,"",200),nota:tx(e.nota,"",5000),...rango(e),
      series:lis(e.series).map(x=>({t:["n","c","f","d"].includes(x.t)?x.t:"n",kg:nu(x.kg,0,0,1e4),r:nu(x.r,0,0,1e4)}))}))};},
  ejercicios:v=>({nombre:tx(v.nombre,"Ejercicio",200),musculo:tx(v.musculo,"",50),lastre:v.lastre===true}),
  app:(v,id)=>id==="ajustes"?{meta:Math.round(nu(v.meta,3,1,7)),sonido:v.sonido!==false,pantalla:v.pantalla!==false}:null
};
/* devuelve los datos limpios de una copia, o null si el archivo no es una copia válida */
function revisar(t){
  let j;try{j=JSON.parse(t);}catch(_){return null;}
  if(!obj(j)||j.app!=="entrenos"||!obj(j.datos)) return null;
  const o={};
  for(const c of COLS){o[c]={};if(j.datos[c]===undefined) continue;if(!obj(j.datos[c])) return null;
    for(const [id,v] of Object.entries(j.datos[c])){
      if(!obj(v)||!/^[\w-]{1,100}$/.test(id)||id==="__proto__") return null;
      const x=LIMPIA[c](v,id);if(x) o[c][id]=x;}}
  return o;
}
/* rutinas que vienen en el propio enlace, para la primera vez: #r=Nombre!ejercicio.series.min.max.descanso!…~Otra rutina!…
   Lo que va detrás de # no sale del móvil. Solo se usan si la app está vacía, y pasan por la misma revisión que una copia. */
function enlace(){
  const m=/^#r=([\w.~!%,-]{1,4000})$/.exec(location.hash);if(!m) return null;
  try{
    const rutinas={};
    m[1].split("~").slice(0,20).forEach((x,i)=>{const [n,...e]=x.split("!");if(!n||!e.length) return;
      rutinas["r"+(i+1)]={nombre:decodeURIComponent(n),orden:i,ejercicios:e.slice(0,40).map(q=>{const [ej,series,min,max,desc]=q.split(".");return {ej,series:+series,min:+min,max:+max,desc:+desc};})};});
    const o=revisar(JSON.stringify({app:"entrenos",datos:{rutinas}}));
    return o&&Object.keys(o.rutinas).length?o.rutinas:null;
  }catch(_){return null;}
}
/* ---------- copias cifradas: la clave sale de la contraseña (PBKDF2) y cifra con AES-GCM ---------- */
const VUELTAS=600000;
const a64=b=>{let x="";for(const n of new Uint8Array(b)) x+=String.fromCharCode(n);return btoa(x);};
const de64=x=>Uint8Array.from(atob(x),q=>q.charCodeAt(0));
async function clave(pw,sal,n){
  const k=await crypto.subtle.importKey("raw",new TextEncoder().encode(pw.normalize("NFC")),"PBKDF2",false,["deriveKey"]);
  return crypto.subtle.deriveKey({name:"PBKDF2",hash:"SHA-256",salt:sal,iterations:n},k,{name:"AES-GCM",length:256},false,["encrypt","decrypt"]);
}
async function cifrar(txt,pw){
  const sal=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
  const d=await crypto.subtle.encrypt({name:"AES-GCM",iv},await clave(pw,sal,VUELTAS),new TextEncoder().encode(txt));
  return JSON.stringify({app:"entrenos",version:2,cifrado:"AES-GCM",vueltas:VUELTAS,sal:a64(sal),iv:a64(iv),datos:a64(d)});
}
async function descifrar(j,pw){
  const d=await crypto.subtle.decrypt({name:"AES-GCM",iv:de64(j.iv)},await clave(pw,de64(j.sal),j.vueltas),de64(j.datos));
  return new TextDecoder().decode(d);
}
/* si el archivo está cifrado devuelve su sobre; si no, null */
function sobre(t){
  let j;try{j=JSON.parse(t);}catch(_){return null;}
  return obj(j)&&j.app==="entrenos"&&j.cifrado==="AES-GCM"&&[j.sal,j.iv,j.datos].every(x=>typeof x==="string")&&Number.isInteger(j.vueltas)&&j.vueltas>0&&j.vueltas<=5000000?j:null;
}
const campo=(h,id,txt,nuevo)=>h("label",{class:"f"},txt,h("input",{id,type:"password",autocomplete:nuevo?"new-password":"current-password",autocapitalize:"off",autocorrect:"off",spellcheck:"false"}));
/* con un nombre al lado, el iPhone puede guardar la contraseña en su app Contraseñas con un toque */
const cuenta=h=>h("input",{type:"text",autocomplete:"username",value:"Copia de Entrenos",readonly:true,tabindex:"-1","aria-hidden":"true",style:"position:absolute;width:1px;height:1px;min-height:0;padding:0;border:0;opacity:0;pointer-events:none"});
const val=id=>document.getElementById(id).value;
const di=(p,t)=>{p.textContent=t;p.hidden=!t;};
function copiar({h,hoja,toast},alAcabar){
  const mal=h("p",{class:"small",role:"alert",style:"color:var(--bad)",hidden:true});
  const cerrar=hoja("Guardar una copia",h("p",{},"Elige una contraseña para que nadie más pueda leer el archivo. Si la olvidas, la copia no se puede abrir: guárdala en Contraseñas."),
    cuenta(h),campo(h,"pw1","Contraseña (8 caracteres o más)",true),campo(h,"pw2","Repite la contraseña",true),mal,
    h("button",{class:"btn cta w",type:"button",id:"cifrar",onclick:async e=>{
      const b=e.currentTarget,p=val("pw1");
      if(p.length<8) return di(mal,"Usa al menos 8 caracteres.");
      if(p!==val("pw2")) return di(mal,"Las dos contraseñas no son iguales.");
      di(mal,"");b.disabled=true;b.textContent="Preparando…";
      let f;
      try{
        await abrir();const app={...datos.app};delete app.activo;
        const hoy=new Date(),dia=hoy.getFullYear()+"-"+String(hoy.getMonth()+1).padStart(2,"0")+"-"+String(hoy.getDate()).padStart(2,"0");
        f=new File([await cifrar(JSON.stringify({app:"entrenos",version:1,fecha:hoy.toISOString(),datos:{...datos,app}}),p)],"entrenos-copia-"+dia+".json",{type:"application/json"});
      }catch(_){b.disabled=false;b.textContent="Crear copia";return di(mal,"No he podido crear la copia. Prueba otra vez.");}
      cerrar();
      const fin=hoja("Copia lista",h("p",{},"Guárdala fuera del móvil o en Archivos, dentro de iCloud Drive."),
        h("button",{class:"btn cta w",type:"button",id:"guardarfich",onclick:async()=>{
          try{
            if(iphone&&navigator.canShare&&navigator.canShare({files:[f]})) await navigator.share({files:[f]});
            else{const a=document.createElement("a");a.href=URL.createObjectURL(f);a.download=f.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);}
          }catch(e){if(!e||e.name!=="AbortError") toast("No he podido guardar el archivo. Prueba otra vez.");return;}
          try{localStorage.setItem("entrenos.copia",String(Date.now()));}catch(_){}
          fin();alAcabar();}},"Guardar archivo"));
    }},"Crear copia"));
}
function confirmar({h,hoja,toast},n){
  const cu=Object.keys(n.entrenos).length,ru=Object.keys(n.rutinas).length;
  const cerrar=hoja("Recuperar copia",h("p",{},"La copia tiene "+cu+(cu===1?" entreno":" entrenos")+" y "+ru+(ru===1?" rutina":" rutinas")+". Se añaden a lo que ya hay en este móvil. Si algo está en los dos sitios, se queda lo de la copia."),
    h("button",{class:"btn cta w",type:"button",id:"recuperar",onclick:async()=>{
      try{await abrir();const m={};for(const c of COLS) m[c]={...datos[c],...n[c]};guardar(m);datos=m;}catch(_){cerrar();toast("No he podido recuperar la copia. No he cambiado nada.");return;}
      location.reload();}},"Recuperar"));
}
function recuperar(u,t){
  const {h,hoja}=u,no=()=>hoja("No sirve este archivo",h("p",{},"No es una copia de Entrenos o está dañada. No he cambiado nada."));
  const j=sobre(t);
  if(!j){const n=revisar(t);return n?confirmar(u,n):no();}
  const mal=h("p",{class:"small",role:"alert",style:"color:var(--bad)",hidden:true});
  const cerrar=hoja("Contraseña de la copia",cuenta(h),campo(h,"pw0","La que pusiste al guardarla",false),mal,
    h("button",{class:"btn cta w",type:"button",id:"descifrar",onclick:async e=>{
      const b=e.currentTarget;b.disabled=true;di(mal,"");
      let x;try{x=await descifrar(j,val("pw0"));}catch(_){b.disabled=false;return di(mal,"La contraseña no es correcta o el archivo está dañado.");}
      cerrar();const n=revisar(x);n?confirmar(u,n):no();}},"Abrir copia"));
}
window.entrenosLocal={
  aviso:()=>iphone&&!instalada()?"Antes de apuntar nada, toca Compartir y «Añadir a pantalla de inicio». Safari y el icono guardan los datos por separado.":"",
  ajustes(u){
    const {h}=u;
    const cuando=()=>{const t=+localStorage.getItem("entrenos.copia");return t?"Última copia: "+new Date(t).toLocaleDateString("es-ES",{day:"numeric",month:"long",year:"numeric"})+".":"Todavía no has hecho ninguna copia.";};
    const p=h("p",{class:"small muted",id:"ucopia"},cuando());
    const fich=h("input",{type:"file",id:"fcopia",accept:".json,application/json",hidden:true,onchange:async e=>{
      const f=e.target.files[0];e.target.value="";if(!f) return;
      if(f.size>1e7) return void u.hoja("No sirve este archivo",h("p",{},"Es demasiado grande para ser una copia de Entrenos. No he cambiado nada."));
      recuperar(u,await f.text().catch(()=>""));
    }});
    return [h("h3",{style:"margin-top:8px"},"Copia de seguridad"),
      h("p",{class:"small muted"},"Tus entrenos solo están en este móvil. Haz una copia de vez en cuando y guárdala en Archivos."),p,
      h("button",{class:"btn w",type:"button",id:"copiar",onclick:()=>copiar(u,()=>{p.textContent=cuando();})},"Guardar una copia"),
      h("button",{class:"btn w",type:"button",onclick:()=>fich.click()},"Recuperar una copia"),fich];
  }
};
if(navigator.storage&&navigator.storage.persist) navigator.storage.persist().catch(()=>{});
if("serviceWorker" in navigator) addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
})();
