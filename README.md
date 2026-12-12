# Karttest

Geografispel där du får en plats och klickar på kartan där du tror den ligger – rätt svar visas direkt. Fyra världsdelar och över hundra länder, huvudstäder, floder och berg.

![Karttest](public/kort.png)

**Spela:** https://karttest.skolappar.org · **På Skolappar:** [skolappar.org/app/karttest](https://www.skolappar.org/app/karttest) · öppen källkod (MIT)

## Läroplanen

Karttest följer Lgr22 och tränar det här centrala innehållet:

- **Geografi, åk 1–3 – Att leva i världen:** Namn och läge på världsdelarna och världshaven samt på länder och platser som är betydelsefulla för eleven. (GE.1-3.3.3)
- **Geografi, åk 4–6 – Geografiska förhållanden, mönster och processer:** Namn och läge på geografiska objekt i Sverige, Europa och världen. Ett urval av hav, sjöar, floder, berg, öknar, regioner, länder och städer. (GE.4-6.1.5)

## Om Skolappar

Karttest är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Karttest körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Vad du kan göra

- **Välja världsdel**: Amerika, Europa, Afrika, Asien eller alla på en gång.
- **Välja kategori**, till exempel länder, huvudstäder, floder, sjöar, hav, öar, öknar,
  bergskedjor och berg.
- **Studera**: alla platser visas med namn på kartan och i en lista. Ingen poäng, ingen tid.
- **Testa**: "Var ligger …?" – klicka på rätt prick och få svar direkt. Vid fel visas rätt
  plats i grönt. Poäng och förloppsindikator under tiden.
- **Öva på felen**: efter rundan listas de platser du missade, och du kan köra dem igen.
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
docker build -t karttest .
docker run --rm -p 8080:8080 karttest
```

Servern ligger bakom nginx med `deploy/nginx.conf`.

## Integritet

- Ingen spårning, inga kakor, ingen analys, inget konto, ingen AI.
- Kartan ritas lokalt från `world-atlas` med `d3-geo` – inga karttjänster eller API-nycklar.
- Typsnittet Fredoka ligger i appen (`public/fonts/`).
- Egna platser sparas bara i `sessionStorage` under nyckeln `karttest:egna-platser` och
  försvinner när fliken stängs.
- Enda nätverksanropet: knappen "Slå upp via OpenStreetMap" skickar de namn som saknas i
  registret till `nominatim.openstreetmap.org`. Den körs bara om du trycker på den.

## Struktur

```
src/
  pages/Landing.tsx         startsida: välj världsdel, egna platser
  pages/Quiz.tsx            läser världsdel eller egna platser ur URL:en
  pages/Egna.tsx            sida för egna platser
  components/Karttest.tsx   spelet: kategori, studera/testa, poäng, öva på fel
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
