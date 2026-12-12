# Kartkollen

Geografispel i korta omgångar: tio platser, en i taget – "Var ligger …?" – och du trycker på rätt prick på kartan. Rätt svar visas direkt, och efter omgången kan du öva på dem du missade. Fyra världsdelar och över hundra länder, huvudstäder, floder och berg. För åk 4–9.

![Kartkollen](public/kort.png)

**Spela:** https://karttest.skolappar.org · **På Skolappar:** [skolappar.org/app/karttest](https://www.skolappar.org/app/karttest) · öppen källkod (MIT)

## Läroplanen

Kartkollen följer Lgr22 och tränar det här centrala innehållet:

- **Geografi, åk 4–6 – Geografiska förhållanden, mönster och processer:** Namn och läge på geografiska objekt i Sverige, Europa och världen. Ett urval av hav, sjöar, floder, berg, öknar, regioner, länder och städer. (GE.4-6.1.5)
- **Geografi, åk 7–9 – Geografiska förhållanden, mönster och processer:** Namn och läge på platser och regioner som är relevanta för studierna av geografiska förhållanden, mönster, processer och hållbarhetsfrågor. (GE.7-9.1.5)

## Om Skolappar

Kartkollen är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Kartkollen körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Vad du kan göra

- **Spela direkt**: "Spela" på startsidan ger en omgång om tio platser i Europa. Världsdel
  och kategori byts i raden överst, och varje byte ger en ny omgång.
- **Välja världsdel**: Europa, Amerika, Afrika, Asien eller alla på en gång.
- **Välja kategori**, till exempel länder, huvudstäder, floder, sjöar, hav, öar, öknar,
  bergskedjor och berg.
- **Studera**: alla platser visas med namn på kartan och i en lista. Ingen poäng, ingen tid.
- **Spela**: "Var ligger …?" – tryck på rätt prick och få svar direkt. Vid fel visas rätt
  plats i grönt. "1 av 10" och en förloppsindikator under tiden.
- **Efter omgången**: hur många av tio som blev rätt, "Öva på dem" (bara de du missade),
  "Tio nya platser" eller byt världsdel.
- **Zooma** med + / − (bra på mobilen, där prickarna annars blir små).
- **Egna platser**: ladda upp en textfil eller klistra in en lista. Det räcker med namnen –
  koordinaterna slås upp i ett inbyggt register. Saknas ett namn kan du skriva koordinater
  själv eller slå upp det via OpenStreetMap. Exempelfil går att ladda ner.

## Kom igång

```bash
npm install
npm run dev        # utvecklingsserver
npm run build      # produktionsbygge till dist/
npm run build:dev  # bygge i utvecklingsläge
npm run preview    # förhandsgranska bygget
npm run lint       # eslint
```

Docker-bygget använder Node 22.

## Docker

```bash
docker build -t kartkollen .
docker run --rm -p 8080:8080 kartkollen
```

Servern ligger bakom nginx med `deploy/nginx.conf`.

## Integritet

- Ingen spårning, inga kakor, inget konto, ingen AI.
- Skolappars ram räknar anonymt att en omgång startar och slutar (och andelen rätt) – inget
  om vem som spelar.
- Kartan ritas lokalt från `world-atlas` med `d3-geo` – inga karttjänster eller API-nycklar.
- Typsnittet Fredoka ligger i appen (`public/fonts/`).
- Egna platser sparas bara i `sessionStorage` under nyckeln `karttest:egna-platser` (det gamla
  namnet, så att sparade listor finns kvar) och
  försvinner när fliken stängs.
- Enda nätverksanropet: knappen "Slå upp via OpenStreetMap" skickar de namn som saknas i
  registret till `nominatim.openstreetmap.org`. Den körs bara om du trycker på den.

## Struktur

```
src/
  pages/Landing.tsx         startsida: välj världsdel, egna platser
  pages/Quiz.tsx            läser världsdel eller egna platser ur URL:en
  pages/Egna.tsx            sida för egna platser
  components/Karttest.tsx   spelet: omgångar om tio, kategori, studera/spela, öva på fel
  components/MapCanvas.tsx  SVG-karta, prickar, zoom, klick på närmaste prick
  components/StudyView.tsx  studera-läget med namnlista
  components/OwnPlaces.tsx  uppladdning, tolkning och OpenStreetMap-uppslag
  data/*Questions.ts        platser per världsdel
  data/gazetteer.ts         register för namnuppslag
  lib/parsePlaces.ts        tolkar textfiler, sessionStorage
deploy/nginx.conf           nginx-konfiguration för Docker
```

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).
