# Riasztások

A **Riasztások** panel az érdekes spotokat asztali értesítéssé, hanggá és
naplózott „találattá” alakítja. Három szakasza van, amelyet a panel fejlécében
lévő kapcsoló két nézetre oszt: **Riasztások** (a találati lista — ez az
alapértelmezett, így a riasztások kapják a teljes panelt) és **Szabályok és
beállítások** (értesítések + figyelőszabályok, csak szerkesztéskor hozod elő).
A kapcsoló mellett egy számláló mutatja, hány szabály aktív.

## 1. Riasztási találatok

Egy kiemelt táblázat a tetején naplózza minden spotot, amely riasztást váltott
ki (legfrissebb felül, 100-nál felső korlát, munkamenetek között megőrizve).
Kattints egy sorra, hogy a **Spotok** megnyíljon `dx:<call>`-ra szűrve. Az
engedélyezett riasztásra illeszkedő élő sorok színezettek a Spotok és a
Sávtérkép nézetben. Egy új találat felgyújtja a Riasztások fül aktivitáspöttyét.

A zaj elkerülésére egy találat **nem** kerül újra naplózásra, ha ugyanaz a
hívójel nagyjából ugyanazon a frekvencián már kiváltott egyet az elmúlt
5 percben (ez egyetlen sorrá vonja össze a több spottertől és több szabálytól
érkező sorozatokat), és minden szabálynak van egy 5 perces, hívójelenkénti
értesítési türelmi ideje.

## 2. Értesítések

Az értesítési blokkban:

- **Riasztások engedélyezése** — fő ki/be.
- **Hang** — ki/be, plusz egy **stílus** választó: `chime`, `morse` vagy `sweep`
  (mind szintetizált, nincs fájl). Az egyidejű találatok egyszer szólalnak meg.
- **Max. távolság a QTH-tól (km)** — globális korlát minden szabályra: csak
  azok a spotok váltanak ki riasztást, amelyek **spottere** ezen a
  nagykör-távolságon belül van a QTH-tól (ha a közelemben senki sem hallja a
  DX-et, feltételezhetően én sem fogom). Üresen
  nincs korlát; a Beállításokban megadott QTH-lokátor kell hozzá.
- **Teszt** — egy minta-értesítés + hang kiváltása.

## 3. Figyelőszabályok

Kattints a **+ Új szabály** gombra (ebben a szakaszban, nem a panel fejlécében).
Minden szabály egy összecsukható kártya:

- **Fej** — engedélyező jelölőnégyzet, név, egy közérthető összefoglaló, törlés.
- **Törzs** — név, „spottert is illeszd”, hívójel-**prefixek**, **pontos
  hívójelek**, egy **haladó lekérdezés** (a [keresőnyelv](search-query.md)),
  és **sáv / mód / kontinens** címkék.

Egy szabály minden feltétele **ÉS-kapcsolatban** áll. Hagyj egy mezőt üresen,
hogy ne korlátozz rá. Egy csak prefixekkel megadott szabály e prefixek bármely
spotjára kivált.

A **pontos hívójelek** mező egy vesszővel elválasztott lista, amely pontosan
illeszkedik (a `/P`, `/MM` stb. portable utótagokat levágja, tehát `HA5XX`
a `HA5XX/P`-re is kivált) — a prefix mezővel szemben itt a `PA5M` soha nem
vált ki a `PA5MB`-re is. Ezt egy konkrét állomáslista (oklevél, szükséges
DXCC-lista) hajtására használd; a prefix mezőt vagy a haladó lekérdezést
bármire, amit nem egy zárt lista fed le.

A **Csak a szokásos frekvenciáktól eltérő FT8/FT4** jelölőnégyzet a szokatlan
helyen dolgozó állomásokat fogja meg — pl. FT8 a 7074 helyett 7043-on, vagy egy
DXpedíció 14090-en. Minden ide számít, ami minden szokásos dial frekvenciától 4 kHz-nél messzebb van (a ráhagyás a néhány kHz-cel lejjebb jelentő skimmerek miatt kell). A módot a spot kommentjéből olvassa ki (`FT8`,
`FT4`, `F/H`, `MSHV`), ezért az ezek nélküli spotot nem veszi észre.

A szabályok az egy-nyitva **akkordeont** használják; egy szabály hozzáadása csak
az újat nyitja meg.

A szabály **Megerősítve legalább** választója azt éri el, hogy csak akkor szóljon,
ha ennyi _különböző_ spotter jelentette az állomást (azonos hívójel, ±0,5 kHz) —
vagyis az N-edik jelentésnél. Önmagában nem feltétel, a sorok színezése is így
működik.

Csak az egymáshoz a felső sáv max. kor értékén belüli jelentések számítanak (ha az ki van kapcsolva, 15 percen belüliek).

## Tippek

- Használd a haladó lekérdezést bármihez, amit a címkék nem tudnak kifejezni,
  pl. `re:/P$ -mode:ft8` vagy `cq:2,3,4,5 band:6m`.
- Egy DXpedícióhoz egy prefix-szabály (`VP8`, `3Y`) plusz egy sávcímke általában
  elég.
- Egy rögzített, konkrét állomáslistához (pl. oklevélvadászat) a **pontos
  hívójelek** mezőt használd a prefixek helyett — így nem vált ki egy
  hasonlóan kezdődő, de nem odavaló hosszabb hívójelre.
- A riasztások függetlenek a [Szűrők](filters.md) paneltől — egy riasztás
  kiválthat egy olyan spotra, amelyet kiszűrtél a táblázatból.
