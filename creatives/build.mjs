/* =====================================================================
   CREATIVE-GENERATOR  ·  Bad & Heizung Kaltmaier  ·  Projektleiter (m/w/d)
   Aufruf:  node creatives/build.mjs

   Drei gestalterisch verschiedene Varianten zur Auswahl, jede in
   1:1, 4:5 und 9:16. Es wird ausschliesslich das Bildmaterial aus
   bilder/ verwendet, das Original-Logo bleibt unveraendert.

   BILDAUSSCHNITT
   Zu jedem Foto ist die Kopfzone hinterlegt (von-bis als Anteil der
   Bildhoehe, am Raster abgelesen). Die object-position wird daraus beim
   Rendern je Flaeche BERECHNET, nicht geschaetzt - und das Skript meldet
   jeden Fall, in dem die Koepfe nicht vollstaendig hineinpassen.
   ===================================================================== */
import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const out  = here;

const dataUri = (rel, mime) =>
  `data:${mime};base64,` + fs.readFileSync(path.join(root, rel)).toString('base64');

const LOGO = dataUri('bilder/buh_logo.png.webp', 'image/webp');

/* kopf: [oben, unten] als Anteil der Bildhoehe */
const F = {
  team:     { src: dataUri('bilder/web/hero-team.jpg','image/jpeg'),         kopf:[0.32,0.56] },
  zusammen: { src: dataUri('bilder/web/team-zusammenhalt.jpg','image/jpeg'), kopf:[0.02,0.34] },
  planung:  { src: dataUri('bilder/web/stelle-planung.jpg','image/jpeg'),    kopf:[0.05,0.50] },
  technik:  { src: dataUri('bilder/web/technik-anlage.jpg','image/jpeg'),    kopf:[0.10,0.40] },
  beratung: { src: dataUri('bilder/web/beratung-bad.jpg','image/jpeg'),      kopf:[0.05,0.40] }
};
const bild = (k, extra='') =>
  `<img src="${F[k].src}" data-kopf="${F[k].kopf[0]},${F[k].kopf[1]}" style="${extra}" alt="">`;

/* CI, exakt aus dem Original-Logo ausgelesen */
const C = { blau900:'#00243f', blau800:'#00315c', blau:'#004d91',
            teal:'#008c8d', tealBtn:'#00787a' };

