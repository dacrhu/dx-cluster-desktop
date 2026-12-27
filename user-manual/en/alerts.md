# Alerts

The **Alerts** panel turns interesting spots into a desktop notification, a
sound and a logged "hit". It has three sections, split over two views by the
toggle in the panel header: **Alerts** (the hit list — the default, so the
alerts themselves get the whole panel) and **Rules & settings**
(notifications + watch rules, only brought up when you want to edit them).
Next to the toggle a counter shows how many rules are active.

## 1. Alert hits

A prominent table at the top logs every spot that fired an alert (newest first,
capped at 100, kept between sessions). Click a row to open **Spots** filtered to
`dx:<call>`. Live rows matching an enabled alert are tinted in the Spots and
Bandmap views. A new hit lights the activity dot on the Alerts tab.

To avoid noise, a hit is **not** logged again if the same call at roughly the
same frequency already fired in the last 5 minutes (this collapses
multi-spotter and multi-rule bursts into one row), and each rule has a 5-minute
per-call notification cooldown.

## 2. Notifications

The notification block has:

- **Enable alerts** — master on/off.
- **Sound** — on/off, plus a **style** select: `chime`, `morse` or `sweep`
  (all synthesised, no files). Simultaneous hits sound once.
- **Max distance from my QTH (km)** — a global cap for all rules: only spots
  whose **spotter** lies within that great-circle distance of your QTH fire an
  alert (if nobody near you hears the DX, you probably won't either). Empty = no limit; needs
  a QTH locator in Settings.
- **Test** — fire a sample notification + sound.

## 3. Watch rules

Click **+ New rule** (in this section, not the panel header). Each rule is a
collapsible card:

- **Head** — enable checkbox, name, a plain-language summary, delete.
- **Body** — name, "match spotter too", callsign **prefixes**, **exact
  callsigns**, an **advanced query** (the [query language](search-query.md)),
  and **band / mode / continent** chips.

All conditions in a rule are **ANDed**. Leave a field blank to not constrain on
it. A rule with only prefixes set fires on any spot of those prefixes.

The **exact callsigns** field is a comma-separated list matched exactly
(portable `/P`, `/MM`, … suffixes are stripped, so `HA5XX` still fires on
`HA5XX/P`) — unlike the prefix field, `PA5M` here never also fires on
`PA5MB`. Use it for hunting a specific list of stations (awards, a DXCC
needed-list); use the prefix field or the advanced query for anything
open-ended.

**Only FT8/FT4 off the usual frequencies** catches stations working somewhere
unusual — e.g. FT8 on 7043 instead of 7074, or a DXpedition on 14090. Anything more than 4 kHz from every usual dial frequency counts (the margin covers skimmers that report a few kHz low). The mode comes from the
spot comment (`FT8`, `FT4`, `F/H`, `MSHV`), so a spot without any of these is not
caught.

Rules use the one-open **accordion**; adding a rule opens just the new one.

The **Confirmed by at least** selector in a rule makes it fire only once that many
_different_ spotters reported the station (same call, ±0.5 kHz) — i.e. on the
N-th report. It is not a condition on its own, and rows tint the same way.

Only reports within the top bar's max age of each other count (15 min if that is off).

## Tips

- Use the advanced query for anything the chips can't express, e.g.
  `re:/P$ -mode:ft8` or `cq:2,3,4,5 band:6m`.
- For a DXpedition, a prefix rule (`VP8`, `3Y`) plus a band chip is usually
  enough.
- For a fixed list of specific stations (e.g. an awards chase), use the
  **exact callsigns** field instead of prefixes — it won't misfire on an
  unrelated longer callsign that happens to start the same way.
- Alerts are independent of the [Filters](filters.md) panel — an alert can fire
  on a spot you have filtered out of the table.
