# QR STUDIO PRO

Modularer Startpunkt für GitHub Pages. Jede Funktion hat eine eigene HTML-Seite:

- `index.html` – Dashboard
- `qr.html` – QR-Code-Generator
- `barcode.html` – Barcode-Generator
- `labels.html` – Etiketten-Designer (Basis)
- `numbers.html` – Nummernverwaltung
- `archive.html` – lokales Archiv
- `backup.html` – Backup und Wiederherstellung

## Start
Alle Dateien gemeinsam in ein GitHub-Repository hochladen und GitHub Pages aktivieren.
Zum lokalen Testen einen kleinen lokalen Webserver verwenden (z. B. VS-Code-Erweiterung Live Server).

## Speicherung und Datenschutz
Die Daten werden im Browser mit `localStorage` gespeichert. Das ist ein einfacher Startpunkt, kein Ersatz für ein geprüftes Backup. Browserdaten können gelöscht werden. Exportiere regelmäßig deine Daten und bewahre Backups zusätzlich auf einem anderen Datenträger auf.

## Bibliotheken
QR-Code- und Barcode-Erstellung verwenden Bibliotheken von jsDelivr und benötigen für diese Funktionen eine Internetverbindung. Für echten Offline-Betrieb müssen die Bibliotheken lokal heruntergeladen und die Script-Pfade angepasst werden.
