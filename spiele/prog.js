"use strict";window.wwSpiele=(wirt,WWEIN)=>{const R=wirt.attachShadow({mode:"open"});R.innerHTML="<style>/* Minispiele, Farben des WorldWap-Logos (dunkelblau und creme) in beiden Ansichten */\n:host{color-scheme:dark;--bg:#071c35;--sea:#143a5e;--fl:#0f2c4e;--fl2:#1b4063;--ink:#f3e6cd;--mute:#b4bfca;--line:#34557a;--pin:#ff7a5c;--ok:#1f6a48;--nein:#7a3230;--papier:#f6ecd6;--tinte:#0b2340}\n*{box-sizing:border-box;min-width:0}\n:host{height:100%}\n:host{margin:0;background:var(--bg);color:var(--ink);font:17px/1.45 \"Source Sans 3\",system-ui,sans-serif;display:flex;flex-direction:column;height:100dvh;overflow:hidden}\nh1,h2,h3,p{margin:0}\nh1,h2,h3,.zahl,button.gross{font-family:Oswald,\"Arial Narrow\",sans-serif;font-weight:600;line-height:1.12}\nbutton{font:inherit;color:inherit;background:none;border:1px solid var(--line);border-radius:8px;min-height:44px;padding:6px 14px;cursor:pointer;touch-action:manipulation}\nbutton:hover:not(:disabled){background:var(--fl2)}\nbutton:disabled{opacity:.55;cursor:default}\n:focus-visible{outline:3px solid var(--pin);outline-offset:2px}\nbutton.gross{width:100%;min-height:52px;font-size:20px;background:var(--ink);color:var(--tinte);border-color:var(--ink)}\nbutton.gross:hover:not(:disabled){background:#fff6e2}\n[hidden]{display:none!important}\n\nheader{display:flex;align-items:center;gap:12px;padding:8px 14px;flex:none}\n#logo{height:46px;width:auto}\n#stand{flex:1;text-align:right;font-size:16px;font-variant-numeric:tabular-nums}\n#stand b{font-family:Oswald,sans-serif;font-size:19px}\n\n#buehne{flex:1;min-height:0;display:flex;flex-direction:column}\n#karte{position:relative;flex:1;min-height:0}\n#globus{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;cursor:grab}\n#globus:active{cursor:grabbing}\n#globus:focus-visible{outline-offset:-4px}\n#jahrgross{position:absolute;left:16px;bottom:8px;font:600 44px/1 Oswald,sans-serif;pointer-events:none;text-shadow:0 0 8px var(--bg),0 0 8px var(--bg);font-variant-numeric:tabular-nums}\n#zoom{position:absolute;right:12px;bottom:12px;display:grid;gap:8px}\n#zoom button{width:44px;font-size:24px;line-height:1;padding:0;background:var(--fl)}\n#feld{flex:none;max-height:62%;overflow-y:auto;background:var(--fl);padding:14px 16px max(16px,env(safe-area-inset-bottom));display:grid;gap:12px;align-content:start}\n\n/* Startseite */\n[data-bild=start] #zoom{display:none}\n[data-bild=start] #feld{background:var(--bg);max-height:none}\nh1{font-size:34px}\n.spiel{display:grid;grid-template-columns:1fr auto;gap:2px 12px;align-items:center;background:var(--papier);color:var(--tinte);border-radius:10px;padding:10px 12px 10px 14px}\n.spiel h2{font-size:21px}\n.spiel p{font-size:15px;line-height:1.3}\n.spiel .los{grid-column:2;grid-row:1/3;background:var(--tinte);color:var(--ink);border-color:var(--tinte);font-weight:600}\n.spiel .los:hover{background:var(--fl2)}\n.wahl{grid-column:1/-1;display:flex;align-items:center;flex-wrap:wrap;gap:0 14px;font-size:15px}\n.wahl button{border:0;border-radius:0;padding:0;min-height:44px;border-bottom:3px solid transparent;opacity:.8}\n.wahl button:hover{background:none!important;opacity:1}\n.wahl button[aria-pressed=true]{border-bottom-color:var(--pin);font-weight:600;opacity:1}\n.wahl span{margin-left:auto}\n\n/* Jahr */\n.jahrwahl{display:grid;grid-template-columns:auto auto 1fr auto auto;gap:6px;align-items:center;text-align:center}\n.jahrwahl button{padding:0 11px;font-variant-numeric:tabular-nums}\n.zahl{font-size:46px;font-variant-numeric:tabular-nums}\ninput[type=range]{width:100%;height:44px;margin:0;accent-color:var(--pin);cursor:pointer}\n.skala{display:flex;justify-content:space-between;font-size:14px;color:var(--mute);margin-top:-10px}\n.reihe{display:flex;gap:10px}\n.reihe>*{flex:1}\n.um button[aria-pressed=true]{background:var(--ink);color:var(--tinte);border-color:var(--ink);font-weight:600}\n.frage{font-size:23px}\n.leise{color:var(--mute);font-size:16px}\n.punkte{font-size:30px}\nul{list-style:none;margin:0;padding:0;display:grid;gap:4px}\nli b{font-family:Oswald,sans-serif;font-weight:500;margin-right:8px;font-variant-numeric:tabular-nums}\n.text{font-size:16px;max-width:65ch}\n\n/* Personen */\n[data-bild=wer] #karte{display:none}\n[data-bild=wer] #feld{flex:1;max-height:none;background:var(--bg);width:100%;max-width:680px;margin:0 auto}\n.akte{background:var(--papier);color:var(--tinte);border-radius:10px;padding:16px;display:grid;gap:10px;min-height:212px;align-content:start}\n.akte h2{font-size:26px}\n.akte li{padding-top:8px;border-top:1px solid #d9ccb0;font-size:18px}\n.akte .leise{color:#56606d}\n.leiter{display:flex;gap:6px;font-size:15px;text-align:center}\n.leiter span{flex:1;padding:5px 0;border-radius:6px;background:var(--fl);color:var(--mute);font-variant-numeric:tabular-nums}\n.leiter .jetzt{background:var(--pin);color:var(--tinte);font-weight:600}\n.leiter .weg{text-decoration:line-through}\n.namen{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n.namen button{min-height:54px;line-height:1.2;background:var(--fl);overflow-wrap:break-word;hyphens:auto;padding:6px 8px}\n.namen button.ja{background:var(--ok);border-color:#5fbf8f;opacity:1;font-weight:600}\n.namen button.nein{background:var(--nein);opacity:.75;text-decoration:line-through}\n\n/* Ergebnis */\n[data-bild=ende] #feld{max-height:75%}\n.ende li{display:flex;justify-content:space-between;gap:12px;border-top:1px solid var(--line);padding:6px 0}\n.ende li span:last-child{font-variant-numeric:tabular-nums;font-weight:600}\n.summe{font-size:52px}\n\n@media(min-width:860px){\n  #buehne{flex-direction:row}\n  #feld{width:410px;max-height:none!important;padding:28px 26px;gap:16px}\n  [data-bild=start] #feld{width:500px;align-content:safe center;order:-1}\n  #jahrgross{font-size:72px;left:28px;bottom:20px}\n  h1{font-size:46px}\n  .spiel{padding:14px 16px}\n  .akte li{font-size:20px}\n}\n@media(max-height:700px) and (max-width:859px){#logo{height:36px}.spiel p{font-size:14px}h1{font-size:26px}[data-bild=start] #feld{gap:8px;padding-top:4px}}\n\n/* Sei der General */\n#feldherr{position:absolute;inset:0;width:100%;height:100%;display:none;touch-action:none}\n#feldherr:focus-visible{outline-offset:-4px}\n[data-bild=general] #feldherr{display:block}\n[data-bild=general] #globus{display:none}\n[data-bild=general] #zoom{bottom:auto;top:10px;right:10px}\n[data-bild=general] #feld{gap:10px;padding-top:10px}\n[data-bild=general][data-teil=start] #feld{max-height:68%}\n.heer{display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:15px}\n.heer .balken{height:8px;border-radius:4px;background:var(--bg);overflow:hidden;margin-top:3px}\n.heer .balken i{display:block;height:100%;transition:width .4s}\n.heer div:last-child{text-align:right}.heer div:last-child .balken i{margin-left:auto}\n.einheit{min-height:76px;font-size:16px;line-height:1.35;display:grid;gap:2px;align-content:start}\n.einheit h3{font-size:18px;font-weight:500}\n.angriff{display:grid;grid-template-columns:1fr auto;gap:10px;align-items:center}\n.angriff button{background:var(--pin);color:var(--tinte);border-color:var(--pin);font-weight:600}\n.angriff button:hover{background:#ff9378!important}\n.knopf{display:flex;gap:8px}.knopf button{flex:1;padding:6px 8px;line-height:1.15}.knopf .haupt{background:var(--ink);color:var(--tinte);border-color:var(--ink);font-weight:600}\n.knopf .haupt:hover:not(:disabled){background:#fff6e2}\n.wahl2{display:grid;gap:8px}.wahl2 button{text-align:left;line-height:1.3;padding:9px 12px}.wahl2 button b{font-family:Oswald,sans-serif;font-weight:600;font-size:18px;display:block}\n.wahl2 button[aria-pressed=true]{background:var(--fl2);border:2px solid var(--ink)}\n.stufen{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.stufen button{padding:4px}.stufen button[aria-pressed=true]{background:var(--ink);color:var(--tinte);border-color:var(--ink);font-weight:600}\nol{margin:0;padding-left:22px;display:grid;gap:7px;font-size:16px}\n.vergleich{width:100%;border-collapse:collapse;font-size:15px;line-height:1.3}\n.vergleich th,.vergleich td{padding:7px 8px 7px 0;border-top:1px solid var(--line);text-align:left;vertical-align:top}\n.vergleich thead th{border:0;font-family:Oswald,sans-serif;font-weight:500;font-size:16px}\n.vergleich tbody th{font-weight:400;color:var(--mute)}\n@media(max-width:859px){[data-bild=general][data-teil=ende] #karte{flex:0 0 26%}[data-bild=general][data-teil=ende] #feld{max-height:none;flex:1}}\n@media(max-width:859px){[data-bild=general][data-teil=start] #feld{max-height:82%}[data-bild=general] #feld>.gross{position:sticky;bottom:0;box-shadow:0 18px 0 8px var(--fl)}[data-bild=general][data-teil=ende] #feld>.gross{position:static;box-shadow:none}}\n.schlacht{display:grid;gap:1px;text-align:left;line-height:1.35;padding:10px 14px;height:auto;min-height:max-content;flex-shrink:0}.schlacht b{font-family:Oswald,sans-serif;font-weight:600;font-size:20px}.schlacht span{font-size:15px}\n[data-bild=general][data-teil=liste] #karte{display:none}[data-bild=general][data-teil=liste] #feld{max-height:none;flex:1}\n.echt{display:block;font-size:15px;color:var(--mute)}.echt[data-w=\"1\"]{color:#e8c56a}\n.stufentext{font-size:16px;line-height:1.35}details{font-size:15px;line-height:1.4}details summary{cursor:pointer;padding:6px 0;min-height:32px}details p{margin:6px 0}details a{color:inherit}\n.nowrap{white-space:nowrap}.heer{align-items:end}\n@media(max-width:859px){.breit{display:none}[data-bild=general][data-teil=start] #karte{display:none}[data-bild=general][data-teil=start] #feld{max-height:none;flex:1}}\n[data-bild=general][data-teil=liste] #feld{display:block}.schlacht{width:100%;margin-top:10px}\n@media(max-width:385px){header button{padding-left:10px;padding-right:10px;font-size:15px}header{gap:6px}}\n\n/* Feldzug */\n#lagekarte{position:absolute;inset:0;width:100%;height:100%;display:none;touch-action:none}\n#lagekarte:focus-visible{outline-offset:-4px}\n[data-bild=kampagne] #lagekarte{display:block}\n[data-bild=kampagne] #globus{display:none}\n[data-bild=kampagne] #zoom{bottom:auto;top:10px;right:10px}\n[data-bild=kampagne] #feld{gap:10px;padding-top:10px}\n.lage{display:grid;gap:8px;align-content:start;font-size:16px;line-height:1.35}.lage h3{font-size:18px;font-weight:500}\n.mitmacher{display:flex;flex-wrap:wrap;gap:8px}.mitmacher button{line-height:1.2;font-size:15px;padding:6px 10px}.mitmacher button[aria-pressed=true]{background:var(--fl2);border:2px solid var(--ink)}\n.warn{color:#ffb199}.lage ul{list-style:none;padding:0}\n@media(max-width:859px){[data-bild=kampagne][data-teil=karte] #feld{max-height:52%}[data-bild=kampagne][data-teil=karte] #feld .knopf{position:sticky;bottom:0;background:var(--fl);padding:6px 0 2px;box-shadow:0 18px 0 8px var(--fl)}\n  [data-bild=kampagne][data-teil=karte] .lage:not(:has(ol)){max-height:none}[data-bild=kampagne]:not([data-teil=karte]) #karte{display:none}[data-bild=kampagne]:not([data-teil=karte]) #feld{max-height:none;flex:1}.knopf button{font-size:15px}}\n.willen p{grid-column:1/-1;color:var(--mute);font-size:14px;margin-bottom:-10px;line-height:1.1}.willen p+div{text-align:left}\n@media(max-width:859px) and (max-height:1150px){[data-bild=start] #karte{display:none}[data-bild=start] #feld{flex:1}}\ntextarea{width:100%;box-sizing:border-box;font:14px/1.35 ui-monospace,monospace;background:var(--bg);color:inherit;border:1px solid currentColor;border-radius:8px;padding:8px;resize:vertical;overflow-wrap:anywhere;word-break:break-all}\n#codefehler{color:#ffb4a8;font-weight:600}#feld h3+.leise{margin:0}\n[data-bild=code] #karte{display:none}[data-bild=code] #feld{flex:1;max-height:none;width:100%;max-width:680px;margin:0 auto}\n[data-teil=code] #karte{display:none}[data-teil=code] #feld{flex:1;max-height:none;width:100%;max-width:680px;margin:0 auto}\n.stufen.kr{grid-template-columns:1fr 1fr}\n#livez:empty{display:none}.livez{margin:0;font-size:14px;color:var(--mute)}.livez:before{content:\"\";display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:7px;background:#ff7a5c}.livez[data-da=\"1\"]:before{background:#7fd18c}\n.ziffern{font:600 clamp(48px,15vw,84px)/1.1 Oswald,sans-serif;letter-spacing:.12em;text-align:center;margin:12px 0;user-select:all}\n.schutz{color:inherit;display:inline-block;padding:8px 0}\n\n:host{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;height:auto}:host([hidden]){display:none}#sprache{display:none}#logo{font:600 22px Oswald,sans-serif;margin-right:auto;align-self:center;height:auto}#stand:empty{display:none}\n</style>\n<header>\n  <button id=\"zurueck\" data-a=\"start\" hidden></button>\n  <b id=\"logo\">WorldWap</b>\n  <p id=\"stand\" aria-live=\"polite\"></p>\n  <button id=\"sprache\" data-a=\"sprache\"></button>\n</header>\n<main id=\"buehne\" data-bild=\"start\">\n  <section id=\"karte\">\n    <canvas id=\"globus\" tabindex=\"0\"></canvas>\n    <canvas id=\"feldherr\" tabindex=\"0\"></canvas>\n    <canvas id=\"lagekarte\" tabindex=\"0\"></canvas>\n    <p id=\"jahrgross\" aria-hidden=\"true\"></p>\n    <div id=\"zoom\"><button data-a=\"rein\">+</button><button data-a=\"raus\">−</button></div>\n  </section>\n  <section id=\"feld\"></section>\n</main>\n";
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

/* Was im Spiel angeboten wird. Schreibt sp.py (rein ID, raus ID). */
const SCHLACHTEN=["leuthen", "austerlitz", "borodino", "leipzig", "waterloo", "gettysburg", "koeniggraetz", "sedan", "tannenberg", "alamein", "kursk"];
const KAMPAGNEN=[{"id":"66","name":["Der Krieg von 1866","The war of 1866"],"titel":["Feldzug 1866","Campaign 1866"],"zeit":["Juni und Juli 1866","June and July 1866"],"beginn":"1866-06-15"},{"id":"70","name":["Der Krieg von 1870/71","The war of 1870/71"],"titel":["Feldzug 1870/71","Campaign 1870/71"],"zeit":["August 1870 bis Februar 1871","August 1870 to February 1871"],"beginn":"1870-08-01"}];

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
    const L=D.leicht&&stufe===3?{seite:D.leicht.seite,plus:D.fair||0}:D.leicht&&stufe===0&&spieler===D.leicht.seite?D.leicht:null; // 3 = zu zweit, ausgeglichen
    this.plus=!!L;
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
  // Spielstand als kleines Objekt (fuer Codes an den Mitspieler) und zurueck. Wirft einen Fehler, wenn etwas nicht passt
  stand(ab=0){const z=v=>Math.round(v*100)/100;return{r:this.r,st:this.stufe,g:this.gehalten,w:this.sieger,gr:this.grund||"",v:this.verlust.map(Math.round),o:this.o.map(o=>[o.seite,o.wechsel]),l:this.log.slice(ab),e:this.e.map(u=>[z(u.x),z(u.y),Math.round(u.m),z(u.moral),z(u.blick||0),(u.da?1:0)+(u.weg?2:0)+(u.flucht?4:0)+(u.getroffen?8:0)+(u.zog?16:0)+(u.schoss?32:0)])}}
  static laden(D,q){const nein=()=>{throw new Error("Code")},zahl=(v,a,b)=>typeof v==="number"&&v>=a&&v<=b?v:nein(),B=v=>v===0||v===1?v:nein();if(q.st!==1&&q.st!==3)nein();const S=new Schlacht(D,-1,q.st);
    S.r=zahl(q.r,1,D.runden);if(S.r%1)nein();S.gehalten=zahl(q.g,0,99);S.sieger=q.w===null?null:B(q.w);if(S.sieger!==null&&!["ziel","zeit","bruch"].includes(q.gr))nein();S.grund=q.gr;S.verlust=[0,1].map(i=>zahl(q.v[i],0,1e7));if(q.e.length!==S.e.length||q.o.length!==S.o.length)nein();
    S.o.forEach((o,i)=>{o.seite=B(q.o[i][0]);o.wechsel=q.o[i][1]===null?null:zahl(q.o[i][1],1,D.runden)});
    S.e.forEach((u,i)=>{const[a,b,m,mo,bl,f]=q.e[i];u.x=zahl(a,0,D.karte.b);u.y=zahl(b,0,D.karte.h);u.m=zahl(m,0,u.m0);u.moral=zahl(mo,-1e3,100);u.blick=zahl(bl,-99,99);zahl(f,0,63);u.da=!!(f&1);u.weg=!!(f&2);u.flucht=!!(f&4);u.getroffen=!!(f&8);u.zog=!!(f&16);u.schoss=!!(f&32);u.ax=undefined});
    S.log=q.l.slice(0,200).map(m=>m[0]==="ort"?["ort",S.o.some(o=>o.id===m[1])?m[1]:nein(),B(m[2]),zahl(m[3],1,D.runden)]:["da","weg","flucht"].includes(m[0])&&S.e[m[1]]?[m[0],m[1],zahl(m[2],1,D.runden)]:nein());return S}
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


/* Anzeige und Bedienung von "Sei der General". Regeln: schlacht.js. Schlachten: schlachten/ID.json (aus kriege/ID.txt, siehe ANLEITUNG.md), Reihenfolge in liste.js. */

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
    deine:["Deine Schlacht","Your battle"],echt:["Die echte Schlacht","The real battle"],sieger:["Sieger","Winner"],zeit:["Ende","End"],verl:["Verluste","Losses"],blieb:["blieb bei","stayed with"],nach:["um","at"],feldzug:["Zurück zum Feldzug","Back to the campaign"],nochmal:["Nochmal spielen","Play again"],andere:["Andere Schlacht","Another battle"],rund:["rund","about"],
    liste:["Welche Schlacht?","Which battle?"],gewann:["In echt gewann","Real winner"],war:[["hat in echt verloren","hat in echt gewonnen"],["lost the real battle","won the real battle"]],
    plusL:[(n,p)=>`Auf Leicht: ${p} % mehr Soldaten, wenn du ${n} führst`,(n,p)=>`On Easy: ${p}% more men if you lead ${n}`],
    st0:[p=>`Deine Seite bekommt ${p} % mehr Soldaten als in echt. Der Computer macht viele Fehler.`,p=>`Your side gets ${p}% more men than in reality. The computer makes many mistakes.`],
    st0w:["Alle Truppen sind wie in echt, denn deine Seite hat in echt gewonnen. Der Computer macht viele Fehler.","All troops are as in reality, because your side won the real battle. The computer makes many mistakes."],
    st1:["Alle Truppen und Verstärkungen sind wie in echt. Der Computer macht öfter Fehler.","All troops and reinforcements are as in reality. The computer makes some mistakes."],
    st2:["Alle Truppen und Verstärkungen sind wie in echt. Der Computer spielt so gut er kann.","All troops and reinforcements are as in reality. The computer plays as well as it can."],st2v:["Mit dieser Seite ist ein Sieg hier sehr schwer.","Winning with this side is very hard here."],
    daten:["Truppenzahlen, Annahmen und Quellen","Troop numbers, assumptions and sources"],immer:["Auf allen Stufen gleich","The same on every level"],bricht:[(n,k)=>`${n}: Das Heer bricht zusammen, wenn weniger als ${k} % übrig sind.`,(n,k)=>`${n}: the army collapses when less than ${k}% is left.`],
    gegen:["Gegen wen?","Who against?"],art:[["Computer","Zu zweit, ein Gerät","Zu zweit, per Nachricht","Live, zwei Geräte"],["Computer","Two players, one device","Two players, by message","Live, two devices"]],
    artT:[["","Ihr spielt abwechselnd an diesem Gerät.","Jeder spielt an seinem Gerät. Nach deinem Zug bekommst du einen Code und schickst ihn deinem Mitspieler, zum Beispiel per Messenger."],["","You take turns on this device.","Each player uses their own device. After your move you get a code and send it to the other player, for example by messenger."]],
    liveT:["Du erstellst das Spiel und bekommst fünf Ziffern. Dein Mitspieler tippt sie einmal ein, danach seht ihr beide dieselbe Karte und jeden Zug sofort.","You create the game and get five digits. The other player types them in once. After that you both see the same map and every move at once."],liveLos:["Live-Spiel erstellen","Create live game"],zieht:[n=>`Dein Mitspieler zieht gerade (${n}). Du siehst jeden Zug sofort.`,n=>`The other player is moving (${n}). You see every move at once.`],duDran:["Du bist dran.","Your move."],
    kraft:["Stärke","Strength"],kr:[["Wie in echt","Ausgeglichen"],["As in reality","Balanced"]],kr0:["Alle Truppen sind wie in echt. Eine Seite kann es deutlich schwerer haben.","All troops are as in reality. One side may have a much harder time."],kr1:[(n,p)=>p?`${n[0].toUpperCase()+n.slice(1)}: ${p} % mehr Soldaten als in echt, damit beide etwa gleiche Chancen haben.`:"Bei dieser Schlacht sind die Chancen schon mit den echten Truppen etwa gleich.",(n,p)=>p?`${n[0].toUpperCase()+n.slice(1)}: ${p}% more men than in reality, so that both sides have roughly equal chances.`:"In this battle the chances are roughly equal even with the real troops."],
    dran:[n=>`Jetzt ziehst du: ${n}`,n=>`Your move: ${n}`],gib:["Gib das Gerät weiter. Das ist seit deinem letzten Zug passiert:","Pass the device on. This happened since your last move:"],gib0:["Gib das Gerät weiter.","Pass the device on."],bereit:["Ich bin bereit","I am ready"],siegerist:["Sieger","Winner"],eure:["Eure Schlacht","Your battle"],
    neutral:{ziel:["Das Ziel ist erobert.","The objective was captured."],zeit:["Das Ziel wurde bis zum Schluss gehalten.","The objective was held to the end."],bruch:["Das gegnerische Heer ist zusammengebrochen.","The enemy army has collapsed."]},
    schild:["geschätzt","estimated"],panzer:["Panzer","tanks"],gehalten:[(a,b)=>`Das Ziel ist seit ${a} von ${b} Runden in der Hand des Angreifers.`,(a,b)=>`The attacker has held the objective for ${a} of ${b} rounds.`],
    karte:["Schlachtfeld. Mit den Knöpfen darunter wählst du Einheiten auch ohne Tippen aus.","Battlefield. The buttons below also let you select units."]};
  const t=k=>l(X[k]);
  let ALLE=null,extern=null,D=null,S=null,teil="liste",ich=0,stufe=1,wahl=null,gegner=null,altZug=null,hinweis="",meld=[],W=0,H=0,dpr=1,k=1,vx=0,vy=0,grund=null,fx=[],raf=0,hilfe=false,zwei=0,fair=1,wechsel=false,code="",lsende=null;
  const platz=()=>D.id+"/"+zwei;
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
      const[a,b]=px({x:u.ax,y:u.ay}),w=gr,h=gr*.72,meins=S&&u.s===ich,fertig=S&&meins&&dran()&&!S?.zieht&&S.sieger===null&&(u.schoss||(u.zog&&!angriffe(u).length));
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
  function tippe(p){if(teil!=="kampf"||wechsel||S?.zieht||S.sieger!==null)return;const meiner=dran();const r=Math.max(3.2,18/sk());let b=null,d=r;for(const u of S.lebt()){const a=Math.hypot(u.x-p.x,u.y-p.y);if(a<d){d=a;b=u}}
    if(!meiner){hinweis=b?info(b):"";return zeig()}if(b&&b.s===ich)return waehle(b===wahl?null:b);
    if(b){if(!wahl){gegner=null;hinweis=info(b);return zeig()}if(b===gegner)return kampf();if(wahl.flucht||wahl.schoss){hinweis=info(b);gegner=null;return zeig()}gegner=S.angriffsplatz(wahl,b)?b:null;hinweis=gegner?"":t("weit")+" "+info(b);return zeig()}
    if(!wahl)return;gegner=null;if(S.kannZiehen(wahl)){if(Math.hypot(p.x-wahl.x,p.y-wahl.y)>S.weite(wahl)+2.5){waehle(null);return}const nr=t("weit");const v={u:wahl,x:wahl.x,y:wahl.y,blick:wahl.blick};if(S.ziehe(wahl,p)){altZug=v;hinweis="";melde()}else hinweis=nr}else wahl=null;zeig()}
  const zust=u=>`${A.zahl(Math.round(u.m/50)*50)} ${t("mann")}${u.pz?`, ${Math.round(u.pz*u.m/(D.einheiten[u.i].m))} ${t("panzer")}`:""}${u.sch?` (${t("schild")})`:""}, ${t("moral")} ${Math.round(u.moral)} %`,info=u=>`${l(u.n)}: ${zust(u)}`;
  function schuss(u,g,uv,gv,K){fx.push({t:performance.now(),von:{x:uv.x,y:uv.y},nach:{x:gv.x,y:gv.y},a:K.a,b:K.b});for(const q of[u,g])if(q.weg&&q.blass===undefined)q.blass=1}
  function kampf(){const u=wahl,g=gegner;if(!u||!g)return;const p=S.angriffsplatz(u,g);if(!p)return;if(Math.hypot(p.x-u.x,p.y-u.y)>.3)S.ziehe(u,p);altZug=null;gegner=null;let fl=null;
    if(S.kannAngreifen(u,g)){const uv={x:u.x,y:u.y},gv={x:g.x,y:g.y},K=S.greifan(u,g);schuss(u,g,uv,gv,K);fl=[u.i,g.i,K.a,K.b];hinweis=K.wegG?`${l(g.n)} ${t("weg")}.`:K.fluchtG?`${l(g.n)} ${t("flieht")}.`:""}
    if(u.weg)wahl=null;melde(fl);zeig()}
  // Live: wer dran ist, schickt nach jedem Zug den ganzen Stand. f = letzter Angriff fuer die Anzeige beim anderen
  const dran=()=>S.zwei!==3||S.dran===ich,melde=f=>{if(S.zwei===3)(lsende||A.live.sende)({a:"s",i:D.id,an:S.dran,z:S.stand(),...(f?{f}:{}),...(S.sieger!==null?{aus:1}:{})})};
  const von=i=>l(D.seiten[i].dativ||D.seiten[i].name);
  function meldungen(ab){const M=S.log.slice(ab).filter(m=>m[0]!=="flucht"||S.e[m[1]].s!==ich||1).map(m=>m[0]==="ort"?`${l(S.o.find(o=>o.id===m[1]).n)}: ${A.lang()?`${t("erobert")} ${von(m[2])}`:`von ${von(m[2])} ${t("erobert")}`}`:`${l(S.e[m[1]].k)} ${t({da:"kommt",weg:"weg",flucht:"flieht"}[m[0]])}`);return[...new Set(M)]}
  // Was der Spieler am Anfang seines Zuges liest; n = ab welcher Meldung
  function lage(T,n){const L=meldungen(n);const q=D.rueckzug;if(q&&q.seite===ich&&T.o.find(o=>o.id===q.ort).seite!==ich)L.push(l(T.o.find(o=>o.id===q.ort).n)+" "+t("rueck"));if(T.gehalten&&D.halten>1)L.unshift(t("gehalten")(T.gehalten,D.halten));if(T.r===2&&D.matsch>=2)L.push(t("matsch"));return L}
  // Zu zweit: Zug beenden und an die andere Seite geben
  async function uebergabe(){const T=S;if(T.zwei===3){wahl=gegner=altZug=null;hinweis="";T.zugEndet(ich);if(T.sieger===null&&ich===1)T.rundeEndet();T.log=T.log.slice(T.ab);meld=[];if(T.sieger===null){T.dran=1-ich;T.zugBeginnt(T.dran)}melde();return T.sieger===null?zeig():schluss()}wahl=gegner=altZug=null;hinweis="";T.seit[ich]=T.log.length;T.zugEndet(ich);if(T.sieger===null&&ich===1)T.rundeEndet();
    if(T.zwei===2)return sende(T,1-ich);if(T.sieger!==null)return schluss();ich=1-ich;T.zugBeginnt(ich);meld=lage(T,T.seit[ich]);wechsel=true;zeig()}
  async function sende(T,an){teil="code";code="";zeig();const c=await A.packe({a:"s",i:D.id,an,z:T.stand(T.seit[an])});if(S!==T)return;code=c;if(A.da())zeig()}
  async function beende(){if(S.zieht||S.sieger!==null||wechsel||!dran())return;if(S.zwei)return uebergabe();const T=S;T.zieht=true;T.eile=false;wahl=gegner=altZug=null;hinweis="";const n=S.log.length;zeig();
    const computer=async()=>{T.zugBeginnt(1-T.ich);for(const z of T.computer(1-T.ich)){if(z.k){S===T&&schuss(z.u,z.g,z.uv,z.gv,z.k);male();await pause(T,620)}else{male();await pause(T,330)}}T.zugEndet(1-T.ich)};
    T.zugEndet(T.ich);if(T.sieger===null&&T.ich===0)await computer();if(T.sieger===null)T.rundeEndet();if(T.sieger===null&&T.ich===1)await computer();
    T.zieht=false;if(T.sieger===null)T.zugBeginnt(T.ich);if(S!==T)return;if(T.sieger===null){meld=lage(T,n)}
    if(T.sieger!==null)schluss();else if(A.da())zeig()}
  function schluss(){teil="ende";const w=S.sieger===ich;if(w&&!extern&&!S.zwei){const M=A.lies("ww_spiele_general",{}),m=M[D.id]||[-1,-1];m[ich]=Math.max(m[ich],stufe);M[D.id]=m;A.merke("ww_spiele_general",M)}k=1;vx=vy=0;if(A.da())zeig()}

  // ---- Ansichten
  function zeig(){A.bild("general");B.dataset.teil=teil;c.setAttribute("aria-label",t("karte"));if(teil==="liste")return listenbild();if(!D)return;if(teil==="start")startbild();else if(teil==="ende")endbild();else if(teil==="code")A.feld(A.codebild(code,S.sieger!==null?`${t("siegerist")}: ${l(D.seiten[S.sieger].name)}. ${l(X.neutral[S.grund])}`:""));else kampfbild();male()}
  const knopf=(v,s,cl="",mehr="")=>`<button data-a="gen" data-v="${v}" class="${cl}" ${mehr}>${s}</button>`;
  const verloren=()=>1-D.echt.sieger;
  function listenbild(){if(!ALLE)return;const M=A.lies("ww_spiele_general",{});A.kopf();
    A.feld(`<h1>${t("liste")}</h1>${ALLE.map((d,i)=>{const m=M[d.id]||[-1,-1],v=d.seiten[d.leicht.seite];return`<button class="schlacht" data-a="gen" data-v="schlacht" data-i="${i}"><b>${l(d.name)}</b><span>${l(d.datum)}</span><span>${t("gewann")}: ${l(d.seiten[d.echt.sieger].name)}</span><span class="leise">${t("plusL")(l(d.leicht.name||v.name),d.leicht.plus)}</span>${m.some(x=>x>=0)?`<span class="leise">${t("gewonnen")}: ${d.seiten.map((s,j)=>m[j]>=0?`${l(s.name)} (${t("st")[m[j]]})`:"").filter(Boolean).join(", ")}</span>`:""}</button>`}).join("")}`)}
  function nimm(i){extern=null;D=ALLE[i];S=STAND[platz()]||null;ich=S&&S.sieger===null&&!S.zwei?S.ich:0;wechsel=false;wahl=gegner=altZug=null;fx=[];meld=[];hinweis="";k=1;vx=vy=0;grund=BODEN[D.id]??=boden();teil="start";zeig();groesse()}
  function startbild(){const M=A.lies("ww_spiele_general",{})[D.id]||[-1,-1],v=ich===verloren(),kb=i=>Math.round((Array.isArray(D.kollaps)?D.kollaps[i]:D.kollaps)*100);
    A.feld(`<div><h2 class="frage">${l(D.name)}</h2><p class="leise">${l(D.datum)}</p></div><p class="text">${l(D.lage)}</p>${S&&S.sieger===null?knopf("weiter",t("weiter"),"gross"):""}<h3>${t("gegen")}</h3><div class="stufen ${A.live.kann()?"kr":""}">${(A.live.kann()?[0,1,3,2]:[0,1,2]).map(i=>`<button data-a="gen" data-v="art" data-i="${i}" aria-pressed="${zwei===i}">${t("art")[i]}</button>`).join("")}</div>${zwei?`<p class="stufentext">${zwei===3?t("liveT"):t("artT")[zwei]}</p>`:""}${zwei===2?A.codeknopf():""}<h3 ${zwei===1?"hidden":""}>${t("seite")}</h3><div class="wahl2" ${zwei===1?"hidden":""}>${D.seiten.map((s,i)=>`<button data-a="gen" data-v="seite" data-i="${i}" aria-pressed="${ich===i}"><b>${l(s.name)}, ${l(s.general)}</b><span class="echt" data-w="${+(D.echt.sieger===i)}">${t("war")[+(D.echt.sieger===i)]}</span>${l(s.auftrag)}${M[i]>=0?` <span class="leise">${t("gewonnen")}: ${t("st")[M[i]]}</span>`:""}</button>`).join("")}</div>${zwei?`<h3>${t("kraft")}</h3><div class="stufen kr">${t("kr").map((s,i)=>`<button data-a="gen" data-v="fair" data-i="${i}" aria-pressed="${fair===i}">${s}</button>`).join("")}</div><p class="stufentext" aria-live="polite">${fair?t("kr1")(l(D.leicht.name||D.seiten[D.leicht.seite].name),D.fair||0):t("kr0")}</p>`:`<h3>${t("stufe")}</h3><div class="stufen">${t("st").map((s,i)=>`<button data-a="gen" data-v="stufe" data-i="${i}" aria-pressed="${stufe===i}">${s}</button>`).join("")}</div><p class="stufentext" aria-live="polite">${stufe===0?(v?t("st0")(D.leicht.plus):t("st0w")):stufe===1?t("st1"):t("st2")+(v?" "+t("st2v"):"")}</p>`}<details><summary>${t("daten")}</summary><p>${l(D.schaetzung)}</p><p><b>${t("immer")}:</b> ${(D.guete||[]).map(g=>l(g.grund)).join(" ")} ${D.seiten.map((s,i)=>t("bricht")(l(s.name),kb(i))).join(" ")}</p><p>${D.quellen.map(q=>`<a href="${q[1]}" target="_blank" rel="noopener">${q[0]}</a>`).join("<br>")}</p></details>${knopf("los",t(zwei===3?"liveLos":"los"),"gross")}`)}
  function kampfbild(){if(hilfe)return A.feld(`<h2 class="frage">${t("anl")}</h2><p><b>${l(D.seiten[ich].auftrag)}</b></p><ol>${t("regeln").map(r=>`<li>${r}</li>`).join("")}</ol>${knopf("hilfezu",t("ok"),"gross")}`);
    if(wechsel)return A.feld(`<h2 class="frage">${t("dran")(l(D.seiten[ich].name))}</h2><p>${t(meld.length?"gib":"gib0")}</p>${meld.length?`<ul class="text">${meld.slice(0,8).map(m=>`<li>${m}</li>`).join("")}</ul>`:""}<p><b>${l(D.seiten[ich].auftrag)}</b></p>${knopf("bereit",t("bereit"),"gross")}`);
    const f=s=>Math.max(0,Math.min(1,(S.halt(s)-S.bruchpunkt(s))/(1-S.bruchpunkt(s)))),heer=`<div class="heer">${D.seiten.map((s,i)=>`<div>${l(s.name)}: ${A.zahl(Math.round(S.lebt(i).reduce((a,u)=>a+u.m,0)/100)*100)}<div class="balken"><i style="width:${f(i)*100}%;background:${hell(i)}"></i></div></div>`).join("")}</div>`;
    let I;if(!dran())I=`<p><b>${t("zieht")(l(D.seiten[1-ich].name))}</b></p>${hinweis||meld.length?`<p>${hinweis||meld.slice(-4).join(". ")+"."}</p>`:""}`;else if(S?.zieht)I=`<p>${t("gegner")}</p>`;
    else if(wahl&&gegner){const p=S.angriffsplatz(wahl,gegner),R=S.rechne(wahl,gegner,p),z=n=>A.zahl(Math.round(n/50)*50);I=`<h3>${l(wahl.k)} → ${l(gegner.n)}</h3><div class="angriff"><p>${t("erV")} <b>${z(R.a)}</b>, ${R.b<25?t("ohneV"):`${t("deinV")} <b>${z(R.b)}</b>`}.<br><span class="leise">${t("richt")[R.s]}${R.schutz?", "+t("schutz"):""}</span></p>${knopf("angriff",t("greif"))}</div>`}
    else if(wahl)I=`<h3>${l(wahl.n)}</h3><p class="leise">${zust(wahl)}</p><p>${hinweis||t(wahl.flucht?"flucht":S.kannZiehen(wahl)?"zieh":!wahl.schoss&&angriffe(wahl).length?"angr":"fertig")}</p>`;
    else if(hinweis)I=`<p>${hinweis}</p>`;else I=`${meld.length?`<p>${S.zwei===3?`<b>${t("duDran")}</b> `:""}${meld.slice(0,5).join(". ").replace(/\.\./g,".")}${/\.$/.test(meld[Math.min(4,meld.length-1)])?"":"."}</p>`:`<p><b>${S.zwei===1?l(D.seiten[ich].name)+": ":S.zwei===3?t("duDran")+" ":""}${l(D.seiten[ich].kurz)}.</b></p>`}<p class="leise">${t(offen().length?"tipp":"alle")}</p>`;
    A.feld(`${heer}<div class="einheit" aria-live="polite">${I}</div><div class="knopf">${!dran()?"":S?.zieht?knopf("schnell",t("schnell")):`${altZug&&altZug.u===wahl&&!wahl.schoss?knopf("undo",t("zurueck")):knopf("naechste",t("naechste"),"",offen().length?"":"disabled")}${knopf("ende",t("ende"),"haupt")}`}</div>`)}
  const offen=()=>S.lebt(ich).filter(u=>!u.flucht&&!u.schoss&&(!u.zog||angriffe(u).length));
  function endbild(){const kopf=S.zwei===1?`<div><h1>${t("siegerist")}: ${l(D.seiten[S.sieger].name)}</h1><p>${l(X.neutral[S.grund])}</p></div>`:`<div><h1>${t(S.sieger===ich?"sieg":"nied")}</h1><p>${X.grund[S.grund][A.lang()][S.sieger===ich?0:1]}</p></div>`;if(extern){return A.feld(`${kopf}${knopf("feldzug",t("feldzug"),"gross")}`)}const e=D.echt,name=i=>l(D.seiten[i].name),ende=zeit(S.r+(S.grund==="bruch"?0:1)),ort=o=>o.wechsel===null?`${t("blieb")} ${von(o.seite)}`:A.lang()?`captured by ${von(o.seite)}, ${zeit(o.wechsel)}`:`von ${von(o.seite)} erobert, ${zeit(o.wechsel)}`,rd=n=>`${t("rund")} ${A.zahl(Math.round(n/500)*500)}`;
    const Z=[[t("sieger"),name(S.sieger),name(e.sieger)],[t("zeit"),ende,l(e.zeit)],...[0,1].map(i=>[`${t("verl")} ${name(i)}`,rd(S.verlust[i]),Array.isArray(e.verluste[i])?l(e.verluste[i]):rd(e.verluste[i])]),...Object.entries(e.orte).map(([id,s])=>{const o=S.o.find(o=>o.id===id);return[l(o.n),ort(o),l(s)]})];
    A.feld(`${kopf}<table class="vergleich"><thead><tr><th></th><th>${t(S.zwei===1?"eure":"deine")}</th><th>${t("echt")}</th></tr></thead><tbody>${Z.map(z=>`<tr><th scope="row">${z[0]}</th><td>${z[1]}</td><td>${z[2]}</td></tr>`).join("")}</tbody></table><p class="text">${l(e.text)}</p>${knopf("neu",t("nochmal"),"gross")}${knopf("liste",t("andere"))}`)}

  const TU={feldzug(){const q=extern;extern=lsende=null;q(S)},seite(d){ich=+d.i;zeig()},stufe(d){stufe=+d.i;zeig()},art(d){zwei=+d.i;S=STAND[platz()]||null;zeig()},fair(d){fair=+d.i;zeig()},bereit(){wechsel=false;zeig()},neu(){if(S?.zwei===3){A.live.verlasse();zwei=3;extern=lsende=null}else zwei=S?.zwei||0;S=STAND[platz()]=null;teil="start";zeig()},weiter(){teil=S.code?"code":"kampf";if(S.zwei)ich=S.dran;else{ich=S.ich;stufe=S.stufe}zeig()},
    los(){if(S)S.eile=true;S=STAND[platz()]=new Schlacht(D,zwei?-1:ich,zwei?(!extern&&fair?3:1):stufe);S.zwei=zwei;S.seit=[0,0];wechsel=false;if(zwei===1)ich=0;teil="kampf";wahl=gegner=altZug=null;fx=[];meld=[];hinweis="";hilfe=!A.lies("ww_spiele_generalhilfe",0);k=1;vx=vy=0;
      if(zwei===3){S.dran=0;S.ab=0;S.zugBeginnt(0);hilfe=false;lsende=null;const T=S;S=STAND[platz()]=null;teil="start";return A.live.erstelle({a:"s",i:D.id,an:0,z:T.stand()},ich)}
      if(zwei===2&&ich===1)return sende(S,0); // die andere Seite beginnt
      if(ich===1){// der Angreifer (Computer) beginnt
        const T=S;T.zieht=true;zeig();(async()=>{T.zugBeginnt(0);while(hilfe&&S===T)await warte(150);for(const z of T.computer(0)){if(S===T&&z.k)schuss(z.u,z.g,z.uv,z.gv,z.k);male();await pause(T,z.k?620:330)}T.zugEndet(0);T.zugBeginnt(1);T.zieht=false;if(S!==T)return;meld=meldungen(0);if(A.da())zeig()})()}
      else{S.zugBeginnt(0);if(D.matsch)meld=[t("matsch")];zeig()}},
    hilfe(){hilfe=true;zeig()},hilfezu(){hilfe=false;A.merke("ww_spiele_generalhilfe",1);zeig()},angriff:kampf,ende:beende,schnell(){if(S)S.eile=true},liste(){teil="liste";zeig()},schlacht(d){nimm(d.i)},
    undo(){if(altZug){Object.assign(altZug.u,{x:altZug.x,y:altZug.y,blick:altZug.blick,zog:false});altZug=null;gegner=null;melde();zeig()}},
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
    zurueck(){hilfe=false;if(S?.zwei===3){if(extern&&teil==="ende"){TU.feldzug();return true}A.live.verlasse();S=null;teil="start";zwei=0;extern=lsende=null;return false}if(S?.zwei)S.dran=ich;if(extern){if(teil==="ende")TU.feldzug();else{S.eile=true;extern(null)}return true}if(teil==="kampf"||teil==="code"){S.eile=true;S.code=teil==="code";teil="start";wahl=gegner=null;zeig();return true}if(teil!=="liste"){teil="liste";zeig();return true}return false},
    // Schlacht aus dem Feldzug: cb(Schlacht) am Ende, cb(null) wenn man zwischendurch zur Karte geht
    feldzug(d,i,st,cb,z2=0){D=d;extern=cb;ich=i;stufe=st;zwei=z2;S=null;grund=boden();TU.los();groesse()},fort(){teil=S.sieger===null?"kampf":"ende";zeig()},
    // Code vom Mitspieler: q = {i, an, z}
    async laden(q){await this.auf();const d=ALLE?.find(d=>d.id===q.i);if(!d||q.an!==0&&q.an!==1)throw new Error("Code");const T=Schlacht.laden(d,q.z);zwei=2;nimm(ALLE.indexOf(d));S=STAND[platz()]=T;T.zwei=2;T.seit=[0,0];ich=q.an;hilfe=false;if(T.sieger!==null)return schluss();T.seit[ich]=0;meld=lage(T,0);T.log=[];T.zugBeginnt(ich);if(D.matsch&&T.r===1)meld=[t("matsch")];teil="kampf";zeig()},
    // Live: Stand q vom Mitspieler (oder der eigene nach dem Neuladen), i = meine Seite. ext = Schlacht aus einem Feldzug {d,cb,sende}
    async live(q,i,ext){if(!ext&&!ALLE)await this.auf();const d=ext?ext.d:ALLE?.find(d=>d.id===q.i);if(!d||q.an!==0&&q.an!==1)throw new Error("Code");const T=Schlacht.laden(d,q.z),vor=S?.zwei===3&&D===d?S:null;
      if(vor)T.e.forEach((u,j)=>{const a=vor.e[j];u.ax=a.ax;u.ay=a.ay;if(a.da&&!a.weg&&u.weg||a.blass!==undefined)u.blass=a.blass??1});else{D=d;grund=ext?boden():BODEN[D.id]??=boden();fx=[];k=1;vx=vy=0;hilfe=false}
      extern=ext?ext.cb:null;lsende=ext?ext.sende:null;S=T;zwei=T.zwei=3;ich=i;T.dran=q.an;T.ab=T.log.length;T.seit=[0,0];wahl=gegner=altZug=null;wechsel=false;hinweis="";meld=q.an===ich?lage(T,0):meldungen(0);if(D.matsch&&T.r===1&&!meld.length)meld=[t("matsch")];
      if(Array.isArray(q.f)&&vor){const[a,b,m,n]=q.f,u=T.e[a],g=T.e[b];if(u&&g&&[m,n].every(v=>typeof v==="number"&&v>=0&&v<1e6))schuss(u,g,{x:u.x,y:u.y},{x:vor.e[b].x,y:vor.e[b].y},{a:m,b:n})}
      if(T.sieger!==null)schluss();else{teil="kampf";zeig()}if(!vor)groesse()},
    async auf(){extern=lsende=null;zwei=0;if(S?.zwei===3)S=null;teil="liste";A.bild("general");B.dataset.teil=teil;if(ALLE)return zeig();A.feld(`<p>${t("laden")}</p>`);try{ALLE=await Promise.all(SCHLACHTEN.map(n=>A.hole("schlachten/"+n+".json")));document.fonts?.load("600 13px 'Source Sans 3'").then(male,()=>{})}catch(e){if(A.da())A.feld(`<p>${t("fehler")}</p><button class="gross" data-a="spiel" data-s="general">${t("erneut")}</button>`);return}if(A.da())zeig()},
    // nur fuer die Pruefung
    _:()=>({S,D,px,wahl,zwei,wechsel,code,ich,zieht:!!S?.zieht,teil,rect:c.getBoundingClientRect()})}
}

