> **WS26:** Diese ausführliche Checkliste bleibt als Arbeits- und Vertiefungshilfe erhalten. Die verbindlichen Anteile und die ausgearbeitete interne Rubrik stehen in [ASSESSMENT.md](ASSESSMENT.md). Nicht jede technische Vertiefung ist Pflicht. Monitoring-Komplettsysteme, Benachrichtigungsdienste, mehrere Umgebungen, zusätzliche Sprachen und Cloud-Veröffentlichungen sind optional. Dokumentation ist in den Kriterien enthalten, keine separate Note. Grundlegender Rollback und nachvollziehbarer roter/grüner Test gehören zum Kern.

# Checkliste

## allgemeine Hinweise zur Checkliste
Diese Checkliste dient als Grundlage für die finale Beurteilung des Projekts und wird herangezogen, um den Erfolg und die Qualität der Umsetzung zu bewerten.
Beachten Sie, dass die maximal erreichbaren Punkte nur dann vergeben werden, wenn die Inhalte der Übungen **maßgeblich auf ein eigenes Thema erweitert oder adaptiert**  werden.
Die eigenständige Anpassung wird im Kriterium „Eigene Anpassung und Reflexion“ bewertet; kein zusätzlicher pauschaler Abzug.

Die Checkliste kann im Semester um erklärende Beispiele ergänzt werden. Maßgeblich für die Beurteilung sind die vor der bewerteten Arbeit veröffentlichten Anforderungen und die Rubrik in ASSESSMENT.md.
Die Punkte der Checkliste sind keine gleich gewichteten Einzelnoten. Ihre Zuordnung und Gewichtung ergeben sich aus der veröffentlichten Rubrik; zusätzliche optionale Werkzeuge erzeugen keinen eigenen Bewertungsanteil.

Wenn bestimmte Punkte der Checkliste in Ihrem Projekt nicht umgesetzt werden, ist es erforderlich, dass Sie **begründet anführen, warum** diese für Ihr Beispiel nicht relevant sind.
Dies dient der Vollständigkeit und wird in der Dokumentation sowie der Bewertung berücksichtigt.

> **Wichtig:**
>
> * Nicht alle Punkte müssen umgesetzt werden.
> * Relevanz, Begründung und dokumentierte Entscheidungen sind Teil der Beurteilung.
> * Optional markierte Punkte können, müssen aber nicht integriert werden.
> * Ziel ist ein **funktionales, nachvollziehbares und erklärbares CI/CD-System**, das im Übungsgespräch vorgestellt wird.


## Checkliste für die eigene fortlaufende Übung / TechDemo in Continuous Delivery

### Einführung und Grundlagen (Basics)
* [ ] Verständnis von Continuous Delivery und dessen Bedeutung
* [ ] Unterschiede zwischen Continuous Integration, Continuous Delivery und Continuous Deployment
* [ ] CI-Anti-Pattern identifiziert und reflektiert

### Deployment-Strategien (Basics)
* [ ] Deployment-Strategien identifiziert (z. B. Blue/Green, Canary, Rolling Update)
* [ ] Rückkehr zum bekannten vorherigen Stand beschrieben und getestet

### Projekt Setup
* [ ] Initialisierung des Repository (Git) → Blank Project + Projektname = *nachname*
* [ ] Checkliste kopiert und versioniert
* [ ] README mit Struktur, Verlinkungen und Hinweisen
* [ ] `.gitignore` angepasst (nur relevante Dateien versioniert)
* [ ] Option: Zweites Repository für Übungen, Experimente, Beispiele
* [ ] Projektstruktur dokumentiert (Ordnerstruktur, Branches, Workflowübersicht)
* [ ] Badge/Statusanzeige der Pipeline im README

### Automatisierung / Pipeline / Workflow Automation
* [ ] Automatisierte Builds eingerichtet
* [ ] Automatisierte Tests integriert
* [ ] Automatisierte Deployments konfiguriert
* [ ] Code-Qualitätsanalyse (Linting, statische Codeanalyse)
* [ ] Pipeline-Visualisierung / Diagramm in Dokumentation
* [ ] Benachrichtigungssystem für Pipeline-Status (z. B. GitHub Actions E-Mail, Slack, Teams)
* [ ] Wiederholbarkeit des Builds überprüft
* [ ] Automatische Versionierung (SemVer, Git Tagging)

