# Creatives & Facebook-Bilder

Alles in diesem Ordner wird aus `build.mjs` erzeugt:

    node creatives/build.mjs

Gerendert wird mit Chromium (Playwright) aus HTML – dadurch sind Schrift,
Farben und Abstaende exakt dieselben wie auf der Karriereseite.

## Vier Serien

**`warum*` – der Nutzen als Headline (neueste).** Die Knall-Serie sagte,
WAS die Stelle ist, aber nicht, was sie dem Bewerber bringt: Beim
Entfernen der Haken-Liste war das Nutzenargument mit verschwunden. Wer
scrollt, fragt sich aber nicht „welche Stelle ist das", sondern „warum
sollte mich das interessieren".

Hier traegt die Riesentypo den Nutzen selbst, der Stellentitel steht
direkt darunter – als Sticker oder Oberzeile, klar lesbar, aber nicht
mehr als Erstes.

| Variante | Headline | Ansatz |
|----------|----------|--------|
| `warum1-firmenwagen` | „Firmenwagen. Auch privat." | der eine greifbarste Vorteil, riesig |
| `warum2-zahlen` | 30 / 2× / 1 | alles auf einen Blick, ohne Haken-Liste |
| `warum3-aufstieg` | „Fuehr dein eigenes Team." | der Aufstieg als Nutzen |

## Drei weitere Serien

**`knall*` – die plakativen (neueste).** Die beiden aelteren Serien teilten
sich dasselbe Geruest: Logo oben links, Headline, Haken-Liste, runder
Teal-Button, Fusszeile. Sechs Motive, die wie eines wirkten. Diese Serie
bricht das bewusst auf:

* Vollflaechen statt dunklem Verlauf – eine komplett teal-farbene Anzeige
  faellt in Facebooks hellem UI staerker auf als noch ein dunkelblaues Bild
* Typo laeuft bis an den Rand statt im Satzspiegel zu sitzen
* Schraege Sticker statt gerader Chips
* Duotone-Foto als Textur, Schrift darueber
* Kein Button-Kasten: der Handlungsaufruf ist selbst Typo mit Pfeil
* Keine Haken-Liste

| Variante | Aufbau |
|----------|--------|
| `knall1-teal` | Teal-Vollflaeche, Riesentypo, Foto randlos, Navy-Balken |
| `knall2-duotone` | Teamfoto in Duotone, Statement „Dein Meisterbrief. Deine Baustelle." |
| `knall3-frage` | Tiefblau, „Zu lange nur Monteur?", Antwort als Teal-Block |

`knall1` und `knall3` stellen im Querformat Typo und Foto nebeneinander:
als flacher Streifen blieben nur 16 bzw. 23 % der Bildhoehe sichtbar, die
Koepfe fielen heraus.

## Zwei aeltere Serien

**`shk*` – die lauten (neuer).** Mehr Wucht, und **SHK steht in der
Headline** statt klein in der Augenbraue: „Projektleiter" allein sagt
nichts ueber das Gewerk, und dass eine *Leitung* im SHK-Bereich gesucht
wird, war damit nicht auf den ersten Blick erkennbar. Dazu Badge
„Fuehrungsposition", Zeile „Sanitaer · Heizung · Klima" und eine
ausgesprochene Fuehrungsaussage.

| Variante | Aufbau |
|----------|--------|
| `shk1-slab` | Typo dominiert, SHK als Farbblock, Foto unten |
| `shk2-dufuehrst` | Vollbild, Statement „Du fuehrst." |
| `shk3-block` | Harter Teal-Block oben, Foto unten |

`shk1-slab` kommt ohne Haken-Liste aus – mit Liste blieb fuer das Foto so
wenig Hoehe, dass die Koepfe abgeschnitten waren. Quer stehen Typo und
Foto nebeneinander; gestapelt lief der Inhalt um 170 px ueber. Im
Quadrat steht die Benefit-Zeile einzeilig, sonst fehlten dem Foto 5 %
Hoehe fuer die Koepfe.

## Drei ruhigere Varianten

Alle drei bewerben dieselbe Stelle, **Projektleiter (m/w/d)**, und
unterscheiden sich im Aufbau – nicht nur in der Formulierung. Gedacht
zum Aussuchen: eine davon ausspielen, nicht alle drei gleichzeitig.

| Variante | Aufbau | Foto |
|----------|--------|------|
| `v1-fotoblock` | Grosser Fotoblock oben, Inhalt darunter auf Blau | Projektbesprechung |
| `v2-vollbild` | Foto vollflaechig, Text unten im Verlauf | Team vor dem Betrieb |
| `v3-fakten` | Blau dominiert, Fakten-Liste mit Haken, Foto als Karte | Kollege an der Anlage |