/* Regeln und Computergegner fuer den Feldzug (Kampagnenspiel). Ohne Anzeige, laeuft auch in node (pruefkampagne.js).
   Der Krieg selbst steht nur in den Daten (kriege/ID.txt -> kampagnen/ID.json), hier steht nichts ueber einen bestimmten Krieg. Anleitung: ANLEITUNG.md.
   Zwei Seiten 0 und 1, jede kann aus mehreren Laendern bestehen; Orte mit s = 2 sind neutral und gesperrt. m = Tausend Mann.
   this.z ist der ganze Spielstand und laesst sich als JSON speichern. */

const FSTUFEN=[{fehler:1.3,faul:.38,mut:.1},{fehler:.8,faul:.2,mut:.05},{fehler:0,faul:0,mut:0}];
// Vorgaben, die ein Krieg unter "regeln" aendern kann. ki: mut = noetige Siegchance, vorsicht, ziel = Drang zum Hauptziel, reif = Uebermacht vor dem Einschliessen
const REGELN={ziel:[null,null],schritt:3,mittel:[3,3],mittelstart:[3,3],mittelmax:12,stapel:240,muede:[null,null],kern:4,patzer:1,guete:[1,1],armeen:16,zeiger:null,massnahmen:[{},{}],
  ki:[{art:"angriff"},{art:"abwehr"}]};
