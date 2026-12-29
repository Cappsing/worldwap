"use strict";window.wwSpiele=(wirt,WWEIN)=>{const R=wirt.attachShadow({mode:"open"});R.innerHTML="<style>/* Minispiele, Farben des WorldWap-Logos (dunkelblau und creme) in beiden Ansichten */\n:host{color-scheme:dark;--bg:#071c35;--sea:#143a5e;--fl:#0f2c4e;--fl2:#1b4063;--ink:#f3e6cd;--mute:#b4bfca;--line:#34557a;--pin:#ff7a5c;--ok:#1f6a48;--nein:#7a3230;--papier:#f6ecd6;--tinte:#0b2340}\n*{box-sizing:border-box;min-width:0}\n:host{height:100%}\n:host{margin:0;background:var(--bg);color:var(--ink);font:17px/1.45 \"Source Sans 3\",system-ui,sans-serif;display:flex;flex-direction:column;height:100dvh;overflow:hidden}\nh1,h2,h3,p{margin:0}\nh1,h2,h3,.zahl,button.gross{font-family:Oswald,\"Arial Narrow\",sans-serif;font-weight:600;line-height:1.12}\nbutton{font:inherit;color:inherit;background:none;border:1px solid var(--line);border-radius:8px;min-height:44px;padding:6px 14px;cursor:pointer;touch-action:manipulation}\nbutton:hover:not(:disabled){background:var(--fl2)}\nbutton:disabled{opacity:.55;cursor:default}\n:focus-visible{outline:3px solid var(--pin);outline-offset:2px}\nbutton.gross{width:100%;min-height:52px;font-size:20px;background:var(--ink);color:var(--tinte);border-color:var(--ink)}\nbutton.gross:hover:not(:disabled){background:#fff6e2}\n[hidden]{display:none!important}\n\nheader{display:flex;align-items:center;gap:12px;padding:8px 14px;flex:none}\n#logo{height:46px;width:auto}\n#stand{flex:1;text-align:right;font-size:16px;font-variant-numeric:tabular-nums}\n#stand b{font-family:Oswald,sans-serif;font-size:19px}\n\n#buehne{flex:1;min-height:0;display:flex;flex-direction:column}\n#karte{position:relative;flex:1;min-height:0}\n#globus{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;cursor:grab}\n#globus:active{cursor:grabbing}\n#globus:focus-visible{outline-offset:-4px}\n#jahrgross{position:absolute;left:16px;bottom:8px;font:600 44px/1 Oswald,sans-serif;pointer-events:none;text-shadow:0 0 8px var(--bg),0 0 8px var(--bg);font-variant-numeric:tabular-nums}\n#zoom{position:absolute;right:12px;bottom:12px;display:grid;gap:8px}\n#zoom button{width:44px;font-size:24px;line-height:1;padding:0;background:var(--fl)}\n#feld{flex:none;max-height:62%;overflow-y:auto;background:var(--fl);padding:14px 16px max(16px,env(safe-area-inset-bottom));display:grid;gap:12px;align-content:start}\n\n/* Startseite */\n[data-bild=start] #zoom{display:none}\n[data-bild=start] #feld{background:var(--bg);max-height:none}\nh1{font-size:34px}\n.spiel{display:grid;grid-template-columns:1fr auto;gap:2px 12px;align-items:center;background:var(--papier);color:var(--tinte);border-radius:10px;padding:10px 12px 10px 14px}\n.spiel h2{font-size:21px}\n.spiel p{font-size:15px;line-height:1.3}\n.spiel .los{grid-column:2;grid-row:1/3;background:var(--tinte);color:var(--ink);border-color:var(--tinte);font-weight:600}\n.spiel .los:hover{background:var(--fl2)}\n.wahl{grid-column:1/-1;display:flex;align-items:center;flex-wrap:wrap;gap:0 14px;font-size:15px}\n.wahl button{border:0;border-radius:0;padding:0;min-height:44px;border-bottom:3px solid transparent;opacity:.8}\n.wahl button:hover{background:none!important;opacity:1}\n.wahl button[aria-pressed=true]{border-bottom-color:var(--pin);font-weight:600;opacity:1}\n.wahl span{margin-left:auto}\n\n/* Jahr */\n.jahrwahl{display:grid;grid-template-columns:auto auto 1fr auto auto;gap:6px;align-items:center;text-align:center}\n.jahrwahl button{padding:0 11px;font-variant-numeric:tabular-nums}\n.zahl{font-size:46px;font-variant-numeric:tabular-nums}\ninput[type=range]{width:100%;height:44px;margin:0;accent-color:var(--pin);cursor:pointer}\n.skala{display:flex;justify-content:space-between;font-size:14px;color:var(--mute);margin-top:-10px}\n.reihe{display:flex;gap:10px}\n.reihe>*{flex:1}\n.um button[aria-pressed=true]{background:var(--ink);color:var(--tinte);border-color:var(--ink);font-weight:600}\n.frage{font-size:23px}\n.leise{color:var(--mute);font-size:16px}\n.punkte{font-size:30px}\nul{list-style:none;margin:0;padding:0;display:grid;gap:4px}\nli b{font-family:Oswald,sans-serif;font-weight:500;margin-right:8px;font-variant-numeric:tabular-nums}\n.text{font-size:16px;max-width:65ch}\n\n/* Personen */\n[data-bild=wer] #karte{display:none}\n[data-bild=wer] #feld{flex:1;max-height:none;background:var(--bg);width:100%;max-width:680px;margin:0 auto}\n.akte{background:var(--papier);color:var(--tinte);border-radius:10px;padding:16px;display:grid;gap:10px;min-height:212px;align-content:start}\n.akte h2{font-size:26px}\n.akte li{padding-top:8px;border-top:1px solid #d9ccb0;font-size:18px}\n.akte .leise{color:#56606d}\n.leiter{display:flex;gap:6px;font-size:15px;text-align:center}\n.leiter span{flex:1;padding:5px 0;border-radius:6px;background:var(--fl);color:var(--mute);font-variant-numeric:tabular-nums}\n.leiter .jetzt{background:var(--pin);color:var(--tinte);font-weight:600}\n.leiter .weg{text-decoration:line-through}\n.namen{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n.namen button{min-height:54px;line-height:1.2;background:var(--fl);overflow-wrap:break-word;hyphens:auto;padding:6px 8px}\n.namen button.ja{background:var(--ok);border-color:#5fbf8f;opacity:1;font-weight:600}\n.namen button.nein{background:var(--nein);opacity:.75;text-decoration:line-through}\n\n/* Ergebnis */\n[data-bild=ende] #feld{max-height:75%}\n.ende li{display:flex;justify-content:space-between;gap:12px;border-top:1px solid var(--line);padding:6px 0}\n.ende li span:last-child{font-variant-numeric:tabular-nums;font-weight:600}\n.summe{font-size:52px}\n\n@media(min-width:860px){\n  #buehne{flex-direction:row}\n  #feld{width:410px;max-height:none!important;padding:28px 26px;gap:16px}\n  [data-bild=start] #feld{width:500px;align-content:center;order:-1}\n  #jahrgross{font-size:72px;left:28px;bottom:20px}\n  h1{font-size:46px}\n  .spiel{padding:14px 16px}\n  .akte li{font-size:20px}\n}\n@media(max-height:700px) and (max-width:859px){#logo{height:36px}.spiel p{font-size:14px}h1{font-size:26px}[data-bild=start] #feld{gap:8px;padding-top:4px}}\n\n/* Sei der General */\n#feldherr{position:absolute;inset:0;width:100%;height:100%;display:none;touch-action:none}\n#feldherr:focus-visible{outline-offset:-4px}\n[data-bild=general] #feldherr{display:block}\n[data-bild=general] #globus{display:none}\n[data-bild=general] #zoom{bottom:auto;top:10px;right:10px}\n[data-bild=general] #feld{gap:10px;padding-top:10px}\n[data-bild=general][data-teil=start] #feld{max-height:68%}\n.heer{display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:15px}\n.heer .balken{height:8px;border-radius:4px;background:var(--bg);overflow:hidden;margin-top:3px}\n.heer .balken i{display:block;height:100%;transition:width .4s}\n.heer div:last-child{text-align:right}.heer div:last-child .balken i{margin-left:auto}\n.einheit{min-height:76px;font-size:16px;line-height:1.35;display:grid;gap:2px;align-content:start}\n.einheit h3{font-size:18px;font-weight:500}\n.angriff{display:grid;grid-template-columns:1fr auto;gap:10px;align-items:center}\n.angriff button{background:var(--pin);color:var(--tinte);border-color:var(--pin);font-weight:600}\n.angriff button:hover{background:#ff9378!important}\n.knopf{display:flex;gap:8px}.knopf button{flex:1;padding:6px 8px;line-height:1.15}.knopf .haupt{background:var(--ink);color:var(--tinte);border-color:var(--ink);font-weight:600}\n.knopf .haupt:hover:not(:disabled){background:#fff6e2}\n.wahl2{display:grid;gap:8px}.wahl2 button{text-align:left;line-height:1.3;padding:9px 12px}.wahl2 button b{font-family:Oswald,sans-serif;font-weight:600;font-size:18px;display:block}\n.wahl2 button[aria-pressed=true]{background:var(--fl2);border:2px solid var(--ink)}\n.stufen{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.stufen button{padding:4px}.stufen button[aria-pressed=true]{background:var(--ink);color:var(--tinte);border-color:var(--ink);font-weight:600}\nol{margin:0;padding-left:22px;display:grid;gap:7px;font-size:16px}\n.vergleich{width:100%;border-collapse:collapse;font-size:15px;line-height:1.3}\n.vergleich th,.vergleich td{padding:7px 8px 7px 0;border-top:1px solid var(--line);text-align:left;vertical-align:top}\n.vergleich thead th{border:0;font-family:Oswald,sans-serif;font-weight:500;font-size:16px}\n.vergleich tbody th{font-weight:400;color:var(--mute)}\n@media(max-width:859px){[data-bild=general][data-teil=ende] #karte{flex:0 0 26%}[data-bild=general][data-teil=ende] #feld{max-height:none;flex:1}}\n@media(max-width:859px){[data-bild=general][data-teil=start] #feld{max-height:82%}[data-bild=general] #feld>.gross{position:sticky;bottom:0;box-shadow:0 18px 0 8px var(--fl)}[data-bild=general][data-teil=ende] #feld>.gross{position:static;box-shadow:none}}\n.schlacht{display:grid;gap:1px;text-align:left;line-height:1.35;padding:10px 14px;height:auto;min-height:max-content;flex-shrink:0}.schlacht b{font-family:Oswald,sans-serif;font-weight:600;font-size:20px}.schlacht span{font-size:15px}\n[data-bild=general][data-teil=liste] #karte{display:none}[data-bild=general][data-teil=liste] #feld{max-height:none;flex:1}\n.echt{display:block;font-size:15px;color:var(--mute)}.echt[data-w=\"1\"]{color:var(--gold,#e8c56a)}\n.stufentext{font-size:16px;line-height:1.35}details{font-size:15px;line-height:1.4}details summary{cursor:pointer;padding:6px 0;min-height:32px}details p{margin:6px 0}details a{color:inherit}\n.nowrap{white-space:nowrap}.heer{align-items:end}\n@media(max-width:859px){.breit{display:none}[data-bild=general][data-teil=start] #karte{display:none}[data-bild=general][data-teil=start] #feld{max-height:none;flex:1}}\n[data-bild=general][data-teil=liste] #feld{display:block}.schlacht{width:100%;margin-top:10px}\n@media(max-width:385px){header button{padding-left:10px;padding-right:10px;font-size:15px}header{gap:6px}}\n\n:host{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;height:auto}:host([hidden]){display:none}#sprache{display:none}#logo{font:600 22px Oswald,sans-serif;margin-right:auto;align-self:center;height:auto}#stand:empty{display:none}\n</style>\n<header>\n  <button id=\"zurueck\" data-a=\"start\" hidden></button>\n  <b id=\"logo\">WorldWap</b>\n  <p id=\"stand\" aria-live=\"polite\"></p>\n  <button id=\"sprache\" data-a=\"sprache\"></button>\n</header>\n<main id=\"buehne\" data-bild=\"start\">\n  <section id=\"karte\">\n    <canvas id=\"globus\" tabindex=\"0\"></canvas>\n    <canvas id=\"feldherr\" tabindex=\"0\"></canvas>\n    <p id=\"jahrgross\" aria-hidden=\"true\"></p>\n    <div id=\"zoom\"><button data-a=\"rein\">+</button><button data-a=\"raus\">−</button></div>\n  </section>\n  <section id=\"feld\"></section>\n</main>\n";
const D0=window.document,document={getElementById:i=>R.getElementById(i),querySelector:s=>R.querySelector(s),createElement:t=>D0.createElement(t),addEventListener:(...a)=>R.addEventListener(...a),documentElement:{},fonts:D0.fonts,get hidden(){return D0.hidden||wirt.hidden}};
/* Globus fuer die Minispiele. Beim Einbau in WorldWap ersetzt die grosse Karte diese Datei:
   gebraucht werden nur jahr, namen, marken, male(), flieg(), gleich() und onTipp. */

const FARBEN=["#e2857a","#7d9fd6","#8dbb80","#efcf7a","#b89f86","#f0dfb4","#d9a05b","#cfa6cc","#c8759b","#70bcb1"];
class Globus{
  constructor(canvas,D){
    this.c=canvas;this.x=canvas.getContext("2d");this.D=D;this.jahr=D.von;this.namen=false;this.lang=0;this.marken=[];this.onTipp=null;
    this.rot=[-12,-42];this.k=1;this.cache=[];this.bogen=[];this.listen=this.#listen();this.pr=d3.geoOrthographic().clipAngle(90).precision(.4);
    this.#streifen();this.#bedienung();this.ro=new ResizeObserver(()=>this.#groesse());this.ro.observe(canvas);this.#groesse()}
  // je Jahr die Liste der Gebiete, aus den gespeicherten Aenderungen aufgebaut
  #listen(){let S=new Set();return this.D.jahre.map(([p,m])=>{for(const i of m)S.delete(i);for(const i of p)S.add(i);return p.length+m.length||!S.liste?S.liste=[...S]:S.liste})}
  gebiete(j){return this.listen[Math.max(0,Math.min(this.listen.length-1,j-this.D.von))]}
  gleich(a,b){return this.gebiete(a)===this.gebiete(b)}
  #arc(i){const r=i<0,n=r?~i:i;let a=this.bogen[n];if(!a){const{scale:s,translate:t}=this.D.transform;let x=0,y=0;a=this.bogen[n]=this.D.arcs[n].map(q=>[(x+=q[0])*s[0]+t[0],(y+=q[1])*s[1]+t[1]])}return r?a.slice().reverse():a}
  form(g){let f=this.cache[g];if(f)return f;
    const co=this.D.geo[g].map(p=>p.map(r=>{const o=[];for(const i of r){const a=this.#arc(i);for(let k=o.length?1:0;k<a.length;k++)o.push(a[k])}return o}));
    const gross=co.map(c=>({type:"Polygon",coordinates:c})).map(p=>[d3.geoArea(p),p]).sort((a,b)=>b[0]-a[0])[0];
    return this.cache[g]=gross?{g:{type:"MultiPolygon",coordinates:co},a:gross[0],m:d3.geoCentroid(gross[1])}:{g:null,a:0}}
  #streifen(){const p=document.createElement("canvas");p.width=p.height=8;const x=p.getContext("2d");x.strokeStyle="rgba(7,28,53,.38)";x.lineWidth=2.4;for(const d of[-8,0,8]){x.beginPath();x.moveTo(d-1,9);x.lineTo(d+9,-1);x.stroke()}this.muster=this.x.createPattern(p,"repeat")}
  #groesse(){const r=this.c.getBoundingClientRect();if(!r.width||!r.height)return;this.W=r.width;this.H=r.height;this.dpr=Math.min(2,devicePixelRatio||1);this.c.width=Math.round(this.W*this.dpr);this.c.height=Math.round(this.H*this.dpr);this.zeichne()}
  male(){if(!this.raf)this.raf=requestAnimationFrame(()=>{this.raf=0;this.zeichne()})}
  zeichne(){
    const{x,W,H,D}=this;if(!W)return;const R=Math.min(W,H)*.47*this.k;
    this.pr.scale(R).translate([W/2,H/2]).rotate(this.rot).clipExtent([[-4,-4],[W+4,H+4]]);const P=d3.geoPath(this.pr,x);
    x.setTransform(this.dpr,0,0,this.dpr,0,0);x.clearRect(0,0,W,H);
    x.beginPath();x.arc(W/2,H/2,R,0,7);x.fillStyle="#143a5e";x.fill();
    x.beginPath();P(d3.geoGraticule10());x.strokeStyle="rgba(243,230,205,.09)";x.lineWidth=1;x.stroke();
    const L=this.gebiete(this.jahr).map(i=>{const t=D.items[i];return{t,f:this.form(t[3])}}).filter(o=>o.f.g).sort((a,b)=>b.f.a-a.f.a);
    const mitte=[-this.rot[0],-this.rot[1]];x.lineJoin="round";
    for(const{t,f}of L){if(f.a<.3&&d3.geoDistance(f.m,mitte)>1.6+2*Math.sqrt(f.a))continue;x.beginPath();P(f.g);x.fillStyle=FARBEN[D.farbe[t[1]]];x.fill();if(t[2]){x.fillStyle=this.muster;x.fill()}x.strokeStyle="rgba(11,35,64,.85)";x.lineWidth=this.k>3?1.1:.7;x.stroke()}
    x.beginPath();x.arc(W/2,H/2,R,0,7);x.strokeStyle="#f3e6cd";x.lineWidth=2.5;x.stroke();
    if(this.namen)this.#schrift(L,mitte,R);
    this.#marken(P,mitte)}
  #schrift(L,mitte,R){const{x}=this,da=new Set(),Z=this.marken.map(m=>this.pr(m.p)).filter(Boolean).map(([a,b])=>[a-60,b-38,a+60,b+32]);x.textAlign="center";x.textBaseline="middle";
    for(const{t,f}of L){const s=this.D.namen[t[0]][this.lang];if(da.has(s)||d3.geoDistance(f.m,mitte)>1.2)continue;
      const br=Math.sqrt(f.a)*R,fs=Math.min(19,Math.max(11,br/(s.length*.42)));if(br<16)continue;const q=this.pr(f.m);if(!q)continue;
      x.font=`500 ${fs}px Oswald,sans-serif`;const w=x.measureText(s).width/2+3,h=fs*.62;if(w*2>br*2.6)continue;
      const b=[q[0]-w,q[1]-h,q[0]+w,q[1]+h];if(b[0]<0||b[2]>this.W||Z.some(z=>b[0]<z[2]&&b[2]>z[0]&&b[1]<z[3]&&b[3]>z[1]))continue;
      Z.push(b);da.add(s);x.strokeStyle="rgba(255,250,238,.85)";x.lineWidth=3;x.strokeText(s,...q);x.fillStyle="#0b2340";x.fillText(s,...q)}}
  #marken(P,mitte){const{x}=this;if(this.marken.length===2){x.beginPath();P({type:"LineString",coordinates:this.marken.map(m=>m.p)});x.setLineDash([7,5]);x.strokeStyle="#0b2340";x.lineWidth=4.5;x.stroke();x.strokeStyle="#fff6e2";x.lineWidth=2.2;x.stroke();x.setLineDash([])}
    for(const m of this.marken){if(d3.geoDistance(m.p,mitte)>1.57)continue;const[a,b]=this.pr(m.p);x.lineWidth=2.5;
      if(m.ziel){x.beginPath();x.arc(a,b,9,0,7);x.fillStyle="#fff6e2";x.fill();x.strokeStyle="#0b2340";x.stroke();x.beginPath();x.arc(a,b,4,0,7);x.fillStyle="#0b2340";x.fill()}
      else{x.beginPath();x.moveTo(a,b);x.bezierCurveTo(a-4,b-10,a-12,b-15,a-12,b-24);x.arc(a,b-24,12,Math.PI,0);x.bezierCurveTo(a+12,b-15,a+4,b-10,a,b);x.fillStyle="#d2402c";x.fill();x.strokeStyle="#fff6e2";x.stroke();x.beginPath();x.arc(a,b-24,4.5,0,7);x.fillStyle="#fff6e2";x.fill()}
      if(m.text){x.font="600 16px 'Source Sans 3',sans-serif";x.textBaseline="middle";const w=x.measureText(m.text).width/2,cx=Math.max(w+6,Math.min(this.W-w-6,a)),y=b+(m.ziel?22:12);x.textAlign="center";x.strokeStyle="#0b2340";x.lineWidth=5;x.lineJoin="round";x.strokeText(m.text,cx,y);x.fillStyle="#fff6e2";x.fillText(m.text,cx,y)}}}
  zoome(f){this.k=Math.max(.9,Math.min(14,this.k*f));this.male()}
  halt(){cancelAnimationFrame(this.flug)}
  flieg(p,k,ms=900){this.halt();const r0=this.rot.slice(),k0=this.k,r1=[-p[0],-p[1]];let d=((r1[0]-r0[0])%360+540)%360-180;
    if(matchMedia("(prefers-reduced-motion:reduce)").matches)ms=0;const t0=performance.now();
    const s=t=>{const u=ms?Math.min(1,(t-t0)/ms):1,e=u*u*(3-2*u);this.rot=[r0[0]+d*e,r0[1]+(r1[1]-r0[1])*e];this.k=k0*Math.pow(k/k0,e);this.zeichne();if(u<1)this.flug=requestAnimationFrame(s)};s(t0)}
  #bedienung(){const c=this.c,Z=new Map();let weg=0,ab=0,start=0;
    const pos=e=>{const r=c.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
    const abstand=()=>{const[a,b]=[...Z.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])};
    c.addEventListener("pointerdown",e=>{this.halt();try{c.setPointerCapture(e.pointerId)}catch{}if(!Z.size){weg=0;start=e.timeStamp}else weg=99;Z.set(e.pointerId,pos(e));if(Z.size===2)ab=abstand()});
    c.addEventListener("pointermove",e=>{const a=Z.get(e.pointerId);if(!a)return;const b=pos(e);Z.set(e.pointerId,b);
      if(Z.size===1){weg+=Math.hypot(b[0]-a[0],b[1]-a[1]);if(weg<6)return;const f=57.3/this.pr.scale();this.rot=[this.rot[0]+(b[0]-a[0])*f/Math.max(.35,Math.cos(this.rot[1]*Math.PI/180)),Math.max(-88,Math.min(88,this.rot[1]-(b[1]-a[1])*f))];this.male()}
      else if(Z.size===2){const n=abstand();if(ab>0)this.zoome(n/ab);ab=n}});
    c.addEventListener("pointerup",e=>{const a=Z.get(e.pointerId);Z.delete(e.pointerId);if(!a||Z.size||weg>=6||e.timeStamp-start>700)return;this.#tipp(pos(e))});
    c.addEventListener("pointercancel",e=>Z.delete(e.pointerId));
    c.addEventListener("wheel",e=>{e.preventDefault();this.halt();this.zoome(Math.exp(-e.deltaY*.0016))},{passive:false});
    c.addEventListener("keydown",e=>{const s=12/this.k,T={ArrowLeft:[s,0],ArrowRight:[-s,0],ArrowUp:[0,-s],ArrowDown:[0,s]}[e.key];
      if(T){this.rot=[this.rot[0]+T[0],Math.max(-88,Math.min(88,this.rot[1]+T[1]))];this.male()}else if(e.key==="+")this.zoome(1.3);else if(e.key==="-")this.zoome(1/1.3);else if(e.key==="Enter")this.#tipp([this.W/2,this.H/2]);else return;this.halt();e.preventDefault()})}
  #tipp(q){if(!this.onTipp||Math.hypot(q[0]-this.W/2,q[1]-this.H/2)>this.pr.scale())return;const p=this.pr.invert(q);if(p&&isFinite(p[0]))this.onTipp(p)}
}

/* Regeln und Computergegner fuer "Sei der General". Ohne Anzeige, laeuft auch in node (siehe pruefschlacht.js).
   Eine neue Schlacht braucht nur eine Datei in schlachten/ und einen Eintrag in SCHLACHTEN (general.js). Masse: Karte 100 breit. */

const TYPEN={ // b Weg je Runde, r Reichweite, k Kampfkraft je Mann, fest Haltung gegen Moralverlust
  inf:{b:14,r:10,k:1,fest:1},garde:{b:14,r:10,k:1.25,fest:.7},kav:{b:24,r:7,k:1.9,fest:1.1},art:{b:8,r:21,k:1.35,fest:1.2},
  pz:{b:22,r:10,k:2.1,fest:.95},pak:{b:7,r:16,k:1.3,fest:1}};
// Wirkung Angreifer gegen Verteidiger, wo sie vom Ueblichen abweicht
const GEGEN={pak:{pz:1.8},pz:{pak:.75,inf:1.15,art:1.4},inf:{pz:.7},garde:{pz:.7},kav:{art:1.5}};
const SCHADEN=.09; // je Schlacht mit D.schaden abwandelbar (Dauer einer Runde)
// fehler: wie stark der Computer sich verschaetzt; faul: Anteil der Einheiten, die eine Runde vertroedeln. Kraefte aendern sich nur auf Leicht (D.leicht).
// D.patzer (Vorgabe 1) macht den Computer in einer Schlacht auf Leicht und Mittel fehlerhafter oder besser.
const STUFEN=[{fehler:1.4,faul:.35},{fehler:1,faul:.22},{fehler:0,faul:0}];
class Schlacht{
  constructor(D,spieler,stufe,rnd=Math.random){this.D=D;this.ich=spieler;this.stufe=stufe;this.rnd=rnd;this.r=1;this.sieger=null;this.log=[];
    this.o=D.orte.map(o=>({...o,wechsel:null}));this.w=D.wald;this.gehalten=0;this.#gelaende();
    const L=D.leicht&&stufe===0&&spieler===D.leicht.seite?D.leicht:null;this.plus=!!L;
    this.sch=SCHADEN*(D.schaden||1);this.f=8000/(D.einheiten.reduce((a,u)=>a+u.m,0)/D.einheiten.length); // Massstab: grosse und kleine Schlachten gleich bewerten
    this.e=D.einheiten.map(u=>L&&u.s===L.seite?{...u,m:Math.round(u.m*(1+L.plus/100)/10)*10}:u).map((u,i)=>({...u,i,m0:u.m,q:(D.guete||[]).reduce((q,g)=>g.s===u.s&&(!g.t||g.t.includes(u.t))?q*g.f:q,1),moral:100,da:!u.ab,weg:false,flucht:false,zog:false,schoss:false,getroffen:false}));
    for(const u of this.e)this.#blick(u);this.verlust=[0,0]}
  typ(u){return TYPEN[u.t]}
  lebt(s){return this.e.filter(u=>u.da&&!u.weg&&(s===undefined||u.s===s))}
  static ab(a,b){return Math.hypot(a.x-b.x,a.y-b.y)}
  static drin(P,p){let r=false;for(let i=0,j=P.length-1;i<P.length;j=i++)if((P[i][1]>p.y)!==(P[j][1]>p.y)&&p.x<(P[j][0]-P[i][0])*(p.y-P[i][1])/(P[j][1]-P[i][1])+P[i][0])r=!r;return r}
  static naheLinie(L,p){let m=1e9;for(let i=0;i+1<L.length;i++){const a=L[i],b=L[i+1],l=(b[0]-a[0])**2+(b[1]-a[1])**2,t=Math.max(0,Math.min(1,((p.x-a[0])*(b[0]-a[0])+(p.y-a[1])*(b[1]-a[1]))/l));m=Math.min(m,Math.hypot(p.x-a[0]-t*(b[0]-a[0]),p.y-a[1]-t*(b[1]-a[1])))}return m}
  // Marschaufwand je Kartenpunkt: Wasser 99 = unpassierbar, Fluss ohne Bruecke 3, Sumpf und Minen 2.4, Wald 1.45, sonst 1
  #gelaende(){const D=this.D,K=D.karte,alt=Schlacht.netze.get(D);if(alt){this.netz=alt;return}const N=[];for(let y=0;y<=K.h;y++)for(let x=0;x<=K.b;x++){const p={x,y},str=D.strassen.some(l=>Schlacht.naheLinie(l,p)<1.6);
      N.push((D.wasser||[]).some(P=>Schlacht.drin(P,p))?99:str?1:(D.fluesse||[]).some(l=>Schlacht.naheLinie(l,p)<1.2)?3:[...(D.sumpf||[]),...(D.minen||[])].some(P=>Schlacht.drin(P,p))?2.4:D.wald.some(P=>Schlacht.drin(P,p))?1.45:1)}
    Schlacht.netze.set(D,N);this.netz=N}
  static netze=new Map();
  last(p){const K=this.D.karte;return this.netz[Math.max(0,Math.min(K.h,Math.round(p.y)))*(K.b+1)+Math.max(0,Math.min(K.b,Math.round(p.x)))]}
  imWald(p){return this.w.some(P=>Schlacht.drin(P,p))}
  aufHoehe(p){return this.D.hoehen.some(h=>Schlacht.naheLinie(h.p,p)<h.b/2+1.5)}
  ort(p){return this.o.find(o=>Schlacht.ab(o,p)<=o.r)}
  // Schutz der Stellung: Anteil des Schadens, der ankommt
  deckung(p){const o=this.ort(p);return o?.schutz||(o?.art==="dorf"?.65:o?.art==="hof"?.45:o?.art==="stadt"?.55:0)||(this.aufHoehe(p)?.75:this.imWald(p)?.8:1)}
  weite(u){return this.typ(u).b*(this.r<=(this.D.matsch||0)?.75:1)}
  // Ziel auf erlaubten Weg kuerzen: nicht durch Gegner, nicht auf andere Einheiten
  erreichbar(u,p){const d=Schlacht.ab(u,p),max=this.weite(u),K=this.D.karte,G=this.lebt(1-u.s),F=this.lebt(u.s).filter(f=>f!==u);if(d<.01)return{x:u.x,y:u.y};
    const vx=(p.x-u.x)/d,vy=(p.y-u.y)/d,at=t=>({x:Math.max(3.5,Math.min(K.b-3.5,u.x+vx*t)),y:Math.max(3.5,Math.min(K.h-3.5,u.y+vy*t))});
    let gut=0,mueh=0;for(let t=.5;t<=d+.26;t+=.5){const q=at(Math.min(t,d));mueh+=.5*this.last(q);if(mueh>max+.26)break;if(G.some(g=>Schlacht.ab(g,q)<5.6&&Schlacht.ab(g,q)<Schlacht.ab(g,at(t-.5))))break;gut=Math.min(t,d)}
    for(let t=gut;t>=0;t-=.5){const q=at(t);if(F.every(f=>Schlacht.ab(f,q)>=6.2))return q}
    return{x:u.x,y:u.y}}
  // Umriss des Gebiets, das u in dieser Runde erreicht (nur Gelaende, fuer die Anzeige)
  umriss(u){const max=this.weite(u),K=this.D.karte,P=[];for(let i=0;i<60;i++){const c=Math.cos(i*Math.PI/30),s=Math.sin(i*Math.PI/30);let g=0,m=0;for(let t=.5;;t+=.5){const q={x:u.x+c*t,y:u.y+s*t};if(q.x<2||q.y<2||q.x>K.b-2||q.y>K.h-2)break;m+=.5*this.last(q);if(m>max+.26)break;g=t}P.push({x:u.x+c*g,y:u.y+s*g})}return P}
  kannZiehen(u){return u.da&&!u.weg&&!u.flucht&&!u.zog&&!u.schoss}
  kannAngreifen(u,g){return u.da&&!u.weg&&!u.flucht&&!u.schoss&&g.da&&!g.weg&&g.s!==u.s&&Schlacht.ab(u,g)<=this.typ(u).r+.05}
  // Platz, von dem aus u den Gegner g in dieser Runde angreifen kann
  angriffsplatz(u,g){if(this.kannAngreifen(u,g))return{x:u.x,y:u.y};if(!this.kannZiehen(u))return null;const r=this.typ(u).r-.2,w=Math.atan2(u.y-g.y,u.x-g.x);
    for(const d of[0,.35,-.35,.7,-.7,1.1,-1.1,1.6,-1.6]){const z={x:g.x+Math.cos(w+d)*r,y:g.y+Math.sin(w+d)*r};if(Schlacht.ab(u,z)>this.weite(u)+.3)continue;const q=this.erreichbar(u,z);if(Schlacht.ab(q,g)<=r+.25)return q}return null}
  ziehe(u,p){const q=this.erreichbar(u,p);if(Schlacht.ab(u,q)<.3)return false;u.blick=Math.atan2(q.y-u.y,q.x-u.x);u.x=q.x;u.y=q.y;u.zog=true;return true}
  #blick(u){let b=null,d=1e9;for(const g of this.lebt?this.e.filter(g=>g.da&&!g.weg&&g.s!==u.s):[]){const a=Schlacht.ab(u,g);if(a<d){d=a;b=g}}if(b)u.blick=Math.atan2(b.y-u.y,b.x-u.x)}
  // 0 von vorn, 1 von der Seite, 2 von hinten
  seite(g,p){let a=Math.abs(Math.atan2(p.y-g.y,p.x-g.x)-g.blick)%(2*Math.PI);if(a>Math.PI)a=2*Math.PI-a;return a>2.2?2:a>1.1?1:0}
  kraft(u){return u.m*this.typ(u).k*(.45+.55*u.moral/100)*u.q}
  // Erwarteter Kampf von u (am Ort p) gegen g
  rechne(u,g,p=u){const s=this.seite(g,p),dg=this.deckung(g),o=this.ort(g),nah=Schlacht.ab(p,g);let f=[1,1.3,1.6][s];
    if(u.t==="kav")f*=o?.5:1.1;if(u.t==="art"&&o)f*=1.1;f*=GEGEN[u.t]?.[g.t]||1;
    const a=Math.min(g.m*.4,this.kraft(u)*this.sch*f*dg),wehr=nah<=this.typ(g).r+.1&&!g.flucht,b=wehr?Math.min(u.m*.3,this.kraft(g)*this.sch*.55*(s?.6:1)*(g.t==="art"?1.3:1)*this.deckung(p)):0;
    return{a:Math.round(a),b:Math.round(b),s,schutz:dg<1}}
  greifan(u,g){const R=this.rechne(u,g),z=()=>.9+this.rnd()*.2,a=Math.round(R.a*z()),b=Math.round(R.b*z());u.schoss=true;u.zog=true;u.blick=Math.atan2(g.y-u.y,g.x-u.x);
    this.#treffer(g,a,R.s*7,u);if(b)this.#treffer(u,b,0,g);if(u.t==="kav"&&!u.weg)u.moral=Math.max(1,u.moral-4);return{...R,a,b,fluchtG:g.flucht,wegG:g.weg,wegU:u.weg}}
  #treffer(g,n,extra,von){n=Math.min(n,g.m);g.m-=n;this.verlust[g.s]+=n;g.getroffen=true;g.moral-=(n/g.m0*110+extra)*this.typ(g).fest;
    if(g.m<g.m0*.22||g.moral<=0){g.weg=true;this.verlust[g.s]+=0;for(const f of this.lebt(g.s))if(Schlacht.ab(f,g)<16)f.moral=Math.max(1,f.moral-7*this.typ(f).fest);this.log.push(["weg",g.i,this.r]);return}
    if(g.moral<30&&!g.flucht){g.flucht=true;this.log.push(["flucht",g.i,this.r]);this.#lauf(g,von)}}
  #lauf(g,von){const w=Math.atan2(g.y-von.y,g.x-von.x);for(const l of[15,11,7,4])for(const d of[0,.5,-.5,1,-1]){const q={x:g.x+Math.cos(w+d)*l,y:g.y+Math.sin(w+d)*l},K=this.D.karte;if(q.x<3.5||q.y<3.5||q.x>K.b-3.5||q.y>K.h-3.5)continue;if(this.lebt().every(f=>f===g||Schlacht.ab(f,q)>=6.2)){g.x=q.x;g.y=q.y;g.blick=w;return}}}
  staerke(s){return this.lebt(s).reduce((a,u)=>a+(u.flucht?u.m*.5:u.m),0)}
  anfang(s){return this.e.filter(u=>u.s===s&&u.da).reduce((a,u)=>a+u.m0,0)}
  halt(s){return this.staerke(s)/this.anfang(s)}
  zugBeginnt(s){for(const u of this.lebt(s)){u.zog=u.schoss=false;const nah=this.lebt(1-s).some(g=>Schlacht.ab(g,u)<13);
      if(!u.getroffen||u.flucht)u.moral=Math.min(100,u.moral+(nah?6:14));u.getroffen=false;if(u.flucht&&u.moral>=42)u.flucht=false}}
  zugEndet(s){for(const u of this.lebt(s))if(!u.schoss)this.#blick(u);
    // Orte wechseln, wenn nur noch eine Seite dort steht
    for(const o of this.o){const n=[0,1].map(q=>this.lebt(q).some(u=>!u.flucht&&Schlacht.ab(u,o)<=o.r+1));if(n[0]!==n[1]){const neu=n[0]?0:1;if(neu!==o.seite){o.seite=neu;o.wechsel=this.r;this.log.push(["ort",o.id,neu,this.r])}}}
    this.#bruch()}
  bruchpunkt(s){const k=this.D.kollaps;return Array.isArray(k)?k[s]:k}
  #bruch(){for(const s of[0,1])if(this.sieger===null&&this.halt(s)<this.bruchpunkt(s)){this.sieger=1-s;this.grund="bruch"}}
  // Ende der Runde: Ziel pruefen, Verstaerkung
  rundeEndet(){if(this.sieger!==null)return;const z=this.o.find(o=>o.id===this.D.ziel);this.gehalten=z.seite===0?this.gehalten+1:0;if(this.gehalten>=(this.D.halten||1)||(z.seite===0&&this.r>=this.D.runden)){this.sieger=0;this.grund="ziel";return}
    const q=this.D.rueckzug;if(q&&this.o.find(o=>o.id===q.ort).seite!==q.seite)for(const u of this.lebt(q.seite))u.moral=Math.max(5,u.moral-q.moral);
    if(this.r>=this.D.runden){this.sieger=1;this.grund="zeit";return}
    this.r++;for(const u of this.e)if(!u.da&&u.ab<=this.r){// steht dort schon jemand, daneben aufstellen
      const X=u.x,Y=u.y,K=this.D.karte;for(let k=0;k<80;k++){const w=k*2.4,l=k*.45,q={x:Math.max(3.5,Math.min(K.b-3.5,X+Math.cos(w)*l)),y:Math.max(3.5,Math.min(K.h-3.5,Y+Math.sin(w)*l))};if(this.last(q)<9&&!this.lebt().some(f=>Schlacht.ab(f,q)<6.2)){u.x=q.x;u.y=q.y;break}}u.da=true;this.#blick(u);this.log.push(["da",u.i,this.r])}}
  uhr(r=this.r){if(this.D.zeiten)return this.D.zeiten[r-1];const[h,m]=this.D.beginn.split(":").map(Number),t=h*60+m+(r-1)*this.D.schritt;return String(Math.floor(t/60)%24).padStart(2,"0")+":"+String(t%60).padStart(2,"0")}

  // ---- Computer: waehlt fuer eine Einheit nach der anderen den besten Zug. Gibt Schritte fuer die Anzeige zurueck
  *computer(s){const G=this.ich<0||s===this.ich?{fehler:this.probe??0,faul:0}:STUFEN[this.stufe],pz=this.D.patzer||1,F=G.fehler*pz,R=["art","pak","inf","garde","pz","kav"],L=this.lebt(s).filter(u=>!u.flucht).sort((a,b)=>R.indexOf(a.t)-R.indexOf(b.t));
    for(const u of L)if(G.faul&&this.rnd()<G.faul*pz)u.schoss=u.zog=true;
    for(const u of L){if(u.weg||u.flucht||u.schoss||this.sieger!==null)continue;const Z=this.#wahl(u,F);if(!Z)continue;const von={x:u.x,y:u.y};
      const zog=Schlacht.ab(u,Z.p)>.4&&this.ziehe(u,Z.p);if(zog)yield{u,von,nach:{x:u.x,y:u.y}};
      if(Z.g&&!Z.g.weg&&this.kannAngreifen(u,Z.g)){const gv={x:Z.g.x,y:Z.g.y},uv={x:u.x,y:u.y};yield{u,g:Z.g,gv,uv,k:this.greifan(u,Z.g)}}}}
  // Wohin eine Einheit will. "zu" in der Schlachtdatei: Ort (id) oder Punkt [x,y]; "bis": nur bis zu dieser Runde
  #aufgabe(u){const o=id=>this.o.find(q=>q.id===id),z=o(this.D.ziel),q=this.D.rueckzug&&o(this.D.rueckzug.ort),zu=u.zu&&!(u.bis&&this.r>u.bis)?(Array.isArray(u.zu)?{x:u.zu[0],y:u.zu[1],r:4}:o(u.zu)):null;
    if(u.s===0){// Angreifer: erst eigener Auftrag, dann zum Ziel; einige decken den Rueckzugsort, wenn er bedroht ist
      if(q&&this.D.rueckzug.seite===0&&u.t!=="art"){const B=this.lebt(1).filter(g=>Schlacht.ab(g,q)<27).reduce((a,g)=>a+g.m,0);if(B*this.f>4000){const N=this.lebt(0).filter(f=>f.t!=="art"&&!f.flucht).sort((a,b)=>Schlacht.ab(a,q)-Schlacht.ab(b,q));let sum=0;for(const f of N){if(f===u)return{p:q,w:.8};sum+=f.m;if(sum>B*.45)break}}}
      if(zu&&(zu.id?zu.seite!==0:Schlacht.ab(u,zu)>zu.r))return{p:zu,w:.42};
      return{p:z,w:.42+.035*this.r}}
    if(z.seite===0&&Schlacht.ab(u,z)<60)return{p:z,w:.8};
    if(this.lebt(0).some(g=>Schlacht.ab(g,z)<19)&&Schlacht.ab(u,z)<34)return{p:z,w:.7};
    if(zu)return{p:zu,w:zu.id?.6:.3};
    // Verteidiger ohne Auftrag: beim naechsten eigenen Ort oder auf der naechsten Hoehe bleiben
    let b=null,d=1e9;for(const p of[...this.o.filter(p=>p.seite===1),...this.D.hoehen.flatMap(h=>h.p.map(([x,y])=>({x,y})))]){const a=Schlacht.ab(u,p)+(this.lebt(1).some(f=>f!==u&&Schlacht.ab(f,p)<6)?9:0);if(a<d){d=a;b=p}}
    return{p:d>25?z:b,w:.5}}
  #wahl(u,F){const A=this.#aufgabe(u),G=this.lebt(1-u.s),b=this.weite(u),P=[{x:u.x,y:u.y}];
    for(let i=0;i<16;i++)for(const l of[.5,1])P.push(this.erreichbar(u,{x:u.x+Math.cos(i*Math.PI/8)*b*l,y:u.y+Math.sin(i*Math.PI/8)*b*l}));
    P.push(this.erreichbar(u,A.p));for(const o of this.o)if(Schlacht.ab(o,u)<b+2)P.push(this.erreichbar(u,o));
    // Wer einen eigenen Ort als Einziger haelt, waehrend der Gegner nah ist, gibt ihn nicht leichtfertig auf
    const h=this.ort(u),hueter=h&&h.seite===u.s&&G.some(g=>Schlacht.ab(g,h)<30)&&!this.lebt(u.s).some(f=>f!==u&&!f.flucht&&Schlacht.ab(f,h)<=h.r);
    const T=[...P.map(p=>({p}))];for(const g of G){if(Schlacht.ab(u,g)>b+this.typ(u).r+1)continue;for(const p of P)if(Schlacht.ab(p,g)<=this.typ(u).r)T.push({p,g});const p=this.angriffsplatz(u,g);if(p)T.push({p,g})}
    let best=null,bw=-1e9;const wert=g=>1+(g.moral<50?.35:0)+(g.t==="art"?.4:0);
    for(const t of T){let w=-Schlacht.ab(t.p,A.p)*A.w;const dk=this.deckung(t.p);let gef=0;for(const g of G){if(g===t.g||g.flucht)continue;const d=Schlacht.ab(g,t.p);if(d<this.typ(g).r+this.typ(g).b*.8)gef+=this.kraft(g)*this.sch/1000*this.f*(d<this.typ(g).r?1:.55)}
      w-=Math.min(gef,6)*dk*(u.t==="art"?1.4:.75)*(u.moral<55?1.6:1);
      if(t.g){const k=this.rechne(u,t.g,t.p);w+=k.a/1000*this.f*3.6*wert(t.g)-k.b/1000*this.f*3+k.s*1.2+(t.g.moral-k.a/t.g.m0*110-k.s*7<30?3:0)}
      const o=this.ort(t.p);if(o&&o.seite!==u.s&&!G.some(g=>g!==t.g&&Schlacht.ab(g,o)<=o.r+1))w+=o.id===this.D.ziel?30:3;
      if(hueter&&Schlacht.ab(t.p,h)>h.r)w-=h.id===this.D.ziel?20:8;
      w+=F*(this.rnd()-.5)*9;if(w>bw){bw=w;best=t}}
    return best}
}


/* Anzeige und Bedienung von "Sei der General". Regeln: schlacht.js. Neue Schlacht: Datei in schlachten/ anlegen und hier eintragen. */

const SCHLACHTEN=["leuthen","austerlitz","borodino","leipzig","waterloo","gettysburg","koeniggraetz","sedan","tannenberg","alamein","kursk"];
function General(A){
  const c=document.getElementById("feldherr"),x=c.getContext("2d"),B=document.getElementById("buehne"),l=p=>p[A.lang()],ruhig=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
  const X={laden:["Lädt …","Loading …"],fehler:["Die Schlacht konnte nicht geladen werden.","The battle could not be loaded."],erneut:["Nochmal versuchen","Try again"],
    seite:["Wen führst du?","Who do you lead?"],stufe:["Schwierigkeit","Difficulty"],los:["Schlacht beginnen","Start the battle"],weiter:["Schlacht fortsetzen","Resume battle"],
    st:[["Leicht","Mittel","Schwer"],["Easy","Medium","Hard"]],gewonnen:["Schon gewonnen","Already won"],
    anl:["So geht es","How to play"],ok:["Verstanden","Got it"],
    regeln:[["Tippe eine eigene Einheit an. Die helle Fläche zeigt, wie weit sie ziehen kann, der rote Kreis, wie weit sie angreift.","Tippe auf eine Stelle in der hellen Fläche, dann zieht sie dorthin. Tippe auf einen Gegner, um einen Angriff zu planen.","Jede Einheit darf in jeder Runde einmal ziehen und danach einmal angreifen.","Greif von der Seite oder von hinten an, das wirkt viel stärker. Die Spitze zeigt, wohin eine Einheit schaut.","Höfe, Dörfer, Wald und Höhen schützen den, der dort steht. Reiterei ist dagegen schwach.","Flüsse, Sümpfe, Wälder und Minenfelder bremsen. Auf Straßen und Brücken geht es schneller. Durch Seen kommt niemand.","Der obere Balken zeigt die Stärke, der untere die Moral. Bei wenig Moral flieht eine Einheit. Abseits vom Gegner erholt sie sich.","Verliert eine Seite zu viele Soldaten, bricht ihr Heer zusammen. Die Balken über den Knöpfen zeigen, wie viel noch bleibt."],
      ["Tap one of your units. The light area shows how far it can move, the red circle how far it can attack.","Tap a spot in the light area to move there. Tap an enemy to plan an attack.","Each unit may move once and then attack once per round.","Attack from the side or from behind for a much stronger effect. The tip shows which way a unit is facing.","Farms, villages, woods and high ground protect whoever stands there. Cavalry is weak against them.","Rivers, marshes, woods and minefields slow units down. Roads and bridges are faster. Nobody can cross lakes.","The upper bar shows strength, the lower one morale. A unit with little morale flees. Away from the enemy it recovers.","If one side loses too many men, its army collapses. The bars above the buttons show how much is left."]],
    tipp:["Tippe eine deiner Einheiten an.","Tap one of your units."],zieh:["Tippe auf ein Ziel in der hellen Fläche oder auf einen Gegner.","Tap a spot in the light area or an enemy."],angr:["Tippe auf einen Gegner im roten Kreis, um anzugreifen.","Tap an enemy in the red circle to attack."],fertig:["Diese Einheit ist für diese Runde fertig.","This unit is done for this round."],flucht:["Diese Einheit flieht und muss sich erst sammeln.","This unit is fleeing and must rally first."],weit:["Zu weit weg für diese Runde.","Too far away for this round."],
    mann:["Mann","men"],moral:["Moral","morale"],greif:["Angreifen","Attack"],deinV:["du verlierst etwa","you lose about"],ohneV:["du verlierst niemanden","you lose no one"],erV:["Gegner verliert etwa","Enemy loses about"],
    richt:[["von vorn","von der Seite","von hinten"],["from the front","from the side","from behind"]],schutz:["Gegner ist geschützt","enemy is protected"],
    naechste:["Nächste Einheit","Next unit"],zurueck:["Zug zurück","Undo move"],ende:["Runde beenden","End round"],alle:["Alle Einheiten sind fertig. Beende die Runde.","All units are done. End the round."],
    gegner:["Der Gegner zieht …","The enemy is moving …"],schnell:["Überspringen","Skip"],uhr:["Uhr",""],runde:["Runde","Round"],matsch:["Der Boden ist vom Regen aufgeweicht, alle kommen langsamer voran.","The ground is soaked from the rain, everyone moves more slowly."],
    kommt:["trifft ein","arrives"],flieht:["flieht","flees"],weg:["ist aufgerieben","is destroyed"],erobert:["erobert","captured by"],rueck:["ist verloren, deine Moral sinkt.","is lost, your morale is falling."],
    sieg:["Sieg!","Victory!"],nied:["Niederlage","Defeat"],grund:{ziel:[["Du hast das Ziel erobert.","Der Gegner hat das Ziel erobert."],["You captured the objective.","The enemy captured the objective."]],zeit:[["Du hast das Ziel bis zum Schluss gehalten.","Die Zeit ist um, und du hast das Ziel nicht erobert."],["You held the objective to the end.","Time is up and you did not capture the objective."]],bruch:[["Das gegnerische Heer ist zusammengebrochen.","Dein Heer ist zusammengebrochen."],["The enemy army has collapsed.","Your army has collapsed."]]},
    deine:["Deine Schlacht","Your battle"],echt:["Die echte Schlacht","The real battle"],sieger:["Sieger","Winner"],zeit:["Ende","End"],verl:["Verluste","Losses"],blieb:["blieb bei","stayed with"],nach:["um","at"],nochmal:["Nochmal spielen","Play again"],andere:["Andere Schlacht","Another battle"],rund:["rund","about"],
    liste:["Welche Schlacht?","Which battle?"],gewann:["In echt gewann","Real winner"],war:[["hat in echt verloren","hat in echt gewonnen"],["lost the real battle","won the real battle"]],
    plusL:[(n,p)=>`Auf Leicht: ${p} % mehr Soldaten, wenn du ${n} führst`,(n,p)=>`On Easy: ${p}% more men if you lead ${n}`],
    st0:[p=>`Deine Seite bekommt ${p} % mehr Soldaten als in echt. Der Computer macht viele Fehler.`,p=>`Your side gets ${p}% more men than in reality. The computer makes many mistakes.`],
    st0w:["Alle Truppen sind wie in echt, denn deine Seite hat in echt gewonnen. Der Computer macht viele Fehler.","All troops are as in reality, because your side won the real battle. The computer makes many mistakes."],
    st1:["Alle Truppen und Verstärkungen sind wie in echt. Der Computer macht öfter Fehler.","All troops and reinforcements are as in reality. The computer makes some mistakes."],
    st2:["Alle Truppen und Verstärkungen sind wie in echt. Der Computer spielt so gut er kann.","All troops and reinforcements are as in reality. The computer plays as well as it can."],st2v:["Mit dieser Seite ist ein Sieg hier sehr schwer.","Winning with this side is very hard here."],
    daten:["Truppenzahlen, Annahmen und Quellen","Troop numbers, assumptions and sources"],immer:["Auf allen Stufen gleich","The same on every level"],bricht:[(n,k)=>`${n}: Das Heer bricht zusammen, wenn weniger als ${k} % übrig sind.`,(n,k)=>`${n}: the army collapses when less than ${k}% is left.`],
    schild:["geschätzt","estimated"],panzer:["Panzer","tanks"],gehalten:[(a,b)=>`Das Ziel ist seit ${a} von ${b} Runden in der Hand des Angreifers.`,(a,b)=>`The attacker has held the objective for ${a} of ${b} rounds.`],
    karte:["Schlachtfeld. Mit den Knöpfen darunter wählst du Einheiten auch ohne Tippen aus.","Battlefield. The buttons below also let you select units."]};
  const t=k=>l(X[k]);
  let ALLE=null,D=null,S=null,teil="liste",ich=0,stufe=1,wahl=null,gegner=null,altZug=null,hinweis="",meld=[],W=0,H=0,dpr=1,k=1,vx=0,vy=0,grund=null,fx=[],raf=0,hilfe=false;
  const warte=ms=>new Promise(r=>setTimeout(r,ms));const pause=(T,ms)=>T.eile||ruhig()||S!==T?null:warte(ms),STAND={},BODEN={},hell=i=>`color-mix(in srgb,${D.seiten[i].farbe} 62%,white)`,zeit=r=>D.zeiten?l(D.zeiten[r-1]):S.uhr(r)+(A.lang()?"":" Uhr");

  // ---- Karte
  const basis=()=>Math.min(W/D.karte.b,H/D.karte.h),sk=()=>basis()*k,px=p=>[W/2+(p.x-D.karte.b/2-vx)*sk(),H/2+(p.y-D.karte.h/2-vy)*sk()],inv=(a,b)=>({x:(a-W/2)/sk()+D.karte.b/2+vx,y:(b-H/2)/sk()+D.karte.h/2+vy});
  function grenzen(){const f=.5*(1-1/k);vx=Math.max(-D.karte.b*f,Math.min(D.karte.b*f,vx));vy=Math.max(-D.karte.h*f,Math.min(D.karte.h*f,vy))}
  function groesse(){const r=c.getBoundingClientRect();if(!r.width||!D)return;W=r.width;H=r.height;dpr=Math.min(2,devicePixelRatio||1);c.width=Math.round(W*dpr);c.height=Math.round(H*dpr);male()}
  new ResizeObserver(groesse).observe(c);
  // Untergrund einmal malen
  function boden(){const F=12,g=document.createElement("canvas"),b=D.karte.b,h=D.karte.h;g.width=b*F;g.height=h*F;const q=g.getContext("2d");q.scale(F,F);let s=7;const z=()=>(s=s*16807%2147483647)/2147483647;
    q.fillStyle=D.karte.feld;q.fillRect(0,0,b,h);
    const T=D.karte.farben||["#cfcf94","#e2d8a4","#c3ca8c","#dccf98","#d3c88d","#bcc786"],W0=D.karte.stil==="wueste";
    if(W0){for(let i=0;i<150;i++){q.fillStyle=T[Math.floor(z()*T.length)];q.globalAlpha=.35;q.beginPath();q.ellipse(z()*b,z()*h,4+z()*12,1.5+z()*4,(z()-.5)*.5,0,7);q.fill()}q.globalAlpha=.3;q.strokeStyle="#a98a52";q.lineWidth=.18;for(let i=0;i<170;i++){const a=z()*b,e=z()*h,w=2+z()*5;q.beginPath();q.moveTo(a,e);q.quadraticCurveTo(a+w/2,e-1.1,a+w,e);q.stroke()}q.globalAlpha=1}
    else for(let y=-4;y<h;y+=11)for(let a=-6+z()*4;a<b;a+=9+z()*9){q.save();q.translate(a,y+z()*4);q.rotate((z()-.5)*.35);q.fillStyle=T[Math.floor(z()*T.length)];q.globalAlpha=.75;const w=8+z()*8,o=8+z()*4;q.fillRect(0,0,w,o);q.globalAlpha=.16;q.strokeStyle="#6d6a35";q.lineWidth=.14;for(let i=1;i<o;i+=1.1){q.beginPath();q.moveTo(0,i);q.lineTo(w,i);q.stroke()}q.restore()}
    const linie=(p,w,f)=>{q.beginPath();p.forEach((a,i)=>i?q.lineTo(...a):q.moveTo(...a));q.lineWidth=w;q.strokeStyle=f;q.lineCap=q.lineJoin="round";q.stroke()};
    const flaeche=p=>{q.beginPath();p.forEach((a,i)=>i?q.lineTo(...a):q.moveTo(...a));q.closePath()},streu=(p,n,f)=>{const X0=p.map(a=>a[0]),Y0=p.map(a=>a[1]),x0=Math.min(...X0),x1=Math.max(...X0),y0=Math.min(...Y0),y1=Math.max(...Y0);q.save();flaeche(p);q.clip();for(let i=0;i<(x1-x0)*(y1-y0)*n;i++)f(x0+z()*(x1-x0),y0+z()*(y1-y0));q.restore()};
    for(const p of D.sumpf||[]){flaeche(p);q.fillStyle="rgba(110,150,120,.45)";q.fill();streu(p,.28,(a,e)=>{q.strokeStyle="rgba(50,90,75,.7)";q.lineWidth=.2;q.beginPath();q.moveTo(a-.8,e);q.lineTo(a+.8,e);q.moveTo(a,e);q.lineTo(a,e-.9);q.moveTo(a-.4,e);q.lineTo(a-.5,e-.6);q.moveTo(a+.4,e);q.lineTo(a+.5,e-.6);q.stroke()})}
    for(const p of D.wasser||[]){flaeche(p);q.fillStyle=W0&&p.some(a=>a[1]>=h)?"#cdb277":"#7fa9bf";q.fill();q.strokeStyle=W0&&p.some(a=>a[1]>=h)?"#9c7f47":"#4f7f99";q.lineWidth=.5;q.stroke()}
    for(const p of D.fluesse||[]){linie(p,1.7,"#5c8ba6");linie(p,1.1,"#8dbbd2")}
    for(const o of D.hoehen){for(let i=5;i>0;i--)linie(o.p,o.b*(i/5)*1.5,"rgba(140,100,45,.1)");linie(o.p.map(([a,e])=>[a,e-.9]),o.b*.35,"rgba(255,248,214,.4)");
      o.p.forEach((a,i)=>{const e=o.p[i+1];if(!e)return;const n=Math.hypot(e[0]-a[0],e[1]-a[1]);for(let u=0;u<n;u+=1.2){const X0=a[0]+(e[0]-a[0])*u/n,Y0=a[1]+(e[1]-a[1])*u/n;for(const v of[-1,1]){q.beginPath();q.moveTo(X0,Y0+v*o.b*.42);q.lineTo(X0+(z()-.5)*.5,Y0+v*o.b*(.62+z()*.12));q.lineWidth=.2;q.strokeStyle="rgba(96,66,26,.6)";q.stroke()}}})}
    for(const p of D.strassen){linie(p,1.5,"#8d7a4d");linie(p,1,"#f2e6bf")}
    for(const p of D.minen||[]){flaeche(p);q.fillStyle="rgba(150,60,30,.16)";q.fill();q.setLineDash([1.2,.9]);q.strokeStyle="rgba(140,45,25,.75)";q.lineWidth=.3;q.stroke();q.setLineDash([]);streu(p,.16,(a,e)=>{q.strokeStyle="rgba(120,35,20,.75)";q.lineWidth=.25;q.beginPath();q.moveTo(a-.45,e-.45);q.lineTo(a+.45,e+.45);q.moveTo(a+.45,e-.45);q.lineTo(a-.45,e+.45);q.stroke()})}
    for(const p of D.wald){q.save();q.beginPath();p.forEach((a,i)=>i?q.lineTo(...a):q.moveTo(...a));q.closePath();q.fillStyle="#7f9a5c";q.fill();q.clip();const X0=p.map(a=>a[0]),Y0=p.map(a=>a[1]);for(let i=0,n=(Math.max(...X0)-Math.min(...X0))*(Math.max(...Y0)-Math.min(...Y0))*1.1;i<n;i++){const a=Math.min(...X0)+z()*(Math.max(...X0)-Math.min(...X0)),e=Math.min(...Y0)+z()*(Math.max(...Y0)-Math.min(...Y0));q.beginPath();q.arc(a+.2,e+.25,.75,0,7);q.fillStyle="rgba(30,50,20,.45)";q.fill();q.beginPath();q.arc(a,e,.7,0,7);q.fillStyle=z()<.5?"#54753c":"#658748";q.fill()}q.restore()}
    for(const o of D.orte){const n={dorf:14,stadt:46,hoehe:0}[o.art]??5,eng=o.art!=="hof";if(!n){for(let i=3;i>0;i--){q.beginPath();q.arc(o.x,o.y,o.r*i*.28,0,7);q.fillStyle="rgba(140,100,45,.13)";q.fill();q.strokeStyle="rgba(96,66,26,.45)";q.lineWidth=.18;q.stroke()}continue}q.fillStyle="rgba(120,130,70,.5)";q.beginPath();q.arc(o.x,o.y,o.r*.8,0,7);q.fill();for(let i=0;i<n;i++){const w=i*2.4,r=o.art==="stadt"?1+Math.sqrt(i)*.95:eng?1+i*.3:2.1;const a=o.x+Math.cos(w)*r,e=o.y+Math.sin(w)*r;q.save();q.translate(a,e);q.rotate(w+1.57);q.fillStyle="rgba(50,30,10,.45)";q.fillRect(-.75,-.35,1.9,1.15);q.fillStyle="#f3ead0";q.fillRect(-.9,-.5,1.8,1);q.fillStyle="#a34d34";q.fillRect(-.9,-.5,1.8,.55);q.restore()}}
    return g}
  let uq=null;const umriss=u=>{const k=[S.r,u.i,u.x,u.y].join();if(uq?.S!==S||uq.k!==k)uq={S,k,p:S.umriss(u)};return uq.p};
  const male=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;zeichne()})};
  function schrift(s,a,b,f,g=600,fa="#2a2412"){x.font=`${g} ${f}px 'Source Sans 3',sans-serif`;x.textAlign="center";x.textBaseline="middle";x.lineJoin="round";x.strokeStyle="rgba(255,250,230,.9)";x.lineWidth=3.2;x.strokeText(s,a,b);x.fillStyle=fa;x.fillText(s,a,b)}
  function zeichne(){if(!D||!W)return;let nochmal=false;x.setTransform(dpr,0,0,dpr,0,0);x.fillStyle="#071c35";x.fillRect(0,0,W,H);const[a0,b0]=px({x:0,y:0}),s=sk();x.drawImage(grund,a0,b0,D.karte.b*s,D.karte.h*s);
    x.save();x.beginPath();x.rect(a0,b0,D.karte.b*s,D.karte.h*s);x.clip();
    const O=S?S.o:D.orte,E=S?S.e:D.einheiten,gr=Math.max(Math.min(20,s*7),Math.min(32,s*5.7));
    for(const o of O){const[a,b]=px(o);if(o.id===D.ziel){x.beginPath();x.arc(a,b,o.r*s,0,7);x.strokeStyle="#7a1f14";x.lineWidth=2.5;x.setLineDash([6,4]);x.stroke();x.setLineDash([])}
      // Fahne in der Farbe des Besitzers
      x.fillStyle="#2a2412";x.fillRect(a-o.r*s*.8,b-o.r*s*.8-13,1.6,15);x.fillStyle=D.seiten[o.seite].farbe;x.fillRect(a-o.r*s*.8+1.6,b-o.r*s*.8-13,11,8)}
    if(S&&wahl&&!S?.zieht){const[a,b]=px(wahl),T=S.typ(wahl);if(S.kannZiehen(wahl)){x.beginPath();for(const p of umriss(wahl))x.lineTo(...px(p));x.closePath();x.fillStyle="rgba(255,255,255,.3)";x.fill();x.strokeStyle="#fffdf0";x.lineWidth=2.5;x.stroke()}
      if(!wahl.schoss&&!wahl.flucht){x.beginPath();x.arc(a,b,T.r*s,0,7);x.strokeStyle="#c0301f";x.lineWidth=2;x.setLineDash([5,4]);x.stroke();x.setLineDash([])}}
    if(gegner&&wahl){const[a,b]=px(wahl),[u,v]=px(gegner);x.beginPath();x.moveTo(a,b);x.lineTo(u,v);x.strokeStyle="#c0301f";x.lineWidth=3;x.stroke()}
    const L=E.filter(u=>S?u.da&&(!u.weg||u.blass>0):!u.ab).sort((a,b)=>a.y-b.y);
    for(const u of L){if(u.ax===undefined||ruhig()){u.ax=u.x;u.ay=u.y}else{const dx=u.x-u.ax,dy=u.y-u.ay;if(Math.abs(dx)+Math.abs(dy)>.05){const f=S?.eile?1:.2;u.ax+=dx*f;u.ay+=dy*f;nochmal=true}else{u.ax=u.x;u.ay=u.y}}
      if(u.weg){u.blass-=.04;nochmal=true;if(u.blass<=0)continue}
      const[a,b]=px({x:u.ax,y:u.ay}),w=gr,h=gr*.72,meins=S&&u.s===ich,fertig=S&&meins&&!S?.zieht&&S.sieger===null&&(u.schoss||(u.zog&&!angriffe(u).length));
      x.save();x.translate(a,b);x.globalAlpha=u.weg?Math.max(0,u.blass):fertig?.62:u.flucht?.7:1;
      if(u.blick!==undefined&&!u.flucht){x.save();x.rotate(u.blick);x.beginPath();x.moveTo(w*.5,-5);x.lineTo(w*.5+7,0);x.lineTo(w*.5,5);x.closePath();x.fillStyle=D.seiten[u.s].farbe;x.fill();x.strokeStyle="#fff8e4";x.lineWidth=1;x.stroke();x.restore()}
      x.fillStyle="rgba(20,15,5,.4)";x.fillRect(-w/2+1.5,-h/2+2,w,h+6);x.fillStyle=D.seiten[u.s].farbe;x.fillRect(-w/2,-h/2,w,h);x.strokeStyle=u===wahl?"#ffe25a":u===gegner?"#ff7a5c":"#fff8e4";x.lineWidth=u===wahl||u===gegner?3:1.4;x.strokeRect(-w/2,-h/2,w,h);
      x.strokeStyle="#fff8e4";x.fillStyle="#fff8e4";x.lineWidth=1.7;x.beginPath();if(u.t==="inf"||u.t==="garde"){x.moveTo(-w/2,-h/2);x.lineTo(w/2,h/2);x.moveTo(w/2,-h/2);x.lineTo(-w/2,h/2)}else if(u.t==="kav"){x.moveTo(w/2,-h/2);x.lineTo(-w/2,h/2)}x.stroke();if(u.t==="art"){x.beginPath();x.arc(0,0,h*.24,0,7);x.fill()}if(u.t==="pz"){x.beginPath();x.ellipse(0,0,w*.33,h*.28,0,0,7);x.stroke()}if(u.t==="pak"){x.beginPath();x.moveTo(-w/2,h/2);x.lineTo(0,-h*.3);x.lineTo(w/2,h/2);x.stroke()}if(u.t==="garde"){x.beginPath();x.arc(0,0,h*.2,0,7);x.fillStyle="#ffe25a";x.fill()}
      if(S){const m=u.m/u.m0,mo=u.moral/100;x.fillStyle="#221c0e";x.fillRect(-w/2,h/2,w,7);x.fillStyle="#fff3cf";x.fillRect(-w/2+1,h/2+1,(w-2)*m,2.4);x.fillStyle=mo<.4?"#ff7a5c":"#7fd18c";x.fillRect(-w/2+1,h/2+4,(w-2)*mo,2.2)}
      x.restore();if(u===wahl||s>8.5)schrift(l(u.k),a,b-h/2-9,13)}
    for(const o of O){const[a,b]=px(o);if(s>3)schrift(l(o.n),a,b+o.r*s+4,s>7?14:12.5,600,o.id===D.ziel?"#7a1f14":"#2a2412")}
    if(s>3)for(const n of D.namen||[]){const[a,b]=px({x:n[1],y:n[2]});schrift(l(n[0]),a,b,12.5,400,n[3]||"#2d5a78")}
    // Schuesse und Verlustzahlen
    const jetzt=performance.now();fx=fx.filter(f=>jetzt-f.t<1300);for(const f of fx){nochmal=true;const u=(jetzt-f.t)/1300,[a,b]=px(f.von),[e,g]=px(f.nach);if(u<.4){x.globalAlpha=1-u*2;for(let i=0;i<5;i++){const q=(u*2.5+i*.17)%1;x.beginPath();x.arc(a+(e-a)*q,b+(g-b)*q+Math.sin(i*9)*4,3+u*12,0,7);x.fillStyle=i%2?"#fffdf4":"#d8d2bf";x.fill()}x.globalAlpha=1}
      x.globalAlpha=Math.min(1,2-u*2);schrift("−"+A.zahl(f.a),e,g-20-u*16,16,600,"#a81e10");if(f.b)schrift("−"+A.zahl(f.b),a,b-20-u*16,14,600,"#a81e10");x.globalAlpha=1}
    if(D.abend&&S&&S.r>=D.runden-2){x.fillStyle=`rgba(20,20,70,${.1+.09*(S.r-D.runden+2)})`;x.fillRect(a0,b0,D.karte.b*s,D.karte.h*s)}
    x.restore();if(nochmal&&A.da())male()}

  // ---- Bedienung
  const angriffe=u=>S.lebt(1-u.s).filter(g=>S.angriffsplatz(u,g));
  function waehle(u){wahl=u;gegner=null;hinweis="";zeig()}
  function tippe(p){if(teil!=="kampf"||S?.zieht||S.sieger!==null)return;const r=Math.max(3.2,18/sk());let b=null,d=r;for(const u of S.lebt()){const a=Math.hypot(u.x-p.x,u.y-p.y);if(a<d){d=a;b=u}}
    if(b&&b.s===ich)return waehle(b===wahl?null:b);
    if(b){if(!wahl){gegner=null;hinweis=info(b);return zeig()}if(b===gegner)return kampf();if(wahl.flucht||wahl.schoss){hinweis=info(b);gegner=null;return zeig()}gegner=S.angriffsplatz(wahl,b)?b:null;hinweis=gegner?"":t("weit")+" "+info(b);return zeig()}
    if(!wahl)return;gegner=null;if(S.kannZiehen(wahl)){if(Math.hypot(p.x-wahl.x,p.y-wahl.y)>S.weite(wahl)+2.5){waehle(null);return}const nr=t("weit");const v={u:wahl,x:wahl.x,y:wahl.y,blick:wahl.blick};if(S.ziehe(wahl,p)){altZug=v;hinweis=""}else hinweis=nr}else wahl=null;zeig()}
  const zust=u=>`${A.zahl(Math.round(u.m/50)*50)} ${t("mann")}${u.pz?`, ${Math.round(u.pz*u.m/(D.einheiten[u.i].m))} ${t("panzer")}`:""}${u.sch?` (${t("schild")})`:""}, ${t("moral")} ${Math.round(u.moral)} %`,info=u=>`${l(u.n)}: ${zust(u)}`;
  function schuss(u,g,uv,gv,K){fx.push({t:performance.now(),von:{x:uv.x,y:uv.y},nach:{x:gv.x,y:gv.y},a:K.a,b:K.b});for(const q of[u,g])if(q.weg&&q.blass===undefined)q.blass=1}
  function kampf(){const u=wahl,g=gegner;if(!u||!g)return;const p=S.angriffsplatz(u,g);if(!p)return;if(Math.hypot(p.x-u.x,p.y-u.y)>.3)S.ziehe(u,p);altZug=null;gegner=null;
    if(S.kannAngreifen(u,g)){const uv={x:u.x,y:u.y},gv={x:g.x,y:g.y},K=S.greifan(u,g);schuss(u,g,uv,gv,K);hinweis=K.wegG?`${l(g.n)} ${t("weg")}.`:K.fluchtG?`${l(g.n)} ${t("flieht")}.`:""}
    if(u.weg)wahl=null;zeig()}
  const von=i=>l(D.seiten[i].dativ||D.seiten[i].name);
  function meldungen(ab){const M=S.log.slice(ab).filter(m=>m[0]!=="flucht"||S.e[m[1]].s!==ich||1).map(m=>m[0]==="ort"?`${l(S.o.find(o=>o.id===m[1]).n)}: ${A.lang()?`${t("erobert")} ${von(m[2])}`:`von ${von(m[2])} ${t("erobert")}`}`:`${l(S.e[m[1]].k)} ${t({da:"kommt",weg:"weg",flucht:"flieht"}[m[0]])}`);return[...new Set(M)]}
  async function beende(){if(S.zieht||S.sieger!==null)return;const T=S;T.zieht=true;T.eile=false;wahl=gegner=altZug=null;hinweis="";const n=S.log.length;zeig();
    const computer=async()=>{T.zugBeginnt(1-T.ich);for(const z of T.computer(1-T.ich)){if(z.k){S===T&&schuss(z.u,z.g,z.uv,z.gv,z.k);male();await pause(T,620)}else{male();await pause(T,330)}}T.zugEndet(1-T.ich)};
    T.zugEndet(T.ich);if(T.sieger===null&&T.ich===0)await computer();if(T.sieger===null)T.rundeEndet();if(T.sieger===null&&T.ich===1)await computer();
    T.zieht=false;if(T.sieger===null)T.zugBeginnt(T.ich);if(S!==T)return;if(T.sieger===null){meld=meldungen(n);const q=D.rueckzug;if(q&&q.seite===T.ich&&T.o.find(o=>o.id===q.ort).seite!==T.ich)meld.push(l(T.o.find(o=>o.id===q.ort).n)+" "+t("rueck"));if(T.gehalten&&D.halten>1)meld.unshift(t("gehalten")(T.gehalten,D.halten));if(T.r===2&&D.matsch>=2)meld.push(t("matsch"))}
    if(T.sieger!==null)schluss();else if(A.da())zeig()}
  function schluss(){teil="ende";const w=S.sieger===ich;if(w){const M=A.lies("ww_spiele_general",{}),m=M[D.id]||[-1,-1];m[ich]=Math.max(m[ich],stufe);M[D.id]=m;A.merke("ww_spiele_general",M)}k=1;vx=vy=0;if(A.da())zeig()}

  // ---- Ansichten
  function zeig(){A.bild("general");B.dataset.teil=teil;c.setAttribute("aria-label",t("karte"));if(teil==="liste")return listenbild();if(!D)return;if(teil==="start")startbild();else if(teil==="ende")endbild();else kampfbild();male()}
  const knopf=(v,s,cl="",mehr="")=>`<button data-a="gen" data-v="${v}" class="${cl}" ${mehr}>${s}</button>`;
  const verloren=()=>1-D.echt.sieger;
  function listenbild(){if(!ALLE)return;const M=A.lies("ww_spiele_general",{});A.kopf();
    A.feld(`<h1>${t("liste")}</h1>${ALLE.map((d,i)=>{const m=M[d.id]||[-1,-1],v=d.seiten[d.leicht.seite];return`<button class="schlacht" data-a="gen" data-v="schlacht" data-i="${i}"><b>${l(d.name)}</b><span>${l(d.datum)}</span><span>${t("gewann")}: ${l(d.seiten[d.echt.sieger].name)}</span><span class="leise">${t("plusL")(l(d.leicht.name||v.name),d.leicht.plus)}</span>${m.some(x=>x>=0)?`<span class="leise">${t("gewonnen")}: ${d.seiten.map((s,j)=>m[j]>=0?`${l(s.name)} (${t("st")[m[j]]})`:"").filter(Boolean).join(", ")}</span>`:""}</button>`}).join("")}`)}
  function nimm(i){D=ALLE[i];S=STAND[D.id]||null;ich=S&&S.sieger===null?S.ich:0;wahl=gegner=altZug=null;fx=[];meld=[];hinweis="";k=1;vx=vy=0;grund=BODEN[D.id]??=boden();teil="start";zeig();groesse()}
  function startbild(){const M=A.lies("ww_spiele_general",{})[D.id]||[-1,-1],v=ich===verloren(),kb=i=>Math.round((Array.isArray(D.kollaps)?D.kollaps[i]:D.kollaps)*100);
    A.feld(`<div><h2 class="frage">${l(D.name)}</h2><p class="leise">${l(D.datum)}</p></div><p class="text">${l(D.lage)}</p>${S&&S.sieger===null?knopf("weiter",t("weiter"),"gross"):""}<h3>${t("seite")}</h3><div class="wahl2">${D.seiten.map((s,i)=>`<button data-a="gen" data-v="seite" data-i="${i}" aria-pressed="${ich===i}"><b>${l(s.name)}, ${l(s.general)}</b><span class="echt" data-w="${+(D.echt.sieger===i)}">${t("war")[+(D.echt.sieger===i)]}</span>${l(s.auftrag)}${M[i]>=0?` <span class="leise">${t("gewonnen")}: ${t("st")[M[i]]}</span>`:""}</button>`).join("")}</div><h3>${t("stufe")}</h3><div class="stufen">${t("st").map((s,i)=>`<button data-a="gen" data-v="stufe" data-i="${i}" aria-pressed="${stufe===i}">${s}</button>`).join("")}</div><p class="stufentext" aria-live="polite">${stufe===0?(v?t("st0")(D.leicht.plus):t("st0w")):stufe===1?t("st1"):t("st2")+(v?" "+t("st2v"):"")}</p><details><summary>${t("daten")}</summary><p>${l(D.schaetzung)}</p><p><b>${t("immer")}:</b> ${(D.guete||[]).map(g=>l(g.grund)).join(" ")} ${D.seiten.map((s,i)=>t("bricht")(l(s.name),kb(i))).join(" ")}</p><p>${D.quellen.map(q=>`<a href="${q[1]}" target="_blank" rel="noopener">${q[0]}</a>`).join("<br>")}</p></details>${knopf("los",t("los"),"gross")}`)}
  function kampfbild(){if(hilfe)return A.feld(`<h2 class="frage">${t("anl")}</h2><p><b>${l(D.seiten[ich].auftrag)}</b></p><ol>${t("regeln").map(r=>`<li>${r}</li>`).join("")}</ol>${knopf("hilfezu",t("ok"),"gross")}`);
    const f=s=>Math.max(0,Math.min(1,(S.halt(s)-S.bruchpunkt(s))/(1-S.bruchpunkt(s)))),heer=`<div class="heer">${D.seiten.map((s,i)=>`<div>${l(s.name)}: ${A.zahl(Math.round(S.lebt(i).reduce((a,u)=>a+u.m,0)/100)*100)}<div class="balken"><i style="width:${f(i)*100}%;background:${hell(i)}"></i></div></div>`).join("")}</div>`;
    let I;if(S?.zieht)I=`<p>${t("gegner")}</p>`;
    else if(wahl&&gegner){const p=S.angriffsplatz(wahl,gegner),R=S.rechne(wahl,gegner,p),z=n=>A.zahl(Math.round(n/50)*50);I=`<h3>${l(wahl.k)} → ${l(gegner.n)}</h3><div class="angriff"><p>${t("erV")} <b>${z(R.a)}</b>, ${R.b<25?t("ohneV"):`${t("deinV")} <b>${z(R.b)}</b>`}.<br><span class="leise">${t("richt")[R.s]}${R.schutz?", "+t("schutz"):""}</span></p>${knopf("angriff",t("greif"))}</div>`}
    else if(wahl)I=`<h3>${l(wahl.n)}</h3><p class="leise">${zust(wahl)}</p><p>${hinweis||t(wahl.flucht?"flucht":S.kannZiehen(wahl)?"zieh":!wahl.schoss&&angriffe(wahl).length?"angr":"fertig")}</p>`;
    else if(hinweis)I=`<p>${hinweis}</p>`;else I=`${meld.length?`<p>${meld.slice(0,5).join(". ").replace(/\.\./g,".")}${/\.$/.test(meld[Math.min(4,meld.length-1)])?"":"."}</p>`:`<p><b>${l(D.seiten[ich].kurz)}.</b></p>`}<p class="leise">${t(offen().length?"tipp":"alle")}</p>`;
    A.feld(`${heer}<div class="einheit" aria-live="polite">${I}</div><div class="knopf">${S?.zieht?knopf("schnell",t("schnell")):`${altZug&&altZug.u===wahl&&!wahl.schoss?knopf("undo",t("zurueck")):knopf("naechste",t("naechste"),"",offen().length?"":"disabled")}${knopf("ende",t("ende"),"haupt")}`}</div>`)}
  const offen=()=>S.lebt(ich).filter(u=>!u.flucht&&!u.schoss&&(!u.zog||angriffe(u).length));
  function endbild(){const w=S.sieger===ich,e=D.echt,name=i=>l(D.seiten[i].name),ende=zeit(S.r+(S.grund==="bruch"?0:1)),ort=o=>o.wechsel===null?`${t("blieb")} ${von(o.seite)}`:A.lang()?`captured by ${von(o.seite)}, ${zeit(o.wechsel)}`:`von ${von(o.seite)} erobert, ${zeit(o.wechsel)}`,rd=n=>`${t("rund")} ${A.zahl(Math.round(n/500)*500)}`;
    const Z=[[t("sieger"),name(S.sieger),name(e.sieger)],[t("zeit"),ende,l(e.zeit)],...[0,1].map(i=>[`${t("verl")} ${name(i)}`,rd(S.verlust[i]),Array.isArray(e.verluste[i])?l(e.verluste[i]):rd(e.verluste[i])]),...Object.entries(e.orte).map(([id,s])=>{const o=S.o.find(o=>o.id===id);return[l(o.n),ort(o),l(s)]})];
    A.feld(`<div><h1>${t(w?"sieg":"nied")}</h1><p>${X.grund[S.grund][A.lang()][w?0:1]}</p></div><table class="vergleich"><thead><tr><th></th><th>${t("deine")}</th><th>${t("echt")}</th></tr></thead><tbody>${Z.map(z=>`<tr><th scope="row">${z[0]}</th><td>${z[1]}</td><td>${z[2]}</td></tr>`).join("")}</tbody></table><p class="text">${l(e.text)}</p>${knopf("neu",t("nochmal"),"gross")}${knopf("liste",t("andere"))}`)}

  const TU={seite(d){ich=+d.i;zeig()},stufe(d){stufe=+d.i;zeig()},neu(){S=STAND[D.id]=null;teil="start";zeig()},weiter(){teil="kampf";ich=S.ich;stufe=S.stufe;zeig()},
    los(){if(S)S.eile=true;S=STAND[D.id]=new Schlacht(D,ich,stufe);teil="kampf";wahl=gegner=altZug=null;fx=[];meld=[];hinweis="";hilfe=!A.lies("ww_spiele_generalhilfe",0);k=1;vx=vy=0;
      if(ich===1){// der Angreifer (Computer) beginnt
        const T=S;T.zieht=true;zeig();(async()=>{T.zugBeginnt(0);while(hilfe&&S===T)await warte(150);for(const z of T.computer(0)){if(S===T&&z.k)schuss(z.u,z.g,z.uv,z.gv,z.k);male();await pause(T,z.k?620:330)}T.zugEndet(0);T.zugBeginnt(1);T.zieht=false;if(S!==T)return;meld=meldungen(0);if(A.da())zeig()})()}
      else{S.zugBeginnt(0);if(D.matsch)meld=[t("matsch")];zeig()}},
    hilfe(){hilfe=true;zeig()},hilfezu(){hilfe=false;A.merke("ww_spiele_generalhilfe",1);zeig()},angriff:kampf,ende:beende,schnell(){if(S)S.eile=true},liste(){teil="liste";zeig()},schlacht(d){nimm(d.i)},
    undo(){if(altZug){Object.assign(altZug.u,{x:altZug.x,y:altZug.y,blick:altZug.blick,zog:false});altZug=null;gegner=null;zeig()}},
    naechste(){const L=offen(),i=L.indexOf(wahl);waehle(L[(i+1)%L.length]||null);if(k>1&&wahl){vx=wahl.x-D.karte.b/2;vy=wahl.y-D.karte.h/2;grenzen();male()}}};
  {const Z=new Map();let weg=0,ab=0;const pos=e=>{const r=c.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]},d2=()=>{const[a,b]=[...Z.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])};
    c.addEventListener("pointerdown",e=>{try{c.setPointerCapture(e.pointerId)}catch{}weg=Z.size?99:0;Z.set(e.pointerId,pos(e));if(Z.size===2)ab=d2()});
    c.addEventListener("pointermove",e=>{const a=Z.get(e.pointerId);if(!a||!D)return;const b=pos(e);Z.set(e.pointerId,b);if(Z.size===1){weg+=Math.hypot(b[0]-a[0],b[1]-a[1]);if(weg<9)return;vx-=(b[0]-a[0])/sk();vy-=(b[1]-a[1])/sk();grenzen();male()}else{const n=d2();if(ab)zoome(n/ab);ab=n}});
    c.addEventListener("pointerup",e=>{const a=Z.get(e.pointerId);Z.delete(e.pointerId);if(a&&!Z.size&&weg<9)tippe(inv(...pos(e)))});c.addEventListener("pointercancel",e=>Z.delete(e.pointerId));
    c.addEventListener("wheel",e=>{e.preventDefault();zoome(Math.exp(-e.deltaY*.0016))},{passive:false})}
  function zoome(f){if(!D)return;const n=Math.max(1,Math.min(4,k*f));if(k===1&&n>1&&wahl){vx=wahl.x-D.karte.b/2;vy=wahl.y-D.karte.h/2}k=n;grenzen();male()}
  return{zoome,zeig,tun(v,d){TU[v]?.(d)},
    kopf(){return teil==="kampf"&&S?`<button data-a="gen" data-v="hilfe" aria-label="${t("anl")}" ${hilfe?"hidden":""}>?</button> <span class="nowrap"><span class="breit">${t("runde")} </span><b>${S.r}</b>/${D.runden} · ${zeit(S.r)}</span>`:""},
    // Zurueck-Knopf: Kampf und Ende -> Startbild bzw. Liste -> Startseite. true = hier erledigt
    zurueck(){hilfe=false;if(teil==="kampf"){S.eile=true;teil="start";wahl=gegner=null;zeig();return true}if(teil!=="liste"){teil="liste";zeig();return true}return false},
    async auf(){teil="liste";A.bild("general");B.dataset.teil=teil;if(ALLE)return zeig();A.feld(`<p>${t("laden")}</p>`);try{ALLE=await Promise.all(SCHLACHTEN.map(n=>A.hole("schlachten/"+n+".json")));document.fonts?.load("600 13px 'Source Sans 3'").then(male,()=>{})}catch(e){if(A.da())A.feld(`<p>${t("fehler")}</p><button class="gross" data-a="spiel" data-s="general">${t("erneut")}</button>`);return}if(A.da())zeig()},
    // nur fuer die Pruefung
    _:()=>({S,D,px,wahl,zieht:!!S?.zieht,teil,rect:c.getBoundingClientRect()})}
}

/* Minispiele fuer WorldWap: "jahr", "ort" und "wer". Texte stehen als [deutsch, englisch]. */

{
const $=i=>document.getElementById(i),RUNDEN=5;
const lies=(k,w)=>{try{return JSON.parse(localStorage.getItem(k))??w}catch{return w}},merke=(k,w)=>{try{localStorage.setItem(k,JSON.stringify(w))}catch{}};
let lang=0;try{lang=localStorage.getItem("ww_lang")==="en"?1:0}catch{}
const X={
  spiele:["Minispiele","Mini-games"],zurueck:["Zurück","Back"],zurKarte:["Zur Karte","To the map"],sprache:["English","Deutsch"],los:["Spielen","Play"],best:["Bestwert","Best"],
  jahr:["Welches Jahr ist das?","Which year is this?"],jahrT:["Schau dir die alten Grenzen an und schätze das Jahr.","Look at the old borders and guess the year."],
  ort:["Wo war das?","Where was that?"],ortT:["Tippe auf dem Globus an, wo es passiert ist.","Tap the globe where it happened."],
  wer:["Wer bin ich?","Who am I?"],werT:["Errate die Person. Je weniger Hinweise, desto mehr Punkte.","Guess the person. Fewer clues mean more points."],
  general:["Sei der General","Be the general"],generalT:["Führe deine Truppen und gewinne eine von elf berühmten Schlachten.","Lead your troops and win one of eleven famous battles."],
  leicht:["Bekannte","Well-known"],alle:["Alle","All"],runde:["Runde","Round"],punkte:["Punkte","points"],
  schaetzen:["Schätzung abgeben","Submit guess"],namen:["Ländernamen zeigen (halbe Punkte)","Show country names (half points)"],namenAn:["Ländernamen sind an: halbe Punkte","Country names are on: half points"],
  weiter:["Weiter","Next"],ergebnis:["Zum Ergebnis","See result"],genau:["Genau richtig!","Exactly right!"],
  gleich:["Richtig, die Karte sah in beiden Jahren gleich aus.","Correct, the map looked the same in both years."],
  dazwischen:["Das geschah dazwischen","What happened in between"],indem:["Das geschah in diesem Jahr","What happened that year"],
  echt:["Richtig","Correct"],deins:["Deine Schätzung","Your guess"],
  tippe:["Tippe auf den Globus. Mit zwei Fingern zoomst du.","Tap the globe. Use two fingers to zoom."],bestaetigen:["Hier war es","It was here"],verschieben:["Tippe woanders hin, um die Nadel zu versetzen.","Tap somewhere else to move the pin."],
  daneben:["km daneben","km off"],treffer:["Volltreffer!","Bullseye!"],
  hinweis:["Nächster Hinweis","Next clue"],erraten:["Richtig!","Correct!"],nicht:["Leider nicht erraten","Not guessed"],ichbin:["Ich bin …","I am …"],land:["Mein Land","My country"],
  fertig:["Geschafft!","Finished!"],von:["von 5.000 Punkten","out of 5,000 points"],neu:["Neuer Bestwert!","New best score!"],nochmal:["Nochmal spielen","Play again"],andere:["Anderes Spiel","Another game"],
  laden:["Lädt …","Loading …"],fehler:["Die Spieldaten konnten nicht geladen werden. Prüfe deine Internetverbindung.","The game data could not be loaded. Check your internet connection."],erneut:["Nochmal versuchen","Try again"],
  globus:["Drehbarer Globus. Pfeiltasten drehen, Plus und Minus zoomen, Enter setzt die Nadel in die Mitte.","Globe. Arrow keys rotate, plus and minus zoom, Enter drops the pin in the centre."],rein:["Vergrößern","Zoom in"],raus:["Verkleinern","Zoom out"]};
const t=k=>X[k][lang],esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";"),zahl=n=>n.toLocaleString(lang?"en-GB":"de-DE");
const dat=d=>{const[y,m,g]=d.split("-").map(Number);return new Date(Date.UTC(y,m-1,g)).toLocaleDateString(lang?"en-GB":"de-DE",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"})};
const TYP=[["Politik und Herrschaft","Politics and rule"],["Militär","Military"],["Kultur, Wissenschaft oder Gesellschaft","Culture, science or society"]];
const ZEIT={v2:"1750–1788",v3:"1789–1814",v4:"1815–1849",v5:"1850–1879",v8:"1880–1899",vor:"1900–1914",ww1:["Erster Weltkrieg","First World War"],iw:["zwischen den Weltkriegen","between the World Wars"],ww2:["Zweiter Weltkrieg","Second World War"],kk:["Nachkriegszeit","post-war years"],k7:"1951–1970",k8:["1970er und 1980er","1970s and 1980s"],k9:["1990er","1990s"],ka:["seit 2000","since 2000"]},FOLGE=Object.keys(ZEIT);
const zeit=e=>Array.isArray(ZEIT[e])?ZEIT[e][lang]:ZEIT[e];

const zufall=n=>Math.floor(Math.random()*n),misch=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=zufall(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const geholt={},hole=n=>geholt[n]??=fetch("spiele/"+n+".json").then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).catch(e=>{delete geholt[n];throw e});
// In WorldWap eingebaut: EIN={zu} schliesst die Spiele, auf der Testseite null
const EIN=WWEIN;
let G=null,S=null,dreh=0,stufe=lies("ww_spiele_stufe",{ort:0,wer:0});

// Zuletzt gespielte Fragen kommen erst spaeter wieder
const frisch=(art,L,id)=>{const alt=new Set(lies("ww_spiele_alt_"+art,[])),f=L.filter(x=>!alt.has(id(x)));return f.length>=20?f:L};
const gesehen=(art,ids,max)=>merke("ww_spiele_alt_"+art,[...lies("ww_spiele_alt_"+art,[]),...ids].slice(-max));

function kopf(){document.documentElement.lang=lang?"en":"de";$("sprache").textContent=t("sprache");$("sprache").lang=lang?"de":"en";$("zurueck").textContent=t(S||!EIN?"zurueck":"zurKarte");$("globus").setAttribute("aria-label",t("globus"));
  document.querySelector("[data-a=rein]").setAttribute("aria-label",t("rein"));document.querySelector("[data-a=raus]").setAttribute("aria-label",t("raus"));
  $("zurueck").hidden=!S&&!EIN;$("logo").hidden=!!S;$("stand").innerHTML=S?.general?GEN.kopf():S&&!S.ende?`${t("runde")} ${S.r+1}/${RUNDEN} · <b>${zahl(S.summe)}</b> ${t("punkte")}`:""}
function bild(b){$("buehne").dataset.bild=b;$("jahrgross").textContent=""}
function feld(h){$("feld").innerHTML=h;$("feld").scrollTop=0;kopf()}

// ---- Startseite: der Globus laeuft durch die Zeit
function start(){S=null;bild("start");const B=lies("ww_spiele_best",{});
  const karte=a=>{const w=a==="jahr"||a==="general"?"":["leicht","alle"].map((s,i)=>`<button data-a="stufe" data-s="${a}" data-v="${i}" aria-pressed="${stufe[a]===i}">${t(s)}</button>`).join(""),b=B[schluessel(a)];
    return`<article class="spiel"><h2>${t(a)}</h2><p>${t(a+"T")}</p><button class="los" data-a="spiel" data-s="${a}" aria-label="${t("los")}: ${t(a)}">${t("los")}</button>${w||b?`<div class="wahl">${w}${b?`<span>${t("best")}: ${zahl(b)}</span>`:""}</div>`:""}</article>`};
  feld(`<h1>${t("spiele")}</h1>${["general","jahr","ort","wer"].map(karte).join("")}`);
  if(G){G.halt();G.namen=false;G.marken=[];G.onTipp=null;G.k=1;G.rot=[-12,-32];laufen()}}
const schluessel=a=>a==="jahr"?a:a+stufe[a];
function laufen(){clearInterval(dreh);const ruhig=matchMedia("(prefers-reduced-motion:reduce)").matches;let j=ruhig?1914:1750;const z=()=>{G.jahr=j;G.rot=[G.rot[0]+(ruhig?0:.8),G.rot[1]];$("jahrgross").textContent=j;G.male()};z();
  if(!ruhig)dreh=setInterval(()=>{if(document.hidden)return;j=j>=2026?1750:j+1;z()},180)}

// ---- Ablauf
async function spiel(a){clearInterval(dreh);if(a==="general"){S={general:true};return GEN.auf()}S={a,r:0,summe:0,log:[]};bild(a);feld(`<p>${t("laden")}</p>`);const ich=S;
  try{if(a!=="wer")await karteDa;const D=a==="ort"?await hole("orte"):a==="wer"?await hole("personen"):null;if(S!==ich)return;S.D=D;S.F=ART[a].fragen(D)}
  catch{if(S===ich)feld(`<p>${t("fehler")}</p><button class="gross" data-a="spiel" data-s="${a}">${t("erneut")}</button>`);return}
  runde()}
function runde(){S.q=S.F[S.r];S.offen=true;S.tipp=false;S.wahl=null;if(G){G.halt();G.namen=false;G.marken=[];G.onTipp=null}ART[S.a].los();zeig()}
function zeig(){if(S.ende)return ende();ART[S.a].zeig()}
function wertung(p,text){S.offen=false;S.p=p;S.summe+=p;S.log.push([text,p])}
const weiter=()=>`<button class="gross" data-a="weiter">${t(S.r+1<RUNDEN?"weiter":"ergebnis")}</button>`;
const tippknopf=()=>S.tipp?`<p class="leise">${t("namenAn")}</p>`:`<button data-a="namen">${t("namen")}</button>`;
function schluss(){S.ende=true;const B=lies("ww_spiele_best",{}),k=schluessel(S.a);S.neu=S.summe>(B[k]||0);if(S.neu){B[k]=S.summe;merke("ww_spiele_best",B)}zeig()}
function ende(){bild("ende");if(G){G.marken=[];G.namen=false;G.onTipp=null;G.male()}
  feld(`<h1>${t("fertig")}</h1><p><span class="zahl summe">${zahl(S.summe)}</span> ${t("von")}</p>${S.neu?`<p><b>${t("neu")}</b></p>`:""}<ul class="ende">${S.log.map(([x,p])=>`<li><span>${esc(x())}</span><span>${zahl(p)}</span></li>`).join("")}</ul><button class="gross" data-a="spiel" data-s="${S.a}">${t("nochmal")}</button><button data-a="start">${t("andere")}</button>`)}

const ART={
// ---- Welches Jahr ist das?
jahr:{
  fragen(){const alt=new Set(lies("ww_spiele_alt_jahr",[])),L=[];for(let i=0;i<RUNDEN;i++){const n=(2026-1750+1)/RUNDEN;let y,v=0;do y=1750+Math.floor((i+Math.random())*n);while(alt.has(y)&&++v<60);L.push(y)}gesehen("jahr",L,60);return misch(L)},
  los(){S.schau=0;S.wahl=1900;G.jahr=S.q;G.flieg([12,42],1.15,700)},
  zeig(){const q=S.q;if(S.offen)return feld(`<div class="jahrwahl"><button data-a="plus" data-v="-10">−10</button><button data-a="plus" data-v="-1">−1</button><output class="zahl" id="wert">${S.wahl}</output><button data-a="plus" data-v="1">+1</button><button data-a="plus" data-v="10">+10</button></div>
    <div><input type="range" id="regler" min="1750" max="2026" value="${S.wahl}" aria-label="${t("jahr")}"><div class="skala"><span>1750</span><span>1819</span><span>1888</span><span>1957</span><span>2026</span></div></div><button class="gross" data-a="raten">${t("schaetzen")}</button>${tippknopf()}`);
    const d=Math.abs(S.wahl-q),a=Math.min(S.wahl,q),b=Math.max(S.wahl,q),alle=G.D.titel.filter(x=>+x[0].slice(0,4)>=a&&+x[0].slice(0,4)<=b);
    const n=Math.min(4,alle.length),E=Array.from({length:n},(_,i)=>alle[n===1?0:Math.round(i*(alle.length-1)/(n-1))]).filter((x,i,A)=>A.findIndex(y=>y[1]===x[1])===i);
    const satz=!d?t("genau"):S.gleich?t("gleich"):lang?`You were ${d} year${d>1?"s":""} off.`:`Du lagst ${d} Jahr${d>1?"e":""} daneben.`;
    $("jahrgross").textContent=S.schau?S.wahl:q;
    feld(`<div><p class="zahl">${q}</p><p>${satz}</p></div><p class="zahl punkte">+${zahl(S.p)} ${t("punkte")}</p>${d&&!S.gleich?`<div class="reihe um"><button data-a="schau" data-v="0" aria-pressed="${!S.schau}">${t("echt")}: ${q}</button><button data-a="schau" data-v="1" aria-pressed="${!!S.schau}">${t("deins")}: ${S.wahl}</button></div>`:""}${weiter()}${E.length?`<h3>${t(d?"dazwischen":"indem")}</h3><ul>${E.map(x=>`<li><b>${x[0].slice(0,4)}</b>${esc(x[1+lang])}</li>`).join("")}</ul>`:""}`)},
  raten(){const d=Math.abs(S.wahl-S.q),q=S.q,w=S.wahl;S.gleich=d>0&&G.gleich(w,q);wertung(Math.round(1000*Math.exp(-(S.gleich?0:d)/22)*(S.tipp?.5:1)),()=>`${q} (${t("deins")}: ${w})`);G.namen=true;G.male()}},
// ---- Wo war das?
ort:{
  fragen(D){const L=frisch("ort",D.filter(x=>stufe.ort||x[3]===3),x=>x[0]),Z=[1750,1815,1880,1900,1914,1919,1939,1946,1970,1990,2030],K=misch(Z.slice(1).map((_,i)=>i));const F=[];
    for(const k of K){if(F.length===RUNDEN)break;const M=L.filter(x=>+x[1].slice(0,4)>=Z[k]&&+x[1].slice(0,4)<Z[k+1]&&!F.some(f=>f[7][0]===x[7][0]));if(M.length)F.push(M[zufall(M.length)])}
    gesehen("ort",F.map(x=>x[0]),stufe.ort?500:150);return F},
  los(){G.jahr=+S.q[1].slice(0,4);G.flieg([15,30],1,700);G.onTipp=p=>{if(!S||!S.offen)return;const neu=!S.wahl;S.wahl=p;G.marken=[{p}];G.male();if(neu)zeig()}},
  zeig(){const q=S.q,titel=`<div><h2 class="frage">${esc(q[6][lang])}</h2><p class="leise">${dat(q[1])}</p></div>`;
    if(S.offen)return feld(`${titel}<p>${t(S.wahl?"verschieben":"tippe")}</p><button class="gross" data-a="raten" ${S.wahl?"":"disabled"}>${t("bestaetigen")}</button>${tippknopf()}`);
    G.marken[1].text=q[7][lang];G.male();
    feld(`${titel}<p><b>${esc(q[7][lang])}</b>. ${S.km<=50?t("treffer")+" ":""}${zahl(S.km)} ${t("daneben")}.</p><p class="zahl punkte">+${zahl(S.p)} ${t("punkte")}</p>${weiter()}<p class="text">${esc(q[8][lang])}</p>`)},
  raten(){const q=S.q,z=[q[4],q[5]],w=d3.geoDistance(z,S.wahl),km=S.km=Math.round(w*6371);wertung(Math.round(1000*Math.exp(-Math.max(0,km-50)/1800)*(S.tipp?.5:1)),()=>`${q[6][lang]} (${zahl(km)} km)`);
    G.onTipp=null;G.namen=true;G.marken=[{p:S.wahl},{p:z,ziel:true}];G.flieg(d3.geoInterpolate(S.wahl,z)(.5),Math.max(1,Math.min(6,1.1/Math.max(.05,w))))}},
// ---- Wer bin ich?
wer:{
  fragen(D){const L=misch(frisch("wer",D.filter(p=>stufe.wer||p[7]),p=>p[0])),F=[];for(const p of L){if(F.length===RUNDEN)break;if(F.filter(f=>f[3]===p[3]).length<1)F.push(p)}gesehen("wer",F.map(p=>p[0]),stufe.wer?500:140);return F},
  los(){const q=S.q,e=FOLGE.indexOf(q[3]),n=p=>Math.abs(FOLGE.indexOf(p[3])-e)+(p[2]===q[2]?0:4)+Math.random()*1.5;
    const A=S.D.filter(p=>p[0]!==q[0]&&(stufe.wer||p[7])).map(p=>[n(p),p]).sort((a,b)=>a[0]-b[0]).slice(0,5).map(x=>x[1]);S.A=misch([q,...A]);S.weg=new Set();S.h=1;
    S.H=misch(q[5].map((_,i)=>i)).sort((a,b)=>q[5][a][2]-q[5][b][2]).slice(0,3);S.max=S.H.length+1},
  wert:h=>[1000,750,500,250][h-1],
  zeig(){const q=S.q,zu=!S.offen,W=Array.from({length:S.max},(_,i)=>ART.wer.wert(i+1));
    const hin=S.H.map(i=>esc(q[5][i][lang])).concat(`${t("land")}: ${esc(q[4][lang])}`).slice(0,zu?S.max:S.h);
    const L=zu?"":`<div class="leiter">${W.map((w,i)=>`<span class="${i+1===S.h?"jetzt":i+1<S.h?"weg":""}">${zahl(w)}</span>`).join("")}</div>`;
    feld(`${L}<div class="akte"><h2>${zu?esc(q[1][lang]):t("ichbin")}</h2><p class="leise">${TYP[q[2]][lang]}, ${zeit(q[3])}</p>${zu?`<p>${esc(q[6][lang])}</p>`:`<ul>${hin.map(x=>`<li>${x}</li>`).join("")}</ul>`}</div>${zu?`<p class="zahl punkte">${S.p?`${t("erraten")} +${zahl(S.p)} ${t("punkte")}`:t("nicht")}</p>${weiter()}`:""}<div class="namen">${S.A.map(p=>`<button data-a="wer" data-v="${p[0]}" ${zu||S.weg.has(p[0])?"disabled":""} class="${zu&&p===q?"ja":S.weg.has(p[0])?"nein":""}">${esc(p[1][lang])}</button>`).join("")}</div>${zu||S.h>=S.max?"":`<button data-a="hinweis">${t("hinweis")}</button>`}`)},
  rate(id){const q=S.q,fertig=p=>wertung(p,()=>q[1][lang]);if(id===q[0])fertig(ART.wer.wert(S.h));else{S.weg.add(id);if(S.h<S.max)S.h++;else fertig(0)}}}
};

const GEN=General({feld,bild,kopf,esc,zahl,hole:p=>hole("schlachten").then(o=>o[p.split("/")[1].split(".")[0]]),lies,merke,lang:()=>lang,heim:()=>start(),da:()=>!!S?.general});
window.WWGEN=GEN;
const TUN={
  start(){if(S?.general&&GEN.zurueck())return;if(!S&&EIN)return EIN.zu();start()},gen(d){GEN.tun(d.v,d)},sprache(){lang=1-lang;try{localStorage.setItem("ww_lang",lang?"en":"de")}catch{}if(G){G.lang=lang;G.male()}if(!S)start();else if(S.general)GEN.zeig();else if(S.q)zeig();else kopf()},
  spiel:d=>spiel(d.s),stufe(d){stufe[d.s]=+d.v;merke("ww_spiele_stufe",stufe);start()},
  rein(){S?.general?GEN.zoome(1.4):G?.zoome(1.5)},raus(){S?.general?GEN.zoome(1/1.4):G?.zoome(1/1.5)},
  plus(d){jahrSetzen(S.wahl+ +d.v)},schau(d){S.schau=+d.v;G.jahr=S.schau?S.wahl:S.q;G.male();zeig()},
  namen(){S.tipp=true;G.namen=true;G.male();zeig()},raten(){if(S.offen){ART[S.a].raten();zeig()}},
  hinweis(){if(S.offen&&S.h<S.max){S.h++;zeig()}},wer(d){if(S.offen){ART.wer.rate(+d.v);zeig()}},
  weiter(){if(S.offen)return;if(++S.r<RUNDEN)runde();else{S.r--;schluss()}}};
function jahrSetzen(y){S.wahl=Math.max(1750,Math.min(2026,y));$("wert").textContent=S.wahl;$("regler").value=S.wahl}
document.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(!b||b.disabled)return;const a=b.dataset.a;TUN[a](b.dataset);
  // Tastatur: nach dem Neuzeichnen bleibt der Fokus auf dem gleichen Knopf oder auf dem Hauptknopf
  if(!b.isConnected&&e.detail===0)(document.querySelector(`#feld [data-a="${a}"][data-v="${b.dataset.v}"]:not(:disabled)`)||$("feld").querySelector(".gross:not(:disabled),button:not(:disabled)"))?.focus()});
document.addEventListener("input",e=>{if(e.target.id==="regler")jahrSetzen(+e.target.value)});

let karteDa;
function karteLaden(){karteDa=hole("karte").then(D=>{if(!G){G=new Globus($("globus"),D);G.lang=lang;window.WWGLOBUS=G;if(!S)start();document.fonts?.load("500 14px Oswald").then(()=>G.male(),()=>{})}});karteDa.catch(()=>{karteDa={then(a,b){karteLaden();return karteDa.then(a,b)}}})}
if(EIN){EIN.auf=()=>{if(!S)start()};EIN.pause=()=>clearInterval(dreh);EIN.zurueck=()=>TUN.start()}
start();karteLaden();
}

return R};