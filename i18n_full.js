(() => {
  const EN_EXACT = {
    // Kicker & Tabs
    "SECURITY BY DESIGN · DETERMINISTISCHE ARCHITEKTUR": "SECURITY BY DESIGN · DETERMINISTIC ARCHITECTURE",
    "01 · LLM-Vorschlag": "01 · LLM Proposal",
    "02 · Hardlimit-Prüfung": "02 · Hardlimit Check",
    "03 · Geprüfte Freigabe": "03 · Verified Release",
    "KRITIS · VERBRAUCHERSCHUTZ · LOKALE KI": "CRITICAL INFRASTRUCTURE · CONSUMER SAFETY · LOCAL AI",
    "THEMEN-MATRIX": "TOPIC MATRIX",
    "GITHUB · PROJEKTE & DOWNLOADS": "GITHUB · PROJECTS & DOWNLOADS",
    "Impressum": "Legal notice",
    "Datenschutz": "Privacy",

    // Architektur-Inhalte (alle 3 Schritte)
    "Lokales Sprachmodell erzeugt strukturierten Vorschlag": "Local Language Model Generates a Structured Proposal",
    "Modelle laufen isoliert auf lokaler Hardware (Ollama / llama.cpp). Sie formulieren Hypothesen, Parameter-Vorschläge oder Code-Entwürfe – haben aber niemals direkten Schreib- oder Schaltzugriff auf reale Anlagen.":
      "Models run isolated on local hardware (Ollama / llama.cpp). They formulate hypotheses, parameter suggestions, or code drafts — but never have direct write or switching access to physical systems.",
    "Harte Physik-, Grenz- und Regelprüfung im Code": "Strict Physics, Hardlimit, and Rule Validation in Code",
    "Nachvollziehbarer Code (Python / Rust / TypeScript) prüft jeden Vorschlag gegen physikalische Hardlimits, Anlaufströme, Normen (EN 16931 / ZUGFeRD) oder Blacklists. Alles außerhalb der Toleranz wird deterministisch blockiert.":
      "Auditable code (Python / Rust / TypeScript) validates every proposal against physical hardlimits, inrush currents, standards (EN 16931 / ZUGFeRD), or blocklists. Anything outside tolerance is deterministically blocked.",
    "Klare Ampel-Entscheidung & prüfbares Protokoll": "Clear Traffic-Light Decision & Verifiable Audit Trail",
    "Nur was jede deterministische Prüfung besteht, wird freigegeben – inklusive nachvollziehbarem Prüfbericht, Notfallkarte oder validiertem XML/PDF-Beleg. 100 % reproduzierbar, 0 % Blackbox.":
      "Only proposals passing every deterministic check are released — complete with an auditable verification report, emergency card, or validated XML/PDF record. 100% reproducible, 0% black box.",

    // Flaggschiff Bento-Karten (alle 5 Karten komplett)
    "KRITIS · KASKADEN & NOTBETRIEB": "CRITICAL INFRASTRUCTURE · CASCADES",
    "Interaktiver Simulator für Trinkwasser, Strom und Notbetrieb in kritischen Infrastrukturen – direkt im Browser lauffähig ohne Installation.":
      "Interactive simulator for drinking water, power grids, and emergency operations in critical infrastructure — runs directly in your browser without installation.",
    "Simulator starten ↗": "Launch Simulator ↗",

    "VERBRAUCHERSCHUTZ": "CONSUMER PROTECTION",
    "Fake-Shop-Schutz mit 5 lokalen Prüfungen und klarer Rot-/Grün-Ampel – ohne Tracking und komplett kostenlos.":
      "Fake-shop protection with 5 local checks and a clear red/green traffic light — zero tracking and 100% free.",
    "Portal öffnen ↗": "Open Portal ↗",

    "NOTSTROM & BLACKOUT": "BACKUP POWER & BLACKOUT",
    "Notstrom-Check": "Backup Power Check",
    "Berechnet Dauerlast, Anlaufstrom und Laufzeit von Generatoren & Powerstations inkl. Notfallkarte.":
      "Calculates continuous load, inrush current, and runtime of generators & power stations including an emergency card.",
    "Release laden ↗": "Download Release ↗",

    "KÄLTETECHNIK": "REFRIGERATION",
    "SUPERMÄRKTE · PHARMA · PRAXEN": "SUPERMARKETS · PHARMA · CLINICS",
    "Kühl-Check": "Cold-Storage Check",
    "Lokaler Sicherheits- und Ausfall-Check für Kühl- und Kälteanlagen kleiner Betriebe.":
      "Local security and failure audit for commercial refrigeration and cold-storage systems.",

    "WINDOWS 1-KLICK TOOL": "WINDOWS 1-CLICK TOOL",
    "E-Rechnung 1-Klick": "E-Invoice 1-Click",
    "Kostenlose E-Rechnungen erstellen und validieren – lokal, ohne Konto und ohne Cloud.":
      "Create and validate compliant electronic invoices for free — locally, without an account or cloud.",

    // Filter, Dropdowns & Footer
    "Alle Sprachen": "All languages",
    "Zuletzt aktualisiert": "Recently updated",
    "Name (A–Z)": "Name (A–Z)",
    "Sprache": "Language",
    "Lokale KI, die man prüfen kann. Die KI schlägt vor, nachvollziehbarer Code entscheidet.":
      "Local AI you can verify. The AI proposes, transparent code decides.",
    "Plattformen": "Platforms",
    "Werkzeuge": "Tools",
    "36 Strategeme im Spiegel": "36 Stratagems in the Mirror",

    // Alle 12 Repository-Beschreibungen
    "Kostenloser, lokaler Check für Notstromaggregate & Powerstations: Anlaufstrom, Einspeisung, CO, Laufzeit (DE/EN) · Free local backup power check":
      "Free local check for backup generators & power stations: inrush current, grid feed-in safety, CO risk, and runtime (DE/EN).",
    "Kostenloser, lokaler Sicherheits-Check für Kühl- und Kälteanlagen kleiner Betriebe (DE/EN) · Free local security check for refrigeration systems":
      "Free local security & failure check for refrigeration and cold-storage systems in small businesses (DE/EN).",
    "KRITIS-CRS by Rubyn AI – lokaler Kaskaden- und Notbetriebs-Simulator für kritische Infrastrukturen (React/TypeScript, 100 % offline)":
      "KRITIS-CRS by Rubyn AI — local cascade and emergency operation simulator for critical infrastructures (React/TypeScript, 100% offline).",
    "Skill Tree – alle Skills von Claude Code & opencode erklärt, PDF gratis (DE/EN)":
      "Skill Tree — all 36 skills of Claude Code & opencode explained clearly, free bilingual PDF (DE/EN).",
    "ScamLight – Android-App gegen Fake-Shops. APK-Download unter Releases. Webseite scamlight.de + tägliche Fake-Shop-Listen":
      "ScamLight — Android app against fake online shops. APK download under Releases, scamlight.de portal + daily verified scam lists.",
    "36 Strategeme einfach erklärt – Zweisprachige Ausgabe (DE/EN) mit Lernbeispielen für Kids ab 12 Jahren.":
      "36 Stratagems Simply Explained — Bilingual edition (DE/EN) with practical learning examples for youth aged 12 and up.",
    "Die 36 Strategeme im Spiegel – Zweisprachige Gesamtausgabe (DE/EN, v3) mit den sechs Yin-Kernoperationen und Rückkopplungsdynamiken.":
      "The 36 Stratagems in the Mirror — Bilingual complete edition (DE/EN, v3) covering the six Yin core operations and feedback dynamics.",
    "AUTONOMOUS LAB by Rubyn AI – isolierte, lokale Multi-Agenten-Cyber-Range (Red/Blue/White Team) mit Ollama, Docker, gVisor und nftables":
      "AUTONOMOUS LAB by Rubyn AI — isolated local multi-agent cyber range (Red/Blue/White Team) powered by Ollama, Docker, gVisor, and nftables.",
    "ModelDNA by Rubyn AI – lokales Benchmarking, Profiling und strukturierte Evaluierung von LLMs (Ollama, llama.cpp)":
      "ModelDNA by Rubyn AI — local benchmarking, profiling, and structured machine-verifiable evaluation of LLMs (Ollama, llama.cpp).",
    "Parameteränderungen an Anlagen lokal prüfen: die KI erklärt, Python entscheidet. Mit Snapshot, Rollback und Prüfprotokoll. Schaufenster mit echten Berichten und Selbsttest.":
      "Verify industrial parameter changes locally: AI explains, Python decides. Includes snapshot, rollback, and audit log.",
    "Lastenhefte und Verträge lokal prüfen: die KI schlägt vor, Python prüft den Beleg. Schaufenster mit echtem Bericht und Selbsttest.":
      "Audit specifications and contracts locally: AI proposes, Python verifies with exact citations. Showcase with real reports and self-test.",
    "Kostenlos E-Rechnungen (ZUGFeRD / EN 16931) erstellen und prüfen – lokal, ohne Konto, ohne Cloud. Für Handwerker, Selbstständige und kleine Betriebe.":
      "Create and validate compliant ZUGFeRD / EN 16931 e-invoices in one click — 100% local, free, without account or cloud.",

    // Alle 12 Video-Titel & Beschreibungen
    "Kaskadenkompass: Wann kippt Ihr Standort beim Stromausfall? KRITIS-Resilienzplan kostenlos prüfen":
      "Kaskadenkompass: When Does Your Site Tip Over in a Power Outage? Check Your KRITIS Resilience Plan for Free",
    "skillscan: Prüf dein Agenten-Plugin, BEVOR du es installierst | DE/EN":
      "skillscan: Check Your Agent Plugin BEFORE You Install It | DE/EN",
    "Notstrom-Check: Warum der Generator im Blackout nach 3 Minuten aufgibt – kostenloser Check | DE/EN":
      "Backup Power Check: Why Generators Fail After 3 Minutes in a Blackout — Free Check | DE/EN",
    "Viele Betriebe und Haushalte kaufen ein Notstromaggregat oder eine Powerstation – und testen es nie unter echter Last. Im Ernstfall schaltet der Generator beim Anlauf der Kühltruhe sofort ab, die Heizung geht auf Störung, oder es wird lebensgefährlich über eine Steckdose eingespeist („Selbstmörderkabel“).":
      "Many businesses and households buy a backup generator or power station without testing it under real load. In an emergency, freezer inrush currents trip the breaker immediately or lethal backfeed cables are used.",
    "Kühl-Check – Kostenloser Sicherheits-Check für Kühlanlagen nach den Angriffen 2026 | DE/EN":
      "Cold-Storage Check — Free Security Audit for Refrigeration Systems After the 2026 Attacks | DE/EN",
    "Im Herbst 2026 wurden laut Medienberichten Kälteanlagen in Supermärkten, Blutbanken und im Pharma-Handel nachts per Fernzugriff in den Abtau-Modus geschaltet. Die Ware verdarb tonnenweise. Ursache: Kältesteuerungen hingen offen im Internet, oft mit Standard-Passwort.":
      "In autumn 2026, refrigeration controllers in supermarkets, blood banks, and pharma warehouses were remotely switched into defrost mode overnight because controllers were exposed online with default passwords.",
    "🌐 Direkt im Browser ausprobieren (ohne Installation): https://rubynvedder.github.io/kritis-crs/":
      "🌐 Try it directly in your browser (no installation required): https://rubynvedder.github.io/kritis-crs/",
    "⬇️ Download: https://github.com/RubynVedder/kritis-crs/releases/latest":
      "Interactive browser simulation of cascading power and drinking-water outages in critical infrastructure — 100% offline-capable.",
    "KRITIS-CRS – Wie lange hält die Trinkwasserversorgung? Kaskaden & Notbetrieb simuliert | Open Source":
      "KRITIS-CRS — How Long Does Drinking Water Supply Last? Cascades & Emergency Ops Simulated | Open Source",
    "Skill Tree: Claude Code & opencode – alle 36 Skills einfach erklärt | PDF gratis (DE/EN)":
      "Skill Tree: Claude Code & opencode — All 36 Skills Simply Explained | Free PDF (DE/EN)",
    "doc_audit – KI prüft Verträge und Lastenhefte, nur mit Beleg | DE/EN":
      "doc_audit — AI Audits Contracts and Specifications Only With Verified Evidence | DE/EN",
    "doc_audit prüft Lastenhefte, Ausschreibungen und Verträge komplett auf dem eigenen Rechner – kein Upload, keine Cloud.":
      "doc_audit verifies tenders, specifications, and contracts completely locally on your own machine — zero uploads, zero cloud, deterministic proof.",
    "E-Rechnung 1-Klick – Gültige E-Rechnungen in einem Klick, kostenlos & offline | Download (DE/EN)":
      "E-Invoice 1-Click — Valid ZUGFeRD E-Invoices in One Click, Free & Offline | Download (DE/EN)",
    "E-Rechnung 1-Klick erstellt und prüft gültige E-Rechnungen (ZUGFeRD / EN 16931) – kostenlos, ohne Konto, ohne Internet. Für Handwerker, Selbstständige und kleine Betriebe.":
      "E-Invoice 1-Click generates and validates compliant ZUGFeRD / EN 16931 electronic invoices — free, without an account, and completely offline.",
    "AUTONOMOUS LAB – Red vs. Blue KI-Agenten in einer lokalen Cyber-Range | DE/EN":
      "AUTONOMOUS LAB — Red vs. Blue AI Agents in a Local Cyber Range | DE/EN",
    "AUTONOMOUS LAB – eine lokale Multi-Agenten-Cyber-Range: KI-Agenten (Ollama) greifen an (Red Team) und verteidigen (Blue Team) – in abgeschotteten Docker-Containern (gVisor + AppArmor, Netzzonen ohne Internet).":
      "Local multi-agent cyber range where Ollama AI agents attack (Red Team) and defend (Blue Team) inside isolated gVisor + AppArmor Docker containers without internet access.",
    "Die 36 Strategeme im Spiegel – Manipulation erkennen & richtig reagieren | kostenloses PDF (DE/EN)":
      "The 36 Stratagems in the Mirror — Spot Manipulation & Respond Calmly | Free PDF (DE/EN)",
    "Die 36 Strategeme aus China – diesmal von der anderen Seite: Woran erkenne ich, dass ein Strategem gegen mich läuft, und wie reagiere ich gelassen? Kostenloses PDF auf Deutsch (18 Seiten) und Englisch (16 Seiten).":
      "The 36 Stratagems seen from the defensive mirror perspective: how to recognize when a stratagem is being used against you and respond calmly. Free bilingual PDF.",
    "ModelDNA – lokales Labor für Sprachmodelle: alle Funktionen in 3½ Minuten":
      "ModelDNA — Local Lab for Language Models: All Features in 3½ Minutes",
    "ModelDNA testet lokale KI-Sprachmodelle (Ollama, llama.cpp) mit maschinell prüfbaren Aufgaben – alles auf dem eigenen Rechner, ohne Cloud.":
      "ModelDNA benchmarks and profiles local AI language models (Ollama, llama.cpp) using deterministic, machine-verifiable test suites on your own workstation.",
    "ScamLight in Aktion: Fake-Shop-Ampel fürs Handy – 5 Prüfungen, Rot oder Grün":
      "ScamLight in Action: Fake-Shop Traffic Light for Mobile — 5 Checks, Red or Green",
    "ScamLight warnt vor Fake-Shops – direkt auf dem Handy. In diesem Video: 5 Prüfungen, Rot oder Grün.":
      "ScamLight warns against fraudulent online shops directly on your smartphone using 5 local checks and a clear red or green traffic-light verdict.",
    "GUI AI by Rubyn – lokale KI-Oberfläche: alle Funktionen in 4 Minuten":
      "GUI AI by Rubyn — Local AI Command Center: All Features in 4 Minutes",
    "Alle Funktionen meiner selbst gebauten KI-Oberfläche „GUI AI by Rubyn“ in einem Durchlauf – alles läuft lokal auf meinem PC, nichts geht in eine Cloud.":
      "Full walkthrough of my custom-built local desktop AI interface GUI AI by Rubyn — everything runs locally on my PC, nothing goes to the cloud.",
    "config_guard – KI-Fehler bei Anlagen-Parametern stoppen, bevor sie passieren | DE/EN":
      "config_guard — Stop AI Mistakes on Industrial Parameters Before They Happen | DE/EN",
    "config_guard prüft geplante Änderungen an Konfigurationsdateien – zum Beispiel Schutz- und Netzparameter einer Anlage – bevor sie geschrieben werden. Alles lokal und offline.":
      "config_guard validates planned configuration changes — such as protection and grid parameters — deterministically before anything is written to hardware."
  };

  const DE_EXACT = Object.fromEntries(Object.entries(EN_EXACT).map(([de, en]) => [en, de]));

  const PLACEHOLDERS_EN = {
    "Videos, Themen oder Projekte filtern…": "Filter videos, topics, or projects…",
    "Videos, Repos, Code-Sprachen oder #Hashtags suchen…": "Search videos, repos, languages, or #hashtags…"
  };
  const PLACEHOLDERS_DE = Object.fromEntries(Object.entries(PLACEHOLDERS_EN).map(([de, en]) => [en, de]));

  function isEnglish() {
    const sub = document.querySelector('[data-i18n="hero_sub"]');
    return sub && sub.textContent.trim().startsWith("Local AI");
  }

  function translateDOM() {
    const en = isEnglish();
    const map = en ? EN_EXACT : DE_EXACT;
    const phMap = en ? PLACEHOLDERS_EN : PLACEHOLDERS_DE;

    document.documentElement.lang = en ? "en" : "de";

    // Alle Textknoten im gesamten DOM übersetzen
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent || parent.tagName === "SCRIPT" || parent.tagName === "STYLE") continue;
      const raw = node.nodeValue;
      const trimmed = raw.trim();
      if (!trimmed) continue;
      if (map[trimmed]) {
        node.nodeValue = raw.replace(trimmed, map[trimmed]);
      } else if (raw.includes("\n")) {
        const updated = raw.split("\n").map(line => {
          const t = line.trim();
          return map[t] ? line.replace(t, map[t]) : line;
        }).join("\n");
        if (updated !== raw) node.nodeValue = updated;
      } else if (en && trimmed.startsWith("LATEST RELEASE · ")) {
        node.nodeValue = raw.replace("LATEST RELEASE", "LATEST RELEASE");
      } else if (!en && trimmed.startsWith("LATEST RELEASE · ")) {
        node.nodeValue = raw.replace("LATEST RELEASE", "NEUESTES RELEASE");
      } else if (en && trimmed.startsWith("NEUESTES RELEASE · ")) {
        node.nodeValue = raw.replace("NEUESTES RELEASE", "LATEST RELEASE");
      }
    }

    // Input-Platzhalter übersetzen
    document.querySelectorAll("input[placeholder]").forEach(inp => {
      const ph = inp.getAttribute("placeholder");
      if (phMap[ph]) inp.setAttribute("placeholder", phMap[ph]);
    });

    // KBD-Shortcut anpassen
    document.querySelectorAll("kbd").forEach(k => {
      if (en && k.textContent.trim() === "Strg K") k.textContent = "Ctrl K";
      if (!en && k.textContent.trim() === "Ctrl K") k.textContent = "Strg K";
    });
  }

  // Bei jedem Klick (Sprachumschalter, Tab-Wechsel, Filter, Modal) & beim Laden ausführen
  document.addEventListener("click", () => setTimeout(translateDOM, 10));
  document.addEventListener("input", () => setTimeout(translateDOM, 10));
  document.addEventListener("change", () => setTimeout(translateDOM, 10));
  window.addEventListener("load", () => setTimeout(translateDOM, 50));
})();