const BASE = `
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"Source Sans 3",system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.canvas{position:relative;overflow:hidden;display:flex;flex-direction:column;
  background:linear-gradient(150deg,${C.blau900} 0%,${C.blau800} 55%,${C.blau} 125%);color:#fff}
img{display:block;width:100%;height:100%;object-fit:cover}

.badge{background:#fff;border-radius:calc(var(--u)*.9);padding:calc(var(--u)*.55) calc(var(--u)*.85);display:block}
.badge img{height:calc(var(--u)*2.0);width:auto;object-fit:contain}
.marke{display:flex;align-items:center;gap:calc(var(--u)*1.0)}
.marke b{font-weight:800;font-size:calc(var(--u)*2.0);letter-spacing:-.012em;line-height:1}

.eyebrow{display:inline-flex;align-items:center;gap:calc(var(--u)*.55);font-weight:700;
  font-size:calc(var(--u)*1.18);letter-spacing:.14em;text-transform:uppercase;color:#9fdada}
.eyebrow i{width:calc(var(--u)*.72);height:calc(var(--u)*.72);border-radius:50%;background:${C.teal};
  box-shadow:0 0 0 calc(var(--u)*.3) rgba(0,140,141,.32)}
h1{font-weight:900;letter-spacing:-.03em;line-height:.98;font-size:var(--h1)}
h1 .mwd{font-size:.44em;font-weight:800;letter-spacing:-.01em}
.jobline{font-family:inherit;font-weight:900;color:${C.teal};
  font-size:calc(var(--h1)*.50);line-height:1.03;letter-spacing:-.022em}

/* --- WARUM-Serie: der Nutzen ist die Headline ----------------------
   Die Knall-Serie sagte, WAS die Stelle ist, aber nicht, was sie dem
   Bewerber bringt - beim Entfernen der Haken-Liste war das Argument mit
   verschwunden. Hier traegt die Riesentypo den Nutzen selbst.        */
.zahlen{display:grid;gap:calc(var(--u)*.95)}
.zreihe{display:flex;align-items:center;gap:calc(var(--u)*1.2)}
/* .zreihe span setzt die kleine Beschriftung und ist spezifischer als
   .zahl allein - die Zahl braucht deshalb ebenfalls zwei Klassen. */
.zreihe .zahl{font-weight:900;font-size:calc(var(--hMega)*.74);line-height:.82;
  letter-spacing:-.05em;color:${C.teal};min-width:calc(var(--hMega)*1.02);
  text-align:right;white-space:nowrap;display:block;margin-top:0}
.zreihe b{display:block;font-weight:800;font-size:calc(var(--u)*2.0);
  line-height:1.1;letter-spacing:-.015em;color:#fff}
.zreihe span{display:block;font-weight:600;font-size:calc(var(--u)*1.26);
  color:#9fb6c8;margin-top:calc(var(--u)*.14)}
.nutzen{font-weight:700;font-size:calc(var(--u)*1.52);line-height:1.34;
  color:#dce9f2}

/* --- KNALL-Serie ---------------------------------------------------
   Bewusst anders gebaut als alles davor: Vollflaechen statt dunklem
   Verlauf, Typo die ueber den Rand laeuft, schraege Sticker, Duotone.
   Keine Haken-Liste, kein abgerundeter Button - die wiederholten
   Bausteine waren der Grund, warum sechs Motive wie eines wirkten.   */
.flaeche-teal{background:${C.teal}}
.flaeche-tief{background:#00192c}
/* Riesentypo, darf bewusst ueber den Rand laufen (kein data-einzeilig) */
.mega{font-weight:900;text-transform:uppercase;line-height:.80;
  letter-spacing:-.055em;font-size:var(--hMega);white-space:nowrap}
.mega-w{color:#fff} .mega-d{color:#00243f}
.sticker{display:inline-block;background:#fff;color:#00243f;font-weight:900;
  text-transform:uppercase;letter-spacing:.09em;font-size:calc(var(--u)*1.2);
  padding:calc(var(--u)*.56) calc(var(--u)*1.1);transform:rotate(-5deg);
  box-shadow:0 calc(var(--u)*.5) calc(var(--u)*1.4) rgba(0,25,44,.34)}
.sticker-teal{background:${C.teal};color:#fff}
/* Duotone: Graustufen + Teal per Blend, dann abdunkeln */
.duo{position:absolute;inset:0;overflow:hidden}
.duo img{filter:grayscale(1) contrast(1.22) brightness(.88)}
.duo::after{content:"";position:absolute;inset:0;background:${C.teal};
  mix-blend-mode:color}
.duo-dunkel{position:absolute;inset:0}
/* Handlungsaufruf als Typo, nicht als Kasten */
.go{display:flex;align-items:center;gap:calc(var(--u)*.8);font-weight:900;
  text-transform:uppercase;letter-spacing:-.02em;font-size:calc(var(--u)*2.3)}
.go svg{width:calc(var(--u)*2.3);height:calc(var(--u)*2.3);stroke:currentColor;
  fill:none;stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}
.klein{font-weight:700;font-size:calc(var(--u)*1.24);letter-spacing:.04em}

/* --- lautere Varianten: Typo-Wucht, harte Farbflaechen --------------
   .wucht und .slab stehen bewusst auf nowrap - sie sollen nie umbrechen.
   Der Generator meldet jede Zeile, die aus ihrem Kasten laeuft.      */
.badge-teal{display:inline-block;background:${C.teal};color:#fff;font-weight:900;
  font-size:calc(var(--u)*1.24);letter-spacing:.13em;text-transform:uppercase;
  padding:calc(var(--u)*.5) calc(var(--u)*1.0);border-radius:calc(var(--u)*.4)}
.wucht{font-weight:900;text-transform:uppercase;line-height:.86;
  letter-spacing:-.042em;font-size:var(--hBig);white-space:nowrap}
.slab{display:inline-block;background:${C.teal};color:#fff;font-weight:900;
  text-transform:uppercase;line-height:.88;letter-spacing:-.035em;font-size:var(--hBig);
  padding:0 calc(var(--u)*.52) calc(var(--u)*.16);border-radius:calc(var(--u)*.3);
  white-space:nowrap}
.mwd2{font-weight:800;font-size:calc(var(--hBig)*.28);letter-spacing:-.01em;
  color:#bcd3e4;white-space:nowrap}
.sparte{font-weight:800;font-size:calc(var(--u)*1.46);letter-spacing:.055em;
  text-transform:uppercase;color:#8fd6d6;white-space:nowrap}
.haken{display:grid;gap:calc(var(--u)*.62)}
.haken li{list-style:none;display:flex;align-items:flex-start;gap:calc(var(--u)*.72);
  font-weight:600;font-size:calc(var(--u)*1.42);line-height:1.26}
.haken svg{flex:0 0 auto;width:calc(var(--u)*1.5);height:calc(var(--u)*1.5);margin-top:calc(var(--u)*.14);
  stroke:${C.teal};fill:none;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}

.cta{display:flex;align-items:center;justify-content:space-between;gap:calc(var(--u)*1.1);
  background:${C.tealBtn};border-radius:calc(var(--u)*1.0);
  padding:calc(var(--u)*1.25) calc(var(--u)*1.6)}
.cta b{font-weight:800;font-size:calc(var(--u)*1.72);letter-spacing:-.01em}
.cta span{font-weight:600;font-size:calc(var(--u)*1.2);color:#d5f0f0;display:block;margin-top:calc(var(--u)*.18)}
.cta .pfeil{flex:0 0 auto;width:calc(var(--u)*2.9);height:calc(var(--u)*2.9);border-radius:50%;
  background:#fff;display:grid;place-items:center}
.cta .pfeil svg{width:calc(var(--u)*1.5);height:calc(var(--u)*1.5);stroke:${C.tealBtn};fill:none;
  stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.foot{font-weight:600;font-size:calc(var(--u)*1.12);color:#9fb6c8;text-align:center}
`;

const PFEIL = `<svg viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`;
const HAKEN = `<svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>`;
const marke = `<span class="marke"><span class="badge"><img src="${LOGO}" alt=""></span><b>Kaltmaier</b></span>`;
const titel = `<h1>Projektleiter <span class="mwd">(m/w/d)</span></h1>`;
const cta = (a,b) => `<div class="cta"><div><b>${a}</b><span>${b}</span></div><span class="pfeil">${PFEIL}</span></div>`;
const li  = t => `<li>${HAKEN}<span>${t}</span></li>`;

/* =====================================================================
   DIE DREI VARIANTEN
   ===================================================================== */
