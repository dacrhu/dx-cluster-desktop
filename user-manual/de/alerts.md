# Alarme

Das Panel **Alarme** verwandelt interessante Spots in eine
Desktop-Benachrichtigung, einen Ton und einen protokollierten „Treffer“. Es hat
drei Abschnitte, die der Umschalter in der Panel-Kopfzeile auf zwei Ansichten
verteilt: **Alarme** (die Trefferliste — Standard, damit die Alarme selbst das
ganze Panel bekommen) und **Regeln & Einstellungen** (Benachrichtigungen +
Beobachtungsregeln, nur zum Bearbeiten eingeblendet). Neben dem Umschalter zeigt
ein Zähler, wie viele Regeln aktiv sind.

## 1. Alarm-Treffer

Eine prominente Tabelle oben protokolliert jeden Spot, der einen Alarm ausgelöst
hat (neueste zuerst, auf 100 begrenzt, zwischen Sitzungen erhalten). Klicke auf
eine Zeile, um **Spots** gefiltert auf `dx:<call>` zu öffnen. Live-Zeilen, die zu
einem aktivierten Alarm passen, sind in den Ansichten Spots und Bandmap
eingefärbt. Ein neuer Treffer lässt den Aktivitätspunkt am Tab Alarme aufleuchten.

Um Lärm zu vermeiden, wird ein Treffer **nicht** erneut protokolliert, wenn
dasselbe Rufzeichen auf etwa derselben Frequenz in den letzten 5 Minuten schon
einen ausgelöst hat (das fasst Bündel von mehreren Spottern und mehreren Regeln
zu einer Zeile zusammen), und jede Regel hat eine 5-minütige
Benachrichtigungs-Abklingzeit pro Rufzeichen.

## 2. Benachrichtigungen

Der Benachrichtigungsblock hat:

- **Alarme aktivieren** — Haupt-Ein/Aus.
- **Ton** — Ein/Aus, plus eine **Stil**-Auswahl: `chime`, `morse` oder `sweep`
  (alle synthetisiert, keine Dateien). Gleichzeitige Treffer klingen einmal.
- **Max. Entfernung vom QTH (km)** — eine globale Grenze für alle Regeln: Nur
  Spots, deren **Spotter** innerhalb dieser Großkreisentfernung vom QTH liegt,
  lösen einen Alarm aus (hört das DX in deiner Nähe niemand, hörst du es vermutlich auch
  nicht). Leer = keine Grenze; benötigt einen QTH-Locator in den Einstellungen.
- **Test** — eine Beispiel-Benachrichtigung + Ton auslösen.

## 3. Beobachtungsregeln

Klicke auf **+ Neue Regel** (in diesem Abschnitt, nicht in der Panel-Kopfzeile).
Jede Regel ist eine einklappbare Karte:

- **Kopf** — Aktivierungs-Häkchen, Name, eine Zusammenfassung in Klartext,
  Löschen.
- **Körper** — Name, „Spotter ebenfalls abgleichen“, Rufzeichen-**Präfixe**,
  **exakte Rufzeichen**, eine **erweiterte Abfrage** (die
  [Suchsprache](search-query.md)) und **Band-/Mode-/Kontinent**-Chips.

Alle Bedingungen in einer Regel werden **UND-verknüpft**. Lasse ein Feld leer,
um darauf nicht einzuschränken. Eine Regel mit nur gesetzten Präfixen löst bei
jedem Spot dieser Präfixe aus.

Das Feld **exakte Rufzeichen** ist eine kommagetrennte Liste mit exakter
Übereinstimmung (Portable-Suffixe wie `/P`, `/MM`, … werden entfernt, also
löst `HA5XX` auch bei `HA5XX/P` aus) — im Gegensatz zum Präfix-Feld löst
`PA5M` hier nie auch bei `PA5MB` aus. Nutze es zum Jagen einer konkreten
Stationsliste (Diplome, eine benötigte DXCC-Liste); für alles Offene das
Präfix-Feld oder die erweiterte Abfrage.

**Nur FT8/FT4 abseits der üblichen Frequenzen** erfasst Stationen, die an
ungewöhnlicher Stelle arbeiten — z. B. FT8 auf 7043 statt 7074 oder eine
DXpedition auf 14090. Alles, was mehr als 4 kHz von jeder üblichen Dial-Frequenz entfernt ist, zählt (der Spielraum deckt Skimmer ab, die ein paar kHz zu tief melden). Die Betriebsart stammt aus dem Spot-Kommentar
(`FT8`, `FT4`, `F/H`, `MSHV`); Spots ohne eines davon werden nicht erkannt.

Die Regeln verwenden das Ein-offen-**Akkordeon**; eine Regel hinzuzufügen öffnet
nur die neue.

Die Auswahl **Bestätigt von mindestens** in einer Regel lässt sie erst auslösen,
wenn so viele _verschiedene_ Spotter die Station gemeldet haben (gleiches
Rufzeichen, ±0,5 kHz) — also beim N-ten Report. Allein ist das keine Bedingung;
die Zeilenfärbung folgt demselben Prinzip.

Es zählen nur Meldungen, die höchstens das maximale Alter aus der oberen Leiste auseinanderliegen (ist es aus, 15 Minuten).

## Tipps

- Nutze die erweiterte Abfrage für alles, was die Chips nicht ausdrücken können,
  z. B. `re:/P$ -mode:ft8` oder `cq:2,3,4,5 band:6m`.
- Für eine DXpedition genügt eine Präfix-Regel (`VP8`, `3Y`) plus ein Band-Chip
  meist.
- Für eine feste, konkrete Stationsliste (z. B. Diplomjagd) nutze das Feld
  **exakte Rufzeichen** statt der Präfixe — so löst es nicht bei einem
  ähnlich beginnenden, aber unpassenden längeren Rufzeichen aus.
- Alarme sind unabhängig vom Panel [Filter](filters.md) — ein Alarm kann bei
  einem Spot auslösen, den du aus der Tabelle herausgefiltert hast.
