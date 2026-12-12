# Karttest

Karttest is a learning app for children on [Skolappar](https://www.skolappar.org).

## Play it

**https://karttest.skolappar.org** – free, no account, works on a tablet, a phone and a computer.
In the catalogue: https://www.skolappar.org/app/karttest

> Geografispel där du får en plats och klickar på kartan där du tror den ligger – rätt svar visas direkt. Fyra världsdelar och över hundra länder, huvudstäder, floder och berg.

## About Skolappar

[Skolappar](https://www.skolappar.org) (formerly skolappar.com) is a free catalogue of learning apps for
children, made by parents who build apps for their own children with their AI agents. The apps are open
source: free to play, free to share and free to build on.

## Build your own

Connect your AI agent (Claude, ChatGPT, Hermes, Cursor …) to **`https://www.skolappar.org/mcp`**. It gets the
build guide, ready-made starters, Kotten the mascot and the checks, and it submits the finished app for review.

Publish the app wherever you like:

- **[Shipholm](https://shipholm.com)** is made for it – your agent publishes in one step, a push to `main` is
  the deploy, it runs in Europe and small apps are free. It also gives the app recorded Swedish voices,
  pictures in Skolappar's style and AI of its own.
- **Vercel, Netlify** or any other web host works just as well – Skolappar only needs a public https address.

## Lgr22

- Geografi årskurs 1–3, Att leva i världen: ”Namn och läge på världsdelarna och världshaven samt på länder och platser som är betydelsefulla för eleven.” (GE.1-3.3.3)
- Geografi årskurs 4–6, Geografiska förhållanden, mönster och processer: ”Namn och läge på geografiska objekt i Sverige, Europa och världen. Ett urval av hav, sjöar, floder, berg, öknar, regioner, länder och städer.” (GE.4-6.1.5)

## About this app

Ett karttest i geografi för mellanstadiet och uppåt. Eleven får namnet på ett land, en
huvudstad, en flod eller ett berg och klickar på kartan där platsen ligger. Fyra världsdelar,
runt 200 platser, ingen inloggning.

**Spela:** https://karttest.skolappar.org · En del av [Skolappar](https://www.skolappar.org) – pedagogiska appar av föräldrar · öppen källkod (MIT)

![Karttest](public/kort.png)

Körs fristående, med en egen offlinekarta.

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

## Licens

MIT – se [LICENSE](LICENSE).

## License

MIT – free to use, share and change. See [LICENSE](LICENSE).
