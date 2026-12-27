# A világtérkép

A **Térkép** fül a spotokat egy beágyazott világtérképen ábrázolja. Görgetéssel
nagyíthatsz, húzással pásztázhatsz. A sík térkép fentről lefelé mindig kitölti
az ablakot, és egyik vetületet sem lehet elhúzni az ablak szélétől.

## Vetület

A **Beállításokban** (a Rétegek felbukkanó) vagy a Térkép gyorssávján
választhatsz:

- **Sík** (equirectangular) — az alapértelmezés.
- **Azimutális** — a QTH-dra (a lokátorodból) központozva, így az irányok és
  távolságok otthonról nézve helyesek. A nagykörös útvonalak egyenessé válnak.

## Alaprétegek

- **DX-spot pöttyök** — mód szerint színezve, életkor szerint halványítva,
  bekarikázva, ha riasztásra illeszkednek. Kattints egy pöttyre egy
  adatkártyáért egy **Műveletek ▾** gombbal (ugyanaz a menü, mint a
  spot-táblázatban); a jobb klikk közvetlenül megnyitja azt a menüt.
- **Szürkület / éjszakai sapka** — az aktuális szubszoláris pont, éjszakai
  árnyékolás és a terminátor.
- **Távolsági gyűrűk** és **nagykörös ívek** a QTH-dtól (kapcsolók).
- **DXCC-prefix címkék** — halvány országprefixek, szükség szerint kiritkítva,
  hogy a térkép olvasható maradjon.
- **Háttér** (Rétegek ablak): **Sziluett** (alapértelmezett, sima szárazföldi
  körvonal) vagy **Részletes (települések)** — GeoNames-es város- és
  településnevek a térképen, zoom szerint ritkítva (előbb a nagy városok; egészen
  közelről az 1000 fős helyek is), hogy lásd, hol van valójában egy locator-négyzet.
  Mindkét vetületben és offline is működik.
- **Zónák és rács** (Rétegek ablak, alapból mind kikapcsolva, tetszőlegesen
  kombinálhatók): **Rács** — a Maidenhead (QRA) locator-rács: kicsinyítve
  mezők (`JN`), nagyítva négyzetek (`JN97`), egészen közel alnégyzetek (`JN97pm`, teljes
  6 karakter), mindegyik felirattal, ahol van hely; **CQ zónák** (1–40, borostyán) és
  **ITU zónák** (1–90, lila, szaggatott) a számukkal; **ITU régiók** — az 1. / 2.
  / 3. régió halvány színes kitöltéssel (az ITU Radio Regulations határai,
  a Csendes-óceánon egyszerűsítve); **Időzónák** — UTC-eltolású területek a
  `UTC±h` felirattal. A feliratok ritkulnak, és nagyításkor jelennek meg.
- **„Rólam szóló jelentések”** — lásd lentebb.

## Terjedési rétegek (Térkép gyorssáv)

Mind a gépeden számítva, a programban már meglévő adatokból (WWV/WCY számok, a
spot-folyam, a QTH-d) — nincs extra letöltés, **kivéve** a mért MUF-réteget:

| Réteg                    | Amit mutat                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Szürkület**            | Egy szürkületi gyűrű (szélessége 3–12° között állítható) és karikák azokon a spot-pöttyökön, amelyek DX-e benne van.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| **Aurora**               | K-index szerint skálázott ovális a geomágneses pólusok körül.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| **MUF**                  | Egy kitöltött-kontúros MUF(3000) térkép. Egy modellezett mező (SFI/SSN-ből) összekeverve a [prop.kc2g.com](https://prop.kc2g.com/) **mért** ionoszonda-adataival, amikor a réteg be van kapcsolva (15 percenként lehívva, csak a memóriában). A jelmagyarázat `kc2g · N` kontra `model · SSN n`-t mutat. Becslés, nem előrejelzés.                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| **Sáv nyitva a QTH-ból** | Válassz sávot (Rétegek ablak), és a térkép beszíneződik ott, ahol a sáv **a QTH-dból** nyitva kell legyen: zöld = a sáv frekvenciája az útvonal korlátozó MUF-jának 85%-a alatt, sárga = a MUF-ig. A MUF-ot minden ugrás felezőpontjában olvassa (1–3 ugrás, így a hosszú utat a leggyengébb ugrás korlátozza), ahol van, mért ionoszonda-adattal. Kell hozzá a QTH-lokátorod. Becslés — nincs benne elnyelés, antenna, teljesítmény vagy sporadic-E. A MUF-réteg alatt az **ionoszonda-állomások** a mért állomásokat pontokként rajzolja ki (szín = MUFD, rámutatva foF2 és megbízhatóság). Ha a CAT csatlakozik, a rádión végzett sávváltás egyszer átállítja ezt a választót az új sávra; a saját választásod ezután addig marad, amíg a rádión újra sávot nem váltasz. |
| **Nyílások**             | Az elmúlt 30 perc minden spotja egy halvány nagykörös ívként — az átfedés megmutatja, hol történik ténylegesen terjedés. A checkbox alatti sugár-csúszka a **vevő (spotter)** és a QTH közti távolságra korlátozza (500–20000 km; a maximumon „nincs korlát”).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| **Sávrózsa**             | A friss spotok 12 irányszektorba osztva; minden szirom mód szerint színezett szegmensek halmaza. Nagy virág a QTH-n az azimutális vetületben, kis sarokrózsa a síkon.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| **Feltétel-HUD**         | Egy kis SFI / A / K / SSN panel (bal felül), a keret a K szerint színezve. Kattints rá, hogy a Terjedés fülre ugorj.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |

A Térkép gyorssávjában lévő sáv- és módcímkék szűrik a jelölőket **és** a
nyílások / sávrózsa rétegeket.

## Rólam szóló jelentések

Ez a réteg a **„ki hall engem épp most?”** kérdésre válaszol. Végigpásztázza a
spot-folyamot (beleértve az [RBN, PSK Reporter és WSJT-X](extra-feeds.md)
feedeket) a hívójeledet tartalmazó spotokért, ábrázolja a **vevő** pozícióját, és
egy zöld ívet húz haza.

- A skimmer-pozíciók egy valódi grid-táblából jönnek, nem egy ország
  középpontjából — egy amerikai skimmer Marylandbe kerül, nem Kansas közepére. A
  PSK Reporter pontos vevő-gridje nyer, amikor elérhető.
- Az azonos állomásról azonos frekvencián különböző feedekből érkező jelentések
  egyetlen jelölővé **fésülődnek** össze (`spotter ×N`); a felbukkanó felsorolja
  az összes mögöttes jelentést az életkorával, SNR/WPM-jével és megjegyzésével.
- Csatlakoztatott **CAT** mellett csak az **a sáv** jelenik meg, amelyiken a rádiód
  éppen áll; CAT-információ nélkül minden sáv látszik.

## A térkép-beállítások megmaradnak

A vetület és minden rétegkapcsoló megmarad a munkamenetek között.