const VARIANTEN = {

/* ---- 1 · Fotoblock + Inhaltsblock --------------------------------
   Hoch und quadratisch: Foto oben, Inhalt darunter.
   Quer: nebeneinander - gestapelt bliebe vom Foto nur ein Streifen und
   der Textblock wuerde gequetscht.                                   */
'v1-fotoblock': f => {
  const inhalt = `
    <span class="eyebrow"><i></i>Metzingen &middot; Vollzeit &middot; unbefristet</span>
    ${titel}
    <div class="jobline">F&uuml;hr deine eigenen Projekte.</div>
    <ul class="haken">
      ${li('Meister, Techniker oder Ingenieur SHK')}
      ${li('Firmenwagen &ndash; auch privat')}
      ${li('30 Tage Urlaub, unbefristet')}
    </ul>
    <div style="margin-top:auto">${cta('Jetzt bewerben','In unter 60 Sekunden &middot; ohne Lebenslauf')}</div>
    <div class="foot">bad &amp; heizung Kaltmaier GmbH &middot; Metzingen</div>`;

  if (f.quer) return `
    <div style="display:flex;height:100%">
      <div style="flex:0 0 46%;position:relative;overflow:hidden">
        ${bild('planung')}
        <div style="position:absolute;inset:0;background:
          /* oben abdunkeln, damit die Wortmarke auf dem hellen Buero liest */
          linear-gradient(180deg,rgba(0,36,64,.74) 0%,rgba(0,36,64,.30) 18%,
            rgba(0,36,64,0) 38%),
          linear-gradient(100deg,rgba(0,36,64,.40) 0%,rgba(0,36,64,.06) 38%,
            rgba(0,36,64,.10) 74%,rgba(0,49,92,.74) 100%)"></div>
        <div style="position:absolute;top:var(--pad);left:var(--pad)">${marke}</div>
      </div>
      <div style="flex:1;display:flex;flex-direction:column;gap:var(--gap);padding:var(--pad)">
        ${inhalt}
      </div>
    </div>`;

  return `
  <div style="position:relative;flex:0 0 ${f.v1Foto};overflow:hidden">
    ${bild('planung')}
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,
      rgba(0,36,64,.62) 0%,rgba(0,36,64,.10) 34%,rgba(0,36,64,.08) 62%,rgba(0,49,92,.92) 100%)"></div>
    <div style="position:absolute;top:var(--pad);left:var(--pad)">${marke}</div>
  </div>
  <div style="flex:1;display:flex;flex-direction:column;gap:var(--gap);padding:0 var(--pad) var(--pad)">
    <span style="margin-top:calc(var(--u)*-.4)"></span>
    ${inhalt}
  </div>`;
},

/* ---- 2 · Vollflaechiges Foto, Text im Verlauf ---------------------
   Hoch und quadratisch: Text unten. Quer: Text links, sonst stuende er
   auf einem 628 px hohen Bild in einem viel zu flachen Streifen.     */
'v2-vollbild': f => {
  const inhalt = `
    <span class="eyebrow"><i></i>Wir stellen ein &middot; Metzingen</span>
    ${titel}
    <div class="jobline">Firmenwagen &ndash; auch privat.</div>
    <ul class="haken">
      ${li('Firmenhandy und Firmentablet dazu')}
      ${li('30 Tage Urlaub, Urlaubs- und Weihnachtsgeld')}
      ${li('Unbefristet, mit Weiterbildung')}
    </ul>
    ${cta('Jetzt bewerben','Vier kurze Fragen &middot; kein Anschreiben')}
    <div class="foot">bad &amp; heizung Kaltmaier GmbH &middot; Metzingen</div>`;

  const verlauf = f.quer
    ? `linear-gradient(95deg,rgba(0,36,64,.96) 0%,rgba(0,36,64,.93) 48%,
        rgba(0,41,74,.64) 72%,rgba(0,49,92,.22) 100%)`
    : `linear-gradient(180deg,rgba(0,36,64,.80) 0%,rgba(0,36,64,.30) 22%,
        rgba(0,36,64,.34) 42%,rgba(0,41,74,.90) 68%,rgba(0,36,64,.97) 100%)`;

  return `
  <div style="position:absolute;inset:0">${bild('team')}</div>
  <div style="position:absolute;inset:0;background:${verlauf}"></div>
  <div style="position:relative;z-index:2;display:flex;flex-direction:column;
       height:100%;padding:var(--pad)">
    ${marke}
    <div style="margin-top:auto;display:flex;flex-direction:column;gap:var(--gap);
         ${f.quer ? 'max-width:58%' : ''}">
      ${inhalt}
    </div>
  </div>`;
},

/* ---- 3 · Fakten: Liste und Foto ----------------------------------
   Im Hoch- und Quadratformat stehen Liste und Hochkant-Foto nebeneinander.
   In 9:16 waere die Fotospalte extrem schmal und die Liste wuerde ueber
   die ganze Hoehe auseinandergezogen - dort liegt das Foto deshalb als
   breites Band unter der Liste.                                      */
'v3-fakten': f => {
  /* Im Querformat bleiben bei 628 px Hoehe nur rund 200 px fuer die Liste.
     Fuenf Punkte laufen dort unter den Button, deshalb vier.            */
  const alle = [
    'Abschluss als Meister, Techniker oder Ingenieur SHK',
    'Erfahrung und Organisationsgeschick',
    'Freude daran, Monteure anzuleiten',
    'Firmenwagen, auch privat',
    '30 Tage Urlaub &amp; unbefristet'
  ];
  const punkte = (f.quer ? alle.filter((_, i) => i !== 1) : alle).map(li).join('');
  const hoch = f.key === '9x16';
  const block = hoch
    ? `<ul class="haken" style="align-content:start">${punkte}</ul>
       <div style="flex:1;min-height:0;border-radius:calc(var(--u)*1.1);overflow:hidden;background:#0a2b47">
         ${bild('technik')}
       </div>`
    : `<div style="display:flex;gap:calc(var(--u)*1.4);align-items:stretch;
             ${f.quer ? 'flex:1;min-height:0' : ''}">
         <ul class="haken" style="flex:1 1 58%;align-content:start">${punkte}</ul>
         <div style="flex:0 0 ${f.quer ? '30%' : '36%'};
              ${f.quer ? 'height:100%' : 'aspect-ratio:3/4'};
              border-radius:calc(var(--u)*1.1);overflow:hidden;background:#0a2b47"
              >${bild('technik')}</div>
       </div>`;
  return `
  <div style="display:flex;flex-direction:column;height:100%;padding:var(--pad);gap:var(--gap)">
    ${marke}
    <span class="eyebrow"><i></i>Meister &middot; Techniker &middot; Ingenieur SHK</span>
    ${titel}
    <div class="jobline">Das bringst du mit. Das bekommst du.</div>
    ${block}
    <div style="margin-top:auto">${cta('Jetzt bewerben','Ohne Lebenslauf &middot; wir melden uns pers&ouml;nlich')}</div>
    <div class="foot">bad &amp; heizung Kaltmaier GmbH &middot; Metzingen</div>
  </div>`;
},

/* ===== LAUTE VARIANTEN =============================================
   Zwei Dinge anders als bei v1-v3: deutlich mehr Wucht, und "SHK" steht
   in der Headline statt klein in der Augenbraue. "Projektleiter" allein
   sagt nichts ueber das Gewerk - das war fuer diese Stelle zu unscharf.
   =================================================================== */

/* ---- 1 · Slab: Typo dominiert, SHK als Farbblock ------------------
   Bewusst ohne Haken-Liste: die Variante lebt von der Typo. Mit Liste
   blieb fuer das Foto so wenig Hoehe, dass die Koepfe abgeschnitten
   waren. Quer stehen Typo und Foto nebeneinander - gestapelt lief der
   Inhalt um 170 px ueber.                                            */
'shk1-slab': f => {
  const typo = `
    ${marke}
    <div style="margin-top:calc(var(--u)*.5)"><span class="badge-teal">F&uuml;hrungsposition</span></div>
    <div style="display:flex;flex-direction:column;gap:calc(var(--u)*.26)">
      <div class="wucht" data-einzeilig>Projektleiter</div>
      <div style="display:flex;align-items:flex-end;gap:calc(var(--u)*.7)">
        <span class="slab" data-einzeilig>SHK</span>
        <span class="mwd2" data-einzeilig>(m/w/d)</span>
      </div>
    </div>
    <div class="sparte" data-einzeilig>Sanit&auml;r &middot; Heizung &middot; Klima &middot; Metzingen</div>
    <div style="font-weight:700;font-size:calc(var(--u)*1.4);color:#dce9f2;line-height:1.3">
      Du f&uuml;hrst die Monteure und deine Projekte.${f.key === '1x1' ? '' :
      '<br>Firmenwagen privat &middot; 30 Tage Urlaub &middot; unbefristet'}</div>`;

  if (f.quer) return `
    <div style="display:flex;height:100%">
      <div style="flex:1;display:flex;flex-direction:column;padding:var(--pad);
           gap:calc(var(--u)*.8)">
        ${typo}
        <div style="margin-top:auto">${cta('Jetzt bewerben','In unter 60 Sekunden &middot; ohne Lebenslauf')}</div>
      </div>
      <div style="flex:0 0 42%;position:relative;overflow:hidden">
        ${bild('planung')}
        <div style="position:absolute;inset:0;background:linear-gradient(90deg,
          rgba(0,49,92,.70) 0%,rgba(0,36,64,.06) 42%,rgba(0,36,64,0) 100%)"></div>
      </div>
    </div>`;

  return `
  <div style="display:flex;flex-direction:column;height:100%;padding:var(--pad);
       gap:calc(var(--u)*.9)">
    ${typo}
    <div style="flex:1;min-height:calc(var(--u)*9);margin-top:calc(var(--u)*.4);
         border-radius:calc(var(--u)*1.1);overflow:hidden;background:#0a2b47">
      ${bild('planung')}
    </div>
    ${cta('Jetzt bewerben','In unter 60 Sekunden &middot; ohne Lebenslauf')}
    <div class="foot">bad &amp; heizung Kaltmaier GmbH &middot; Metzingen</div>
  </div>`;
},

/* ---- 2 · Statement auf Vollbild ----------------------------------- */
'shk2-dufuehrst': f => `
  <div style="position:absolute;inset:0">${bild('team')}</div>
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,
    rgba(0,36,64,.86) 0%,rgba(0,36,64,.42) 20%,rgba(0,36,64,.52) 40%,
    rgba(0,36,64,.93) 66%,rgba(0,36,64,.98) 100%)"></div>
  <div style="position:relative;z-index:2;display:flex;flex-direction:column;
       height:100%;padding:var(--pad)">
    ${marke}
    <div style="margin-top:auto;display:flex;flex-direction:column;gap:calc(var(--u)*.85)">
      <div style="display:flex;flex-direction:column;gap:calc(var(--u)*.2)">
        <div class="wucht" data-einzeilig>Du f&uuml;hrst.</div>
        <div style="display:flex;align-items:flex-end;gap:calc(var(--u)*.7)">
          <span class="slab" data-einzeilig>SHK</span>
          <span class="mwd2" data-einzeilig>Projektleiter (m/w/d)</span>
        </div>
      </div>
      <div class="sparte" data-einzeilig>Sanit&auml;r &middot; Heizung &middot; Klima &middot; Metzingen</div>
      <ul class="haken">
        ${li('Meister, Techniker oder Ingenieur SHK')}
        ${li('Firmenwagen, auch privat &ndash; plus Handy und Tablet')}
        ${li('30 Tage Urlaub, unbefristet')}
      </ul>
      ${cta('Jetzt bewerben','Vier kurze Fragen &middot; kein Anschreiben')}
      <div class="foot">bad &amp; heizung Kaltmaier GmbH &middot; Metzingen</div>
    </div>
  </div>`,

/* ---- 3 · Harter Farbblock oben, Foto unten ------------------------ */
'shk3-block': f => `
  <div style="display:flex;flex-direction:column;height:100%">
    <div style="background:${C.tealBtn};padding:var(--pad);display:flex;
         flex-direction:column;gap:calc(var(--u)*.7)">
      ${marke}
      <div style="display:flex;flex-direction:column;gap:calc(var(--u)*.18);
           margin-top:calc(var(--u)*.4)">
        <div class="wucht" data-einzeilig>Projektleiter</div>
        <div style="display:flex;align-items:flex-end;gap:calc(var(--u)*.7)">
          <span class="wucht" data-einzeilig style="color:#00243f">SHK</span>
          <span class="mwd2" data-einzeilig style="color:#d8f0f0">(m/w/d)</span>
        </div>
      </div>
      <div class="sparte" data-einzeilig style="color:#d8f0f0">
        Sanit&auml;r &middot; Heizung &middot; Klima &middot; Du f&uuml;hrst das Team</div>
    </div>
    <div style="position:relative;flex:1;min-height:calc(var(--u)*8);overflow:hidden">
      ${bild('zusammen')}
      <div style="position:absolute;inset:0;background:linear-gradient(180deg,
        rgba(0,36,64,.10) 0%,rgba(0,36,64,.34) 40%,rgba(0,36,64,.95) 88%)"></div>
      <div style="position:absolute;left:var(--pad);right:var(--pad);bottom:var(--pad);
           display:flex;flex-direction:column;gap:calc(var(--u)*.8)">
        <ul class="haken">
          ${li('Meister, Techniker oder Ingenieur SHK')}
          ${li('Firmenwagen, auch privat')}
          ${li('30 Tage Urlaub, unbefristet')}
        </ul>
        ${cta('Jetzt bewerben','Ohne Lebenslauf &middot; wir melden uns pers&ouml;nlich')}
      </div>
    </div>
  </div>`
,

/* ===== KNALL-SERIE ==================================================
   Anderes Geruest: Vollflaeche, Typo ueber den Rand, schraeger Sticker,
   Duotone. Ohne Haken-Liste und ohne Button-Kasten.
   ================================================================== */

/* ---- 1 · Teal-Vollflaeche, Typo bis an den Rand ------------------- */
'knall1-teal': f => {
  const kopf = `
    <div style="display:flex;align-items:flex-start;justify-content:space-between">
      ${marke}
      <span class="sticker" style="margin-top:calc(var(--u)*.3)">m/w/d &middot; Metzingen</span>
    </div>
    <div style="margin-top:calc(var(--u)*1.6);margin-left:calc(var(--u)*-.5)">
      <div class="mega mega-d" data-einzeilig>Projekt-</div>
      <div class="mega mega-d" data-einzeilig>Leiter</div>
      <div class="mega mega-w" data-einzeilig>SHK</div>
    </div>
    <div class="klein" style="margin-top:calc(var(--u)*1.1);color:#00243f">
      SANIT&Auml;R &middot; HEIZUNG &middot; KLIMA &nbsp;|&nbsp; DU F&Uuml;HRST DIE MONTEURE</div>`;
  const balken = `
    <div style="background:#00243f;margin:0 calc(var(--pad)*-1) calc(var(--pad)*-1);
         padding:calc(var(--u)*1.3) var(--pad);display:flex;align-items:center;
         justify-content:space-between;gap:var(--u)">
      <span class="go" style="color:#fff">Jetzt bewerben ${PFEIL}</span>
      <span class="klein" style="color:#8fd6d6">OHNE LEBENSLAUF</span>
    </div>`;

  /* Quer waere der Fotostreifen so flach, dass nur 16 % der Bildhoehe
     sichtbar blieben - die Koepfe fielen raus. Deshalb volle Spalte. */
  if (f.quer) return `
    <div style="display:flex;height:100%">
      <div class="flaeche-teal" style="flex:1;display:flex;flex-direction:column;
           padding:var(--pad)">
        ${kopf}
        <div style="margin-top:auto">${balken}</div>
      </div>
      <div style="flex:0 0 40%;position:relative;overflow:hidden">${bild('planung')}</div>
    </div>`;

  return `
  <div class="flaeche-teal" style="position:absolute;inset:0"></div>
  <div style="position:relative;z-index:2;display:flex;flex-direction:column;
       height:100%;padding:var(--pad)">
    ${kopf}
    <div style="flex:1;min-height:calc(var(--u)*8);margin:calc(var(--u)*1.2)
         calc(var(--pad)*-1) 0;overflow:hidden">${bild('planung')}</div>
    ${balken}
  </div>`;
},

/* ---- 2 · Duotone, Statement ueber dem Bild ------------------------ */
'knall2-duotone': f => `
  <div class="duo">${bild('zusammen')}</div>
  <div class="duo-dunkel" style="background:linear-gradient(180deg,
    rgba(0,25,44,.58) 0%,rgba(0,25,44,.30) 34%,rgba(0,25,44,.80) 74%,
    rgba(0,25,44,.96) 100%)"></div>
  <div style="position:relative;z-index:2;display:flex;flex-direction:column;
       height:100%;padding:var(--pad)">
    ${marke}
    <div style="margin-top:auto;margin-left:calc(var(--u)*-.5)">
      <div class="mega mega-w" data-einzeilig>Dein Meister-</div>
      <div class="mega mega-w" data-einzeilig>brief. Deine</div>
      <div class="mega" data-einzeilig style="color:${C.teal}">Baustelle.</div>
    </div>
    <div style="margin-top:calc(var(--u)*1.3);display:flex;align-items:center;
         gap:calc(var(--u)*1.0);flex-wrap:wrap">
      <span class="sticker sticker-teal" style="transform:rotate(-3deg)">Projektleiter SHK (m/w/d)</span>
      <span class="klein" style="color:#cfe3ee">METZINGEN &middot; FIRMENWAGEN PRIVAT</span>
    </div>
    <div style="margin-top:calc(var(--u)*1.5);padding-top:calc(var(--u)*1.1);
         border-top:calc(var(--u)*.16) solid rgba(255,255,255,.28)">
      <span class="go" style="color:${C.teal}">Jetzt bewerben ${PFEIL}</span>
    </div>
  </div>`,

/* ---- 3 · Frage auf Tiefschwarzblau, Antwort als Farbblock ---------
   Quer waere das Fotoband so flach, dass nur 23 % der Bildhoehe
   sichtbar blieben. Dort steht das Foto als volle Spalte rechts.   */
'knall3-frage': f => {
  const frage = `
    <div style="margin-left:calc(var(--u)*-.5)">
      <div class="mega mega-w" data-einzeilig>Zu lange</div>
      <div class="mega mega-w" data-einzeilig>nur Monteur?</div>
    </div>`;
  const antwort = `
    <div class="flaeche-teal" style="padding:calc(var(--u)*1.5) var(--pad);
         margin:0 calc(var(--pad)*-1) calc(var(--pad)*-1)">
      <div class="mega mega-d" data-einzeilig
           style="font-size:calc(var(--hMega)*.42)">Werde Projektleiter SHK</div>
      <div style="display:flex;align-items:center;justify-content:space-between;
           gap:var(--u);margin-top:calc(var(--u)*.9)">
        <span class="go" style="color:#00243f">Jetzt bewerben ${PFEIL}</span>
        <span class="klein" style="color:#00243f">M/W/D &middot; METZINGEN</span>
      </div>
    </div>`;

  if (f.quer) return `
    <div style="display:flex;height:100%">
      <div class="flaeche-tief" style="flex:1;display:flex;flex-direction:column;
           padding:var(--pad)">
        ${marke}
        <div style="margin-top:calc(var(--u)*1.4)">${frage}</div>
        <div style="margin-top:auto">${antwort}</div>
      </div>
      <div style="flex:0 0 36%;position:relative;overflow:hidden">
        ${bild('technik')}
        <span class="sticker" style="position:absolute;right:calc(var(--u)*1.4);
              top:calc(var(--u)*1.4)">30 Tage Urlaub</span>
      </div>
    </div>`;

  return `
  <div class="flaeche-tief" style="position:absolute;inset:0"></div>
  <div style="position:relative;z-index:2;display:flex;flex-direction:column;
       height:100%;padding:var(--pad)">
    ${marke}
    <div style="margin-top:calc(var(--u)*1.7)">${frage}</div>
    <div style="position:relative;flex:1;min-height:calc(var(--u)*9);
         margin:calc(var(--u)*1.4) calc(var(--pad)*-1) 0;overflow:hidden">
      ${bild('technik')}
      <div style="position:absolute;inset:0;background:linear-gradient(180deg,
        rgba(0,25,44,.18) 0%,rgba(0,25,44,.26) 55%,rgba(0,25,44,.60) 100%)"></div>
      <span class="sticker" style="position:absolute;right:var(--pad);
            top:calc(var(--u)*1.2)">30 Tage Urlaub</span>
    </div>
    ${antwort}
  </div>`;
}
,

/* ===== WARUM-SERIE =================================================
   Jede Variante beantwortet zuerst "was bringt mir das", und nennt die
   Stelle gleich darunter. Reihenfolge bewusst umgedreht gegenueber der
   Knall-Serie, wo der Stellentitel die Headline war.
   ================================================================= */

/* ---- 1 · Der staerkste einzelne Nutzen, riesig -------------------- */
'warum1-firmenwagen': f => {
  const kopf = `
    <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:var(--u)">
      ${marke}
      <span class="sticker" style="margin-top:calc(var(--u)*.3)">Projektleiter SHK (m/w/d)</span>
    </div>
    <div style="margin-top:calc(var(--u)*1.5);margin-left:calc(var(--u)*-.5)">
      <div class="mega mega-d" data-einzeilig>Firmen-</div>
      <div class="mega mega-d" data-einzeilig>wagen.</div>
      <div class="mega mega-w" data-einzeilig>Auch privat.</div>
    </div>
    <div class="nutzen" data-einzeilig style="margin-top:calc(var(--u)*1.1);color:#00243f">
      Firmenhandy und Tablet dazu &middot; 30 Tage Urlaub &middot; unbefristet</div>`;
  const balken = `
    <div style="background:#00243f;margin:0 calc(var(--pad)*-1) calc(var(--pad)*-1);
         padding:calc(var(--u)*1.3) var(--pad);display:flex;align-items:center;
         justify-content:space-between;gap:var(--u)">
      <span class="go" style="color:#fff">Jetzt bewerben ${PFEIL}</span>
      <span class="klein" style="color:#8fd6d6">METZINGEN &middot; SHK</span>
    </div>`;
  if (f.quer) return `
    <div style="display:flex;height:100%">
      <div class="flaeche-teal" style="flex:1;display:flex;flex-direction:column;padding:var(--pad)">
        ${kopf}<div style="margin-top:auto">${balken}</div>
      </div>
      <div style="flex:0 0 38%;position:relative;overflow:hidden">${bild('planung')}</div>
    </div>`;
  return `
  <div class="flaeche-teal" style="position:absolute;inset:0"></div>
  <div style="position:relative;z-index:2;display:flex;flex-direction:column;
       height:100%;padding:var(--pad)">
    ${kopf}
    <div style="flex:1;min-height:calc(var(--u)*8);margin:calc(var(--u)*1.2)
         calc(var(--pad)*-1) 0;overflow:hidden">${bild('planung')}</div>
    ${balken}
  </div>`;
},

/* ---- 2 · Alles auf einen Blick, als Zahlen ------------------------ */
'warum2-zahlen': f => {
  const block = `
    <div class="klein" data-einzeilig style="color:#8fd6d6">
      PROJEKTLEITER SHK (M/W/D) &middot; METZINGEN</div>
    <div class="mega mega-w" data-einzeilig
         style="font-size:calc(var(--hMega)*.52);margin:calc(var(--u)*.7) 0 calc(var(--u)*1.4)">
      Das bekommst du.</div>
    <div class="zahlen">
      <div class="zreihe"><span class="zahl">30</span>
        <div><b>Tage Urlaub</b><span>im Jahr, unbefristeter Vertrag</span></div></div>
      <div class="zreihe"><span class="zahl">2&times;</span>
        <div><b>Sonderzahlung</b><span>Urlaubs- und Weihnachtsgeld</span></div></div>
      <div class="zreihe"><span class="zahl">1</span>
        <div><b>Firmenwagen</b><span>auch privat &ndash; plus Handy und Tablet</span></div></div>
    </div>`;
  if (f.quer) return `
    <div style="display:flex;height:100%">
      <div class="flaeche-tief" style="flex:1;display:flex;flex-direction:column;padding:var(--pad)">
        ${marke}
        <div style="margin-top:calc(var(--u)*1.2)">${block}</div>
        <div style="margin-top:auto;padding-top:calc(var(--u)*1.0)">
          <span class="go" style="color:${C.teal}">Jetzt bewerben ${PFEIL}</span></div>
      </div>
      <div style="flex:0 0 34%;position:relative;overflow:hidden">${bild('zusammen')}</div>
    </div>`;
  return `
  <div class="flaeche-tief" style="position:absolute;inset:0"></div>
  <div style="position:relative;z-index:2;display:flex;flex-direction:column;
       height:100%;padding:var(--pad)">
    ${marke}
    <div style="margin-top:calc(var(--u)*1.4)">${block}</div>
    <div style="flex:1;min-height:calc(var(--u)*7);margin:calc(var(--u)*1.4)
         calc(var(--pad)*-1) 0;overflow:hidden">${bild('zusammen')}</div>
    <div style="background:${C.teal};margin:0 calc(var(--pad)*-1) calc(var(--pad)*-1);
         padding:calc(var(--u)*1.3) var(--pad);display:flex;align-items:center;
         justify-content:space-between;gap:var(--u)">
      <span class="go" style="color:#00243f">Jetzt bewerben ${PFEIL}</span>
      <span class="klein" style="color:#00243f">OHNE LEBENSLAUF</span>
    </div>
  </div>`;
},

/* ---- 3 · Der Aufstieg als Nutzen ---------------------------------- */
'warum3-aufstieg': f => `
  <div class="duo">${bild('team')}</div>
  <div class="duo-dunkel" style="background:linear-gradient(180deg,
    rgba(0,25,44,.62) 0%,rgba(0,25,44,.34) 30%,rgba(0,25,44,.84) 72%,
    rgba(0,25,44,.97) 100%)"></div>
  <div style="position:relative;z-index:2;display:flex;flex-direction:column;
       height:100%;padding:var(--pad)">
    ${marke}
    <div style="margin-top:auto;margin-left:calc(var(--u)*-.5)">
      <div class="mega mega-w" data-einzeilig>F&uuml;hr dein</div>
      <div class="mega" data-einzeilig style="color:${C.teal}">eigenes Team.</div>
    </div>
    <div class="nutzen" data-einzeilig style="margin-top:calc(var(--u)*1.0)">
      Eigene Projekte statt Anweisungen. Firmenwagen privat.</div>
    <div style="margin-top:calc(var(--u)*1.0);display:flex;align-items:center;
         gap:calc(var(--u)*1.0);flex-wrap:wrap">
      <span class="sticker sticker-teal" style="transform:rotate(-3deg)">Projektleiter SHK (m/w/d)</span>
      <span class="klein" style="color:#cfe3ee">METZINGEN &middot; 30 TAGE URLAUB</span>
    </div>
    <div style="margin-top:calc(var(--u)*1.4);padding-top:calc(var(--u)*1.1);
         border-top:calc(var(--u)*.16) solid rgba(255,255,255,.28)">
      <span class="go" style="color:${C.teal}">Jetzt bewerben ${PFEIL}</span>
    </div>
  </div>`
};