### Testing
* [ ] Unit Tests automatisiert
* [ ] Integrationstests implementiert (optional)
* [ ] End-to-End Tests eingerichtet (optional)
* [ ] Test-Coverage erfasst und dokumentiert
* [ ] Fehlerhafte Builds aufgrund fehlgeschlagener Tests nachvollziehbar dokumentiert

### Containerisierung
* [ ] Nutzung von Docker oder ähnlicher Technologie
* [ ] Integration der Container in Build-/Deploy-Pipeline
* [ ] Container lokal reproduzierbar
* [ ] Mehrstufige Builds oder Multi-Stage Dockerfiles
* [ ] Sicherheitsüberprüfung der Images (z. B. Trivy, Snyk)
* [ ] Container Registry mit Tagging-Strategie

### Infrastruktur- und Konfigurationsmanagement
* [ ] Template-Konfigurationsdateien versioniert
* [ ] Sensible Daten ausgeschlossen (Secrets, Tokens)
* [ ] Verwendung in Build-/Deploy-Pipeline
* [ ] Infrastructure as Code (z. B. Terraform, Ansible, Docker Compose)
* [ ] Environments definiert (Dev, Test, Prod)
* [ ] Secrets zur Laufzeit getrennt bereitgestellt; .env ist kein Secret Store

### Sicherheit
* [ ] Zugangsdaten sicher hinterlegt
* [ ] Automatisierte Sicherheitstests integriert (z. B. OWASP ZAP, npm audit)
* [ ] Dependency-Scanning eingerichtet
* [ ] Sicherheitsberichte in Pipeline eingebunden
* [ ] Security-Gates definiert (Build stoppt bei kritischen Findings)

### Datenbanken (optional)
* [ ] Automatisierte Migrationen
* [ ] Backup-/Restore-Prozess dokumentiert
* [ ] Datenbank-Seeding oder Testdatenstrategie

### Individuelle Schwerpunkte

Dieser Abschnitt bewertet **eigenständige, individuelle Erweiterungen** über den Pflichtumfang hinaus.
Hier soll sichtbar werden, wo Sie **eigene Interessen, Vertiefungen oder Spezialisierungen** eingebracht haben.

* [ ] Individueller Schwerpunkt definiert und im README beschrieben
* [ ] Technische Umsetzung dokumentiert (z. B. spezielles Tool, Framework, Technologieeinsatz)
* [ ] Eigenständige Problemstellung gelöst oder besonderes Feature umgesetzt
* [ ] Relevanz des Schwerpunkts für das Gesamtsystem erklärt
* [ ] Erweiterung im Übungsgespräch vorführbar

**Beispiele für individuelle Schwerpunkte:**

* Monitoring/Observability (z. B. Prometheus, Grafana)
* Secrets-Management mit Vault
* Erweiterte Pipeline mit QA- oder Staging-Step
* Automatisierte Dokumentationsgenerierung
* Feature-Flag-Management
* GitOps-Ansatz oder Deployment über ArgoCD
* Nutzung von Cloud-Diensten (AWS, Azure, GCP)

### Abschluss und Dokumentation
* [ ] Projekt-Dokumentation vervollständigt
* [ ] Branching-Strategie dokumentieren: Definieren Sie eine Branching-Strategie (z. B. GitFlow) und dokumentieren Sie die Entscheidungsfindung.
* [ ] Pipeline-Dokumentation: Erstellen Sie eine vollständige technische Dokumentation Ihrer CI/CD-Pipeline, einschließlich aller verwendeten Tools, Skripte und Konfigurationen.
* [ ] Build Pipeline spezifizieren: Stellen Sie sicher, dass alle Schritte der CI/CD-Pipeline klar definiert sind, inklusive Test-, Build- und Deployment-Schritte.