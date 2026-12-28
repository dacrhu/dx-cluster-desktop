# Changelog

Human-readable release notes for DX Cluster Desktop. Format loosely follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) — each version has
short, plain-English bullets a user (not just a developer) can understand.

The **`[Unreleased]`** section collects entries as they land on `main`; when
cutting a release, rename it to the new version + date and start a fresh
empty `[Unreleased]` above it. `.github/workflows/release.yml` pulls the
section matching the pushed tag straight into the GitHub release notes, so
every entry should already read the way it will appear there.

## [Unreleased]

## [1.14.3] - 2026-12-28

- 40 m: a spot without a mode in its comment is now guessed as digital only up to 7060 kHz (was 7090), so phone spots such as 7088.5 show as SSB.

## [1.14.2] - 2026-12-27

- Alerts / `offdial`: FT8/FT4 within 4 kHz of a usual frequency is no longer flagged — some skimmers report a few kHz low (e.g. 3570 for 3573).
- Alerts: "confirmed by at least N" only counts reports close in time (within the top bar's max age, 15 minutes if that is off) — an old spot from the reloaded history no longer confirms a new one.

## [1.14.1] - 2026-12-27

- Alerts: "confirmed by at least N" now needs the reports on the same frequency for off-dial FT8/FT4 too — a spot on the usual frequency (e.g. 3573) no longer confirms one on 3570.

## [1.14.0] - 2026-12-27

- Map: it can no longer be zoomed out into a small picture or dragged around inside its window; the flat map always fills the window from top to bottom.
- Alerts: the rule editor is grouped into sections, with the long explanations behind ⓘ tooltips.
- Alerts: a rule can now watch for FT8/FT4 away from the usual frequencies (e.g. 7043 instead of 7074, or a DXpedition on 14090).
- Search: the new `offdial` keyword filters for the same spots in Spots, Bandmap and Map.

## [1.13.2] - 2026-12-27

- Spots: with "follow radio" on, the ↑ button now really releases the list — new spots no longer drag it back to the radio's frequency; it only follows when the radio moves.
- Spots: clicking a spot selects it and holds the list there, also after the popup closes; the ↑ button or Esc releases it.

## [1.13.1] - 2026-12-09

- Map: switching the time-zone layer off now hides its bands and lines too (only the labels vanished before).
- Map: DXCC prefix labels are one size larger.

## [1.13.0] - 2026-12-09

- Map: five new switchable reference layers in the Layers popover — **Maidenhead
  grid** (fields → squares → full 6-character subsquares like `JN97pm` as you zoom), **CQ zones**, **ITU zones**,
  **ITU regions** and **time zones**. Maximum map zoom raised for the grid.
- Map: a **Background** choice in the Layers popover — plain silhouette, or a
  detailed one with town and city names (GeoNames), thinned out by zoom.

## [1.12.0] - 2026-11-30

- New **Confirmed by** filter: show only spots reported by at least 2–5 different spotters (same call within 0.5 kHz). Set it globally in the Filters tab or on the fly in the Spots, Bandmap and Map quick bars (one shared value), and use it per alert rule so an alert fires only once enough spotters have heard the station.

## [1.11.3] - 2026-11-26

- The "Age" column in the Spots table, the alert hits and the announcements now keeps counting up live instead of sitting at `0s` until you switch tabs.

## [1.11.2] - 2026-11-12

- The map's "reports of me" layer (RBN / PSK Reporter / WSJT-X) now shows only the band your radio is on when CAT is connected; without CAT it shows everything.

## [1.11.1] - 2026-11-12

- Fixed the macOS builds (the release pipeline now uses a supported macOS runner), so the
  macOS `.dmg` packages are published again.

## [1.11.0] - 2026-11-12

- Bandmap: new **Linear scale** option — the band is drawn as a true proportional frequency
  axis with a kHz ruler, so empty stretches stay visible; overlapping stations sit side by side.
- Bandmap: every lane now marks its **band start and end** for your **IARU region** (auto from
  your QTH, or pick one — 40 m ends at 7200 kHz in Regions 1/3, 7300 in Region 2), and if the radio (CAT) goes
  **out of the band** a flashing red banner and red edge marker make it impossible to miss.

- Bandmap: new **Markers ▾** menu — optionally show the calling frequencies of FT8,
  FT4, FT2, JS8, RTTY, SSTV and FreeDV in the lanes (off by default; SOS and IBP stay
  always on), and add your own named, coloured frequencies (e.g. the one you use with
  friends).

## [1.10.1] - 2026-10-30

- Map: the **View on QRZ.com** button on a "reports of me" marker (RBN / PSK Reporter)
  now opens the spotter's page instead of your own.

## [1.10.0] - 2026-10-29

- Spot cards (Spots, Bandmap, Map): new **View on QRZ.com** button that opens the
  station's QRZ.com callbook page in your browser.
- Spot cards: the three action buttons now have distinct colours and stack on the
  Map card too; the **Actions** dropdown is now on the Spots and Bandmap cards.

## [1.9.1] - 2026-10-28

- Bandmap: new stations (including a spot you just posted) no longer stay
  hidden after you scroll a lane. The lane used to freeze its spot list on a
  manual scroll and only a filter change released it; now the list is always
  live and the station you're reading stays put on screen while new ones
  appear around it.

## [1.9.0] - 2026-10-26

- Announcements spam filter: cluster-node self-adverts are hidden automatically,
  identical re-posts fold into a single row with a `×N` badge, and a **⊘**
  button mutes a message (and its look-alikes) or a whole station — mutes are
  saved. Hidden spam no longer lights the Announcements tab's activity dot.

## [1.8.0] - 2026-10-26

### Changed

- Map: with CAT connected, changing band on the radio switches the "Band open from QTH" band to match, once per band change (you can still pick another band by hand).

## [1.7.0] - 2026-10-25

- Spots: new **Last QSO** button on the post-a-spot form — fills the callsign and frequency from your logger's most recent contact (an ADIF file, or QSOs sent over UDP by WSJT-X / JTDX or QLog; QLog setup is in the manual), so spotting a station that is not on the cluster yet needs no copy/paste. The comment is pre-filled as `CQ <mode>[/<submode>]`.

## [1.6.0] - 2026-10-25

- Tabs: Propagation moved into the Spotting group (next to Map and Activity) and Announcements into Communication; the separate Bulletins group is gone.
- Propagation: new **band forecast to a target** — pick a country and get a band × UTC-hour reliability grid from your QTH (short/long path, day/night strips), a quick VOACAP-style estimate.
- Map: new **Band open from QTH** layer — pick a band and the map shades where it should be open from your QTH (green/yellow), based on the MUF along the path.
- Map: the MUF layer can now show the measured ionosonde stations as dots (hover for MUFD / foF2).

## [1.5.3] - 2026-10-20

### Changed

- Alerts panel: the hit list now has the panel to itself. The notification settings and the (often long) list of watch rules moved behind a **Rules & settings** toggle in the panel header, shown only when you want to edit them; a counter next to it shows how many rules are active.

### Fixed

- The first click on a top menu tab after launch is no longer delayed by a few seconds — the audio engine used for alert chimes is now initialised in the background at startup instead of on the first click.

## [1.5.1] - 2026-09-30

### Fixed

- **Mail tab dot for mail that was already waiting.** Unread messages present when you connect now light the Mail tab's dot (silently, no notification); previously only mail arriving after the first fetch did.

## [1.5.0] - 2026-09-30

### Added

- **Alerts can be limited by distance.** A new global "max distance from my
  QTH" field (km) in the Alerts notification settings, like the radius slider
  on the map's openings layer. It is measured to the spotter: if nobody near
  you hears the DX, you probably won't either. Empty = no limit.

## [1.4.9] - 2026-09-28

### Documentation

- **macOS: fixed the confusing "damaged and can't be opened" message.**
  Unsigned builds get flagged by Gatekeeper this way instead of a plain
  "unknown developer" warning — Troubleshooting (and the README) now explain
  it's not a bad download and give the one-line Terminal fix.
- Documented how to point WSJT-X's UDP feed at a multicast address so this
  app can listen alongside JTAlert / GridTracker / QLog at the same time.

## [1.4.8] - 2026-09-27

### Fixed

- **Contest RTTY skimmer spots no longer show up as SSB.** Some RTTY
  skimmers shorten "RTTY" to "RTT" in the comment to fit the CQ WW
  zone/quality info alongside it (e.g. `RTT 29dB Q:7 Z:3,5,15`) — the app
  only recognised the full spelling, so these fell back to a
  frequency-based guess that misclassified them whenever the frequency
  was above the usual digital sub-band edge. Now recognized correctly as
  RTTY, so the mode column, Bandmap colouring, and `mode:rtty` searches
  all work as expected.

## [1.4.7] - 2026-09-25

### Fixed

- **The app no longer freezes after some hours (or right at startup) on
  Wayland.** The AppImage was forcing the old X11 mode, so on a Wayland
  desktop it ran through XWayland, where the window's redraw
  synchronisation could stall — the app kept running underneath but the
  window stopped drawing and reacting. It now runs natively on Wayland when
  the desktop is Wayland. Set `DXCD_FORCE_X11=1` to go back to the old
  behaviour if native Wayland ever misbehaves on your setup.

## [1.4.6] - 2026-09-23

### Fixed

- **1.4.5 regression:** forcing the EGL vendor to Mesa made things worse, not
  better — on every single launch, WebKitGTK's EGL display creation failed
  outright (`EGL_BAD_PARAMETER`), so its renderer process never started at
  all and the window stayed permanently blank (no crash, no error dialog,
  just an empty page from the very first frame). Reverted that part; the
  app renders again. The underlying multi-hour freeze this was trying to
  fully fix is not yet resolved — see 1.4.4's note — but a working, if
  occasionally freezing, app beats a window that never draws anything.

## [1.4.5] - 2026-09-22

### Fixed

- The 1.4.4 GLVND fix for the WebKitGTK render-freeze wasn't complete: it
  only forced the GLX vendor to Mesa, but WebKitGTK actually opens an EGL
  context, whose vendor libglvnd resolves separately — so on this hybrid
  Intel + NVIDIA laptop the proprietary NVIDIA EGL driver kept winning and
  the WebView froze again in the very next session. Now also forces the EGL
  vendor to Mesa (found at runtime from the installed glvnd ICD files, so it
  only applies where that lookup actually succeeds), which should finally
  keep GPU contexts off the NVIDIA driver entirely on Linux.

## [1.4.4] - 2026-09-22

### Fixed

- The WebKitGTK render-freeze mitigation (disabling GPU-accelerated
  compositing on Linux, added in 1.3.x) turned out not to be enough on its
  own on a hybrid Intel + NVIDIA laptop: the WebView could still hang with a
  stale frame after under 2 hours, because WebKitGTK was still opening an
  EGL/GLX context against the proprietary NVIDIA driver for something other
  than its own compositor even with that disabled. Now also forces GLVND to
  hand out the Mesa vendor library instead, keeping GPU contexts off the
  NVIDIA driver entirely on Linux.

## [1.4.3] - 2026-09-20

### Fixed

- A spot popup opened while another band's lane was faded out on the
  Bandmap (CAT tuned elsewhere) could get that neighboring lane's own
  marker drawn over its corner, making the popup look transparent even
  though its background was fully opaque. Spot popups and the right-click
  menu now always render above every other panel element, so this can't
  happen.

### Changed

- The "Tune radio" and "Prepare QSO" buttons on every spot popup (Spots
  table, Bandmap, Map) are now taller, highlighted in blue, and carry a
  small icon, so they stand out and are easier to hit.

## [1.4.2] - 2026-09-17

### Fixed

- The spot fact card's "Tune radio" / "Split — TX on …" / "Prepare QSO"
  buttons could overlap and spill outside the popover with longer localized
  labels (Hungarian in particular) — now stacked full-width instead of
  squeezed into one row.
- "Tune split" could silently transmit on the wrong frequency on Yaesu
  rigs from the "newcat" CAT family (FT-450D and siblings): a Hamlib bug in
  that backend's split-frequency handling meant the requested TX frequency
  was never actually applied, leaving the rig on whatever frequency VFO B
  last held. Split now sets the TX frequency a different way that avoids
  the broken Hamlib code path.

## [1.4.1] - 2026-09-14

### Fixed

- The alert sound was silent in the Linux AppImage build: WebKitGTK plays
  audio through GStreamer, and the bundled AppImage shipped with no
  GStreamer plugins at all, so nothing could ever reach the speakers (the
  desktop notification still worked, which is why this could go unnoticed).
  The AppImage now bundles the GStreamer media framework needed for audio
  playback.
- Reworked the Morse alert sound: a fuller keying tone with a proper
  attack/hold/release envelope (instead of one that started fading the
  instant it was struck) and a more clearly long/short dash-to-dot ratio.

## [1.4.0] - 2026-09-13

### Added

- Alert rules gained an **exact callsigns** field alongside the existing
  callsign-prefix field: a comma-separated list matched exactly (portable
  `/P`, `/MM`, … suffixes stripped) instead of by prefix, so a long
  hunting/awards list of specific stations no longer misfires on an unrelated
  callsign that merely starts with the same letters (e.g. a rule for `PA5M`
  used to also alert on `PA5MB`).

### Fixed

- The query-help ("?") and Map "Layers ▾" popovers could spill off the left
  edge of the window on a narrow width, clipping their own content with no
  way to scroll to it. They now nudge themselves back on screen after
  opening (and on resize).
- The app's own log file could silently delete itself mid-session: the
  default rotation (40 KB, no backup) meant a busy session's logging would
  wipe its own history right when it was most needed to diagnose a freeze.
  Now rotates at 5 MB and keeps the last 3 archived logs instead of
  deleting outright.

## [1.3.2] - 2026-09-12

### Fixed

- The 1.3.1 fix for the Linux long-session freeze wasn't enough on its
  own — it recurred (sooner, and without the earlier GPU-memory error,
  just a stalled repaint), meaning WebKitGTK can wedge through more than
  one GPU-accelerated code path on Wayland + the proprietary NVIDIA
  driver. Now also disables WebKitGTK's GPU-accelerated compositing
  entirely (`WEBKIT_DISABLE_COMPOSITING_MODE`) alongside the earlier
  DMA-BUF-renderer workaround — WebKitGTK's own documented last resort for
  this class of driver issue. Trades some rendering smoothness (map/bandmap
  redraws) for stability.

## [1.3.1] - 2026-09-11

### Fixed

- Fixed a long-session freeze / graphical-corruption issue on Linux with the
  proprietary NVIDIA driver, where the window would eventually stop
  repainting (leaving "ghost" trails when dragged) or the app would crash
  outright after many hours of uptime — a known WebKitGTK GPU-memory issue
  on Wayland + NVIDIA, worked around by disabling WebKitGTK's DMA-BUF
  renderer.
- Spot/announcement/WWV/WCY/talk/chat history now auto-prunes after 30 days
  instead of growing forever (a single day-long session could reach
  hundreds of thousands of rows); database access also no longer runs on
  the main thread, so a slow query can no longer stall the whole UI.

## [1.3.0] - 2026-09-11

### Added

- Connection profiles for DXSpider nodes can now request skimmer (RBN)
  spots on or off — no more typing `set/skimmer` / `unset/skimmer` by hand.
  Set it once per profile and it's sent automatically right after every
  login; a "send now" button also applies it to an already-open connection
  without reconnecting.

## [1.2.0] - 2026-09-11

### Fixed

- Panning and zooming the map is noticeably smoother — the arcs it draws
  (band openings, "reports of me", home-station lines) now use a much
  cheaper rendering method.

### Added

- The band-openings map layer can now be limited to activity heard by
  stations near your own location, via a new distance slider.

## [1.1.0] - 2026-09-10

### Added

- New **Band Activity** panel: a band × continent grid showing recent spot
  trends at a glance, plus a "biggest movers" summary of bands heating up
  or cooling down.
- The user manual is now available in Hungarian and German inside the app
  (any page not yet translated falls back to English).
- The app checks for new releases on startup and shows a one-time popup
  with the release notes when an update is available (can be turned off in
  Settings).

## [1.0.0] - 2026-09-09

### Added

- First public release — a full-featured Telnet DX cluster client:
  - Live, filterable spot table with a powerful search language, GUI-built
    node-side filters, and desktop/sound alerts.
  - Map and band-map visualisations, including propagation layers (grey
    line, aurora, estimated MUF, band openings, band-activity rose) and
    "who's hearing me" via RBN / PSK Reporter / WSJT-X.
  - Mail & bulletins, talk, chat/conference, users list, and a Tools panel
    for cluster `sh/*` queries.
  - Optional rig control (CAT) and one-click "prepare a QSO" push to your
    logging software.
  - Built-in cluster node presets, DXCC country data, and full Hungarian /
    German localisation.