/* ---- Facebook ------------------------------------------------------ */
const fbProfil = () => `<div class="canvas" style="width:1080px;height:1080px;--u:20px;
    background:#fff;align-items:center;justify-content:center">
  <div style="display:flex;flex-direction:column;align-items:center;gap:52px">
    <img src="${LOGO}" style="width:612px;height:auto;object-fit:contain">
    <div style="font-weight:900;font-size:122px;letter-spacing:-.03em;color:${C.blau};line-height:1">Kaltmaier</div>
    <div style="width:340px;height:12px;border-radius:999px;background:${C.teal}"></div>
  </div></div>`;

const fbTitel = () => `<div class="canvas" style="width:1640px;height:856px;--u:20px;justify-content:center">
  <div style="position:absolute;inset:0">${bild('team')}</div>
  <div style="position:absolute;inset:0;background:linear-gradient(95deg,rgba(0,36,64,.97) 0%,
    rgba(0,36,64,.95) 54%,rgba(0,49,92,.62) 76%,rgba(0,49,92,.20) 100%)"></div>
  <div style="position:relative;z-index:2;width:1092px;margin:0 auto;display:flex;flex-direction:column;gap:30px">
    <div style="display:flex;align-items:center;gap:24px">
      <span style="background:#fff;border-radius:14px;padding:13px 19px;display:block">
        <img src="${LOGO}" style="height:52px;width:auto;object-fit:contain"></span>
      <span style="font-weight:800;font-size:52px;letter-spacing:-.015em;line-height:1">Kaltmaier</span>
    </div>
    <div style="font-weight:900;font-size:76px;line-height:1.02;letter-spacing:-.028em;max-width:820px">
      Komplette B&auml;der.<br>Moderne <span style="color:${C.teal}">Heiztechnik.</span></div>
    <div style="font-weight:600;font-size:30px;color:#cfe0ec;max-width:760px">
      Ihr Fachbetrieb in Metzingen &ndash; f&uuml;r private, gewerbliche und kommunale Bauherren.</div>
  </div></div>`;

