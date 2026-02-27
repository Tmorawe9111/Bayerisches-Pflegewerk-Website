#!/bin/bash
cd "$(dirname "$0")"

echo "=============================================="
echo "  Bayerisches Pflegewerk – ZIP zum Versand"
echo "=============================================="
echo ""

if ! command -v node &> /dev/null; then
  echo "Fehler: Node.js ist nicht installiert."
  echo "Bitte zuerst Node.js von https://nodejs.org installieren."
  exit 1
fi

echo "1/3 Abhängigkeiten werden installiert..."
npm install --silent 2>/dev/null || npm install

echo "2/3 Website wird gebaut..."
npm run build

if [ ! -d "out" ]; then
  echo "Fehler: Build hat keinen Ordner 'out' erstellt."
  exit 1
fi

echo "3/3 ZIP-Datei wird erstellt..."
ZIPNAME="Bayerisches-Pflegewerk-Website.zip"
rm -f "$ZIPNAME"
zip -r -q "$ZIPNAME" out "DEPLOY.md" "ANLEITUNG-FÜR-IT.txt"

echo ""
echo "----------------------------------------------"
echo "  Fertig!"
echo "----------------------------------------------"
echo ""
echo "  Datei erstellt: $ZIPNAME"
echo ""
echo "  Diese Datei können Sie per E-Mail an Ihre IT senden."
echo "  Die IT entpackt die ZIP und kopiert den Inhalt von"
echo "  'out' auf den Webserver – fertig."
echo ""