Jede Variante liegt in drei Formaten vor:

| Suffix | Groesse | Platzierung |
|--------|---------|-------------|
| `-1x1` | 1080 x 1080 | Feed, quadratisch |
| `-4x5` | 1080 x 1350 | Feed, hoch |
| `-9x16` | 1080 x 1920 | Story / Reels |
| `-quer` | 1200 x 628 | Feed quer (1,91:1), Rechte Spalte, Audience Network |

Im Querformat sind `v1` und `v2` anders aufgebaut als im Hoch- und
Quadratformat: Bei 628 px Hoehe bliebe vom gestapelten Fotoblock nur ein
Streifen und der Text wuerde gequetscht. `v1` stellt Foto und Inhalt
deshalb nebeneinander, `v2` setzt den Text nach links statt nach unten.
`v3` zeigt quer vier statt fuenf Punkte – fuenf laufen bei der Hoehe
unter den Button.

`v3-fakten` ist als einzige formatabhaengig aufgebaut: in 1:1 und 4:5
stehen Liste und Hochkant-Foto nebeneinander, in 9:16 liegt das Foto als
breites Band unter der Liste. Nebeneinander waere die Fotospalte dort
extrem schmal und die Liste ueber die ganze Hoehe auseinandergezogen.

## Facebook

| Datei | Format | Hinweis |
|-------|--------|---------|
| `facebook-profilbild.png` | 1080x1080 | Reinweiss, Motiv weit innerhalb des runden Beschnitts |
| `facebook-titelbild.png` | 1640x856 | Inhalt in der Sicherheitszone 1092x616 mittig, unten rechts frei |

## Bildausschnitt: Koepfe bleiben drauf

Zu jedem Foto ist in `build.mjs` die **Kopfzone** hinterlegt – von wo bis
wo die Koepfe liegen, als Anteil der Bildhoehe, am Raster abgelesen:

| Foto | Kopfzone |
|------|----------|
| `hero-team.jpg` | 32 – 56 % |
| `team-zusammenhalt.jpg` | 2 – 34 % |
| `stelle-planung.jpg` | 5 – 50 % |
| `technik-anlage.jpg` | 10 – 40 % |
| `beratung-bad.jpg` | 5 – 40 % |

Beim Rendern wird daraus je Flaeche die `object-position` **berechnet**,
nicht geschaetzt: Bei `object-fit:cover` wird nur dann vertikal
beschnitten, wenn die Flaeche breiter proportioniert ist als das Foto;
sichtbar bleibt dann der Anteil `f = Bildverhaeltnis / Flaechenverhaeltnis`.
Die Position wird so gesetzt, dass die Kopfzone mittig darin liegt, und
auf den gueltigen Bereich begrenzt. Passt die Kopfzone nicht hinein,
meldet das Skript es.

## Was `build.mjs` beim Rendern prueft

Jeder Fall wird gemeldet:

1. Passt der Inhalt in die Flaeche, oder laeuft er ueber?
0. Laeuft eine als einzeilig markierte Zeile aus ihrem Kasten? Die
   Riesentypo der `shk`-Varianten steht auf `nowrap` – sie bricht nicht
   um, sondern laeuft seitlich heraus, was keine Hoehenpruefung bemerkt.
2. Laeuft ein Block in seinem **eigenen** Bereich ueber? Eine Liste in
   einem `flex:1`-Bereich mit `overflow:hidden` waechst die Gesamtflaeche
   nicht, verschwindet aber unter dem Button – Punkt 1 uebersieht das.
3. Bleibt der Stellentitel einzeilig?
4. Passen die Koepfe vollstaendig in den Bildausschnitt?

## Grundsaetze

* Es wird **ausschliesslich** das Bildmaterial aus `bilder/` verwendet,
  und zwar die web-optimierten Fassungen aus `bilder/web/`.
* Das **Original-Logo bleibt unveraendert** – nicht nachgebaut, nicht neu
  gezeichnet, nicht eingefaerbt, Seitenverhaeltnis unberuehrt. Es bringt
  einen weissen Hintergrund mit; auf dunklen Flaechen sitzt es deshalb auf
  einer weissen Karte.
* Farben exakt aus dem Logo: Teal `#008C8D`, Blau `#004D91`.
* In jeder Variante ist „Projektleiter (m/w/d)" das groesste Element.