const KIART={angriff:{mut:.6,vorsicht:6,ziel:5,reif:1.08,sparen:3},abwehr:{mut:.62,vorsicht:9,ziel:4,reif:1.08,sparen:6}};
const PREIS={ersatz:2,heer:5,geschuetz:3,ruhe:2,etappe:2,vorrat:2,gesandt:2,partisan:2};
class Feldzug{
  constructor(D,ich,stufe,stand,seed){this.D=D;const K=this.K={...REGELN,...D.regeln};this.ki=K.ki.map(k=>({...KIART[k.art],...k}));this.nach={};this.O={};for(const o of D.orte){this.nach[o.id]=[];this.O[o.id]=o}for(const[a,b]of D.wege){this.nach[a].push(b);this.nach[b].push(a)}
    if(stand){const z=this.z=stand;if(!z.er){z.er={};if(z.rep)z.er.republik=z.rep;if(z.wien)z.er.wien=z.wien;z.mplus=[0,z.rep?1:0]}return}
    const plus=stufe===3?1+(D.fair||0)/100:stufe===0&&ich===D.leicht.seite?1+D.leicht.plus/100:1; // 3 = zu zweit, ausgeglichen (ich ist dann die Seite des echten Verlierers)
    this.z={ich,stufe,plus,seed:seed??Math.floor(Math.random()*1e9),r:1,nr:0,arm:[],ort:{},mittel:[...K.mittelstart],mplus:[0,0],will:[100,100],hilfe:K.zeiger?.start??0,er:{},ende:null,log:[],dran:0,aufgebot:[0,0],stat:{verlust:[0,0],gef:[0,0],schl:[0,0],weg:{}}};
    for(const o of D.orte)this.z.ort[o.id]={s:o.s,...(o.f?{b:o.f.b,mauer:100,v:o.f.v}:{})};
    D.armeen.forEach((a,i)=>{if(a.r===1)this.#neu(a,i)})}
  // Spielstand fuer einen Code an den Mitspieler: ohne unnoetige Nachkommastellen und alte Meldungen
  packe(log){return JSON.parse(JSON.stringify({...this.z,log},(k,v)=>typeof v==="number"?Math.round(v*1e3)/1e3:v))}
  // Fremden Spielstand pruefen, bevor er benutzt wird
  static pruefe(D,z){const nein=()=>{throw new Error("Code")},zahl=(v,a,b)=>typeof v==="number"&&v>=a&&v<=b?v:nein(),O=new Set(D.orte.map(o=>o.id)),B=v=>v===0||v===1||nein(),L=new Set(Object.keys(D.laender||{}));
    zahl(z.r,1,D.runden);if(z.r%1||![1,3].includes(z.stufe)||z.ich!==D.leicht.seite)nein();zahl(z.plus,1,4);zahl(z.seed,-2147483648,4294967296);zahl(z.nr,0,999);zahl(z.hilfe,0,100);for(const k of["mittel","mplus","will","aufgebot"]){if(z[k].length!==2)nein();z[k].forEach(v=>zahl(v,-50,100))}
    for(const o of D.orte){const n=z.ort[o.id];if(![0,1,2].includes(n.s))nein();for(const k in n)zahl(n[k],-200,1e3);if(o.f){zahl(n.b,0,1e3);zahl(n.mauer,-200,100);zahl(n.v,-50,1e3)}}if(Object.keys(z.ort).length!==O.size)nein();
    if(z.arm.length>60)nein();for(const a of z.arm){B(a.s);if(!O.has(a.o)||a.l&&!L.has(a.l)||!Array.isArray(a.n)||a.n.length!==2||a.n.some(t=>typeof t!=="string")||typeof a.g!=="string")nein();zahl(a.id,1,999);zahl(a.m,0,2e3);zahl(a.q,.05,4);zahl(a.mo,0,100)}if(new Set(z.arm.map(a=>a.id)).size!==z.arm.length)nein();
    const E=new Set((D.ereignisse||[]).map(e=>e.id));for(const k in z.er)if(!E.has(k)||zahl(z.er[k],1,D.runden)!==z.er[k])nein();if(z.aus&&z.aus.some(l=>!L.has(l)))nein();for(const k of["verlust","gef","schl"])z.stat[k].forEach(v=>zahl(v,0,1e5));
    if(z.ende){B(z.ende.sieger);if(!["ziel","zeit","wille","heer"].includes(z.ende.grund))nein();zahl(z.ende.r,1,D.runden)}
    if(!Array.isArray(z.log))nein();z.log=z.log.slice(-60).filter(b=>["schlacht","sturm","fall","ort","neu","er","mass","marke"].includes(b.t)&&(b.o===undefined||b.o===""||O.has(b.o))&&(b.t!=="mass"||b.x===""||typeof b.x==="number"||O.has(b.x))&&(b.t==="er"||[0,1].includes(b.s))&&(!["schlacht","sturm"].includes(b.t)||Array.isArray(b.v)));return z}
  rnd(){const z=this.z;z.seed=z.seed+0x6D2B79F5|0;const s=z.seed;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
  normal(){return Math.sqrt(-2*Math.log(1-this.rnd()))*Math.cos(6.2832*this.rnd())}
  #neu(a,i,o=a.o){const m=Math.round(a.m*(a.s===this.D.leicht.seite?this.z.plus:1));const u={id:++this.z.nr,s:a.s,o,m,q:a.q*this.K.guete[a.s],mo:100,n:a.n,g:a.g||"",drin:!!this.feinde(o,a.s).length,fertig:false,alt:!a.er&&a.r<=this.K.kern};if(a.l)u.l=a.l;if(a.garde)u.garde=1;this.z.arm.push(u);return u}
  a(id){return this.z.arm.find(a=>a.id===id)}
  an(o,s){return this.z.arm.filter(a=>a.o===o&&(s===undefined||a.s===s))}
  // Gegner, die offen (nicht eingeschlossen) an einem Ort stehen
  feinde(o,s){return this.z.arm.filter(a=>a.o===o&&a.s!==s&&!a.drin)}
  belagert(o){const z=this.z.ort[o];return this.O[o].f&&this.feinde(o,z.s).length>0}
  innen(o){const z=this.z.ort[o];return(z.b||0)+this.z.arm.filter(a=>a.o===o&&a.drin).reduce((s,a)=>s+a.m,0)}
  frei(o,s){return this.z.ort[o].s===s&&!this.feinde(o,s).length}
  kraft(a){return a.m*a.q*(.5+.5*a.mo/100)*(a.not?.8:1)}
  // Ziele einer Armee: Ort -> {art:"zug"|"einnehmen"|"belagern"|"angriff",weg}. Eigenes Gebiet bis 3 Orte weit, Feindesland nur ein Ort
  ziele(a){const Z=new Map();if(a.fertig||a.drin)return Z;const Q=[[a.o,[a.o]]],da=new Set([a.o]);while(Q.length){const[o,w]=Q.shift();for(const n of this.nach[o]){if(da.has(n)||this.z.ort[n].s===2)continue;const L=w.length;if(this.frei(n,a.s)){da.add(n);const g=[...w,n];Z.set(n,{art:"zug",weg:g});if(L<this.K.schritt)Q.push([n,g])}
        else if(L===1){da.add(n);const F=this.feinde(n,a.s).length;Z.set(n,{art:F?"angriff":this.O[n].f&&this.z.ort[n].b>.5?"belagern":"einnehmen",weg:[a.o,n]})}}}
    return Z}
  ziehe(a,o){const Z=this.ziele(a).get(o);if(!Z||Z.art==="angriff")return null;const von=a.o;a.o=o;a.fertig=true;a.fest=0;if(Z.art==="einnehmen")this.#nimm(o,a.s);this.#ordne(von);return Z}
  #nimm(o,s){const z=this.z.ort[o];if(z.s===s)return;const w=this.O[o].w,eig=this.O[o].s;z.s=s;z.stoer=0;if(this.O[o].f){z.b=eig===s?Math.min(5,this.O[o].f.b):3;z.mauer=45;z.v=this.O[o].f.v*.5;z.gesch=0}
    if(o===this.K.ziel[s]){this.z.log.push({t:"ort",o,s});return this.#schluss(s,"ziel")}
    if(eig!==s){this.z.will[1-s]-=w;this.z.will[s]+=w*.25}else{this.z.will[s]+=w*.7;this.z.will[1-s]-=w*.25}
    for(const a of this.z.arm)if(a.o===o&&a.s===s)a.drin=false;this.z.log.push({t:"ort",o,s});this.#grenzen()}
  // Nach jedem Zug: wer noch eingeschlossen ist, wer frei wird
  #ordne(o){if(!this.belagert(o))for(const a of this.an(o))if(a.drin)a.drin=false}
  #grenzen(){for(const s of[0,1])this.z.will[s]=Math.max(0,Math.min(100,this.z.will[s]));this.z.hilfe=Math.max(0,Math.min(100,this.z.hilfe));if(this.z.ende)return;if(this.z.will[1]<=0)this.#schluss(0,"wille");else if(this.z.will[0]<=0)this.#schluss(1,"wille")}
  #schluss(s,g){if(!this.z.ende)this.z.ende={sieger:s,grund:g,r:this.z.r}}

  // ---- Schlacht am Ort o. A = Angreifer (Armeen), Verteidiger sind alle offenen Gegner dort
  kannAngreifen(a,o){return!a.fertig&&(a.drin?a.o===o&&this.belagert(o):this.nach[a.o].includes(o)&&!this.frei(o,a.s))&&this.feinde(o,a.s).length>0}
  moeglich(o,s){return this.z.arm.filter(a=>a.s===s&&this.kannAngreifen(a,o))}
  plan(o,A){const s=A[0].s,V=this.feinde(o,s),z=this.z.ort[o],eigen=z.s!==s,ri=new Set(A.map(a=>a.drin?"*":a.o)).size;
    let schutz=1.12+({h:.13,w:.1,f:.08}[this.O[o].g]||0);if(eigen&&this.O[o].f)schutz+=.07*this.O[o].f.st;schutz+=.05*Math.min(2,Math.min(...V.map(a=>a.fest||0)));
    const F=A.reduce((t,a)=>t+this.kraft(a),0)*(1+.1*Math.min(3,ri-1)),G=V.reduce((t,a)=>t+this.kraft(a),0)*schutz,R=F/Math.max(.1,G);
    return{o,s,A:A.map(a=>a.id),V:V.map(a=>a.id),R,p:Feldzug.phi(Math.log(R)/.2),schutz,ri}}
  static phi(x){const t=1/(1+.2316419*Math.abs(x)),d=.3989423*Math.exp(-x*x/2)*t*(.3193815+t*(-.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return x>0?1-d:d}
  wuerfle(P){const R=P.R*Math.exp(.2*this.normal()),sieg=R>1,c=x=>Math.max(.02,Math.min(.2,x));return{sieg,va:c(.08*Math.pow(1/R,.8)+(sieg?0:.03)),vv:c(.08*Math.pow(R,.8)+(sieg?.04:0))}}
  rueckzug(o,s,von){let b=null,bw=-1e9;for(const n of this.nach[o]){if(von.has(n)||!this.frei(n,s))continue;let w=this.z.arm.filter(a=>a.o===n&&a.s===s).reduce((t,a)=>t+a.m,0)*.05;for(const m of this.nach[n])w-=this.feinde(m,s).reduce((t,a)=>t+a.m,0)*.02;if(!this.versorgt(n,s))w-=6;if(this.O[n].f)w+=.5;w+=this.#heim(n,s)-this.#heim(o,s);if(w>bw){bw=w;b=n}}return b}
  // Entfernung in Orten zu einem festen Ort
  weit(o,z){this.W??={};if(!this.W[z]){const W=this.W[z]={[z]:0},Q=[z];while(Q.length){const p=Q.shift();for(const n of this.nach[p])if(W[n]===undefined){W[n]=W[p]+1;Q.push(n)}}}return this.W[z][o]}
  // Wie gut ein Ort als Rueckzugsort liegt: nah an der eigenen Hauptstadt, sonst weit weg vom eigenen Ziel
  #heim(o,s){const[a,b]=[this.K.ziel[1-s],this.K.ziel[s]];return a?-1.2*this.weit(o,a):b?1.2*this.weit(o,b):0}
  // Ergebnis {sieg,va,vv} anwenden (va, vv = Anteil der Verluste)
  entscheide(P,E){const{o,s}=P,A=P.A.map(i=>this.a(i)),V=P.V.map(i=>this.a(i)),z=this.z,von=new Set(A.filter(a=>!a.drin).map(a=>a.o)),B={t:"schlacht",o,s,sieg:E.sieg,A:A.map(a=>a.n),V:V.map(a=>a.n),r:z.r,v:[0,0],gef:0,zahl:[0,0]};
    const tot=(a,f)=>{const n=a.m*f;a.m-=n;B.v[a.s]+=n;z.stat.verlust[a.s]+=n;z.will[a.s]-=n*.13};
    for(const a of[...A,...V])B.zahl[a.s]+=a.m;for(const a of A){tot(a,E.va);a.fertig=true;a.fest=0}for(const a of V)tot(a,E.vv);
    const W=E.sieg?A:V,L=E.sieg?V:A,gr=Math.min(1.5,L.reduce((t,a)=>t+a.m,0)/60);for(const a of W)a.mo=Math.min(100,a.mo+5);for(const a of L){a.mo=Math.max(10,a.mo-20);const g=a.m*(a.drin?0:Math.min(.1,.05*Math.max(.6,E.sieg?P.R:1/P.R)));a.m-=g;B.gef+=g;z.stat.gef[a.s]+=g;z.will[a.s]-=g*.1}
    z.will[W[0].s]+=1.5+2*gr;z.will[L[0].s]-=1.5+2*gr;if(this.K.zeiger){const f=this.K.zeiger.fuer;z.hilfe+=W[0].s===f?5+6*gr:-(4+5*gr)};z.stat.schl[W[0].s]++;
    if(E.sieg){const n=z.ort[o],flucht=this.rueckzug(o,1-s,von),burg=n.s!==s&&this.O[o].f;B.nach=flucht;
      for(const a of V){if(o===this.K.ziel[1-a.s]&&n.s===a.s||burg&&!flucht){a.drin=true;B.burg=1}else if(flucht){a.o=flucht;a.fest=0}else{const g=a.m*.75;B.gef+=g;z.stat.gef[a.s]+=g;z.stat.verlust[a.s]+=a.m-g;z.will[a.s]-=g*.12;B.weg=1;a.tot=true}}
      z.arm=z.arm.filter(a=>!a.tot);
      for(const a of A)if(!a.drin)a.o=o;
      if(n.s===s){for(const a of this.an(o,s))a.drin=false}else if(!this.O[o].f||n.b<=.5)this.#nimm(o,s);
      for(const v of von)this.#ordne(v);if(flucht)this.#ordne(flucht)}
    for(const a of z.arm)if(a.m<2){a.tot=true}z.arm=z.arm.filter(a=>!a.tot);z.log.push(B);this.#grenzen();return B}
  // Sturm auf eine belagerte Festung
  sturmplan(o,A){const f=this.O[o].f,z=this.z.ort[o],I=this.z.arm.filter(a=>a.o===o&&a.drin),G=(z.b+6*f.st*z.mauer/100+I.reduce((t,a)=>t+this.kraft(a),0))*(1.4+.65*f.st*z.mauer/100),R=A.reduce((t,a)=>t+this.kraft(a),0)/Math.max(.1,G);return{o,A:A.map(a=>a.id),R,I:this.innen(o),p:Feldzug.phi(Math.log(R)/.2)}}
  stuerme(P){const{o}=P,A=P.A.map(i=>this.a(i)),s=A[0].s,E=this.wuerfle(P),z=this.z,B={t:"sturm",o,s,sieg:E.sieg,v:[0,0],gef:0,r:z.r},f=Math.min(.25,E.va*2,(P.I*.5+2*this.O[o].f.st)/A.reduce((t,a)=>t+a.m,0));for(const a of A){const n=a.m*f;a.m-=n;B.v[s]+=n;z.stat.verlust[s]+=n;z.will[s]-=n*.13;a.fertig=true;if(!E.sieg)a.mo=Math.max(10,a.mo-15)}
    z.log.push(B);if(E.sieg)B.gef=this.#falle(o);else z.ort[o].b*=.95;this.#grenzen();return B}
  // Festung faellt: Besatzung und eingeschlossene Armeen in Gefangenschaft
  #falle(o){const z=this.z,n=z.ort[o],s=1-n.s;let g=n.b;z.stat.gef[1-s]+=n.b;z.will[1-s]-=n.b*.05;for(const a of this.z.arm)if(a.o===o&&a.drin){g+=a.m;z.stat.gef[a.s]+=a.m;z.will[a.s]-=a.m*.1;a.tot=true}z.arm=z.arm.filter(a=>!a.tot);if(this.K.zeiger)z.hilfe-=this.K.zeiger.fuer===s?-5:5;this.#nimm(o,s);return g}

  // ---- Nachschub: verbunden mit einem eigenen Lager ueber eigenes, freies Gebiet
  netz(s){if(this.z.ende)return new Set();const N=new Set(),Q=[];for(const o of this.D.orte)if(o.q&&o.s===s&&this.frei(o.id,s)){N.add(o.id);Q.push(o.id)}while(Q.length){const o=Q.shift();for(const n of this.nach[o])if(!N.has(n)&&this.frei(n,s)&&!(this.z.ort[n].stoer>0)){N.add(n);Q.push(n)}}return N}
  versorgt(o,s,N=this.netz(s)){return N.has(o)||this.nach[o].some(n=>N.has(n))}

  // ---- Massnahmen
  // Einstellung einer Massnahme; "nach":{Ereignis:{...}} aendert sie, sobald das Ereignis eingetreten ist
  mass(k,s){const m=this.K.massnahmen[s][k];if(!m)return null;let r=m;for(const e in m.nach||{})if(this.z.er[e])r={...r,...m.nach[e]};return r}
  preis(k,s){return this.mass(k,s)?.p??PREIS[k]}
  kannMassnahme(k,s){const z=this.z,M=this.mass(k,s);if(!M||z.mittel[s]<this.preis(k,s))return[];const N=this.netz(s);
    if(k==="ersatz")return z.arm.filter(a=>a.s===s&&!a.drin&&this.versorgt(a.o,s,N)&&!a.ers).map(a=>a.id);
    if(k==="heer")return z.aufgebot[s]<M.max&&z.arm.filter(a=>a.s===s).length<this.K.armeen?this.D.orte.filter(o=>o.s===s&&o.q&&N.has(o.id)).map(o=>o.id):[];
    if(k==="geschuetz")return this.D.orte.filter(o=>z.ort[o.id].s===1-s&&this.belagert(o.id)&&!z.ort[o.id].gesch&&this.versorgt(o.id,s,N)).map(o=>o.id);
    if(k==="ruhe")return z.hilfe>0?[""]:[];if(k==="gesandt")return z.hilfe<100?[""]:[];
    if(k==="etappe")return!(z.etappe>z.r)?[""]:[];
    if(k==="vorrat")return this.D.orte.filter(o=>o.f&&z.ort[o.id].s===s&&!this.belagert(o.id)&&N.has(o.id)&&z.ort[o.id].v<o.f.v*1.4).map(o=>o.id);
    if(k==="partisan")return!(z.etappe>z.r)?this.D.orte.filter(o=>o.s===s&&z.ort[o.id].s===1-s&&!this.an(o.id,1-s).length&&!z.ort[o.id].stoer).map(o=>o.id):[];return[]}
  massnahme(k,s,x){if(!this.kannMassnahme(k,s).includes(x))return false;const z=this.z,M=this.mass(k,s);z.mittel[s]-=this.preis(k,s);
    if(k==="ersatz"){const a=this.a(x),n=M.n,q=M.q;a.q=(a.q*a.m+q*n)/(a.m+n);a.m+=n;a.ers=1}
    else if(k==="heer"){z.aufgebot[s]++;const n=z.aufgebot[s];this.#neu({s,m:M.n,q:M.q/this.K.guete[s],n:M.name.map(t=>t.replace("#",n)),o:x,l:this.O[x].l},-1).fertig=true}
    else if(k==="geschuetz")z.ort[x].gesch=1;else if(k==="ruhe")z.hilfe-=M.w??12;else if(k==="gesandt")z.hilfe+=M.w??9;else if(k==="etappe")z.etappe=z.r+4;
    else if(k==="vorrat"){z.ort[x].v+=3;z.ort[x].b+=2}else if(k==="partisan")z.ort[x].stoer=2;
    this.#grenzen();z.log.push({t:"mass",k,s,x});return true}
  teile(a,m=Math.round(a.m/2)){if(a.fertig||a.drin||a.m<16||m<8||a.m-m<8||this.z.arm.filter(b=>b.s===a.s).length>=this.K.armeen)return null;const b={...a,id:++this.z.nr,m};a.m-=m;b.teil=(a.teil||1)+1;b.garde=0;this.z.arm.push(b);return b}
  vereine(a,b){if(a===b||a.o!==b.o||a.s!==b.s||a.drin!==b.drin)return null;if(b.m>a.m)[a,b]=[b,a];const m=a.m+b.m;for(const k of["q","mo"])a[k]=(a[k]*a.m+b[k]*b.m)/m;a.m=m;a.fertig=a.fertig||b.fertig;a.ers=a.ers||b.ers;a.fest=Math.min(a.fest||0,b.fest||0);this.z.arm=this.z.arm.filter(c=>c!==b);return a}

  // ---- Wochenende
  wocheEndet(){const z=this.z;if(z.ende)return;const N=[this.netz(0),this.netz(1)];
    for(const a of z.arm){a.not=a.drin?false:!this.versorgt(a.o,a.s,N[a.s]);const voll=this.an(a.o,a.s).reduce((t,b)=>t+b.m,0);let f=.004+(a.not?.07:0)+(voll>this.K.stapel&&!this.K.ziel.includes(a.o)?.015:0);const n=a.m*f;a.m-=n;z.stat.verlust[a.s]+=n*.5;a.mo=Math.max(10,Math.min(100,a.mo+(a.not?-14:a.drin?-2:a.fertig?4:8)));if(a.q<.8&&!a.drin)a.q+=.006;a.fest=a.fertig?0:(a.fest||0)+1}
    // Belagerungen
    for(const o of this.D.orte){const n=z.ort[o.id];if(n.stoer>0)n.stoer--;if(!o.f)continue;if(!this.belagert(o.id)){n.gesch=0;n.zu=0;n.mauer=Math.min(100,n.mauer+5);n.v=Math.min(Math.max(n.v,o.f.v),n.v+.7);continue}
      const I=this.innen(o.id),B=this.feinde(o.id,n.s).reduce((t,a)=>t+a.m*(a.not?.5:1),0);if(B<I*.6){n.zu=0;continue}n.zu=(n.zu||0)+1;
      n.mauer-=100/[0,3,6,12,40][o.f.st]*Math.min(1.5,Math.max(.5,B/(2*I)))*(n.gesch?1.8:1);n.v-=Math.max(.6,Math.min(1.6,I/o.f.norm));
      if(this.K.ziel.includes(o.id))z.will[n.s]-=1;if(n.mauer<=0||n.v<=0){const s=1-n.s,g=this.#falle(o.id);z.log.push({t:"fall",o:o.id,s,gef:g,hunger:n.v<=0})}if(z.ende)return}
    for(const a of z.arm)if(a.m<2)a.tot=1;z.arm=z.arm.filter(a=>!a.tot);
    this.K.muede.forEach((m,s)=>{if(m&&z.r>m[0])z.will[s]-=m[1]});
    for(const e of this.D.ereignisse||[])if(!z.er[e.id]&&z.r>=(e.ab||1)&&e.wenn.some(w=>this.#gilt(w))){z.er[e.id]=z.r;this.#wirke(e);z.log.push({t:"er",id:e.id})}
    this.#grenzen();if(z.ende)return;if(z.r>=this.D.runden){this.#schluss(this.K.zeitsieger??1,"zeit");return}
    z.r++;for(const s of[0,1])z.mittel[s]=Math.min(12,z.mittel[s]+this.K.mittel[s]+z.mplus[s]-(this.K.ziel[1-s]&&this.belagert(this.K.ziel[1-s])?1:0));
    for(const a of z.arm){a.fertig=false;a.ers=0}
    this.D.armeen.forEach((a,i)=>{if(!(a.er===undefined?a.r===z.r:z.er[a.er]&&z.er[a.er]+a.nach===z.r)||z.aus?.includes(a.l))return;let o=a.o;if(z.ort[o].s!==a.s||(this.feinde(o,a.s).length&&!this.O[o].f)){const E=this.D.orte.filter(p=>p.q&&p.s===a.s&&this.frei(p.id,a.s));if(!E.length)return;o=E[0].id}const u=this.#neu(a,i,o);z.log.push({t:"neu",id:u.id,o,n:u.n,m:u.m,s:u.s})});
    for(const s of[0,1])if(!z.arm.some(a=>a.s===s&&a.m>=8)&&!this.D.armeen.some(a=>a.s===s&&(a.er?!z.er[a.er]||z.er[a.er]+a.nach>z.r:a.r>z.r))&&(this.K.heer??[1,1])[s])this.#schluss(1-s,"heer")}
  // Bedingungen: wille [Seite, hoechstens], heer [Seite, weniger als] (Kerntruppen im Feld), ort [Seite, Orte...] einer davon gehoert der Seite, runde, zeiger, nach [Ereignis, Runden]
  #gilt(w){const z=this.z;return w.wille?z.will[w.wille[0]]<=w.wille[1]:w.heer?z.arm.filter(a=>a.s===w.heer[0]&&a.alt&&!a.drin).reduce((t,a)=>t+a.m,0)<w.heer[1]*(z.ich===w.heer[0]?z.plus:1):w.ort?w.ort.slice(1).some(o=>z.ort[o].s===w.ort[0]):w.runde?z.r>=w.runde:w.zeiger?z.hilfe>=w.zeiger:w.nach?z.er[w.nach[0]]&&z.r>=z.er[w.nach[0]]+w.nach[1]:false}
  // Wirkungen: wille [a,b], zeiger, mittel [a,b] je Runde, schwund [Seite, Anteil], seite {Land: 0|1|2} (2 = scheidet aus und wird neutral)
  #wirke(e){const z=this.z,t=e.tut||{};if(t.schwund)for(const a of z.arm)if(a.s===t.schwund[0])a.m*=1-t.schwund[1];if(t.wille)t.wille.forEach((d,s)=>{z.will[s]=Math.min(100,z.will[s]+d)});if(t.zeiger)z.hilfe+=t.zeiger;if(t.mittel)t.mittel.forEach((d,s)=>{z.mplus[s]+=d});
    for(const l in t.seite||{}){const neu=t.seite[l];if(neu===2)(z.aus??=[]).push(l);for(const a of z.arm)if(a.l===l){if(neu===2)a.tot=1;else a.s=neu}z.arm=z.arm.filter(a=>!a.tot);
      for(const o of this.D.orte)if(o.l===l){const n=z.ort[o.id];n.s=neu;for(const a of[...z.arm])if(a.o===o.id&&(neu===2||a.s!==neu)){const h=this.#ausweg(o.id,a.s);if(h){a.o=h;a.drin=false}else{z.arm=z.arm.filter(b=>b!==a)}}}}
    if(t.seite)for(const a of z.arm){const n=z.ort[a.o];a.drin=a.drin&&this.belagert(a.o)&&n.s===a.s;if(n.s!==a.s&&!this.O[a.o].f)n.s=a.s}}
  #ausweg(o,s){const da=new Set([o]),Q=[o];while(Q.length){const p=Q.shift();for(const n of this.nach[p])if(!da.has(n)){if(this.frei(n,s))return n;da.add(n);Q.push(n)}}return null}

  // ---- Computer. Liefert Schritte; bei {kampf:P} muss der Aufrufer entscheide() aufrufen, bevor er weitermacht
  *computer(s,probe){const z=this.z,G=probe!==undefined?{fehler:probe,faul:0,mut:0}:(({fehler,faul,mut})=>({fehler:fehler*this.K.patzer,faul:Math.min(.8,faul*this.K.patzer),mut}))(FSTUFEN[z.stufe]),I=this.ki[s],ZI=this.K.ziel[s],F=()=>1+G.fehler*(this.rnd()-.5)*1.2;
    this.#haushalt(s,G);for(const a of z.arm)if(a.s===s&&G.faul&&this.rnd()<G.faul*(a.drin?.3:1))a.fertig=true;
    // 1. Angriffe, die lohnenden zuerst
    const versucht=new Set();for(let k=0;k<12&&!z.ende;k++){let b=null,bw=0;for(const o of this.D.orte){const id=o.id;if(versucht.has(id)||!this.feinde(id,s).length)continue;let A=this.moeglich(id,s).filter(a=>a.mo>25);if(!A.length||(id===ZI&&!this.#reif(s)))continue;A=A.filter(a=>a.drin||!this.#noetig(a));if(!A.length)continue;
        if(ZI&&this.belagert(ZI)&&id!==ZI){const v=A.filter(a=>a.o!==ZI);if(v.length&&this.plan(id,v).p>.7)A=v;else if(this.plan(id,A).p<.9||this.innen(ZI)*.8>this.an(ZI,s).filter(a=>!A.includes(a)).reduce((t,a)=>t+a.m,0)){if(!v.length)continue;A=v}}const P=this.plan(id,A),p=P.p*F(),grenze=I.mut-G.mut-(A.some(a=>a.drin&&z.ort[id].v<3)?.3:0);if(p<grenze)continue;const m=this.feinde(id,s).reduce((t,a)=>t+a.m,0),w=p*(m/20+o.w*.04+2);if(w>bw){bw=w;b={P,id}}}
      if(!b)break;versucht.add(b.id);
      // nicht mehr Armeen als noetig: kleinste weglassen, solange die Aussicht gut bleibt
      let A=b.P.A.map(i=>this.a(i)).sort((x,y)=>y.m-x.m);while(A.length>1){const q=this.plan(b.id,A.slice(0,-1));if(q.p<.93)break;A=A.slice(0,-1)}
      yield{kampf:this.plan(b.id,A)};}
    if(z.ende)return;
    // 1b. Sturm auf sturmreife Festungen
    for(const o of this.D.orte){if(!this.O[o.id].f||z.ort[o.id].s===s||!this.belagert(o.id)||z.ende)continue;const A=this.an(o.id,s).filter(a=>!a.fertig&&!a.drin);if(!A.length)continue;const P=this.sturmplan(o.id,A);if(P.p*F()>.8&&(z.ort[o.id].v>2))yield{sturm:this.stuerme(P)}}
    if(z.ende)return;
    // 2. Bewegungen: Aufgaben verteilen
    this.#spalte(s);const reif=!ZI||this.#reif(s);const T=this.#aufgaben(s),frei=z.arm.filter(a=>a.s===s&&!a.fertig&&!a.drin).sort((a,b)=>b.m-a.m),rest=new Set(frei);const D=new Map();
    for(const a of frei)D.set(a,this.#abstand(a.o,s));
    const Z=[];for(const t of T){t.noch=t.kraft*F();for(const a of frei)Z.push({t,a,w:(t.o===a.o&&t.o===ZI&&this.belagert(ZI)?2.2:1)*F()*(t.weit?t.w*Math.pow(.97,D.get(a)[t.o]):t.w*Math.pow(.72,D.get(a)[t.o]??99))})}Z.sort((x,y)=>y.w-x.w);
    const auf=new Map();for(const{t,a}of Z){if(!rest.has(a)||t.noch<=0)continue;t.noch-=this.kraft(a);auf.set(a,t);rest.delete(a)}
    for(const a of rest){const L=Z.filter(x=>x.a===a);if(L.length)auf.set(a,L[0].t)}
    for(const a of frei){if(!z.arm.includes(a)||a.fertig||z.ende)continue;const t=auf.get(a),W=this.ziele(a);let best=null,bw=-1e9;const ab=t?this.#abstand(t.o,s):{};
      const K=[[a.o,{art:"bleib"}],...W];for(const[o,q]of K){if(q.art==="angriff"||(o===ZI&&q.art!=="bleib"&&!reif))continue;let w=-(ab[o]??12)*3;w-=this.#gefahr(a,o,s)*I.vorsicht;if(q.art==="einnehmen")w+=2+this.O[o].w*.3;if(o===a.o)w+=.4;w+=Math.min(1.6,[o,...this.nach[o]].reduce((t,n,i)=>t+this.z.arm.filter(f=>f.s===s&&f!==a&&f.o===n&&!f.drin).reduce((u,f)=>u+f.m,0)*(i?.5:1),0)/70);if(!this.versorgt(o,s))w-=6;if(I.art==="abwehr"&&!this.K.ziel.includes(o)&&this.O[o].f&&this.O[o].f.st<4&&this.#gefahr(a,o,s)>.5)w-=2;w+=G.fehler*(this.rnd()-.5)*5;if(w>bw){bw=w;best=[o,q]}}
      if(best&&best[0]!==a.o){const von=a.o,E=this.ziehe(a,best[0]);if(E)yield{zug:a,von,weg:E.weg}}}
  }
  #reif(s){const Z=this.K.ziel[s],K=q=>[Z,...this.nach[Z]].reduce((t,o)=>t+this.an(o,q).reduce((u,a)=>u+this.kraft(a),0),0);return K(s)>this.ki[s].reif*(K(1-s)+20)}
  // Belagerer, ohne die eine Festung frei wuerde
  #noetig(a){const n=this.z.ort[a.o];if(n.s===a.s||!this.O[a.o].f)return false;const I=this.innen(a.o),B=this.an(a.o,a.s).reduce((t,b)=>t+b.m,0);return I>8&&B-a.m<I*.75}
  // Zu grosse Belagerungsheere teilen, damit der Rest weiterziehen kann
  #spalte(s){for(const o of this.D.orte){const n=this.z.ort[o.id];if(!o.f||n.s===s||!this.belagert(o.id)||this.K.ziel.includes(o.id))continue;const A=this.an(o.id,s).filter(a=>!a.drin&&!a.fertig),I=this.innen(o.id),soll=Math.max(8,I*(I>60?1.15:1.35));let B=A.reduce((t,a)=>t+a.m,0);A.sort((x,y)=>x.m-y.m);let sum=0;for(const a of A){if(sum>=soll){continue}if(sum+a.m>soll+18){const b=this.teile(a,Math.round(sum+a.m-soll));if(b){a.halt=this.z.r;sum=soll;continue}}sum+=a.m;a.halt=this.z.r}
      for(const a of A)if(a.halt===this.z.r)a.fertig=true}}
  #abstand(o,s){const A={[o]:0},Q=[o];while(Q.length){const p=Q.shift();for(const n of this.nach[p])if(A[n]===undefined&&this.z.ort[n].s!==2){A[n]=A[p]+1;Q.push(n)}}return A}
  // 0 = sicher, 1 und mehr = der Gegner kann dort uebermaechtig angreifen
  #gefahr(a,o,s){let F=0;for(const n of[o,...this.nach[o]])for(const f of this.z.arm)if(f.s!==s&&f.o===n&&!f.drin&&!(this.z.ort[n].s===s&&n!==o&&this.innen(n)>20))F+=this.kraft(f);if(!F)return 0;let E=this.kraft(a);for(const f of this.z.arm)if(f.s===s&&f!==a&&!f.drin)E+=f.o===o?this.kraft(f):this.nach[o].includes(f.o)?this.kraft(f)*.35:0;const x=F/(E*1.2);return x<.8?0:Math.min(2.5,x-.6)}
  #aufgaben(s){const z=this.z,T=[],FM=o=>this.feinde(o,s).reduce((t,a)=>t+this.kraft(a),0);
    const J=this.ki[s],ZI=this.K.ziel[s],HA=this.K.ziel[1-s],g=1-s;
    for(const o of this.D.orte){const id=o.id,n=z.ort[id],e=FM(id);if(n.s===2)continue;
      if(J.art==="angriff"){if(n.s===g){const I=o.f?this.innen(id):0,da=this.an(id,s).reduce((t,a)=>t+a.m,0);if(id===ZI){if(z.r>2)T.push({o:id,weit:1,w:J.ziel+Math.min(2.5,z.r*.15),kraft:Math.max(o.f?200*(this.K.masse??1):1,I*1.5+e*1.4)})}else if(o.f){if(da<I*1.1)T.push({o:id,w:(o.ki||2)+I*.03,kraft:Math.max(10,I*1.3)-da})}else T.push({o:id,w:2+o.w*.5+(ZI&&this.weit(id,ZI)<3?1:0),kraft:e?e*1.3:12})}
          else if(e||this.nach[id].some(m=>FM(m)>0)){const d=e||this.nach[id].reduce((t,m)=>t+FM(m),0);if(o.s===s)T.push({o:id,w:4+o.w*.4,kraft:d*1.1});else if(e)T.push({o:id,w:4,kraft:e*1.2})}
          if(e&&n.s===g)T.push({o:id,w:5+Math.min(5,e*.06),kraft:e*1.4})}
      else{const nah=this.nach[id].reduce((t,m)=>t+FM(m),0)+e,spaet=!!z.er[this.K.wende];if(n.s===s){if(id===HA)T.push({o:id,weit:nah?1:0,w:spaet||nah?4:3,kraft:nah?Math.max(60,nah*.8):spaet?60:25});else if(e){const I=this.innen(id)-(n.b||0);T.push({o:id,w:3+I*.06+o.w*.4,kraft:e*1.15})}else if(nah)T.push({o:id,w:2+o.w*.6+(o.f?.8:0),kraft:nah*.9})}
          else{if(o.s===s)T.push({o:id,w:(e?1.6:3)+o.w*.5,kraft:e?e*1.3:8});else if(!e)T.push({o:id,w:2.2,kraft:20})}}}
    return T}
  #haushalt(s,G){const z=this.z,tu=(k,x)=>this.massnahme(k,s,x),J=this.ki[s],HA=this.K.ziel[1-s],spaet=!!z.er[this.K.wende];if(G.faul&&this.rnd()<G.faul)return;
    if(J.art==="angriff"){if(z.hilfe>=70)tu("ruhe","");{const L=this.kannMassnahme("geschuetz",s),R=J.geschuetz||this.D.orte.filter(o=>o.f&&o.f.st>1).sort((a,b)=>b.w-a.w).map(o=>o.id);for(const o of R)if(L.includes(o))tu("geschuetz",o)}if((!this.K.wende||spaet)&&Object.values(z.ort).some(o=>o.stoer))tu("etappe","")}
    else{if(spaet||z.r>3){const L=this.kannMassnahme("heer",s);if(L.length)tu("heer",L.includes(HA)&&this.nach[HA].some(o=>this.feinde(o,s).length)?HA:L[Math.floor(this.rnd()*L.length)])}if(HA&&z.r>=3&&this.kannMassnahme("vorrat",s).includes(HA)&&!z.vor){if(tu("vorrat",HA))z.vor=1}if(z.hilfe>=60)tu("gesandt","");if(z.mittel[s]>5){const P=this.kannMassnahme("partisan",s).filter(o=>!J.partisan||J.partisan.includes(o));if(P.length)tu("partisan",P[Math.floor(this.rnd()*P.length)])}}
    for(let k=0;k<3&&z.mittel[s]>=J.sparen;k++){const L=this.kannMassnahme("ersatz",s).map(i=>this.a(i)).sort((a,b)=>a.m-b.m);if(!L.length)break;tu("ersatz",L[Math.floor(L.length/2)].id)}
    if(J.art==="angriff"&&z.mittel[s]>=8){const L=this.kannMassnahme("heer",s);if(L.length)tu("heer",L[0])}}
}


/* Baut aus einer Schlacht des Feldzugs (Plan aus feldzug.js) eine Schlacht fuer "Sei der General" (schlacht.js) und rechnet das Ergebnis zurueck. */

function feldschlacht(S,P,felder={}){
  const O=S.O[P.o],A=P.A.map(i=>S.a(i)),V=P.V.map(i=>S.a(i)),a=P.s;let s=[...P.o].reduce((t,c)=>t*31+c.charCodeAt(0),7)+S.z.r*977&0x7fffffff;const z=()=>(s=(s*16807+11)%2147483647)/2147483647;
  const grund=felder[O.schlacht]||null,K=grund?grund.karte:{b:100,h:100,feld:"#c9cf96",farben:["#bcc888","#d3d59d","#afbf7f","#cfc98f","#c3c788"]},mx=grund?55:50,my=grund?55:50;
  const clip=(v,m)=>Math.max(5,Math.min(m-5,v)),pt=(w,r)=>({x:clip(mx+Math.cos(w)*r,K.b),y:clip(my+Math.sin(w)*r*(grund?1:.98),K.h)});
  // Richtungen, aus denen die Angreifer kommen
  const G=new Map();for(const u of A){const k=u.drin?"*":u.o;if(!G.has(k)){const n=S.O[k];G.set(k,{w:n?Math.atan2(n.y-O.y,n.x-O.x):null,L:[]})}G.get(k).L.push(u)}
  const L=[...G.values()];if(!L.some(g=>g.w!==null))L[0].w=z()*6.283;for(const g of L)if(g.w===null)g.w=L.find(h=>h.w!==null).w+Math.PI;
  let E=[];const da=[],platz=(p,mitte)=>{for(let k=0;k<200;k++){const w=k*2.4,l=k*.42,q={x:clip(p.x+Math.cos(w)*l,K.b),y:clip(p.y+Math.sin(w)*l,K.h)};if(da.every(d=>Math.hypot(d.x-q.x,d.y-q.y)>=7)&&(!mitte||Math.hypot(q.x-mx,q.y-my)<34)){da.push(q);return q}}da.push(p);return p};
  const alle=[...A,...V].reduce((t,u)=>t+u.m,0),je=Math.max(3,alle/17);
  const nr=[0,0],teile=(u,t,orte)=>{const n=Math.max(1,Math.min(7,Math.round(u.m/je)));for(let i=0;i<n;i++){const k=++nr[t],typ=u.garde&&i===0?"garde":k%5===3?"art":k%6===5?"kav":"inf",N={inf:je>17?["Korps","Corps"]:["Division","Division"],garde:["Garde","Guard"],art:["Artillerie","Artillery"],kav:["Reiterei","Cavalry"]}[typ],p=orte(i,n,typ);
      E.push({n:[`${k}. ${N[0]} (${u.n[0]})`,`${N[1]} ${k} (${u.n[1]})`],k:[`${k}. ${N[0]}`,`${N[1]} ${k}`],s:t,t:typ,m:Math.max(100,Math.round(u.m/n*100)*10),x:p.x,y:p.y,a:u.id})}};
  // Verteidiger im Halbkreis vor dem Ziel, Geschuetze dahinter
  const Rw=L.map(g=>g.w);let j=0;const nV=V.reduce((t,u)=>t+Math.max(1,Math.min(7,Math.round(u.m/je))),0);
  for(const u of V)teile(u,1,(i,n,typ)=>{const q=j++,w=Rw[q%Rw.length]+(Math.floor(q/Rw.length)-(nV/Rw.length-1)/2)*.52;return platz(pt(w,typ==="art"?8:18),true)});
  const E1=E;E=[];for(const g of L){let c=0;const n0=g.L.reduce((t,u)=>t+Math.max(1,Math.min(7,Math.round(u.m/je))),0);for(const u of g.L)teile(u,0,(i,n,typ)=>{const q=c++,w=g.w+(q-(n0-1)/2)*Math.min(.24,1.5/n0);return platz(pt(w,46))})}E=[...E,...E1];
  const f=(U,t)=>{const m=U.reduce((q,u)=>q+u.m,0);return Math.sqrt(U.reduce((q,u)=>q+S.kraft(u),0)/m)*(t?Math.sqrt(P.schutz/1.12):1)};const f0=f(A,0),f1=f(V,1);
  const M=S.D.seiten,seite=(t,g,auftrag,kurz)=>({name:M[t].name,dativ:M[t].dativ,farbe:M[t].farbe,general:[g,g],auftrag,kurz});
  let G0;
  if(grund)G0={orte:grund.orte.map(o=>({...o})),hoehen:grund.hoehen,wald:grund.wald,fluesse:grund.fluesse,strassen:grund.strassen,namen:grund.namen,ziel:grund.ziel};
  else{const art=O.g,orte=[{id:"z",n:O.n,x:50,y:50,r:6,art:"stadt",seite:1,schutz:.62}],w0=z()*6.28,D=[["Altdorf","Old Village"],["Neudorf","New Village"],["Nordhof","North Farm"],["Waldhof","Forest Farm"],["Mühle","The Mill"]];
    for(let i=0;i<5;i++){const p=pt(w0+i*1.257+(z()-.5)*.4,24+z()*8);orte.push({id:"d"+i,n:D[i],x:Math.round(p.x),y:Math.round(p.y),r:4,art:i<2?"dorf":"hof",seite:1})}
    const wald=[],hoehen=[],fluesse=[];const fleck=(x,y,r)=>Array.from({length:8},(_,i)=>[x+Math.cos(i*.785)*r*(.75+z()*.5),y+Math.sin(i*.785)*r*(.6+z()*.4)]);
    for(let i=0;i<({w:7,h:4}[art]||3);i++){const p=pt(z()*6.28,28+z()*20);wald.push(fleck(p.x,p.y,6+z()*5))}
    for(let i=0;i<({h:4,w:2}[art]||1);i++){const p=pt(z()*6.28,14+z()*16),d=z()*3.14;hoehen.push({n:["Höhe","Hill"],p:[[p.x-Math.cos(d)*6,p.y-Math.sin(d)*6],[p.x+Math.cos(d)*6,p.y+Math.sin(d)*6]],b:6})}
    if(art==="f"||z()<.35){const w=z()*3.14,q=[];for(let t=-75;t<=75;t+=15)q.push([50+Math.cos(w)*t-Math.sin(w)*(13+Math.sin(t/14)*4),50+Math.sin(w)*t+Math.cos(w)*(13+Math.sin(t/14)*4)]);fluesse.push(q)}
    const strassen=[];for(const n of S.nach[P.o]){const w=Math.atan2(S.O[n].y-O.y,S.O[n].x-O.x),b=(z()-.5)*.4;strassen.push([[50,50],[50+Math.cos(w+b)*26,50+Math.sin(w+b)*26],[50+Math.cos(w)*72,50+Math.sin(w)*72]])}
    G0={orte,hoehen,wald,fluesse,strassen,ziel:"z"}}
  const zn=G0.orte.find(o=>o.id===G0.ziel).n;
  return{id:"feldzug",name:[`Schlacht bei ${O.n[0]}`,`Battle of ${O.n[1]}`],datum:["",""],karte:K,runden:10,beginn:"07:00",schritt:60,kollaps:[.55,.5],halten:2,...G0,einheiten:E,
    seiten:[seite(a,A.slice().sort((x,y)=>y.m-x.m)[0].g,[`Erobere ${zn[0]} und halte den Ort zwei Runden lang.`,`Capture ${zn[1]} and hold it for two rounds.`],[`${zn[0]} erobern`,`Capture ${zn[1]}`]),seite(1-a,V.slice().sort((x,y)=>y.m-x.m)[0].g,[`Halte ${zn[0]} bis zum Abend.`,`Hold ${zn[1]} until evening.`],[`${zn[0]} halten`,`Hold ${zn[1]}`])],
    guete:[{s:0,f:f0/Math.sqrt(f0*f1),grund:["",""]},{s:1,f:f1/Math.sqrt(f0*f1),grund:["",""]}]}}
// Ergebnis der Schlacht -> Verlustanteile im Feldzug. Viele Versprengte finden zu ihrer Armee zurueck, deshalb zaehlt nur ein Teil
function feldergebnis(B){const n=[0,1].map(s=>{let a=0,v=0;for(const u of B.e)if(u.s===s){a+=u.m0;v+=u.m0-u.m+(u.weg?u.m*.3:0)}return v/a}),sieg=B.sieger===0,c=(v,l)=>Math.max(.02,Math.min(.22,v*.24+(l?.035:0)));return{sieg,va:c(n[0],!sieg),vv:c(n[1],sieg)}}


/* Anzeige und Bedienung des Feldzugs. Regeln: feldzug.js, Schlachten: feldschlacht.js + general.js, Daten: kampagnen/ID.json (aus kriege/ID.txt, siehe ANLEITUNG.md). Hier steht nichts ueber einen bestimmten Krieg. */

function Kampagne(A){
  const c=document.getElementById("lagekarte"),x=c.getContext("2d"),B=document.getElementById("buehne"),l=p=>p[A.lang()],ruhig=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,PLATZ=()=>"ww_spiele_feldzug"+(D.id==="70"?"":"_"+D.id)+["","_zwei","_code","_live"][zwei],SIEGE=()=>"ww_spiele_feldzugsiege"+(D.id==="70"?"":"_"+D.id);
  const X={laden:["Lädt …","Loading …"],fehler:["Der Feldzug konnte nicht geladen werden.","The campaign could not be loaded."],erneut:["Nochmal versuchen","Try again"],
    
    seite:["Wen führst du?","Who do you lead?"],stufe:["Schwierigkeit","Difficulty"],st:[["Leicht","Mittel","Schwer"],["Easy","Medium","Hard"]],los:["Feldzug beginnen","Start the campaign"],neu:["Neuen Feldzug beginnen","Start a new campaign"],weiter:["Feldzug fortsetzen","Resume campaign"],gewonnen:["Schon gewonnen","Already won"],
    st2v:["Mit dieser Seite ist ein Sieg hier sehr schwer.","Winning with this side is very hard here."],runde:["Woche","Week"],war:[["hat in echt verloren","hat in echt gewonnen"],["lost the real war","won the real war"]],
    
    st0:[p=>`Deine Armeen bekommen ${p} % mehr Soldaten als in echt. Der Computer macht viele Fehler.`,p=>`Your armies get ${p}% more men than in reality. The computer makes many mistakes.`],st0w:["Die Armeen sind so stark wie in echt, denn deine Seite hat gewonnen. Der Computer macht viele Fehler.","The armies are as strong as in reality, because your side won. The computer makes many mistakes."],
    st1:["Die Armeen sind so stark wie in echt. Der Computer macht öfter Fehler.","The armies are as strong as in reality. The computer makes some mistakes."],st2:["Die Armeen sind so stark wie in echt. Der Computer spielt so gut er kann.","The armies are as strong as in reality. The computer plays as well as it can."],
    daten:["Annahmen und Quellen","Assumptions and sources"],
    anl:["So geht es","How to play"],ok:["Verstanden","Got it"],
    regeln:[["Tippe eine deiner Armeen an. Die Zahl darauf zeigt ihre Stärke in tausend Mann, „·2“ heißt zwei Armeen am selben Ort. Weiße Ringe zeigen, wohin sie ziehen kann. Rote Ringe zeigen Gegner und Festungen.","Im eigenen Gebiet kommt eine Armee bis zu drei Orte weit, im Feindesland nur einen. Jede Armee handelt einmal pro Woche.","Greif mit mehreren Armeen aus verschiedenen Orten an, das hilft. Du kannst jede Schlacht selbst führen oder ausrechnen lassen.","Eine Festung fällt, wenn ihre Mauern zerstört oder ihre Vorräte aufgebraucht sind. Du kannst sie auch stürmen, das kostet viele Soldaten.","Armeen brauchen Nachschub, also eine freie Kette eigener Orte bis zu einem Lager (Stern). Ohne Nachschub schmelzen sie dahin.","Der Kriegswille sinkt durch Verluste, Gefangene und verlorene Städte. Bei null muss eine Seite Frieden schließen.","Mit Maßnahmen verstärkst du Armeen, stellst neue auf oder verhandelst mit anderen Ländern."],
      ["Tap one of your armies. Its number shows the strength in thousands of men, “·2” means two armies in the same place. White rings show where it can go. Red rings show enemies and fortresses.","In friendly territory an army can move up to three places, in enemy territory only one. Each army acts once per week.","Attacking with several armies from different places helps. You can lead every battle yourself or have it calculated.","A fortress falls when its walls are destroyed or its supplies run out. You can also storm it, which costs many men.","Armies need supplies: an open chain of friendly places leading to a depot (star). Without supplies they melt away.","The will to fight drops with losses, prisoners and lost cities. At zero, that side has to make peace.","Measures let you reinforce armies, raise new ones or negotiate with other countries."]],
    gegen:["Gegen wen?","Who against?"],mitwem:[["Computer","Zu zweit, ein Gerät","Zu zweit, per Nachricht","Live, zwei Geräte"],["Computer","Two players, one device","Two players, by message","Live, two devices"]],
    artT:[["","Ihr spielt abwechselnd an diesem Gerät. Schlachten könnt ihr auch selbst gegeneinander führen.","Jeder spielt an seinem Gerät. Nach deinem Zug bekommst du einen Code und schickst ihn deinem Mitspieler, zum Beispiel per Messenger. Schlachten werden hier immer ausgerechnet."],["","You take turns on this device. You can also fight the battles against each other.","Each player uses their own device. After your move you get a code and send it to the other player, for example by messenger. Battles are always calculated in this mode."]],
    liveT:["Du erstellst das Spiel und bekommst fünf Ziffern. Dein Mitspieler tippt sie einmal ein, danach seht ihr beide dieselbe Karte und jeden Zug sofort. Schlachten könnt ihr direkt gegeneinander ausspielen.","You create the game and get five digits. The other player types them in once. After that you both see the same map and every move at once. You can fight the battles directly against each other."],liveLos:["Live-Spiel erstellen","Create live game"],zieht:[n=>`Dein Mitspieler zieht gerade (${n}). Du siehst jeden Zug sofort.`,n=>`The other player is moving (${n}). You see every move at once.`],gegenein:["Gegen Mitspieler","Fight it out"],
    kraft:["Stärke","Strength"],kr:[["Wie in echt","Ausgeglichen"],["As in reality","Balanced"]],kr0:["Alle Armeen sind wie in echt. Eine Seite kann es deutlich schwerer haben.","All armies are as in reality. One side may have a much harder time."],kr1:[(n,p)=>p?`${n[0].toUpperCase()+n.slice(1)}: ${p} % mehr Soldaten als in echt, damit beide etwa gleiche Chancen haben.`:"Bei diesem Krieg sind die Chancen schon mit den echten Armeen etwa gleich.",(n,p)=>p?`${n[0].toUpperCase()+n.slice(1)}: ${p}% more men than in reality, so that both sides have roughly equal chances.`:"In this war the chances are roughly equal even with the real armies."],
    dran:[n=>`Jetzt ziehst du: ${n}`,n=>`Your move: ${n}`],gib:["Gib das Gerät weiter.","Pass the device on."],bereit:["Ich bin bereit","I am ready"],siegerist:["Sieger","Winner"],eurer:["Euer Krieg","Your war"],zugende:["Zug beenden","End turn"],
    wille:["Kriegswille","Will to fight"],woche:["Woche","Week"],echt:["In echt in dieser Woche","What really happened this week"],bericht:["Letzte Woche","Last week"],tipp:["Tippe eine deiner Armeen an.","Tap one of your armies."],alle:["Alle Armeen haben gehandelt. Beende die Woche.","All armies have acted. End the week."],
    mann:["Mann","men"],moral:["Moral","morale"],wert:["Kampfwert","Quality"],guete:[["sehr hoch","hoch","mittel","niedrig"],["very high","high","medium","low"]],fertig:["Hat in dieser Woche schon gehandelt.","Has already acted this week."],drin:["Eingeschlossen in der Festung. Nur ein Ausfall ist möglich.","Trapped in the fortress. Only a sortie is possible."],zieh:["Tippe auf einen Ort mit Ring.","Tap a place with a ring."],not:["Kein Nachschub!","No supplies!"],
    teilen:["Teilen","Split"],verein:["Vereinen","Merge"],sturm:["Stürmen","Storm"],ausfall:["Ausfall wagen","Attempt a sortie"],zurueck:["Zug zurück","Undo move"],naechste:["Nächste Armee","Next army"],mass:["Maßnahmen","Measures"],ende:["Woche beenden","End week"],abbr:["Abbrechen","Cancel"],zu:["Schließen","Close"],
    gegner:["Der Gegner zieht …","The enemy is moving …"],schnell:["Überspringen","Skip"],angriff:["Angriff auf","Attack on"],abwehr:["Der Gegner greift dich an:","The enemy attacks you:"],chance:["Deine Siegchance beim Ausrechnen: etwa","Your chance if calculated: about"],wer:["Wer greift an?","Who attacks?"],selbst:["Selbst führen","Lead it yourself"],rechnen:["Ausrechnen","Calculate"],dort:["Dort stehen","Defending there"],laeuft:["Deine Schlacht läuft noch.","Your battle is still going on."],fort:["Schlacht fortsetzen","Resume battle"],
    gebiet:["Gebiet","Territory"],festung:["Festung","Fortress"],besatz:["Besatzung","Garrison"],mauer:["Mauern","Walls"],vorrat:["Vorräte für etwa","Supplies for about"],wochen:["Wochen","weeks"],belagert:["wird belagert","under siege"],lager:["Lager für Nachschub","Supply depot"],ziele:["Ziele als Liste","Destinations as a list"],
    art:{zug:["ziehen","move"],einnehmen:["einnehmen","capture"],belagern:["belagern","besiege"],angriff:["angreifen","attack"]},
    mittel:["Mittel","Funds"],reicht:["Im Moment nicht möglich.","Not possible right now."],fuer:["Wofür?","Where?"],
    M:{ersatz:[["Ersatz schicken","Send replacements"],["Eine Armee mit Nachschub bekommt neue Soldaten.","A supplied army gets new men."]],heer:[["Neue Truppe aufstellen","Raise new troops"],["An einem Lager entsteht eine neue, wenig geübte Truppe.","A new force with little training forms at a depot."]],geschuetz:[["Schwere Geschütze","Heavy guns"],["Eine Belagerung geht fast doppelt so schnell voran.","A siege makes progress almost twice as fast."]],ruhe:[["Verhandeln","Negotiate"],["Andere Länder wollen dem Gegner weniger helfen.","Other countries become less willing to help the enemy."]],
      etappe:[["Nachschub bewachen","Guard supply lines"],["Vier Wochen lang können Freischärler deine Wege nicht stören.","For four weeks irregulars cannot disrupt your lines."]],vorrat:[["Vorräte einlagern","Store supplies"],["Eine Festung hält etwa drei Wochen länger durch.","A fortress holds out about three weeks longer."]],gesandt:[["Gesandte schicken","Send envoys"],["Andere Länder wollen dir eher helfen.","Other countries become more willing to help you."]],partisan:[["Freischärler","Irregulars"],["Sie unterbrechen zwei Wochen lang den Nachschub an einem unbewachten Ort.","They cut supplies at an unguarded place for two weeks."]]},
    sieg:["Sieg!","Victory!"],nied:["Niederlage","Defeat"],grund:{wille:[["Der Gegner hat den Willen zum Krieg verloren.","Dein Land hat den Willen zum Krieg verloren."],["The enemy has lost the will to fight.","Your country has lost the will to fight."]],heer:[["Die gegnerischen Armeen sind aufgerieben.","Deine Armeen sind aufgerieben."],["The enemy armies are destroyed.","Your armies are destroyed."]]},
    deiner:["Dein Krieg","Your war"],real:["Der echte Krieg","The real war"],sieger:["Sieger","Winner"],zeitp:["Ende der Kämpfe","End of fighting"],verl:["Tote und Verwundete","Dead and wounded"],gef:["Gefangene","Captured"],nie:["nein","no"],neutral:["neutral","neutral"],liste:["Welcher Krieg?","Which war?"],verl2:["Verluste etwa","Losses about"],rund:["rund","about"],
    
    nochmal:["Neuer Feldzug","New campaign"],andere:["Zur Spieleliste","Back to the games"],karte:["Lagekarte. Die Knöpfe darunter wählen Armeen auch ohne Tippen aus.","Situation map. The buttons below also let you select armies."],teil:["Teil","Part"]};
  // Dauert eine Runde nicht genau eine Woche, heisst sie ueberall Runde
  const rd=q=>!D?.tage||D.tage===7?q:typeof q==="string"?q.replace(/Woche/g,"Runde").replace(/week/g,"turn").replace(/Week/g,"Turn"):Array.isArray(q)?q.map(rd):q,t=k=>rd(l(X[k])),w=k=>D.texte[k]?l(D.texte[k]):"",knopf=(v,s,cl="",m="")=>`<button data-a="kam" data-v="${v}" class="${cl}" ${m}>${s}</button>`;
  let D=null,S=null,teil="start",ich=0,stufe=1,wahl=null,ort=null,ziel=null,mit=null,menue=null,alt=null,zieht=false,eile=false,frage=null,kampf=null,lb=null,zwei=0,fair=1,wechsel=false,code="",meld=[],hinweis="",hilfe=false,W=0,H=0,dpr=1,k=1,vx=500,vy=440,raf=0,F=null,pfeil=null;
  const O=id=>S?S.O[id]:D.orte.find(o=>o.id===id),zahl=m=>A.zahl(Math.round(m)*1000),tag=(r,kurz)=>new Date(Date.parse(D.beginn)+(r-1)*864e5*(D.tage||7)).toLocaleDateString(A.lang()?"en-GB":"de-DE",{day:"numeric",month:innerWidth<860?"short":"long",year:kurz&&innerWidth<860?undefined:"numeric",timeZone:"UTC"}),an=a=>l(a.n)+(a.teil>1?` (${t("teil")} ${a.teil})`:""),guete=q=>t("guete")[q>=1.15?0:q>=.9?1:q>=.6?2:3];
  const warte=ms=>new Promise(r=>setTimeout(r,ms)),pause=ms=>eile||ruhig()?null:warte(ms);

  // ---- Karte
  const sk=()=>Math.min(W/D.b,H/D.h)*k,px=p=>[W/2+(p.x-vx)*sk(),H/2+(p.y-vy)*sk()],inv=(a,b)=>({x:(a-W/2)/sk()+vx,y:(b-H/2)/sk()+vy});
  function grenzen(){const s=sk(),a=Math.max(0,D.b/2-W/2/s),b=Math.max(0,D.h/2-H/2/s);vx=Math.max(D.b/2-a,Math.min(D.b/2+a,vx));vy=Math.max(D.h/2-b,Math.min(D.h/2+b,vy))}
  function groesse(){const r=c.getBoundingClientRect();if(!r.width||!D)return;const erst=!W;W=r.width;H=r.height;dpr=Math.min(2,devicePixelRatio||1);c.width=Math.round(W*dpr);c.height=Math.round(H*dpr);if(erst)blick();grenzen();zeichne()}
  new ResizeObserver(groesse).observe(c);
  // Anfangsausschnitt: auf dem Handy nah genug zum Antippen, um die eigenen Armeen herum
  function blick(){if(!W)return;k=Math.max(1,Math.min(4,1.02/Math.min(W/D.b,H/D.h)));const L=S?S.z.arm.filter(a=>a.s===ich):[],m=L.reduce((q,a)=>q+a.m,0)||1;vx=L.length?L.reduce((q,a)=>q+O(a.o).x*a.m,0)/m:600;vy=L.length?L.reduce((q,a)=>q+O(a.o).y*a.m,0)/m:400;grenzen()}
  const male=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;zeichne()})};
  const pfad=P=>{const q=new Path2D();for(const p of P)for(const r of p){r.forEach((a,i)=>i?q.lineTo(...a):q.moveTo(...a));q.closePath()}return q},linie=L=>{const q=new Path2D();for(const l of L)l.forEach((a,i)=>i?q.lineTo(...a):q.moveTo(...a));return q};
  function formen(){F={land:pfad(D.land),neutral:D.neutral.map(n=>pfad(n.p)),z:Object.fromEntries(D.orte.map(o=>[o.id,pfad(o.z)])),fluss:linie(D.fluesse),grenze:pfad(D.grenze)}}
  const farbe=(s,q)=>s===2?"#8a8371":(q?.l&&D.laender?.[q.l]?.s===s&&D.laender[q.l].farbe)||D.seiten[s].farbe,hell={},blass=f=>{if(!hell[f]){const n=parseInt(f.slice(1),16);hell[f]="rgb("+[n>>16,n>>8&255,n&255].map(v=>Math.round(v*.45+244*.55)).join()+")"}return hell[f]};
  function schrift(s,a,b,f,g=600,fa="#1f2430",ha="rgba(255,250,235,.92)"){x.font=`${g} ${f}px 'Source Sans 3',sans-serif`;x.textAlign="center";x.textBaseline="middle";x.lineJoin="round";x.strokeStyle=ha;x.lineWidth=3.4;x.strokeText(s,a,b);x.fillStyle=fa;x.fillText(s,a,b)}
  function kachel(a,b,s,L,gew){const m=L.reduce((q,u)=>q+u.m,0),txt=String(Math.max(1,Math.round(m)))+(L.length>1?` ·${L.length}`:"");x.font="600 14px 'Source Sans 3',sans-serif";const w=Math.max(30,x.measureText(txt).width+12),h=21,aus=S&&s===ich&&!zieht&&L.every(u=>u.fertig),not=L.some(u=>u.not);
    x.globalAlpha=aus?.66:1;x.fillStyle="rgba(10,15,25,.4)";x.fillRect(a-w/2+1.5,b-h/2+2,w,h);x.fillStyle=farbe(s,L.reduce((p,u)=>u.m>p.m?u:p));x.fillRect(a-w/2,b-h/2,w,h);x.strokeStyle=gew?"#ffe25a":"#fff8e4";x.lineWidth=gew?3:1.3;x.strokeRect(a-w/2,b-h/2,w,h);x.fillStyle="#fff8e4";x.textAlign="center";x.textBaseline="middle";x.fillText(txt,a,b+.5);x.globalAlpha=1;
    if(not){x.beginPath();x.arc(a+w/2,b-h/2,7,0,7);x.fillStyle="#ffcf4a";x.fill();x.fillStyle="#3a1206";x.font="700 12px sans-serif";x.fillText("!",a+w/2,b-h/2+.5)}}
  function zeichne(){if(!D||!W||!F)return;const s=sk(),[a0,b0]=px({x:0,y:0});x.setTransform(dpr,0,0,dpr,0,0);x.fillStyle="#7fa3b8";x.fillRect(0,0,W,H);
    x.save();x.setTransform(dpr*s,0,0,dpr*s,a0*dpr,b0*dpr);x.beginPath();x.rect(0,0,D.b,D.h);x.clip();x.fillStyle="#e3dcc4";x.fill(F.land);x.fillStyle="#cfc9b4";for(const n of F.neutral)x.fill(n);
    for(const o of D.orte){const s0=S?S.z.ort[o.id].s:o.s,p=F.z[o.id];x.fillStyle=blass(farbe(s0,o));x.fill(p);x.strokeStyle="rgba(255,250,235,.4)";x.lineWidth=.7/s;x.stroke(p)}
    x.strokeStyle="#5f8fae";x.lineWidth=1.3/s;x.stroke(F.fluss);x.strokeStyle="#5a4a35";x.lineWidth=2/s;x.stroke(F.grenze);x.restore();
    for(const[a,b,r,n]of D.berge){const[u,v]=px({x:a,y:b});x.strokeStyle="rgba(90,70,40,.45)";x.lineWidth=1.3;for(let i=0;i<7;i++){const q=u+Math.cos(i*2.4)*r*s*.17*Math.sqrt(i),e=v+Math.sin(i*2.4)*r*s*.3*Math.sqrt(i);x.beginPath();x.moveTo(q-6,e+4);x.lineTo(q,e-5);x.lineTo(q+6,e+4);x.stroke()}}
    x.strokeStyle="rgba(70,52,28,.55)";x.lineWidth=1.6;x.setLineDash([5,3]);x.beginPath();for(const[a,b]of D.wege){if(S&&(S.z.ort[a].s===2||S.z.ort[b].s===2))continue;x.moveTo(...px(O(a)));x.lineTo(...px(O(b)))}x.stroke();x.setLineDash([]);
    for(const n of D.neutral){const[a,b]=px({x:n.t[0],y:n.t[1]});schrift(l(n.n),a,b,14,400,"#6b6350","rgba(227,220,196,.8)")}
    const w=wahl&&S.a(wahl),Z=w&&!zieht?S.ziele(w):new Map();
    for(const o of D.orte){const[a,b]=px(o);if(a<-60||b<-60||a>W+60||b>H+60)continue;const n=S?.z.ort[o.id],f=o.f,r=D.regeln.ziel.includes(o.id)?10:f?7.5:5;
      const q=Z.get(o.id);if(q){x.beginPath();x.arc(a,b,17,0,7);x.fillStyle=q.art==="zug"||q.art==="einnehmen"?"rgba(255,255,255,.45)":"rgba(200,50,30,.28)";x.fill();x.strokeStyle=q.art==="zug"||q.art==="einnehmen"?"#fff":"#c0301f";x.lineWidth=3;x.stroke()}
      if(o.id===ort||o.id===ziel){x.beginPath();x.arc(a,b,20,0,7);x.strokeStyle="#ffe25a";x.lineWidth=3;x.stroke()}
      x.fillStyle=farbe(n?n.s:o.s,o);x.strokeStyle="#fff8e4";x.lineWidth=1.6;x.beginPath();if(f){for(let i=0;i<8;i++){const e=i%2?r*.68:r*1.25;x.lineTo(a+Math.cos(i*.785+.785)*e,b+Math.sin(i*.785+.785)*e)}x.closePath()}else x.arc(a,b,r,0,7);x.fill();x.stroke();
      if(o.q&&(!n||n.s===o.s)){x.fillStyle="#ffe25a";x.beginPath();for(let i=0;i<10;i++){const e=i%2?1.7:4.2;x.lineTo(a+Math.sin(i*.628)*e,b-Math.cos(i*.628)*e)}x.closePath();x.fill()}
      if(n?.stoer>0){x.strokeStyle="#c0301f";x.lineWidth=2.5;x.beginPath();x.moveTo(a-9,b-9);x.lineTo(a+9,b+9);x.moveTo(a+9,b-9);x.lineTo(a-9,b+9);x.stroke()}}
    for(const o of D.orte){const[a,b]=px(o);if(a<-60||b<-60||a>W+60||b>H+60)continue;if(s>.62||o.w>=3||o.id===ort){const g=D.regeln.ziel.includes(o.id)?16:13,q=(o.lp||0);if(q){x.font=`600 ${g}px 'Source Sans 3',sans-serif`;schrift(l(o.n),a+q*(x.measureText(l(o.n)).width/2+13),b,g)}else schrift(l(o.n),a,b+(o.f?19:15),g)}
      if(!S)continue;const L=[0,1].map(q=>S.an(o.id,q)),zwei=L[0].length&&L[1].length;for(const q of[0,1])if(L[q].length)kachel(a+(zwei?(q?24:-24):0),b-22,q,L[q],!!wahl&&L[q].some(u=>u.id===wahl))}
    if(pfeil){const[a,b]=px(O(pfeil.von)),[e,g]=px(O(pfeil.nach)),v=Math.atan2(g-b,e-a);x.strokeStyle=D.seiten[pfeil.s].farbe;x.fillStyle=x.strokeStyle;x.lineWidth=6;x.beginPath();x.moveTo(a,b);x.lineTo(e-Math.cos(v)*20,g-Math.sin(v)*20);x.stroke();x.beginPath();x.moveTo(e-Math.cos(v)*6,g-Math.sin(v)*6);x.lineTo(e-Math.cos(v-.45)*24,g-Math.sin(v-.45)*24);x.lineTo(e-Math.cos(v+.45)*24,g-Math.sin(v+.45)*24);x.closePath();x.fill()}}
  function zeigeOrt(id){const[a,b]=px(O(id));if(a<50||b<60||a>W-50||b>H-50){vx=O(id).x;vy=O(id).y;grenzen()}}

  // ---- Spielstand
  const dran=()=>S.zwei!==3||S.dran===ich;
  // Live: nach jeder Tat den ganzen Stand schicken. lb = laufende Schlacht {o,A,an,z,f,fertig}. Danach selbst mit den gerundeten Zahlen weiterrechnen, damit beide genau dasselbe haben
  function melde(f){const T=S;if(T.z.log.length>50)T.z.log.splice(0,T.z.log.length-50);T.z=T.packe(T.z.log);A.live.sende({a:"k",i:D.id,an:T.dran,z:T.z,...(f?{f}:{}),...(lb?{b:lb}:{}),...(T.z.ende?{aus:1}:{})})}
  const sichere=(ph,f)=>{if(S.zwei===3)return melde(f);if(ph==="ich"&&S.z.log.length>120)S.z.log.splice(0,S.z.log.length-120);if(S.zwei!==zwei)return;A.merke(PLATZ(),{z:S.z,ph,meld,ich,code,wechsel})},stand=()=>{const g=A.lies(PLATZ(),null);return g?.z?.arm&&(!g.z.ende||g.ph==="code")?g:null};
  function leer(){wahl=ort=ziel=mit=menue=null;hinweis=""}

  // ---- Meldungen
  const name=s=>l(D.seiten[s].name),schl=b=>{const S1=b.sieg?b.s:1-b.s,o=l(O(b.o).n),v=[0,1].map(q=>`${name(q)} ${zahl(b.v[q])}`).join(", ");return A.lang()?`Battle of ${o}: ${name(S1)} won. Losses about: ${v}${b.gef>.5?`, plus ${zahl(b.gef)} captured`:""}.`:`Schlacht bei ${o}: ${name(S1)} ${D.seiten[S1].mehrzahl?"siegen":"siegt"}. Verluste etwa: ${v}${b.gef>.5?`, dazu ${zahl(b.gef)} Gefangene`:""}.`};
  function satz(b){const o=b.o&&l(O(b.o).n),e=A.lang();if(b.t==="schlacht")return schl(b);if(b.t==="sturm")return e?`Storming of ${o}: ${b.sieg?"successful":"repelled"}.`:`Sturm auf ${o}: ${b.sieg?"gelungen":"abgewehrt"}.`;
    if(b.t==="fall")return e?`Fortress ${o} surrenders, ${zahl(b.gef)} men become prisoners.`:`Die Festung ${o} gibt auf, ${zahl(b.gef)} Mann gehen in Gefangenschaft.`;
    if(b.t==="ort")return e?`${name(b.s)} took ${o}.`:`${o} gehört jetzt ${l(D.seiten[b.s].dativ)}.`;
    if(b.t==="neu")return e?`New for ${name(b.s)}: ${l(b.n)} (${zahl(b.m)} men) in ${o}.`:`Neu für ${l(D.seiten[b.s].dativ).replace(/^den /,"die ")}: ${l(b.n)} (${zahl(b.m)} Mann) in ${o}.`;
    if(b.t==="er"||b.t==="republik"||b.t==="wien"){const q=D.ereignisse.find(q=>q.id===(b.id||b.t));return q?l(q.text):""}
    if(b.t==="mass"&&b.k==="partisan"&&b.s!==ich)return e?`Irregulars cut the supplies at ${o||l(O(b.x).n)}.`:`Freischärler stören den Nachschub bei ${l(O(b.x).n)}.`;return""}
  const RANG={er:9,wien:9,republik:8,fall:6,schlacht:5,sturm:4,neu:3,mass:2,ort:1};
  function berichte(L){const o=new Map();for(const b of L)if(b.t==="ort")o.set(b.o,b);return L.filter(b=>b.t!=="marke"&&(b.t!=="ort"||(o.get(b.o)===b&&!L.some(q=>q!==b&&q.o===b.o&&["fall","schlacht","sturm"].includes(q.t))))).sort((a,b)=>RANG[b.t]-RANG[a.t]).filter(satz).slice(0,12)}

  // ---- Ablauf der Woche
  async function gegner(){const T=S;zieht=true;eile=false;leer();alt=null;sichere("gegner");zeig();
    for(const q of T.computer(1-ich)){if(S!==T)return false;
      if(q.zug){pfeil={von:q.von,nach:q.zug.o,s:1-ich};male();await pause(260);pfeil=null}
      else if(q.kampf){const P=q.kampf,von=P.A.map(i=>T.a(i)).find(a=>a.o!==P.o);if(von)pfeil={von:von.o,nach:P.o,s:P.s};zeigeOrt(P.o);male();const E=await new Promise(r=>{frage={P,r};zeig()});frage=null;pfeil=null;if(S!==T)return false;T.entscheide(P,E);hinweis=schl(T.z.log[T.z.log.length-1-[...T.z.log].reverse().findIndex(b=>b.t==="schlacht")]);zeig();await pause(900)}}
    zieht=false;hinweis="";return S===T}
  // Zu zweit: Zug beenden und an die andere Seite geben. Eine Marke im Verlauf merkt, was der andere schon gesehen hat
  const seit=s=>S.z.log.slice(S.z.log.findLastIndex(b=>b.t==="marke"&&b.s===s)+1);
  function uebergabe(){const T=S;if(T.zwei===3){leer();alt=lb=null;T.z.log.push({t:"marke",s:ich});if(ich===1)T.wocheEndet();if(!T.z.ende)T.dran=1-ich;meld=[];melde();return T.z.ende?schluss():zeig()}leer();alt=null;T.z.log.push({t:"marke",s:ich});if(ich===1)T.wocheEndet();if(T.zwei===2)return sende(T,1-ich);if(T.z.ende)return schluss();ich=1-ich;meld=berichte(seit(ich));wechsel=true;sichere("ich");blick();zeig()}
  async function sende(T,an){teil="code";code="";zeig();const c=await A.packe({a:"k",i:D.id,an,z:T.packe(seit(an).filter(b=>b.t!=="marke").slice(-60))});if(S!==T)return;code=c;sichere("code");if(A.da())zeig()}
  async function beende(neu){if(zieht||wechsel||!dran()||kampf)return;if(S.zwei)return uebergabe();const T=S;let ab=neu?0:T.z.log.length;
    if(ich===0){if(!await gegner())return;T.wocheEndet()}else{if(!neu)T.wocheEndet();if(!T.z.ende&&!await gegner())return}
    meld=berichte(T.z.log.slice(ab));leer();if(T.z.ende)return schluss();sichere("ich");if(A.da())zeig()}
  function schluss(){zieht=false;leer();teil="ende";A.merke(PLATZ(),null);if(S.z.ende.sieger===ich&&!S.zwei){const M=A.lies(SIEGE(),[-1,-1]);M[ich]=Math.max(M[ich],stufe);A.merke(SIEGE(),M)}if(A.da())zeig()}
  let pf=null;
  function nachTat(){if(S.z.ende){if(S.zwei===2)return sende(S,1-ich);if(S.zwei===3)melde();return schluss()}sichere("ich",pf);pf=null;zeig()}
  // Live-Schlacht im Feldzug: Beide bauen aus demselben Stand dasselbe Schlachtfeld. Der Angreifer rechnet das Ergebnis in den Feldzug um
  function oeffneSchlacht(q,wer){const P=S.plan(lb.o,lb.A.map(i=>S.a(i)));kampf={P,d:feldschlacht(S,P,D.felder),wer,zu:false};if(!q){const B=new Schlacht(kampf.d,-1,1);B.zugBeginnt(0);lb={...lb,an:0,z:B.stand()}}}
  function zeigSchlacht(){const K=kampf;return A.kampfLive({an:lb.an,z:lb.z,f:lb.f},K.wer===ich?0:1,{d:K.d,cb:()=>{kampf=null;if(S.z.ende)schluss();else{teil="karte";zeig()}},sende:q=>{lb={o:lb.o,A:lb.A,an:q.an,z:q.z,...(q.f?{f:q.f}:{})};loese();melde()}})}
  function loese(){if(lb.z.w===null||lb.fertig||kampf.wer!==ich)return false;const n=S.z.log.length;S.entscheide(kampf.P,feldergebnis(Schlacht.laden(kampf.d,lb.z)));lb.fertig=1;alt=null;leer();hinweis=S.z.log.slice(n).filter(b=>b.t==="schlacht").map(schl).join(" ");return true}
  function starte(P,cb){if(S.zwei===3){S.z=S.packe(S.z.log);lb={o:P.o,A:[...P.A]};alt=null;oeffneSchlacht(null,ich);melde();return zeigSchlacht()}const d=feldschlacht(S,P,D.felder);kampf={cb};A.kampf(d,P.s===ich?0:1,stufe,S.zwei,b=>{if(!b)return zeig();const q=kampf;kampf=null;q.cb(feldergebnis(b))})}
  function angriff(E){const P=S.plan(ziel,[...mit].map(i=>S.a(i)));const n=S.z.log.length;{const v=P.A.map(i=>S.a(i)).find(a=>a.o!==ziel);if(v)pf=[v.o,ziel]}lb=null;const los=E=>{S.entscheide(P,E);alt=null;leer();hinweis=S.z.log.slice(n).filter(b=>b.t==="schlacht").map(schl).join(" ");nachTat()};if(E==="selbst")starte(P,los);else los(S.wuerfle(P))}

  // ---- Bedienung
  function waehle(a){leer();wahl=a?a.id:null;ort=a?a.o:null;if(a)zeigeOrt(a.o);zeig()}
  function gehe(id){const a=S.a(wahl),q=S.ziele(a).get(id);if(!q||!dran())return false;if(q.art==="angriff"){ziel=id;ort=id;mit=new Set(S.moeglich(id,ich).map(b=>b.id));zeig();return true}
    const v=JSON.stringify(S.z),ao=a.o;lb=null;if(S.ziehe(a,id)){pf=[ao,id];alt=v;ort=id;hinweis=q.art==="belagern"?(A.lang()?`The siege of ${l(O(id).n)} begins.`:`Die Belagerung von ${l(O(id).n)} beginnt.`):"";nachTat()}return true}
  function tippe(a,b){if(teil!=="karte"||wechsel||zieht||hilfe||kampf||!S)return;let o=null,d=30;for(const p of D.orte){const[u,v]=px(p),L=S.an(p.id).length,e=Math.min(Math.hypot(u-a,v-b),L?Math.hypot((u-a)*.7,v-22-b):99);if(e<d){d=e;o=p}}
    if(!o){leer();return zeig()}if(!dran()){leer();ort=o.id;return zeig()}if(menue?.k&&menue.L.includes(o.id))return TU.massziel({x:o.id});if(wahl&&o.id!==S.a(wahl)?.o&&gehe(o.id))return;
    const L=S.an(o.id,ich);if(L.length)return waehle(L.find(u=>!u.fertig&&u.id!==wahl)||L[0]);leer();ort=o.id;zeig()}
  const offen=()=>S.z.arm.filter(a=>a.s===ich&&!a.fertig&&!a.drin);

  // ---- Ansichten
  function zeig(){A.bild("kampagne");B.dataset.teil=teil;c.setAttribute("aria-label",t("karte"));if(teil==="liste")return A.feld(`<h1>${t("liste")}</h1>${KAMPAGNEN.map(q=>`<button class="schlacht" data-a="kam" data-v="krieg" data-x="${q.id}"><b>${l(q.name)}</b><span>${l(q.zeit)}</span></button>`).join("")}`);if(!D)return;if(teil==="start")startbild();else if(teil==="ende")endbild();else if(teil==="code")A.feld(A.codebild(code,S.z.ende?`${t("siegerist")}: ${name(S.z.ende.sieger)}. ${grundtext(true)}`:""));else kartenbild();male()}
  function startbild(){const g=stand(),M=A.lies(SIEGE(),[-1,-1]);
    A.feld(`<div><h2 class="frage">${w("name")}</h2></div><p class="text">${w("lage")}</p>${g?`${knopf("weiter",t("weiter"),"gross")}<p class="leise">${zwei?t("mitwem")[zwei]:name(g.z.ich)}, ${(D.texte.runde?w("runde"):t("woche"))} ${g.z.r}/${D.runden}${zwei?"":", "+t("st")[g.z.stufe]}</p>`:""}<h3>${t("gegen")}</h3><div class="stufen ${A.live.kann()?"kr":""}">${(A.live.kann()?[0,1,3,2]:[0,1,2]).map(i=>knopf("art",t("mitwem")[i],"",`data-i="${i}" aria-pressed="${zwei===i}"`)).join("")}</div>${zwei?`<p class="stufentext">${zwei===3?t("liveT"):t("artT")[zwei]}</p>`:""}${zwei===2?A.codeknopf():""}<h3 ${zwei===1?"hidden":""}>${t("seite")}</h3><div class="wahl2" ${zwei===1?"hidden":""}>${D.seiten.map((s,i)=>knopf("seite",`<b>${l(s.name)}</b><span class="echt" data-w="${+(i!==D.leicht.seite)}">${t("war")[+(i!==D.leicht.seite)]}</span>${w("auftrag"+i)}${M[i]>=0?` <span class="leise">${t("gewonnen")}: ${t("st")[M[i]]}</span>`:""}`,"",`data-i="${i}" aria-pressed="${ich===i}"`)).join("")}</div>${zwei?`<h3>${t("kraft")}</h3><div class="stufen kr">${t("kr").map((s,i)=>knopf("fair",s,"",`data-i="${i}" aria-pressed="${fair===i}"`)).join("")}</div><p class="stufentext" aria-live="polite">${fair?t("kr1")(name(D.leicht.seite),D.fair||0):t("kr0")}</p>`:`<h3>${t("stufe")}</h3><div class="stufen">${t("st").map((s,i)=>knopf("stufe",s,"",`data-i="${i}" aria-pressed="${stufe===i}"`)).join("")}</div><p class="stufentext" aria-live="polite">${stufe===0?(ich===D.leicht.seite?t("st0")(D.leicht.plus):t("st0w")):stufe===1?t("st1"):t("st2")+(ich===D.leicht.seite?" "+t("st2v"):"")}</p>`}<details><summary>${t("daten")}</summary><p>${w("annahme")}</p><p>${D.quellen.map(q=>`<a href="${q[1]}" target="_blank" rel="noopener">${q[0]}</a>`).join("<br>")}</p></details>${knopf("los",t(zwei===3?"liveLos":g?"neu":"los"),g?"":"gross")}`)}
  function ortinfo(id){const o=O(id),n=S.z.ort[id],f=o.f,G=S.an(id).filter(a=>a.s!==ich);return`<p class="leise">${n.s===2?t("neutral"):name(n.s)}${o.q&&n.s===o.s?`. ${t("lager")}`:""}</p>${f?`<p>${t("festung")}${S.belagert(id)?`, ${t("belagert")}`:""}. ${t("besatz")}: ${zahl(n.b)}. ${t("mauer")}: ${Math.max(0,Math.round(n.mauer))} %. ${t("vorrat")} ${Math.max(1,Math.round(n.v/Math.max(.6,Math.min(1.6,S.innen(id)/f.norm))))} ${t("wochen")}.</p>`:""}${G.length?`<p>${G.map(a=>`${an(a)}: ${zahl(a.m)} ${t("mann")}`).join("<br>")}</p>`:""}`}
  function plantext(P){const p=P.s===ich?P.p:1-P.p;return`${t("chance")} <b>${Math.max(2,Math.min(98,Math.round(p*20)*5))} %</b>`}
  function kartenbild(){if(hilfe)return A.feld(`<h2 class="frage">${t("anl")}</h2><p><b>${w("auftrag"+ich)}</b></p><ol>${t("regeln").map(r=>`<li>${r}</li>`).join("")}</ol>${knopf("hilfezu",t("ok"),"gross")}`);
    if(wechsel)return A.feld(`<h2 class="frage">${t("dran")(name(ich))}</h2><p>${t("gib")}</p><p><b>${w("auftrag"+ich)}</b></p>${knopf("bereit",t("bereit"),"gross")}`);
    const z=S.z,balken=`<div class="heer willen"><p>${t("wille")}</p>${[0,1].map(i=>`<div>${name(i)}: ${Math.round(z.will[i])}<div class="balken"><i style="width:${z.will[i]}%;background:color-mix(in srgb,${D.seiten[i].farbe} 62%,white)"></i></div></div>`).join("")}</div>`,fuss=(...b)=>`<div class="knopf">${b.join("")}</div>`;
    let I="",U="";const selbst=S.zwei!==2,kampfknopf=fuss(knopf("rechne",t("rechnen")),knopf("selbst",t("selbst"),"haupt"));
    if(!dran()){I=`<p><b>${t("zieht")(name(1-ich))}</b></p>${ort?`<h3>${l(O(ort).n)}</h3>${ortinfo(ort)}`:meld.length?`<ul class="text">${meld.map(b=>`<li>${satz(b)}</li>`).join("")}</ul>`:""}`}
    else if(kampf){I=`<p>${t("laeuft")}</p>`;U=fuss(knopf("fort",t("fort"),"haupt"))}
    else if(frage){const P=frage.P,L=q=>q.map(i=>S.a(i)).map(a=>`${an(a)} (${zahl(a.m)})`).join(", ");I=`<h3>${t("abwehr")} ${l(O(P.o).n)}</h3><p>${L(P.A)} → ${L(P.V)}</p><p>${plantext(P)}</p>`;U=kampfknopf}
    else if(zieht){I=`<p>${hinweis||t("gegner")}</p>`;U=fuss(knopf("schnell",t("schnell")))}
    else if(menue){const K=Object.keys(S.K.massnahmen[ich]),MT=q=>S.mass(q,ich).text||X.M[q];
      if(menue.k){I=`<h3>${l(MT(menue.k)[0])}: ${t("fuer")}</h3><div class="wahl2">${menue.L.map(q=>knopf("massziel",typeof q==="number"?`${an(S.a(q))}, ${l(O(S.a(q).o).n)} (${zahl(S.a(q).m)})`:l(O(q).n),"",`data-x="${q}"`)).join("")}</div>`}
      else I=`<h3>${t("mass")}. ${t("mittel")}: ${z.mittel[ich]}</h3><div class="wahl2">${K.map(q=>knopf("massnahme",`<b>${l(MT(q)[0])} · ${S.preis(q,ich)}</b>${l(MT(q)[1])}`,"",`data-k="${q}" ${S.kannMassnahme(q,ich).length?"":"disabled"}`)).join("")}</div>${S.K.zeiger?`<p class="leise">${l(S.K.zeiger.name)}: ${Math.round(z.hilfe)} %</p>`:""}`;U=fuss(knopf("massab",t(menue.k?"abbr":"zu"),"haupt"))}
    else if(ziel){const L=S.moeglich(ziel,ich),P=mit.size?S.plan(ziel,[...mit].map(i=>S.a(i))):null;I=`<h3>${t("angriff")} ${l(O(ziel).n)}</h3><p>${t("dort")}: ${S.feinde(ziel,ich).map(a=>`${an(a)} (${zahl(a.m)})`).join(", ")}</p><p class="leise">${t("wer")}</p><div class="mitmacher">${L.map(a=>knopf("mit",`${mit.has(a.id)?"✓ ":""}${an(a)} (${zahl(a.m)})`,"",`data-i="${a.id}" aria-pressed="${mit.has(a.id)}"`)).join("")}</div>${P?`<p>${plantext(P)}</p>`:""}`;U=fuss(knopf("ab",t("abbr")),knopf("rechne",t("rechnen"),selbst?"":"haupt",P?"":"disabled"),selbst?knopf("selbst",t(S.zwei===3?"gegenein":"selbst"),"haupt",P?"":"disabled"):"")}
    else{const a=wahl&&S.a(wahl);
      if(a){const L=S.an(a.o,ich),Z=S.ziele(a),bel=O(a.o).f&&z.ort[a.o].s!==ich&&!a.drin&&!a.fertig,sp=bel&&S.sturmplan(a.o,L.filter(b=>!b.fertig)),E=[];
        if(!a.fertig&&!a.drin&&a.m>=16)E.push(knopf("teilen",t("teilen")));if(L.length>1&&L.some(b=>b!==a&&b.drin===a.drin))E.push(knopf("verein",t("verein")));if(bel)E.push(knopf("sturm",`${t("sturm")} (${Math.max(2,Math.min(98,Math.round(sp.p*20)*5))} %)`));if(a.drin&&S.kannAngreifen(a,a.o))E.push(knopf("ausfall",t("ausfall")));
        I=`${L.length>1?`<div class="mitmacher">${L.map(b=>knopf("armee",`${an(b)} ${Math.round(b.m)}`,"",`data-i="${b.id}" aria-pressed="${b===a}"`)).join("")}</div>`:""}<h3>${an(a)}${a.g?`, ${a.g}`:""}</h3><p class="leise">${l(O(a.o).n)}. ${zahl(a.m)} ${t("mann")}, ${t("moral")} ${Math.round(a.mo)} %, ${t("wert")} ${guete(a.q)}</p>${a.not?`<p><b class="warn">${t("not")}</b></p>`:""}<p>${hinweis||t(a.drin?"drin":a.fertig?"fertig":"zieh")}</p>${E.length?`<div class="mitmacher">${E.join("")}</div>`:""}${bel?ortinfo(a.o):""}${Z.size?`<details><summary>${t("ziele")}</summary><div class="mitmacher">${[...Z].map(([o,q])=>knopf("gehe",`${l(O(o).n)}: ${l(X.art[q.art])}`,"",`data-o="${o}"`)).join("")}</div></details>`:""}`}
      else if(ort)I=`<h3>${l(O(ort).n)}</h3>${ortinfo(ort)}`;
      else I=`${hinweis?`<p>${hinweis}</p>`:""}${S.zwei?`<p><b>${t("dran")(name(ich))}</b></p>`:""}<p class="leise">${t(offen().length?"tipp":"alle")}</p>${meld.length?`<h3>${t("bericht")}</h3><ul class="text">${meld.map(b=>`<li>${satz(b)}</li>`).join("")}</ul>`:""}<h3>${t("echt")}</h3><p class="text">${l(D.wochen[z.r-1])}</p>`;
      U=fuss(alt?knopf("undo",t("zurueck")):knopf("naechste",t("naechste"),"",offen().length?"":"disabled"),knopf("mass",`${t("mass")} (${z.mittel[ich]})`),knopf("ende",t(S.zwei?"zugende":"ende"),"haupt"))}
    A.feld(`${balken}<div class="lage" aria-live="polite">${I}</div>${U}`)}
  const grundtext=g=>{const e=S.z.ende;return X.grund[e.grund]?X.grund[e.grund][A.lang()][g?0:1]:w("ende_"+(e.grund==="paris"?"ziel":e.grund)+(e.grund==="zeit"?"":e.sieger)+(g?"":"_verloren"))||w("ende_"+e.grund)};
  function endbild(){const z=S.z,e=z.ende,gew=e.sieger===ich,v=z.stat,rd=m=>`${t("rund")} ${zahl(m)}`,R=D.real;
    const Z=[[t("sieger"),name(e.sieger),name(1-D.leicht.seite)],[t("zeitp"),tag(e.r+(e.grund==="zeit"?1:0)),l(R.ende)],...D.ereignisse.filter(q=>q.echt).map(q=>[l(q.kurz),z.er[q.id]?tag(z.er[q.id]):t("nie"),l(q.echt)]),...[0,1].map(i=>[`${t("verl")}, ${name(i)}`,rd(v.verlust[i]),l(R.verlust[i])]),...[0,1].map(i=>[`${t("gef")}, ${name(i)}`,rd(v.gef[i]),l(R.gef[i])]),...Object.entries(R.orte||{}).map(([o,q])=>[l(O(o).n),z.ort[o].s===2?t("neutral"):name(z.ort[o].s),l(q)])];
    A.feld(`<div><h1>${S.zwei===1?`${t("siegerist")}: ${name(e.sieger)}`:t(gew?"sieg":"nied")}</h1><p>${grundtext(gew||S.zwei===1)}</p></div><table class="vergleich"><thead><tr><th></th><th>${t(S.zwei===1?"eurer":"deiner")}</th><th>${t("real")}</th></tr></thead><tbody>${Z.map(q=>`<tr><th scope="row">${q[0]}</th><td>${q[1]}</td><td>${q[2]}</td></tr>`).join("")}</tbody></table><p class="text">${w("realtext")}</p>${knopf("nochmal",t("nochmal"),"gross")}${knopf("heim",t("andere"))}`)}

  const TU={krieg(d){lade(d.x)},seite(d){ich=+d.i;zeig()},stufe(d){stufe=+d.i;zeig()},art(d){zwei=+d.i;zeig()},fair(d){fair=+d.i;zeig()},bereit(){wechsel=false;sichere("ich");zeig()},heim(){A.heim()},nochmal(){if(S?.zwei===3)A.live.verlasse();S=null;teil="start";zeig()},
    los(){S=new Feldzug(D,zwei?D.leicht.seite:ich,zwei?(fair?3:1):stufe);S.zwei=zwei;wechsel=false;code="";if(zwei===1)ich=0;kampf=frage=pfeil=null;zieht=false;meld=[];alt=null;leer();teil="karte";hilfe=!A.lies("ww_spiele_feldzughilfe",0);blick();if(zwei===3){const T=S;T.z=T.packe([]);S=null;hilfe=false;lb=null;teil="start";return A.live.erstelle({a:"k",i:D.id,an:0,z:T.z},ich)}if(zwei){if(zwei===2&&ich===1)return sende(S,0);sichere("ich");return zeig()}if(ich===1&&!hilfe)beende(true);else{sichere(ich===1?"gegner":"ich");zeig()}},
    weiter(){if(S&&S.zwei===zwei&&!S.z.ende&&(zieht||kampf)){ich=zwei?ich1:S.z.ich;stufe=S.z.stufe;teil="karte";return zeig()}const g=stand();if(!g)return zeig();S=new Feldzug(D,g.z.ich,g.z.stufe,g.z);S.zwei=zwei;ich=zwei?g.ich:g.z.ich;if(!zwei)stufe=g.z.stufe;code=g.code||"";wechsel=!!g.wechsel;kampf=frage=pfeil=null;zieht=false;alt=null;meld=g.meld||[];leer();teil="karte";blick();if(zwei&&g.ph==="code"){teil="code";zeig()}else if(g.ph==="gegner")fortsetzen();else zeig()},
    hilfe(){hilfe=true;zeig()},hilfezu(){hilfe=false;const neu=!A.lies("ww_spiele_feldzughilfe",0);A.merke("ww_spiele_feldzughilfe",1);if(!S.zwei&&neu&&ich===1&&S.z.r===1&&!S.z.dran&&!zieht){S.z.dran=1;return beende(true)}zeig()},
    schnell(){eile=true},ende:()=>beende(),ab(){leer();zeig()},
    naechste(){const L=offen(),i=L.findIndex(a=>a.id===wahl);waehle(L[(i+1)%L.length]||null)},armee(d){waehle(S.a(+d.i))},gehe(d){gehe(d.o)},mit(d){const i=+d.i;mit.has(i)?mit.delete(i):mit.add(i);zeig()},
    undo(){if(alt){S.z=JSON.parse(alt);alt=null;leer();sichere("ich");zeig()}},
    teilen(){const v=JSON.stringify(S.z),b=S.teile(S.a(wahl));if(b){alt=v;sichere("ich")}zeig()},verein(){const v=JSON.stringify(S.z);let a=S.a(wahl);for(const b of S.an(a.o,ich))if(b!==a)a=S.vereine(a,b)||a;wahl=a.id;alt=v;sichere("ich");zeig()},
    ausfall(){ziel=S.a(wahl).o;mit=new Set(S.moeglich(ziel,ich).map(b=>b.id));zeig()},
    sturm(){lb=null;const o=S.a(wahl).o,n=S.z.log.length;S.stuerme(S.sturmplan(o,S.an(o,ich).filter(b=>!b.fertig)));alt=null;leer();hinweis=S.z.log.slice(n).filter(b=>b.t==="sturm").map(b=>`${satz(b)} ${t("verl")}: ${zahl(b.v[ich])}.`).join(" ");nachTat()},
    selbst(){if(frage){const q=frage;starte(q.P,E=>q.r(E))}else angriff("selbst")},rechne(){if(frage)frage.r(S.wuerfle(frage.P));else angriff()},fort(){A.fort()},
    mass(){leer();menue={};zeig()},massab(){menue=menue.k?{}:null;zeig()},massnahme(d){const L=S.kannMassnahme(d.k,ich);if(!L.length)return;if(L[0]===""){tat(d.k,"")}else{menue={k:d.k,L};zeig()}},massziel(d){const q=menue.L.find(v=>String(v)===d.x);if(q!==undefined)tat(menue.k,q)}};
  function tat(m,q){const v=JSON.stringify(S.z);if(S.massnahme(m,ich,q))alt=v;menue={};nachTat()}
  async function fortsetzen(){if(ich===1){if(!await gegner())return}else{if(!await gegner())return;S.wocheEndet()}meld=berichte(S.z.log.slice(-25));leer();if(S.z.ende)return schluss();sichere("ich");if(A.da())zeig()}
  {const Z=new Map();let weg=0,ab=0;const pos=e=>{const r=c.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]},d2=()=>{const[a,b]=[...Z.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])};
    c.addEventListener("pointerdown",e=>{try{c.setPointerCapture(e.pointerId)}catch{}weg=Z.size?99:0;Z.set(e.pointerId,pos(e));if(Z.size===2)ab=d2()});
    c.addEventListener("pointermove",e=>{const a=Z.get(e.pointerId);if(!a||!D)return;const b=pos(e);Z.set(e.pointerId,b);if(Z.size===1){weg+=Math.hypot(b[0]-a[0],b[1]-a[1]);if(weg<9)return;vx-=(b[0]-a[0])/sk();vy-=(b[1]-a[1])/sk();grenzen();male()}else{const n=d2();if(ab)zoome(n/ab);ab=n}});
    c.addEventListener("pointerup",e=>{const a=Z.get(e.pointerId);Z.delete(e.pointerId);if(a&&!Z.size&&weg<9)tippe(...pos(e))});c.addEventListener("pointercancel",e=>Z.delete(e.pointerId));
    c.addEventListener("wheel",e=>{e.preventDefault();zoome(Math.exp(-e.deltaY*.0016))},{passive:false});
    c.addEventListener("keydown",e=>{const q=60/sk(),T={ArrowLeft:[-q,0],ArrowRight:[q,0],ArrowUp:[0,-q],ArrowDown:[0,q]}[e.key];if(T){vx+=T[0];vy+=T[1];grenzen();male()}else if(e.key==="+")zoome(1.3);else if(e.key==="-")zoome(1/1.3);else return;e.preventDefault()})}
  // Krieg laden, dazu die Schlachtfelder, die er mitbenutzt
  const DA={};async function lade(id){teil="start";const jetzt=aktiv=id;S=kampf=frage=null;zieht=false;D=null;A.bild("kampagne");B.dataset.teil=teil;if(!DA[id]){A.feld(`<p>${t("laden")}</p>`);try{const d=await A.hole("kampagnen/"+id+".json");d.felder={};for(const n of new Set(d.orte.map(o=>o.schlacht).filter(Boolean)))d.felder[n]=await A.hole("schlachten/"+n+".json");DA[id]=d}catch(e){if(A.da())A.feld(`<p>${t("fehler")}</p><button class="gross" data-a="spiel" data-s="kampagne">${t("erneut")}</button>`);return}}
    if(aktiv!==jetzt)return;D=DA[id];formen();document.fonts?.load("600 13px 'Source Sans 3'").then(male,()=>{});if(A.da()){zeig();groesse()}}
  let aktiv=null,ich1=0;
  function zoome(f){if(!D)return;k=Math.max(1,Math.min(7,k*f));grenzen();male()}
  return{zoome,zeig,tun(v,d){TU[v]?.(d)},
    kopf(){return teil==="karte"&&S?`${knopf("hilfe","?","",`aria-label="${t("anl")}" ${hilfe?"hidden":""}`)} <span class="nowrap"><span class="breit">${(D.texte.runde?w("runde"):t("woche"))} </span><b>${S.z.r}</b>/${D.runden} · ${tag(S.z.r,1)}</span>`:""},
    zurueck(){if(S?.zwei===3){A.live.verlasse();S=kampf=lb=null;zwei=0;return false}if(hilfe&&S?.z.r>1){hilfe=false;zeig();return true}hilfe=false;if(teil==="karte"||teil==="code"){ich1=ich;eile=!frage&&!kampf;teil="start";zeig();return true}if(teil==="ende"){S=null;teil="start";zeig();return true}if(teil==="start"&&KAMPAGNEN.length>1){aktiv=null;teil="liste";S=D=null;zeig();return true}return false},
    // Code vom Mitspieler: q = {i, an, z}
    async laden(q){if(!KAMPAGNEN.some(k=>k.id===q.i)||q.an!==0&&q.an!==1)throw new Error("Code");await lade(q.i);if(!D)throw new Error("Netz");const z=Feldzug.pruefe(D,q.z);zwei=2;S=new Feldzug(D,z.ich,z.stufe,z);S.zwei=2;ich=q.an;wechsel=false;code="";hilfe=false;leer();alt=null;meld=berichte(z.log);if(z.ende)return schluss();teil="karte";blick();sichere("ich");zeig()},
    // Live: Stand q vom Mitspieler (oder der eigene nach dem Neuladen), i = meine Seite
    async live(q,i){if(!KAMPAGNEN.some(k=>k.id===q.i)||q.an!==0&&q.an!==1)throw new Error("Code");if(D?.id!==q.i||!F){await lade(q.i);if(D?.id!==q.i)throw new Error("Netz")}const z=Feldzug.pruefe(D,q.z),erst=S?.zwei!==3;if(erst)kampf=null;
      S=new Feldzug(D,z.ich,z.stufe,z);S.zwei=zwei=3;S.dran=q.an;ich=i;leer();alt=null;wechsel=hilfe=zieht=false;frage=pfeil=null;meld=berichte(seit(ich));if(erst)blick();const b=q.b,zahl=v=>Number.isInteger(v);
      if(b&&!(b.fertig&&!kampf)){const s=q.an;if(typeof b.o!=="string"||!S.O[b.o]||!Array.isArray(b.A)||!b.A.length||!b.A.every(zahl))throw new Error("Code");lb=b;
        if(!kampf||!b.fertig&&(kampf.P.o!==b.o||kampf.zu)){const M=S.moeglich(b.o,s).map(a=>a.id);if(!b.A.every(i=>M.includes(i)))throw new Error("Code");oeffneSchlacht(b,s)}
        if(kampf.zu)return;if(b.z?.w!==null)kampf.zu=true;if(!b.fertig&&b.z.w!==null&&kampf.wer===ich){await zeigSchlacht();loese();return melde()}return zeigSchlacht()}
      lb=null;if(kampf?.zu)return; // das Ende der Schlacht steht noch auf dem Bildschirm
      kampf=null;if(z.ende)return schluss();teil="karte";A.karte();const f=q.f;if(Array.isArray(f)&&S.O[f[0]]&&S.O[f[1]]){pfeil={von:f[0],nach:f[1],s:q.an};zeigeOrt(f[1]);setTimeout(()=>{pfeil=null;male()},1100)}zeig()},
    async auf(){zwei=0;if(S?.zwei===3)S=kampf=lb=null;if(KAMPAGNEN.length>1){teil="liste";D=S=null;return zeig()}return lade(KAMPAGNEN[0].id)},
    _:()=>({S,D,px,wahl,zwei,wechsel,code,ich,ziel,zieht,frage,kampf,teil,rect:c.getBoundingClientRect()})}
}

/* Live zu zweit: Einer erstellt ein Spiel, der andere tritt mit fuenf Ziffern bei. Danach steht bei beiden immer derselbe Spielstand.
   Jeder zeigt dem anderen dauernd den neuesten Stand, den er kennt (Nummer n, Text c). Der hoehere gewinnt. Darum ist nach einem Abbruch oder Neuladen alles von selbst wieder da.
   Die Verbindung ist austauschbar: NETZ.NAME = {da(), auf(code, hoere, rolle), hinweis?} -> {setze(f,c), zu()}; hoere(Liste der anderen: {t,r,s,m,n,c}) bzw. hoere(null,Grund) */

const NETZ={};
// Verbindung ueber Claude (Faehigkeit "room"): nur wer angemeldet und eingeladen ist. Hoechstens 4 KB je Raum, darum auf drei Raeume verteilt
NETZ.room={da:()=>!!window.claude?.use,async auf(code,hoere){const K=3,MAX=3000,frist=(p,ms)=>Promise.race([p,new Promise((_,n)=>setTimeout(()=>n(new Error("frist")),ms))]);
  const R=await frist(window.claude.use("room"),15000);if(!R)throw new Error("kein");const Q=await frist(Promise.all([0,1,2].map(i=>R.join(`ww-${code}-${i}`))),15000),eigen=new Set();let zu=false,weg=0;
  const sammle=()=>{if(zu)return;const M=new Map();Q.forEach((q,i)=>{for(const p of q.peers()){if(p.sameTab||p.kind==="agent")continue;const v=p.presence;if(typeof v?.t!=="string"||v.t.length>40||eigen.has(v.t))continue;const o=M.get(p.peer)||{t:v.t,T:[],V:[]};if(i===0)Object.assign(o,{r:v.r,s:v.s,m:v.m,n:v.n,k:v.k,erst:true});o.T[i]=typeof v.c==="string"?v.c:"";o.V[i]=v.n;M.set(p.peer,o)}});
    hoere([...M.values()].filter(o=>o.erst).map(o=>{const ganz=Number.isInteger(o.n)&&o.k>=0&&o.k<=K&&Array.from({length:o.k},(_,i)=>o.V[i]===o.n).every(Boolean);return{t:o.t,r:o.r,s:o.s,m:o.m,n:ganz?o.n:-1,c:ganz?o.T.slice(0,o.k).join(""):""}}))};
  const ab=Q.map(q=>q.onPeers(sammle,e=>{if(!zu)hoere(null,e.code)}));ab.push(Q[0].onConnection(b=>{clearTimeout(weg);if(!b)weg=setTimeout(()=>{if(!zu)hoere([])},2500);else sammle()}));
  return{setze(f,c){eigen.add(f.t);const k=Math.ceil(c.length/MAX);if(k>K)throw new Error("zu gross");return Promise.all(Q.map((q,i)=>q.presence({t:f.t,n:f.n,c:c.slice(i*MAX,(i+1)*MAX)||null,...(i?{}:{r:f.r,s:f.s,m:f.m||null,k})}))).catch(()=>{})},zu(){zu=true;clearTimeout(weg);ab.forEach(f=>f());Q.forEach(q=>q.leave().catch(()=>{}))}}}};

// Verbindung ueber PeerJS (nur worldwap.de): der Vermittler macht die beiden Geraete bekannt, danach reden sie direkt miteinander. window.WWPEER={u:Programmdatei, wer:Name, stun:Adresse} setzt website/bauen.py.
// hinweis: vor der ersten Verbindung eines Spiels steht der Hinweis zur IP-Adresse. Der STUN-Dienst (sagt einem Geraet seine eigene IP-Adresse) kommt aus einstellungen.json und steht im Hinweis; eine Weiterleitung (TURN) gibt es nicht mehr, PeerJS hat sie eingestellt: in strengen Netzen klappt es darum nicht ("strikt"). Der Stand geht nur an den Mitspieler, nicht an Dritte
NETZ.peer={da:()=>!!window.WWPEER&&!window.claude?.use,hinweis:true,async auf(code,hoere,rolle){const W=window.WWPEER,id=`worldwap-${code}`,wirt=rolle==="host",B=new Map(),T=4000;
  if(!window.Peer)await new Promise((ok,n)=>{const e=window.document.createElement("script");e.src=W.u;e.onload=ok;e.onerror=()=>{e.remove();n(new Error("netz"))};window.document.head.appendChild(e)});
  let F=null,C="",zu=false,je=false,fehl=0,peer=null,mal=0,ruhe=0,uhr=0;const text=(x,n)=>typeof x==="string"&&x.length<=n;
  const melde=()=>{if(!zu)hoere([...B.values()].filter(b=>b.v).map(b=>b.v))},weg=(q,egal)=>{const b=B.get(q);if(B.delete(q)){if(!b.auf&&!je&&!egal&&!wirt&&++fehl>1&&!zu)return hoere(null,"strikt");try{q.close()}catch{}if(b.v)melde()}};
  const schick=q=>{if(!F||!q.open)return;const v=B.get(q)?.v;if(wirt&&!v)return;const c=!wirt||v.t===F.m;try{q.send({t:F.t,r:F.r,s:F.s,m:F.m||null,n:c?F.n:0,c:c?C:""})}catch{}};
  const nimm=q=>{const b={z:Date.now(),v:null};B.set(q,b);q.on("open",()=>{b.z=Date.now();b.auf=je=true;schick(q)});q.on("close",()=>weg(q));q.on("error",()=>weg(q));
    q.on("data",d=>{if(zu||!B.has(q))return;b.z=Date.now();if(!d||d.p||!text(d.t,40)||!text(d.c,20000)||!Number.isSafeInteger(d.n))return;const erst=!b.v;b.v={t:d.t,r:wirt?"gast":"host",s:d.s,m:d.m,n:d.n,c:d.c};if(erst)for(const[o,x]of[...B])if(o!==q&&x.v?.t===d.t)weg(o);melde();if(erst&&wirt)schick(q)})};
  const ruf=()=>{if(!wirt&&!B.size&&peer.open)nimm(peer.connect(id,{reliable:true,serialization:"json"}))};
  return new Promise((ok,nein)=>{let fertig=false,besetzt=false;
    const ende=()=>{zu=true;clearInterval(uhr);clearTimeout(frist);window.document.removeEventListener("visibilitychange",wach);for(const q of[...B.keys()])try{q.close()}catch{}B.clear();try{peer?.destroy()}catch{}};
    const aus=()=>{if(!fertig&&!zu){ende();nein(new Error("netz"))}};let frist=setTimeout(()=>{if(besetzt)frist=setTimeout(aus,60000);else aus()},20000);
    const netz={setze(f,c){F=f;C=c;for(const q of B.keys())schick(q)},zu:ende};
    function start(){peer=new window.Peer(wirt?id:`worldwap-g-${Array.from(crypto.getRandomValues(new Uint32Array(3)),n=>n.toString(36)).join("")}`,{debug:0,config:{iceServers:W.stun?[{urls:W.stun}]:[]},...W.o});const p=peer;
      p.on("open",()=>{if(zu||p!==peer)return;mal=0;if(!fertig){fertig=true;clearTimeout(frist);ok(netz)}ruf()});
      p.on("connection",q=>{if(zu||!wirt||B.size>5)q.on("open",()=>q.close());else nimm(q)});
      p.on("error",e=>{if(zu||p!==peer)return;if(e.type==="unavailable-id")besetzt=true;else if(e.type==="peer-unavailable"){for(const[q,b]of[...B])if(!q.open&&!b.v)weg(q,true)}else if(!fertig)aus()})}
    // Herzschlag: erkennt abgerissene Verbindungen und baut sie neu auf, mit wachsenden Pausen
    function takt(){if(zu)return;const j=Date.now();for(const[q,b]of[...B])if(j-b.z>(q.open?13000:20000))weg(q);else if(q.open)try{q.send({p:1})}catch{}
      if(ruhe-->0)return;if(peer.destroyed||peer.disconnected||!wirt&&!B.size){ruhe=Math.min(mal++,5);if(peer.destroyed)start();else if(peer.disconnected)peer.reconnect();else ruf()}}
    const wach=()=>{if(!window.document.hidden){ruhe=0;takt()}};window.document.addEventListener("visibilitychange",wach);uhr=setInterval(takt,T);start()})}};

function Live(A){const PL="ww_spiele_live",X={
    titel:["Live-Spiel","Live game"],warte:["Dein Mitspieler tippt diese fünf Ziffern unter Minispiele bei „Spiel beitreten“ ein. Dann geht es von selbst los.","The other player types these five digits under Mini-games at “Join a game”. The game then starts by itself."],
    verbinde:["Verbindung wird aufgebaut …","Connecting …"],suche:["Das Spiel wird gesucht. Dein Mitspieler muss WorldWap offen haben.","Looking for the game. The other player must have WorldWap open."],
    da:["Mitspieler verbunden","Other player connected"],weg:["Mitspieler gerade nicht verbunden. Der Spielstand bleibt erhalten.","Other player not connected right now. The game is kept."],ab:["Keine Verbindung","No connection"],
    kein:["Die Live-Verbindung geht hier nicht. Du musst bei Claude angemeldet sein, und der Besitzer der Seite muss dich über „Teilen“ persönlich eingeladen haben. Der öffentliche Link reicht dafür nicht. Ohne Anmeldung geht es auf worldwap.de.","The live connection does not work here. You must be signed in to Claude, and the owner of the page must have invited you personally through “Share”. The public link is not enough. On worldwap.de it works without signing in."],
    fehler:["Die Verbindung hat nicht geklappt. Prüfe dein Internet und versuche es noch einmal.","The connection failed. Check your internet connection and try again."],strikt:["Eure beiden Netze lassen keine direkte Verbindung zu. Probiert es im selben WLAN oder spielt „Zu zweit, per Nachricht“.","Your two networks do not allow a direct connection. Try the same Wi-Fi or play “Two players, by message”."],voll:["In diesem Spiel sind schon zwei Spieler. Prüfe die fünf Ziffern.","This game already has two players. Check the five digits."],
    kaputt:["Der Spielstand deines Mitspielers passt nicht zu dieser Fassung. Ladet beide die Seite neu.","The other player's game does not match this version. Both of you should reload the page."],hinweis:["Beim Live-Spielen verbinden sich eure beiden Geräte direkt. Dabei helfen die kostenlosen Dienste PeerJS und {wer}.","In a live game your two devices connect directly, with help from the free services PeerJS and {wer}."],
    hinweisIP:["<b>Dein Mitspieler, PeerJS und {wer} können dabei deine IP-Adresse sehen.</b> Sie verrät grob deine Region und deinen Internetanbieter. Spiel deshalb am besten nur mit Leuten, die du kennst.","<b>The other player, PeerJS and {wer} can see your IP address.</b> It roughly reveals your region and your internet provider. So it is best to play only with people you know."],
    hinweisO:["Ohne Verbindung geht es auch: Wähle beim Erstellen „Zu zweit, per Nachricht“.","It also works without a connection: choose “Two players, by message” when you create a game."],ja:["Verstanden, verbinden","OK, connect"],schutz:["Datenschutz","Privacy"],nochmal:["Noch einmal versuchen","Try again"],kopiere:["Ziffern kopieren","Copy digits"]},t=k=>X[k][A.lang()];
  let V=null,netz=null,status="",laeuft=Promise.resolve(),folge=0;
  const neu=()=>crypto.getRandomValues(new Uint32Array(3)).reduce((s,n)=>s+n.toString(36),""),sichere=()=>A.merke(PL,V&&{code:V.code,r:V.r,t:V.t,s:V.s,n:V.n,c:V.c,m:V.m,aus:V.aus,ok:V.ok});
  const sag=()=>{if(V&&V.c)netz?.setze(V,V.c);else if(V)netz?.setze(V,"")},zeig=()=>{if(V?.offen==="warte")A.seite(seite());else A.status()};
  function trenne(){folge++;netz?.zu();netz=null;if(V)V.da=false}
  async function verbinde(){trenne();const f=folge;status="verbinde";zeig();const N=Object.values(NETZ).find(n=>n.da());if(N?.hinweis&&!V.ok){status="hinweis";V.offen="warte";return zeig()}try{if(!N)throw new Error("kein");const q=await N.auf(V.code,(L,grund)=>f===folge&&hoere(L,grund),V.r);if(f!==folge)return q.zu();netz=q;status="suche";sag();zeig()}catch(e){if(f!==folge)return;status=/^(kein|not_granted|not_permitted|revoked|capability)/.test(e.code||e.message)?"kein":"fehler";zeig()}}
  function hoere(L,grund){if(!V)return;if(!L){trenne();status=grund==="strikt"?"strikt":/^(not_|revoked|capability)/.test(grund)?"kein":"fehler";return zeig()}
    const vor=V.da+status;let p;if(V.r==="host"){const G=L.filter(q=>q.r==="gast"&&(q.t===V.m||!q.c));p=G.find(q=>q.t===V.m);if(!p&&G.length){p=G[0];V.m=p.t;sichere();sag()}}else{const H=L.filter(q=>q.r==="host");p=H.find(q=>q.t===V.h)||H[0];if(p){V.h=p.t;if(p.m&&p.m!==V.t){trenne();status="voll";return zeig()}if(p.m!==V.t)p=null}}
    V.da=!!p;status=p?"da":V.c&&V.offen!=="warte"?"weg":"suche";if(p&&p.n>V.n&&p.c)hole(p);else if(p&&V.offen==="warte"&&V.c)oeffne();if(vor!==V.da+status)zeig()}
  // Neueren Stand des Mitspielers uebernehmen; alles der Reihe nach
  function hole(p){const v=V;laeuft=laeuft.then(async()=>{if(V!==v||p.n<=Math.max(v.n,v.z||0))return;let q;try{q=await A.entpacke(p.c);if(V!==v)return;if(v.s===undefined||v.s===null){if(p.s!==0&&p.s!==1)throw new Error("Code");v.s=1-p.s}v.n=v.z=p.n;v.c=p.c;v.aus=!!q.aus;sichere();sag();if(v.offen)await zeige(q)}catch(e){console.warn(e);if(V===v){status="kaputt";v.offen="warte";zeig()}}})}
  async function zeige(q){V.offen="spiel";await A.oeffne(q,V.s);A.status()}
  async function oeffne(){const v=V;try{const q=await A.entpacke(v.c);if(V===v)await zeige(q)}catch{if(V===v){status="kaputt";v.offen="warte";zeig()}}}
  const ziffern=c=>`<p class="ziffern" aria-label="${[...c].join(" ")}">${c}</p>`;
  function seite(){const k=status;if(k==="hinweis"){const w=k=>t(k).replace("{wer}",A.esc(window.WWPEER.wer));return`<h1>${t("titel")}</h1><p>${w("hinweis")}</p><p>${w("hinweisIP")}</p><button class="gross" data-a="liveok">${t("ja")}</button><p class="leise">${t("hinweisO")}</p><p><a class="schutz" href="datenschutz.html" target="_blank" rel="noopener">${t("schutz")}</a></p>`}const schlimm=["kein","fehler","strikt","voll","kaputt"].includes(k);return`<h1>${t("titel")}</h1>${V.r==="host"&&!schlimm?`<p>${t("warte")}</p>${ziffern(V.code)}<button data-a="livekopie">${t("kopiere")}</button>${k==="verbinde"?`<p class="leise" role="status">${t("verbinde")}</p>`:""}`:`<p role="status">${t(k==="da"?"verbinde":k)}</p>`}${["fehler","strikt","kaputt"].includes(k)?`<button class="gross" data-a="livenoch">${t("nochmal")}</button>`:""}`}
  return{kann:()=>Object.values(NETZ).some(n=>n.da()),seite,
    // Gastgeber: q = Anfangsstand, s = eigene Seite
    erstelle(q,s){trenne();V={code:String(10000+crypto.getRandomValues(new Uint32Array(1))[0]%90000),r:"host",t:neu(),s,n:0,c:"",offen:"warte"};A.auf();zeig();this.sende(q);verbinde()},
    trete(code){const g=V||A.lies(PL,null);if(g?.code===code&&g.c&&!g.aus)return this.weiter();trenne();V={code,r:"gast",t:neu(),s:null,n:0,c:"",offen:"warte"};A.auf();verbinde()},
    // Nach jedem eigenen Zug
    sende(q){const v=V;if(!v)return;const n=v.z=Math.max(v.n,v.z||0)+1;v.aus=!!q.aus;laeuft=laeuft.then(async()=>{const c=await A.packe(q,true);if(V!==v||v.z!==n)return;v.n=n;v.c=c;sichere();sag()}).catch(e=>console.warn(e))},
    // Unterbrochenes Spiel
    offen(){const g=V||A.lies(PL,null);return g&&g.c&&!g.aus&&/^\d{5}$/.test(g.code)?g.code:""},
    weiter(){if(!V){const g=A.lies(PL,null);if(!g)return;V={...g}}A.auf();V.offen="warte";if((V.s===0||V.s===1)&&(V.r==='gast'||V.m))oeffne();else zeig();if(!netz)verbinde()},
    ja(){if(V){V.ok=1;sichere();verbinde()}},noch(){V.offen="warte";verbinde()},verlasse(){if(V)V.offen=false},status:()=>V?.offen==="spiel"?`<p class="livez" data-da="${+!!V.da}" role="status">${t(V.da?"da":netz||status==="verbinde"?status==="verbinde"?"verbinde":"weg":"ab")}${V.da?"":` (${V.code})`}</p>`:"",code:()=>V?.code||"",
    _:()=>({V,status,netz:!!netz})}}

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
  general:["Sei der General","Be the general"],generalT:["Führe deine Truppen und gewinne eine von "+(["null","eins","zwei","drei","vier","fünf","sechs","sieben","acht","neun","zehn","elf","zwölf"][SCHLACHTEN.length]||SCHLACHTEN.length)+" berühmten Schlachten.","Lead your troops and win one of "+(["","","","","","","","","eight","nine","ten","eleven","twelve"][SCHLACHTEN.length]||SCHLACHTEN.length)+" famous battles."],
  kampagne:KAMPAGNEN.length>1?["Feldzüge","Campaigns"]:KAMPAGNEN[0].titel,kampagneT:["Spiele einen ganzen Krieg: Führe Armeen Runde für Runde über die Karte.","Play a whole war: lead armies across the map turn by turn."],
  bei:["Spiel beitreten","Join a game"],beiT:["Hat dein Mitspieler ein Live-Spiel erstellt? Tippe hier seine fünf Ziffern ein. Ein langer Code aus einer Nachricht passt auch.","Has the other player created a live game? Type their five digits here. A long code from a message works too."],liveW:["Live-Spiel fortsetzen","Resume live game"],
  code:["Code vom Mitspieler einfügen","Enter the other player's code"],codeT:["Spielst du zu zweit an zwei Geräten? Füge hier den Code ein, den du bekommen hast.","Playing with someone on two devices? Paste the code you received here."],codeAuf:["Spiel öffnen","Open game"],codeNein:["Dieser Code passt nicht. Kopiere ihn bitte noch einmal ganz, vom ersten bis zum letzten Zeichen.","This code does not work. Please copy the whole code again, from the first to the last character."],
  codeDein:["Dein Zug ist fertig","Your move is done"],codeDeinT:["Schick diesen Code deinem Mitspieler. Er öffnet ihn unter Minispiele und zieht dann.","Send this code to the other player. They open it under Mini-games and then make their move."],codeEndeT:["Schick deinem Mitspieler diesen letzten Code, damit er das Ergebnis sieht.","Send the other player this last code so that they can see the result."],codeWarte:["Der Code wird erstellt …","Creating the code …"],kopiere:["Code kopieren","Copy code"],kopiert:["Kopiert","Copied"],teile:["Teilen","Share"],codeAntwort:["Hier kommt der Code deines Mitspielers hinein, sobald er gezogen hat:","Paste the other player's code here once they have moved:"],codeLetzt:["Dein letzter Code","Your last code"],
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
  $("zurueck").hidden=!S&&!EIN;$("logo").hidden=!!S;$("stand").innerHTML=S?.kampagne?KAM.kopf():S?.general?GEN.kopf():S&&!S.ende&&!S.code&&!S.live?`${t("runde")} ${S.r+1}/${RUNDEN} · <b>${zahl(S.summe)}</b> ${t("punkte")}`:""}
function bild(b){$("buehne").dataset.bild=b;$("jahrgross").textContent=""}
function feld(h){$("feld").innerHTML=(S?.general||S?.kampagne?`<div id="livez">${LIVE.status()}</div>`:"")+h;$("feld").scrollTop=0;kopf()}

// ---- Startseite: der Globus laeuft durch die Zeit
function start(){S=null;bild("start");const B=lies("ww_spiele_best",{});
  const karte=a=>{const w=a==="jahr"||a==="general"||a==="kampagne"?"":["leicht","alle"].map((s,i)=>`<button data-a="stufe" data-s="${a}" data-v="${i}" aria-pressed="${stufe[a]===i}">${t(s)}</button>`).join(""),b=B[schluessel(a)];
    return`<article class="spiel"><h2>${t(a)}</h2><p>${t(a+"T")}</p><button class="los" data-a="spiel" data-s="${a}" aria-label="${t("los")}: ${t(a)}">${t("los")}</button>${w||b?`<div class="wahl">${w}${b?`<span>${t("best")}: ${zahl(b)}</span>`:""}</div>`:""}</article>`};
  feld(`<h1>${t("spiele")}</h1>${LIVE.kann()&&LIVE.offen()?`<button class="gross" data-a="liveweiter">${t("liveW")} (${LIVE.offen()})</button>`:""}${["kampagne","general","jahr","ort","wer"].map(karte).join("")}<article class="spiel"><h2>${t(LIVE.kann()?"bei":"code")}</h2><p>${t(LIVE.kann()?"beiT":"codeT")}</p><button class="los" data-a="code">${t(LIVE.kann()?"bei":"codeAuf")}</button></article>`);
  if(G){G.halt();G.namen=false;G.marken=[];G.onTipp=null;G.k=1;G.rot=[-12,-32];laufen()}}
const schluessel=a=>a==="jahr"?a:a+stufe[a];
function laufen(){clearInterval(dreh);const ruhig=matchMedia("(prefers-reduced-motion:reduce)").matches;let j=ruhig?1914:1750;const z=()=>{G.jahr=j;G.rot=[G.rot[0]+(ruhig?0:.8),G.rot[1]];$("jahrgross").textContent=j;G.male()};z();
  if(!ruhig)dreh=setInterval(()=>{if(document.hidden)return;j=j>=2026?1750:j+1;z()},180)}

// ---- Ablauf
async function spiel(a){clearInterval(dreh);if(a==="kampagne"){S={kampagne:true};return KAM.auf()}if(a==="general"){S={general:true};return GEN.auf()}S={a,r:0,summe:0,log:[]};bild(a);feld(`<p>${t("laden")}</p>`);const ich=S;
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

const holDatei=p=>p.startsWith("kampagnen/")?hole("feldzug").then(o=>o[p.split("/")[1].split(".")[0]]):hole("schlachten").then(o=>o[p.split("/")[1].split(".")[0]]);
// ---- Zu zweit an zwei Geraeten: der ganze Spielstand steckt im Code, nichts laeuft ueber einen Server.
// Code = "WW1" + p (gepackt) oder r (roh) + base64url(JSON {a:"s"|"k", i:ID, an:Seite am Zug, z:Spielstand})
const strom=async(B,S,max)=>{const L=new Blob([B]).stream().pipeThrough(S).getReader(),T=[];let n=0;for(;;){const{done,value}=await L.read();if(done)break;if((n+=value.length)>max)throw new Error("gross");T.push(value)}return new Uint8Array(await new Blob(T).arrayBuffer())};
async function packe(o,still){let B=new TextEncoder().encode(JSON.stringify(o)),p="r";if(globalThis.CompressionStream){B=await strom(B,new CompressionStream("deflate-raw"),1e6);p="p"}let s="";for(const b of B)s+=String.fromCharCode(b);const c="WW1"+p+btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");if(!still)merke("ww_spiele_code",{aus:c});return c}
// Fremder Text: Groesse begrenzen und keine Zeichen durchlassen, aus denen HTML werden koennte
async function entpacke(c){c=c.replace(/\s+/g,"");const m=c.match(/WW1([pr])([\w-]{20,60000})$/);if(!m)throw new Error("Code");let B=Uint8Array.from(atob(m[2].replace(/-/g,"+").replace(/_/g,"/")),x=>x.charCodeAt(0));if(m[1]==="p")B=await strom(B,new DecompressionStream("deflate-raw"),4e5);
  return JSON.parse(new TextDecoder().decode(B),(k,v)=>{if(/[<>&"]/.test(k)||k==="__proto__"||typeof v==="string"&&(/[<>&"]/.test(v)||v.length>200))throw new Error("Code");return v})}
const eingabe=v=>`<textarea id="codein" rows="3" spellcheck="false" autocomplete="off" autocapitalize="off" aria-label="${t("code")}">${esc(v||"")}</textarea><p id="codefehler" role="alert" hidden></p>`;
const ausgabe=c=>`<textarea id="codeaus" rows="4" readonly aria-label="${t("codeLetzt")}">${esc(c)}</textarea><div class="knopf"><button data-a="kopiere" class="haupt">${t("kopiere")}</button>${navigator.share?`<button data-a="teile">${t("teile")}</button>`:""}</div>`;
const codebild=(c,ende)=>c?`<h2 class="frage">${ende||t("codeDein")}</h2><p>${t(ende?"codeEndeT":"codeDeinT")}</p>${ausgabe(c)}${ende?"":`<h3>${t("code")}</h3><p class="leise">${t("codeAntwort")}</p>${eingabe()}<button data-a="codeauf">${t("codeAuf")}</button>`}`:`<p>${t("codeWarte")}</p>`;
const D0kopie=()=>window.document.execCommand("copy");
function codeseite(){const c=lies("ww_spiele_code",{});bild("code");const K=LIVE.kann();feld(`<h1>${t(K?"bei":"code")}</h1><p>${t(K?"beiT":"codeT")}</p>${eingabe(c.ein)}<button class="gross" data-a="codeauf">${t("codeAuf")}</button>${c.aus?`<h3>${t("codeLetzt")}</h3>${ausgabe(c.aus)}`:""}`)}
async function codeauf(){const roh=$("codein").value,vor=S;let o;const z=roh.replace(/\s+/g,"");if(/^\d{5}$/.test(z)&&LIVE.kann())return LIVE.trete(z);try{o=await entpacke(roh);if(S!==vor)return;if(o.a==="k"){S={kampagne:true};await KAM.laden(o)}else if(o.a==="s"){S={general:true};await GEN.laden(o)}else throw new Error("Code");merke("ww_spiele_code",{ein:roh.trim()})}
  catch(e){S={code:true};codeseite();$("codein").value=roh;$("codefehler").hidden=false;$("codefehler").textContent=t("codeNein")}}
const codeknopf=()=>`<button data-a="code">${t("code")}</button>`;
// ---- Live zu zweit (live.js): S.live = Warteseite
const LIVE=Live({esc,packe,entpacke,lies,merke,lang:()=>lang,auf(){clearInterval(dreh);S={live:true};bild("code")},seite(h){if(S?.live){bild("code");feld(h)}},status(){const e=$("livez");if(e)e.innerHTML=LIVE.status()},
  async oeffne(q,s){if(q.a==="s"){S={general:true};await GEN.live(q,s)}else if(q.a==="k"){if(!S?.feldzug&&!S?.kampagne)S={kampagne:true};await KAM.live(q,s)}else throw new Error("Code")}});
window.WWLIVE=LIVE;
const GEN=General({live:LIVE,feld,packe,codebild,codeknopf,bild,kopf,esc,zahl,hole:holDatei,lies,merke,lang:()=>lang,heim:()=>start(),da:()=>!!S?.general});
window.WWGEN=GEN;GEN.packe=packe; // packe nur fuer die Pruefung
const KAM=Kampagne({live:LIVE,kampfLive(q,i,ext){S={general:true,feldzug:true};return GEN.live(q,i,{...ext,cb(){S={kampagne:true};ext.cb()}})},karte(){S={kampagne:true}},feld,packe,codebild,codeknopf,bild,kopf,esc,zahl,hole:holDatei,lies,merke,lang:()=>lang,heim:()=>start(),da:()=>!!S?.kampagne,
  kampf(D,i,st,zwei,cb){S={general:true,feldzug:true};GEN.feldzug(D,i,st,b=>{S={kampagne:true};cb(b)},zwei)},fort(){S={general:true,feldzug:true};GEN.fort()}});
window.WWKAM=KAM;
const TUN={
  start(){if(S?.live)LIVE.verlasse();if(S?.kampagne?KAM.zurueck():S?.general&&GEN.zurueck())return;if(!S&&EIN)return EIN.zu();start()},gen(d){GEN.tun(d.v,d)},kam(d){KAM.tun(d.v,d)},sprache(){lang=1-lang;try{localStorage.setItem("ww_lang",lang?"en":"de")}catch{}if(G){G.lang=lang;G.male()}if(!S)start();else if(S.kampagne)KAM.zeig();else if(S.general)GEN.zeig();else if(S.code)codeseite();else if(S.live)feld(LIVE.seite());else if(S.q)zeig();else kopf()},
  liveweiter(){LIVE.weiter()},livenoch(){LIVE.noch()},liveok(){LIVE.ja()},async livekopie(){const b=document.querySelector("[data-a=livekopie]");try{await navigator.clipboard.writeText(LIVE.code());b.textContent=t("kopiert")}catch{}},
  code(){clearInterval(dreh);S={code:true};codeseite()},codeauf,
  async kopiere(){const f=$("codeaus"),b=document.querySelector("[data-a=kopiere]");let ok=false;try{await navigator.clipboard.writeText(f.value);ok=true}catch{f.focus();f.select();try{ok=D0kopie()}catch{}}if(ok&&b)b.textContent=t("kopiert")},
  teile(){navigator.share({text:$("codeaus").value}).catch(()=>{})},
  spiel:d=>spiel(d.s),stufe(d){stufe[d.s]=+d.v;merke("ww_spiele_stufe",stufe);start()},
  rein(){S?.kampagne?KAM.zoome(1.4):S?.general?GEN.zoome(1.4):G?.zoome(1.5)},raus(){S?.kampagne?KAM.zoome(1/1.4):S?.general?GEN.zoome(1/1.4):G?.zoome(1/1.5)},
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