const seite = inner => `<!doctype html><html lang="de"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<style>${BASE}</style></head><body>${inner}</body></html>`;

const FORMATE = [
  { key:'1x1',  w:1080, h:1080, u:19, pad:50, h1:88,  gap:17, v1Foto:'43%', hBig:112, hMega:132 },
  { key:'4x5',  w:1080, h:1350, u:20, pad:54, h1:100, gap:21, v1Foto:'51%', hBig:118, hMega:146 },
  { key:'9x16', w:1080, h:1920, u:22, pad:60, h1:116, gap:27, v1Foto:'57%', hBig:124, hMega:146 },
  /* Querformat 1,91:1 - Metas Standard fuer die Feed-Querplatzierung */
  { key:'quer', w:1200, h:628,  u:16, pad:40, h1:64,  gap:13, quer:true,     hBig:72,  hMega:92 }
];

/* =====================================================================
   BILDAUSSCHNITT BERECHNEN
   Bei object-fit:cover wird nur dann vertikal beschnitten, wenn die
   Flaeche breiter proportioniert ist als das Foto. Sichtbar bleibt dann
   der Anteil f = Bildverhaeltnis / Flaechenverhaeltnis. Die
   object-position wird so gesetzt, dass die Kopfzone mittig darin liegt,
   und auf den gueltigen Bereich begrenzt.
   ===================================================================== */
