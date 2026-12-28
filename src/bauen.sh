#!/bin/sh
# Packt Logo, Zeichnung, Räume, Figur, Ablauf und Karte in eine Datei: ../dingo-noir-card.js
cd "$(dirname "$0")" || exit 1
{ echo '(()=>{"use strict";'; echo "const LOGO='data:image/png;base64,$(base64 -w0 logo-klein.png)';"; for f in zeichnung.js raeume.js figur.js film.js haus.js esszimmer.js schlafzimmer.js kinderzimmer.js badezimmer.js buero.js hauswirtschaft.js dachboden.js garage.js garten.js nachtwache.js heimkehr.js fernseher.js saugroboter.js alltag.js ereignisse.js kamera.js drucker.js drucker3d.js spuelmaschine.js rasenmaeher.js umzug.js nacht.js wetter.js feste.js tiere.js tierleben.js luft.js englisch.js erzaehler.js karte.js; do cat "$f"; echo; done; echo '})();'; } > ../dingo-noir-card.js
