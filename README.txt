FOREST/LAB 4.0 — GITHUB PAGES / RESEARCH PREVIEW
================================================

SOFORT STARTEN (ohne Backend)
1. ZIP entpacken. Den Ordner FOREST-LAB_Web öffnen.
2. In GitHub ein Repository anlegen. Nur die INHALTE dieses Ordners
   hochladen (index.html muss direkt im Hauptverzeichnis liegen).
3. Settings > Pages > Source: Deploy from a branch > main > / (root) > Save.
4. Nach erfolgreicher Bereitstellung Settings > Pages > Visit site.
5. "Demo ohne Konto starten". Kein Passwort und keine E-Mail erforderlich.
   Die Demo verwendet fiktive Pflanzen- und Befallsdaten, keine privaten Daten.
   Sie speichert Projekte im Browser-Tab (sessionStorage), nicht auf GitHub.
   JSON-Export für dauerhafte Sicherung verwenden.

Die GitHub-Pages-Startseite benötigt kein Python, Node.js oder Build-System.
Die Unterordner assets, data und beispiele müssen erhalten bleiben.
Die Datei .nojekyll ist optional, aber empfohlen. setup enthält nur SQL und
Anleitung, keine geheimen Daten. Keine ZIP-Datei als einzige Datei hochladen.

WAS IST ENTHALTEN?
- Karten, Waldgrenzen (WGS84, Polygon/MultiPolygon), Flächengröße, Baumkataster
- Optionale OpenStreetMap-Kacheln nach bewusster Aktivierung
- FSI-Formel, einstellbare Gewichte und Alpha, fiktive Zeiger- und Sensormodelle
- Kontroll- und Maßnahmenplanung ohne automatische Fällfreigabe
- Import/Export: JSON, GeoJSON, CSV; Artenbibliothek mit 8 synthetischen Profilen
- Vorbereitung für E-Mail-Registrierung, Login, getrennte Cloud-Projekte,
  Kontolöschung und Export

WICHTIG: Die wissenschaftliche Datenbank V3 mit 96 Einträgen ist absichtlich
NICHT in dieser öffentlichen Ausgabe. Ihre Weiterverbreitungsrechte sind nicht
geklärt. Alle Demo-Profile und Zahlen sind synthetisch, nicht für reale Entscheidungen.
Deine Originaldatei bleibt unverändert. Keine realen Wald- oder Kontodaten verwenden.

ECHTE KONTEN: EINMALIGE EINRICHTUNG (OPTIONAL)
GitHub Pages ist ein statischer Host. Er kann keinen Python-Server, keine
private Kontendatenbank und keinen Passwortdienst betreiben. Siehe
setup/CLOUD_EINRICHTUNG.txt und setup/SUPABASE.sql. Die Login-Felder sind
absichtlich ausgeblendet, solange kein Backend eingerichtet ist. Das ist
kein Fehler. Keine Demo-Passwörter oder unechten Login-Sicherheitsversprechen.

Dieses Paket ist ein Forschungsprototyp, nicht für öffentliche Verarbeitung
realer Nutzerdaten freigegeben. Betreiber und Erziehungsberechtigte müssen
rechtliche Voraussetzungen und sichere Konfiguration vor echtem Betrieb
prüfen. Siehe legal.html und die Checkliste in setup.
