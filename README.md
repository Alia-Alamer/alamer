# Lernplan

Webseite zur Planung des Studiums: Prüfungs- und Aufgabentermine eintragen, Countdown bis zum nächsten Termin ansehen und berechnen, wie viele Stunden pro Tag gelernt werden müssen.

Dieses Projekt ist die Übung im Fach **Continuous Delivery** (WS26). Der Schwerpunkt liegt auf der CI/CD-Pipeline, nicht auf der Oberfläche.

## Tech-Stack

| Bereich | Technologie |
| --- | --- |
| Frontend | Vite, Vanilla JavaScript |
| Tests | _wird ergänzt_ |
| CI/CD | GitHub Actions |
| Container | Docker |


## Projektstruktur

```text
alamer/
├── src/            # Quellcode (Logik getrennt von der Oberfläche)
├── tests/          # Unit Tests
├── .github/
│   └── workflows/  # Pipeline-Definitionen
├── CHECKLISTE.md   # Checkliste der Lehrveranstaltung mit Fortschritt
├── README.md
└── package.json
```

## Lokal starten

Voraussetzung: Node.js und npm.

```bash
git clone https://github.com/<GITHUB-USER>/alamer.git
cd alamer
npm install
npm run dev
```

Build für die Veröffentlichung:

```bash
npm run build
```

## Tests

Wird ergänzt, sobald die Tests eingerichtet sind (Befehl, Coverage-Bericht).

## Pipeline

Wird ergänzt:

- Schritte der Pipeline (Build, Tests, Qualitätsprüfung, Sicherheitsprüfung, Deployment)
- Diagramm der Pipeline
- Vorgehen bei einem Rollback

## Branching-Strategie

Wird ergänzt, inklusive Begründung der Entscheidung