const AUSSCHNITT = `(() => {
  const berichte = [];
  document.querySelectorAll('img[data-kopf]').forEach((img, i) => {
    const [a, b] = img.dataset.kopf.split(',').map(Number);
    const r = img.getBoundingClientRect();
    const Rc = r.width / r.height, Ri = img.naturalWidth / img.naturalHeight;
    if (Rc <= Ri + 1e-6) {                       // kein vertikaler Beschnitt
      img.style.objectPosition = 'center center';
      berichte.push({ i, ok: true, sichtbar: 1 });
      return;
    }
    const f = Ri / Rc;                            // sichtbarer Anteil der Hoehe
    let p = ((a + b) / 2 - f / 2) / (1 - f);      // Kopfzone mittig
    const pMin = Math.max(0, (b - f) / (1 - f));
    const pMax = Math.min(1, a / (1 - f));
    const passt = (b - a) <= f + 1e-6;
    if (passt) p = Math.min(Math.max(p, pMin), pMax);
    p = Math.min(Math.max(p, 0), 1);
    img.style.objectPosition = 'center ' + (p * 100).toFixed(1) + '%';
    berichte.push({ i, ok: passt, sichtbar: +f.toFixed(3), noetig: +(b - a).toFixed(3) });
  });
  return berichte;
})()`;

