# Lernplan

Webseite zur Planung des Studiums: Prüfungs- und Aufgabentermine eintragen, Countdown bis zum nächsten Termin ansehen und berechnen, wie viele Stunden pro Tag gelernt werden müssen.

Dieses Projekt ist die Übung im Fach **Continuous Delivery** (WS26). Der Schwerpunkt liegt auf einer nachvollziehbaren CI/CD-Pipeline, nicht auf einer komplexen Oberfläche.

---

## Inhalt

- [Tech-Stack](#tech-stack)
- [Features](#features)
- [Projektstruktur](#projektstruktur)
- [Lokal starten](#lokal-starten)
- [Tests und Coverage](#tests-und-coverage)
- [CI/CD Pipeline](#cicd-pipeline)
- [Branching-Strategie](#branching-strategie)
- [Rollback](#rollback)
- [Sicherheit](#sicherheit)
- [CI/CD Grundlagen](#cicd-grundlagen)
- [Status und offene Punkte](#status-und-offene-punkte)

---

## Tech-Stack

| Bereich | Technologie |
| --- | --- |
| Frontend | Vite, Vanilla JavaScript |
| Tests | Vitest, `@vitest/coverage-v8` |
| CI/CD | GitHub Actions |
| Container | Docker *(geplant)* |

---

## Features

- **Termin-Countdown**: Berechnet die verbleibenden Tage bis zu einem Prüfungs- oder Aufgabentermin.
- **Tägliche Lernstunden**: Teilt den geschätzten Gesamtaufwand auf die verbleibenden Tage auf.
- **Eingabevalidierung**: Ungültige Datumsformate werden erkannt und mit einer Fehlermeldung abgelehnt.
- **Logik getrennt von UI**: Berechnungen liegen in `src/logic/schedules.js`, die UI in `src/main.js`.

---

## Projektstruktur

```text
alamer/
├── .github/
│   └── workflows/
│       └── ci.yml         # GitHub Actions Workflow
├── public/                # Statische Assets
├── src/
│   ├── logic/
│   │   └── schedules.js   # Geschäftslogik (daysUntil, hoursPerDay)
│   ├── main.js            # UI-Logik und Rendering
│   └── style.css          # Styling
├── tests/
│   └── schedules.test.js  # Unit-Tests für die Logik
├── CHECKLISTE.md          # Checkliste der Lehrveranstaltung
├── README.md              # Diese Datei
├── package.json           # Scripts und Abhängigkeiten
└── vitest.config.js       # Vitest- und Coverage-Konfiguration
```

---

## Lokal starten

Voraussetzung: Node.js 20 und npm.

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

> Hinweis: `npm run build` baut das Projekt, prüft aber nicht automatisch die Tests. Für die vollständige CI-Prüfung lokal `npm run coverage && npm run build` ausführen.

---

## Tests und Coverage

Alle Tests liegen im Ordner `tests/` und werden mit Vitest ausgeführt.

```bash
# Tests einmal ausführen
npm run test

# Tests im Watch-Modus
npm run test:watch

# Tests inklusive Coverage
npm run coverage
```

### Coverage-Thresholds

Die Coverage muss mindestens **80 %** in allen Kategorien erreichen:

```javascript
// vitest.config.js
thresholds: {
    lines: 80,
    functions: 80,
    branches: 80,
    statements: 80
}
```

Fällt die Coverage darunter, schlägt die Pipeline fehl und blockiert einen Merge auf `main`.

---

## CI/CD Pipeline

Die Pipeline ist in `.github/workflows/ci.yml` definiert und wird über GitHub Actions ausgeführt.

### Trigger

| Ereignis | Auslöser |
| --- | --- |
| `push` auf `main` | Jeder Push auf den `main`-Branch |
| `pull_request` auf `main` | Jeder Pull Request, der in `main` gemergt werden soll |

### Schritte der Pipeline

```text
┌─────────────┐    ┌──────────────┐    ┌─────────────┐    ┌─────────────┐    ┌──────────┐
│   Checkout  │ -> │ Node.js 20   │ -> │   npm ci    │ -> │   Tests +   │ -> │   Build  │
│    Code     │    │ + npm Cache  │    │  (reproduzi-│    │   Coverage  │    │          │
│             │    │              │    │   zierbar)  │    │  (>80%)     │    │          │
└─────────────┘    └──────────────┘    └─────────────┘    └─────────────┘    └──────────┘
```

1. **Checkout**: Repository-Code wird auf den Runner geladen.
2. **Node.js einrichten**: Node.js 20 wird installiert, npm-Cache aktiviert.
3. **Abhängigkeiten installieren**: `npm ci` für reproduzierbare Installation.
4. **Tests mit Coverage**: `npm run coverage` führt Tests aus und prüft die 80-%-Thresholds.
5. **Build**: `npm run build` erzeugt den Produktions-Build.

### Bewusst fehlerhafter Build (Rot/Grün-Experiment)

Um die Funktionsweise des Qualitätsgates zu testen, wurden die Tests für `hoursPerDay` entfernt. Die Coverage fiel daraufhin unter 80 %, die Pipeline schlug fehl und ein Merge auf `main` wurde blockiert.

Anschließend wurden Edge-Case-Tests hinzugefügt, um ungültige Datumsformate und negative Stundenzahlen abzudecken. Der Test für ungültige Datumsformate lief zunächst rot, bis `daysUntil` um eine Formatvalidierung erweitert wurde. Damit wurde der klassische TDD-Zyklus durchlaufen und die Pipeline wieder grün.

---

## Branching-Strategie

Für dieses Projekt wird eine einfache, auf GitHub basierende Strategie verwendet:

- **`main`**: Geschützter Produktions-Branch. Direkte Pushes sind nicht erlaubt. Nur getesteter und validierter Code darf hier landen.
- **`dev`**: Entwicklungs-Branch. Hier wird die Logik, die UI und andere Features erweitert.
- **`testing`**: Branch für gezielte Tests, Experimente und Validierungsläufe — zum Beispiel das gezielte Löschen von Tests, um das Qualitätsgate zu prüfen.
- **Feature-Branches (optional)**: Bei größeren Änderungen können eigene Branches von `dev` abgezweigt werden.
- **Pull Requests**: Änderungen gelangen nur per Pull Request nach `main`. Aktuell erfolgen Experimente und Tests auf `testing`, bevor bereinigter Code über `dev` oder direkt als PR nach `main` überführt wird.
- **Status-Checks**: Ein PR darf nur gemergt werden, wenn die GitHub Actions Pipeline erfolgreich durchläuft.

### Ablaufbeispiel

```text
main  <── PR (nach grünem Build) ── dev  <── Feature-Branch / direkte Änderungen
                               
main  <── PR (Experiment, später wieder bereinigt) ── testing
```

### Begründung

Diese Strategie ist klein genug für ein Ein-Personen-Projekt, aber robust genug, um den Prüfungsanforderungen an Continuous Delivery gerecht zu werden. Sie erzwingt:

- automatisierte Qualitätsprüfung vor dem Merge,
- klare Trennung zwischen Entwicklung, Test und Produktion,
- Nachvollziehbarkeit aller Änderungen,
- einen stabilen `main`-Branch, der jederzeit auslieferbar ist.

---

## Rollback

Da das Deployment noch nicht automatisiert ist, erfolgt ein Rollback manuell:

1. Den letzten funktionierenden Commit auf `main` identifizieren.
2. Falls nötig, einen Revert-Commit erstellen oder den fehlerhaften Commit rückgängig machen.
3. Den korrigierten Stand erneut builden und deployen.

Sobald automatische Deployments vorhanden sind, sollte das Rollback ebenfalls automatisiert werden, z. B. durch Zurücksetzen auf das letzte funktionierende Image oder Deployment.

---

## Docker

Die App kann als Docker-Image gebaut und mit Nginx ausgeliefert werden.

### Voraussetzung

Docker Desktop muss installiert und gestartet sein.

### Image bauen

```bash
docker build -t alamer .
```

### Container starten

```bash
docker run -p 8080:80 alamer
```

Die App ist dann unter [http://localhost:8080](http://localhost:8080) erreichbar.

### Docker Compose (optional)

Alternativ kannst du Docker Compose verwenden:

```bash
docker compose up --build
```

Die App läuft ebenfalls unter [http://localhost:8080](http://localhost:8080).

### Dockerfile

Das Dockerfile verwendet einen Multi-Stage-Build:

1. **Stage 1 (`builder`)**: Baut die App mit Node.js 20 und Vite.
2. **Stage 2 (`nginx:alpine`)**: Serviert das fertige `dist/`-Verzeichnis mit Nginx.

Dadurch enthält das finale Image nur das Nötige und ist klein und schnell.

## Sicherheit

Aktuell umgesetzt:

- Keine Secrets oder Zugangsdaten im Repository.
- `npm ci` statt `npm install` für reproduzierbare Builds.
- `npm audit` als Security Gate in der CI-Pipeline.

### Dependency-Scanning und Security Gate

In der Pipeline läuft automatisch ein Sicherheitsscan:

```yaml
- name: Run security audit
  run: npm audit --audit-level=moderate
```

Dieser Befehl prüft alle installierten npm-Pakete auf bekannte Schwachstellen. Wird eine Schwachstelle mit dem Schweregrad **moderate** oder höher gefunden, schlägt der Schritt fehl und die gesamte Pipeline wird rot.

Damit ist `npm audit` ein weiteres **Quality Gate** neben den Tests und der Coverage. Unsichere Abhängigkeiten können nicht auf `main` gelangen, solange die Pipeline den Merge blockiert.

### Was npm audit nicht macht

`npm audit` erkennt nur bereits öffentlich bekannte Schwachstellen in der npm-Datenbank. Eigenständige Sicherheitsprüfungen des eigenen Codes oder Penetrationstests sind damit nicht abgedeckt. Für dieses Übungsprojekt ist es jedoch ein sinnvoller und einfach integrierbarer erster Schritt.

### Geplant

- Eventuell Einschränkung auf bestimmte abhängige Pakete.
- Optionale Erweiterung mit `npm audit fix` in einem separaten Workflow.

---

## CI/CD Grundlagen

| Begriff | Bedeutung im Projekt |
| --- | --- |
| **Continuous Integration (CI)** | Automatisches Testen und Bauen bei jedem Push/PR. |
| **Continuous Delivery (CD)** | Der Build ist jederzeit auslieferbar, weil er durch die Pipeline validiert wurde. |
| **Continuous Deployment** | Automatisches Ausliefern nach erfolgreichem Build — hier noch nicht umgesetzt. |
| **Quality Gate** | Die 80-%-Coverage-Regel blockiert unzureichend getestete Änderungen. |
| **Fail Fast** | Die Pipeline bricht beim ersten Fehler ab, anstatt weitere Schritte auszuführen. |

### CI-Anti-Patterns, die hier vermieden werden

- **Broken Build ignorieren**: Ein roter Build blockiert den Merge auf `main`.
- **Spätes Integrieren**: Jede Änderung wird sofort per PR integriert und getestet.
- **Flaky Tests tolerieren**: Tests müssen stabil und nachvollziehbar sein.
- **Manuelle, nicht reproduzierbare Builds**: `npm ci` + definierte Node-Version sorgen für Wiederholbarkeit.

---

## Status und offene Punkte

### Umgesetzt

- [x] Vite-Projekt mit Vanilla JavaScript
- [x] Logik getrennt von UI (`src/logic/schedules.js`)
- [x] Unit-Tests mit Vitest
- [x] Coverage-Thresholds von 80 %
- [x] GitHub Actions CI-Pipeline (Build + Test)
- [x] Branch-Protection über Pull Requests
- [x] Bewusst fehlerhafter Build zur Demonstration des Quality-Gates
- [x] Edge-Case-Tests und Formatvalidierung

### Noch offen

- [x] Docker/Containerisierung
- [x] Multi-Stage Dockerfile
- [x] Container-Build in der Pipeline
- [x] `npm audit` und Security-Gate in der Pipeline
- [ ] Automatisches Deployment
- [ ] Pipeline-Badge im README (sobald GitHub-Username/Repository bekannt)
- [ ] Individueller Schwerpunkt festlegen und dokumentieren
- [ ] Vollständige technische Pipeline-Dokumentation

---

## Lizenz

Dieses Projekt ist für die Lehrveranstaltung Continuous Delivery erstellt worden und dient ausschließlich zu Übungszwecken.