const browser = await chromium.launch();
const ctx = await browser.newContext({ deviceScaleFactor: 1 });
const gemacht = [];
let warnungen = 0;

async function render(html, w, h, datei, pruefen = true) {
  const p = await ctx.newPage();
  await p.setViewportSize({ width: w, height: h });
  await p.setContent(seite(html), { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(350);
  const schnitt = await p.evaluate(AUSSCHNITT);
  await p.waitForTimeout(120);
  if (pruefen) {
    const c = await p.evaluate(() => {
      const el = document.querySelector('.canvas'), h1 = el.querySelector('h1');
      const zeilen = h1 ? Math.round(h1.getBoundingClientRect().height /
                      parseFloat(getComputedStyle(h1).lineHeight)) : 1;
      /* Ein Block kann in seinem eigenen Container ueberlaufen, ohne dass
         die Gesamtflaeche waechst - etwa eine Liste in einem flex:1-Bereich
         mit overflow:hidden. Genau das wuerde die Flaechenpruefung
         uebersehen, deshalb jeden Innenbereich einzeln vergleichen. */
      /* .wucht und .slab stehen auf nowrap: statt umzubrechen laufen sie
         aus ihrem Kasten. Das faengt keine Hoehenpruefung - deshalb die
         Breite jedes als einzeilig markierten Elements vergleichen. */
      let breit = null;
      el.querySelectorAll('[data-einzeilig]').forEach(k => {
        if (k.scrollWidth > k.clientWidth + 2)
          breit = { text: (k.textContent || '').trim().slice(0, 28),
                    ist: k.scrollWidth, soll: k.clientWidth };
      });
      let innen = null;
      el.querySelectorAll('.haken, .media').forEach(k => {
        if (k.scrollHeight > k.clientHeight + 2)
          innen = { was: k.className || 'block', ist: k.scrollHeight, soll: k.clientHeight };
      });
      return { soll: el.clientHeight, ist: el.scrollHeight, zeilen, innen, breit };
    });
    if (c.ist > c.soll) { console.log(`  !! ${datei}: Inhalt ${c.ist}px > Flaeche ${c.soll}px`); warnungen++; }
    if (c.zeilen > 1)   { console.log(`  !! ${datei}: Stellentitel bricht auf ${c.zeilen} Zeilen um`); warnungen++; }
    if (c.innen)        { console.log(`  !! ${datei}: "${c.innen.was}" laeuft im eigenen Bereich ueber (${c.innen.ist} > ${c.innen.soll}px)`); warnungen++; }
    if (c.breit)        { console.log(`  !! ${datei}: "${c.breit.text}" ist zu breit (${c.breit.ist} > ${c.breit.soll}px)`); warnungen++; }
    schnitt.forEach(s => { if (!s.ok) {
      console.log(`  !! ${datei}: Koepfe passen nicht - sichtbar ${(s.sichtbar*100).toFixed(0)}%, noetig ${(s.noetig*100).toFixed(0)}%`);
      warnungen++;
    }});
  }
  const fp = path.join(out, datei);
  await p.locator('.canvas').screenshot({ path: fp });
  gemacht.push(fp);
  await p.close();
}

for (const [name, bau] of Object.entries(VARIANTEN)) {
  for (const f of FORMATE) {
    const stil = `width:${f.w}px;height:${f.h}px;--u:${f.u}px;--pad:${f.pad}px;` +
                 `--h1:${f.h1}px;--gap:${f.gap}px;--hBig:${f.hBig}px;--hMega:${f.hMega}px`;
    await render(`<div class="canvas" style="${stil}">${bau(f)}</div>`, f.w, f.h, `${name}-${f.key}.png`);
  }
}
await render(fbProfil(), 1080, 1080, 'facebook-profilbild.png', false);
await render(fbTitel(),  1640, 856,  'facebook-titelbild.png',  false);

await browser.close();
for (const m of gemacht) {
  const s = fs.statSync(m);
  console.log(`  ${path.basename(m).padEnd(30)} ${(s.size / 1024).toFixed(0)} KB`);
}
console.log(warnungen ? `\n${warnungen} Warnung(en)` : '\nKeine Warnungen.');
