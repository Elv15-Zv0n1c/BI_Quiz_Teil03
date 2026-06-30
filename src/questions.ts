export interface Question {
  text: string;
  options: string[];
  correct: number;
  topic: string;
}

export const ALL_QUESTIONS: Question[] = [
  {
    text: "Welches Bild beschreibt im Podcast den Unterschied zwischen zentralisiertem und Self-Service-BI am besten?",
    options: [
      "Beide Modelle nutzen identische Datenbanktechnologien und unterscheiden sich nur in der Lizenzierung der eingesetzten Software.",
      "Zentralisiertes BI gleicht einem über Monate geplanten Firmenevent, Self-Service-BI einem spontanen Treffen ohne jede Vorbereitung.",
      "Self-Service-BI bedeutet im Podcast-Vergleich, dass jeder Fachbereich eine eigene private Serverlandschaft betreibt und verwaltet.",
      "Zentralisiertes BI gleicht einem à-la-carte-Restaurant mit Wartezeit, Self-Service-BI einem Buffet, bei dem sich jeder selbst bedient."
    ],
    correct: 3,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Welche Gefahr entsteht bei einem rein dezentralen Self-Service-BI-Modell ohne zentrale Governance?",
    options: [
      "Alle Mitarbeiter erhalten automatisch identische Schreibrechte auf sämtliche Datenbanken im gesamten Unternehmensnetzwerk.",
      "Die Lizenzkosten für BI-Software sinken laut Podcast spürbar, weil deutlich weniger zentrale Serverinfrastruktur betrieben und gewartet werden muss.",
      "Fachbereiche ziehen sich Rohdaten und bereinigen sie nach eigenen, oft fragwürdigen Regeln, wodurch isolierte Datensilos mit widersprüchlichen Kennzahlendefinitionen entstehen.",
      "Die IT-Abteilung wird durch das fehlende Governance-Modell organisatorisch komplett überflüssig und kann eingespart werden."
    ],
    correct: 2,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Welche Funktion erfüllt ein Business Intelligence Competency Center (BICC) im hybriden BI-Modell?",
    options: [
      "Es ersetzt das zentrale Data Warehouse durch ein einfacheres, dezentral organisiertes Dateisystem ohne Validation.",
      "Es entzieht den Fachbereichen jeglichen Datenzugriff und zentralisiert sämtliche Analysen vollständig bei der IT-Abteilung.",
      "Es definiert und sperrt zentral validierte Datenmodelle und Kennzahlenformeln, während Fachbereiche über Self-Service frei visualisieren und filtern können.",
      "Es ist im Podcast ausschließlich für die technische Schulung neuer Mitarbeiter im Umgang mit Tabellenkalkulationen zuständig."
    ],
    correct: 2,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Was bedeutet die strikte Trennung von Datenhoheit und Visualisierungsfreiheit im BICC-Modell?",
    options: [
      "Visualisierungen dürfen ausschließlich von der zentralen IT-Abteilung erstellt werden, Fachbereiche liefern lediglich Rohdaten zu.",
      "Datenhoheit und Visualisierung gelten im BICC-Modell als untrennbar und können organisatorisch niemals getrennt werden.",
      "Die Trennung betrifft im Podcast-Beispiel ausschließlich die Farbgestaltung von Dashboards, nicht die zugrunde liegenden Dateninhalte.",
      "Fachbereiche dürfen die zugrunde liegende Kennzahlenformel nicht verändern, haben aber volle Freiheit bei Darstellung, Filterung und Dashboard-Gestaltung."
    ],
    correct: 3,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Was beschreibt das Prinzip Role Based Access Control (RBAC) in der BI-Governance?",
    options: [
      "Jeder Mitarbeiter erhält individuell ausgehandelte Berechtigungen, die unabhängig von seiner konkreten Funktion vergeben werden.",
      "Zugriffsrechte werden im RBAC-Modell ausschließlich der Geschäftsführung erteilt, während sämtliche anderen funktionalen Rollen vollständig ohne Datenzugriff bleiben.",
      "Berechtigungen werden niemals an Einzelpersonen, sondern stets an funktionale Rollen vergeben, um das Prinzip der minimalen Rechtevergabe konsequent durchzusetzen.",
      "RBAC ersetzt laut diesem Verständnis sämtliche bestehenden Passwortrichtlinien vollständig durch ausschließlich biometrische Authentifizierungsverfahren im gesamten Unternehmen."
    ],
    correct: 2,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Was beschreibt das Phänomen der Role Explosion im RBAC-Kontext?",
    options: [
      "Einen grundsätzlich positiven Effekt, bei dem eine wachsende Anzahl von Rollen automatisch zu besserer Datensicherheit führt.",
      "Eine notwendige Vorstufe, die jedes Unternehmen durchlaufen muss, bevor es vollständig auf rollenbasierte Zugriffsrechte umstellen kann.",
      "Ein automatisiertes Verfahren zur regelmäßigen Löschung ungenutzter Benutzerkonten nach Ablauf einer im System festgelegten zeitlichen Frist.",
      "Die unkontrollierte Vermehrung von Rollen durch zu viele Sonderfälle, bis am Ende mehr Rollen als Mitarbeiter existieren und das System unter seiner eigenen Komplexität kollabiert."
    ],
    correct: 3,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Warum wird im RBAC-Modell bewusst keine 100-prozentige Role Coverage angestrebt?",
    options: [
      "Weil eine vollständige Role Coverage laut Podcast automatisch dazu führen würde, dass sämtliche Unternehmensdaten unverschlüsselt für jeden Mitarbeiter sichtbar werden.",
      "Weil eine hundertprozentige Role Coverage gesetzlich untersagt ist und grundsätzlich gegen geltende europäische Datenschutzrichtlinien verstoßen würde.",
      "Weil das Pressen aller Sonderfälle in feste Standardrollen zur Role Explosion führen würde, weshalb realistisch ein Zielwert von etwa 80 bis 85 Prozent angestrebt und der Rest über Einzelanträge gesteuert wird.",
      "Weil RBAC-Systeme aus rein technischen Speicherbeschränkungen heraus maximal 85 Prozent aller Mitarbeiter gleichzeitig zuverlässig verwalten können."
    ],
    correct: 2,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Was beschreibt die Falle des \"Carrying Forward Obsolete Reports\" bei BI-Einführungen?",
    options: [
      "Das bewusste und vollständige Löschen aller alten Berichte unmittelbar vor dem Start eines neuen BI-Systems.",
      "Eine standardisierte Methode zur automatischen Archivierung historischer Berichte in einer separaten Cloud-Umgebung.",
      "Die blinde 1:1-Migration alter, teils ungenutzter Berichte in das neue BI-System, statt die Einführung als echte Prozessoptimierung zu nutzen.",
      "Den gesetzlich vorgeschriebenen Prozess zur mehrjährigen Aufbewahrung sämtlicher Finanzberichte eines Unternehmens."
    ],
    correct: 2,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Welchen Ansatz empfiehlt der Podcast für die Skalierung von BI bei einem globalen Konzern statt eines weltweiten Stichtag-Rollouts?",
    options: [
      "Die gleichzeitige Einführung in sämtlichen Regionen an einem einzigen weltweiten Stichtag, um auf diese Weise maximale Konsistenz im Konzern zu erzwingen.",
      "Den vollständigen Verzicht auf jegliche Pilotprojekte zugunsten einer rein theoretischen Vorabplanung ohne jeden praktischen Test im Vorfeld.",
      "Die komplette Auslagerung der gesamten Einführung an einen externen Dienstleister, vollständig ohne jede interne fachliche Beteiligung der Mitarbeiter.",
      "Ein iteratives Vorgehen mit regionalen Pilotprojekten, etwa zunächst in einer Region ein konkretes Geschäftsproblem zu lösen und die bewährte Schablone schrittweise auf weitere Regionen zu übertragen."
    ],
    correct: 3,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Warum ist die Integration von BI-Erkenntnissen direkt in bestehende Arbeitsumgebungen wie das CRM-System für die Akzeptanz entscheidend?",
    options: [
      "Weil CRM-Systeme laut Podcast grundsätzlich leistungsfähiger sind als jedes dedizierte, eigenständige BI-Tool.",
      "Weil eine solche Integration gesetzlich für alle Unternehmen ab einer bestimmten Mitarbeiterzahl vorgeschrieben ist.",
      "Weil dadurch die Notwendigkeit jeglicher Schulung für neu eingestellte Mitarbeiter vollständig entfällt.",
      "Weil Nutzer Analysen nur dann regelmäßig nutzen, wenn sie nicht mehrere separate Tools öffnen müssen, um eine einzige Auswertung zu sehen."
    ],
    correct: 3,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Welche Analogie nutzt der Podcast, um die Bedeutung einer Single Source of Truth (SOT) zu veranschaulichen?",
    options: [
      "Das metrische System: Wenn Zimmermann und Maurer auf einer Baustelle unterschiedliche Definitionen eines Meters verwenden, stürzt das Haus unweigerlich ein.",
      "Ein Buffet, bei dem sich jeder Gast beliebig viele Teller nehmen darf, ohne dass die Küche dabei irgendwelche Vorgaben macht oder kontrolliert.",
      "Ein Navigationssystem, das stets ausschließlich den kürzesten Weg berechnet, völlig unabhängig vom aktuellen Verkehrsaufkommen auf der Strecke.",
      "Eine Bibliothek, in der sämtliche Bücher konsequent nach Einbandfarbe statt nach ihren inhaltlichen Themen sortiert und aufgestellt sind."
    ],
    correct: 0,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Welchen Effekt hat eine etablierte Single Source of Truth laut Podcast auf Management-Meetings?",
    options: [
      "Die Diskussion konzentriert sich nach Einführung der SOT laut Podcast nur noch auf die Auswahl passender Dashboard-Farben.",
      "Meetings werden vollständig überflüssig, da alle strategischen Entscheidungen künftig automatisch vom System getroffen werden.",
      "Die Diskussion verlagert sich von der Frage nach der korrekten Datenbasis hin zu den strategischen Konsequenzen, die aus den Daten gezogen werden.",
      "Meetings dauern grundsätzlich länger, weil durch die SOT plötzlich deutlich mehr Kennzahlen gleichzeitig besprochen werden müssen."
    ],
    correct: 2,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Welchen Wettbewerbsvorteil nennt das im Podcast zitierte McKinsey Global Institute für datengetriebene Unternehmen?",
    options: [
      "Sie benötigen laut der zitierten Studie grundsätzlich deutlich weniger Mitarbeiter als Wettbewerber ohne BI-Systeme.",
      "Sie reduzieren ihre gesamten IT-Kosten im Durchschnitt um die Hälfte gegenüber vergleichbaren traditionellen Unternehmen.",
      "Sie gewinnen Neukunden bis zu 23 Mal schneller als Unternehmen, die bei Entscheidungen auf Intuition statt auf Daten setzen.",
      "Sie sind laut der zitierten Studie von externen Marktentwicklungen und Konjunkturschwankungen vollständig unabhängig."
    ],
    correct: 2,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Warum reichen interne, strukturierte ERP-Daten allein heute oft nicht mehr für fundierte strategische Entscheidungen aus?",
    options: [
      "Weil ERP-Daten laut Podcast grundsätzlich fehleranfälliger sind als unstrukturierte externe Datenquellen.",
      "Weil moderne ERP-Systeme technisch nicht in der Lage sind, mehr als eine Million Datensätze gleichzeitig zu verarbeiten.",
      "Weil externe Entwicklungen wie Markttrends oder Kundenstimmungen in sozialen Medien unbemerkt bleiben können, obwohl sie das Geschäft erheblich beeinflussen.",
      "Weil interne Unternehmensdaten gesetzlich ausschließlich für interne Zwecke und niemals für strategische Entscheidungen genutzt werden dürfen."
    ],
    correct: 2,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Warum scheitert ein klassischer ETL-Prozess häufig bei der Verarbeitung von Social-Media-Daten wie Instagram-Kommentaren?",
    options: [
      "Weil klassische ETL-Prozesse konzeptionell ausschließlich für streng strukturierte Finanzdaten entwickelt wurden und für andere Datentypen ungeeignet sind.",
      "Weil Social-Media-Plattformen laut Podcast grundsätzlich keinerlei Programmierschnittstellen für den Zugriff externer Analysesysteme bereitstellen.",
      "Weil sich Social-Media-Daten technisch generell nicht in ein klassisches, relational aufgebautes Data Warehouse laden lassen.",
      "Weil die Daten stark unstrukturiert sind und einen hohen Anteil an Bots, Trollen und irrelevantem Rauschen enthalten, der mit klassischen Regeln kaum zuverlässig herausgefiltert werden kann."
    ],
    correct: 3,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Wie funktionieren Ensemble-Modelle beim Filtern von Social-Media-Kommentaren laut Podcast-Beispiel?",
    options: [
      "Ensemble-Modelle sortieren eingehende Kommentare im Beispiel ausschließlich chronologisch nach ihrem jeweiligen Veröffentlichungszeitpunkt im Netzwerk.",
      "Sie ersetzen laut Podcast vollständig die Notwendigkeit jeglicher rechtlicher Datenschutzprüfung bei der Analyse von Social-Media-Inhalten.",
      "Ein einzelner, besonders leistungsstarker Algorithmus übernimmt im Beispiel ganz allein die vollständige Klassifikation sämtlicher eingehender Kommentare.",
      "Mehrere unterschiedliche Algorithmen bewerten einen Kommentar unabhängig voneinander, und erst eine mehrheitliche Übereinstimmung führt zur Übernahme als echtes Kundenfeedback."
    ],
    correct: 3,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Was beschreibt das Prinzip der K-Anonymität im Kontext datenschutzkonformer BI-Analysen?",
    options: [
      "Ein spezielles kryptografisches Verschlüsselungsverfahren, das laut Podcast ausschließlich für Finanztransaktionen zwischen verschiedenen Banken eingesetzt wird.",
      "Die gesetzliche Verpflichtung, sämtliche personenbezogenen Daten mindestens zehn Jahre lang unverändert und vollständig aufzubewahren.",
      "Die vollständige und sofortige Löschung aller personenbezogenen Daten unmittelbar nach deren erstmaliger Erhebung im jeweiligen System.",
      "Die Gruppierung von Merkmalen so, dass ein Individuum innerhalb einer Gruppe von mindestens K Personen nicht mehr eindeutig identifizierbar ist, etwa durch grobe Altersbereiche statt Namen."
    ],
    correct: 3,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Was unterscheidet differenzielle Privatsphäre von K-Anonymität?",
    options: [
      "Differenzielle Privatsphäre injiziert kontrolliertes mathematisches Rauschen in einzelne Datensätze, sodass aggregierte Durchschnittswerte korrekt bleiben, einzelne Werte aber unsicher sind.",
      "Differenzielle Privatsphäre ist laut Podcast lediglich ein anderer Begriff für K-Anonymität und beschreibt exakt denselben technischen Vorgang im System.",
      "Sie betrifft im Podcast-Beispiel ausschließlich die technische Verschlüsselung von Mitarbeiterpasswörtern innerhalb interner BI-Systeme.",
      "Sie verhindert grundsätzlich jede Form der Datenaggregation, selbst für vollständig anonymisierte Managementberichte ohne jeden Personenbezug."
    ],
    correct: 0,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Welchen Effekt nennt der Podcast für Echtzeit-Personalisierung von Produktempfehlungen im E-Commerce?",
    options: [
      "Eine Steigerung der Kaufwahrscheinlichkeit um etwa 20 Prozent gegenüber nicht-personalisierten Standardempfehlungen.",
      "Eine Reduktion der laufenden Serverkosten um rund 50 Prozent durch den bewussten Verzicht auf Personalisierung.",
      "Personalisierung hat laut der im Podcast zitierten Quelle keinen statistisch messbaren Effekt auf das Kaufverhalten.",
      "Eine vollständige Automatisierung des gesamten Bestellvorgangs ohne jede verbleibende Form der Nutzerinteraktion."
    ],
    correct: 0,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Wie nutzt eine Logistikflotte laut Podcast-Beispiel Echtzeitdaten zur operativen Optimierung?",
    options: [
      "IoT-Sensoren und die Echtzeit-Verarbeitung von Stau- und Wettermeldungen ermöglichen die sofortige Berechnung von Ausweichrouten und senken so Lieferzeit und Treibstoffkosten spürbar.",
      "LKW-Routen werden im Beispiel weiterhin ausschließlich einmal pro Woche manuell anhand rein historischer Daten ohne Echtzeitbezug neu geplant.",
      "IoT-Sensoren dienen im Logistikbeispiel laut Podcast ausschließlich der lückenlosen Überwachung der gesetzlich vorgeschriebenen Fahrerarbeitszeiten.",
      "Echtzeitdaten werden in der Logistikbranche laut Podcast bewusst gemieden, da sie in der Praxis als zu fehleranfällig und unzuverlässig gelten."
    ],
    correct: 0,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Wie trägt Echtzeitanalyse laut Podcast zur Betrugserkennung im Bankwesen bei?",
    options: [
      "Verdächtige Transaktionsmuster werden während der Transaktion selbst in Sekundenbruchteilen erkannt und blockiert, was erhebliche finanzielle Verluste wirksam verhindert.",
      "Betrugserkennung erfolgt laut Podcast im Bankensektor ausschließlich am Monatsende durch rein manuelle Stichprobenkontrollen geschulter Mitarbeiter.",
      "Echtzeitanalyse wird im Bankensektor laut Podcast aus regulatorischen Gründen grundsätzlich gar nicht erst eingesetzt.",
      "Verdächtige Transaktionen werden im beschriebenen System automatisch storniert, ohne dass überhaupt eine weitere Prüfung stattfindet."
    ],
    correct: 0,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Welche Funktion erfüllt Robotic Process Automation (RPA) als Ergänzung zu BI-Architekturen laut Podcast?",
    options: [
      "RPA wird im Podcast-Beispiel ausschließlich zur automatischen Erstellung neuer, visuell ansprechender Dashboard-Layouts eingesetzt.",
      "RPA-Bots ersetzen laut Podcast menschliche Entscheidungsträger im Risikomanagement vollständig und vollkommen eigenständig ohne Aufsicht.",
      "RPA ersetzt im beschriebenen Modell vollständig die Notwendigkeit eines zentralen Data Warehouse innerhalb moderner BI-Architekturen.",
      "RPA-Bots übernehmen repetitive manuelle Schritte wie das Exportieren von Daten aus Legacy-Systemen ohne moderne Schnittstellen und schließen so Lücken im ETL-Prozess."
    ],
    correct: 3,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Warum betont der Podcast bei Augmented Analytics die Notwendigkeit von Explainable AI?",
    options: [
      "Weil Nutzer dem System nur dann vertrauen, wenn es seine Schlussfolgerungen nachvollziehbar erklären kann, statt als undurchsichtige Blackbox zu agieren.",
      "Weil gesetzliche Vorschriften laut Podcast jegliche Form von künstlicher Intelligenz in Unternehmen grundsätzlich verbieten.",
      "Weil Explainable AI laut Podcast ausschließlich für akademische Forschungszwecke relevant ist, nicht für den praktischen Unternehmenseinsatz.",
      "Weil erklärbare Systeme laut Podcast grundsätzlich deutlich langsamer arbeiten als reine Blackbox-Modelle."
    ],
    correct: 0,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Welche drei Bedingungen nennt der Podcast für vertrauenswürdige Augmented Analytics?",
    options: [
      "Manuelle Dateneingabe durch geschultes Personal, jährliche externe Audits und eine zusätzliche unabhängige Zertifizierung.",
      "Durchgängige Verschlüsselung, regelmäßige Backups und eine lückenlose Versionierung der zugrunde liegenden Datenbank.",
      "Automatische Anomalieerkennung, Ursachenanalyse auf Nachfrage und proaktive Handlungsempfehlungen für die Entscheider.",
      "Eine ausschließlich visuelle Darstellung der Ergebnisse, vollständig ohne begleitende Texterklärung oder Kontext."
    ],
    correct: 2,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Wie ermöglicht Natural Language Processing (NLP) Vertriebsleitern den Zugriff auf BI-Erkenntnisse?",
    options: [
      "NLP ersetzt laut Podcast jegliche Form der Datenvisualisierung vollständig durch ausschließlich reinen Fließtext.",
      "NLP funktioniert im beschriebenen System ausschließlich für vordefinierte Ja-Nein-Fragen ohne jede freie Texteingabe.",
      "Sie müssen weiterhin eigenständig SQL-Abfragen schreiben, NLP übersetzt diese lediglich automatisch in eine andere Programmiersprache.",
      "Sie können Fragen in natürlicher Sprache direkt ins Dashboard eingeben, woraufhin das System die Frage automatisch in eine Datenbankabfrage übersetzt."
    ],
    correct: 3,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Welche Rolle spielt Natural Language Generation (NLG) im Beispiel des Umsatzeinbruchs im Süden?",
    options: [
      "Das System liefert im Beispiel ausschließlich eine reine, unkommentierte Rohdatentabelle ohne jegliche begleitende Texterklärung dazu.",
      "NLG generiert automatisch einen erklärenden Text, der die erkannte Anomalie mit korrelierenden Faktoren wie Lieferverzögerungen beschreibt, einschließlich einer Konfidenzangabe.",
      "NLG wird im Podcast-Beispiel ausschließlich zur automatischen Übersetzung der vorliegenden Analyseergebnisse in andere Sprachen verwendet.",
      "Natural Language Generation ersetzt im konkreten Beispiel die zugrunde liegende statistische Datenanalyse vollständig und vollkommen eigenständig."
    ],
    correct: 1,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Wodurch unterscheidet sich proaktives Augmented Analytics von klassischem, reaktivem BI-Reporting?",
    options: [
      "Proaktive Systeme warnen Entscheider bereits bei auffälligen Mustern, bevor diese überhaupt eine konkrete Frage formuliert haben, statt nur auf explizite Abfragen zu reagieren.",
      "Proaktives BI benötigt laut Podcast grundsätzlich keinerlei externe Datenquellen und arbeitet vollständig autonom ohne jede Form von Eingangsdaten.",
      "Reaktives Reporting ist laut Podcast in praktisch jedem denkbaren Anwendungsfall grundsätzlich schneller als jedes proaktive System.",
      "Proaktive Systeme funktionieren im beschriebenen Modell ausschließlich offline, vollständig ohne jede aktive Internetverbindung zum System."
    ],
    correct: 0,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Welche drei Stufen umfasst das im Podcast beschriebene Data-Literacy-Assessment?",
    options: [
      "Anfänger, Fortgeschrittener und Experte, jeweils ausschließlich gemessen an der Anzahl absolvierter Schulungsstunden.",
      "Data User, der sicher mit Tools umgeht, Interpreter, der kritisches Denken einsetzt, und Advocate, der die Datenkultur aktiv vorantreibt.",
      "Beobachter, Sammler und Analyst, basierend ausschließlich auf der reinen Häufigkeit der Tool-Nutzung im Alltag.",
      "Junior, Senior und Lead, entsprechend der formalen Hierarchieebene des jeweiligen Mitarbeiter im Unternehmen."
    ],
    correct: 1,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Was lernen Mitarbeiter auf der Interpreter-Stufe der Data Literacy laut Podcast?",
    options: [
      "Ausschließlich die rein technische Installation neuer BI-Software auf den eigenen Arbeitsendgeräten.",
      "Kritisches Denken im Umgang mit Visualisierungen, etwa das Erkennen von manipulativ skalierten Diagrammachsen in Berichten.",
      "Die vollständige eigenständige Programmierung komplexer Machine-Learning-Modelle ohne jede Unterstützung der IT.",
      "Die eigenständige Verwaltung von Zugriffsrechten für andere Mitarbeiter im gesamten Unternehmen."
    ],
    correct: 1,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Welche historische Anekdote nutzt der Podcast, um die Kraft klarer Datenvisualisierung zu illustrieren?",
    options: [
      "Dr. John Snows Cholera-Karte von 1854, auf der die Todesfälle als Punkte markiert wurden und sich sichtbar um eine bestimmte Wasserpumpe konzentrierten.",
      "Die Erfindung des ersten kommerziellen Tabellenkalkulationsprogramms für private Personalcomputer in den frühen 1980er Jahren.",
      "Die erste dokumentierte Nutzung von Balkendiagrammen durch ein großes Versicherungsunternehmen im frühen 20. Jahrhundert.",
      "Eine im Podcast nur beiläufig erzählte fiktive Geschichte über ein Raumschiff, das laufend Messdaten zur Erde zurückfunkt."
    ],
    correct: 0,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Welche Lehre zieht der Podcast aus dem John-Snow-Beispiel für modernes Dashboard-Design?",
    options: [
      "Dashboards sollten laut dieser Lehre möglichst viele unterschiedliche Diagrammtypen gleichzeitig zeigen, um wirklich jede denkbare Perspektive abzudecken.",
      "Radikale visuelle Reduktion und Klarheit können verborgene Muster aufdecken, weshalb unnötige Signalfarben vermieden und nur echte Anomalien hervorgehoben werden sollten.",
      "Historische Beispiele aus dem 19. Jahrhundert seien laut Podcast für moderne BI-Systeme grundsätzlich gar nicht mehr relevant.",
      "Kartendarstellungen eigneten sich laut dieser Lehre grundsätzlich überhaupt nicht für die Darstellung von Unternehmensdaten in Dashboards."
    ],
    correct: 1,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Warum ist eine offene Fehlerkultur mit psychologischer Sicherheit laut Podcast für den BI-Erfolg entscheidend?",
    options: [
      "Weil Mitarbeiter, die methodische Bedenken gegen ein KI-Dashboard äußern, dafür nicht abgekanzelt werden dürfen, da sonst kritische Fehler unentdeckt bleiben und blind vertraut wird.",
      "Weil eine offene Fehlerkultur laut Podcast ausschließlich für die Softwareentwicklung relevant ist, nicht jedoch für reine BI-Anwender im Fachbereich.",
      "Weil psychologische Sicherheit laut Podcast gesetzlich vorgeschrieben ist, ohne dabei jedoch einen erkennbaren praktischen Nutzen zu bieten.",
      "Weil eine offene Fehlerkultur im Podcast-Verständnis bedeutet, dass künftig keinerlei Qualitätskontrolle mehr nötig wäre."
    ],
    correct: 0,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Wie hängen Visualisierungsstandards, Unternehmenskultur und psychologische Sicherheit laut Podcast zusammen?",
    options: [
      "Sie sind im Podcast als völlig unabhängige Konzepte ohne jeden erkennbaren inhaltlichen Zusammenhang im BI-Kontext dargestellt.",
      "Gemeinsam bilden sie den Kitt, der eine technisch hochentwickelte BI-Architektur erst nutzbar und vertrauenswürdig macht, da reine Technik ohne diese Faktoren wirkungslos bleibt.",
      "Nur die reine Technik entscheidet laut Podcast über den eigentlichen BI-Erfolg, kulturelle Faktoren spielen demnach überhaupt keine Rolle.",
      "Visualisierungsstandards ersetzen laut Podcast vollständig die Notwendigkeit einer eigenständigen, offenen Fehlerkultur im Unternehmen."
    ],
    correct: 1,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Welchen Anteil der jährlichen Arbeitszeit verlieren Mitarbeiter laut der Einstiegsstatistik des Podcasts durch mangelnde Datenkompetenz?",
    options: [
      "Etwa 37 Stunden pro Mitarbeiter und Jahr, was ungefähr fünf vollen Arbeitstagen an verlorener Zeit entspricht.",
      "Etwa 200 Stunden pro Mitarbeiter und Jahr, was im Podcast als entspricht einem kompletten zusätzlichen Arbeitsmonat dargestellt wird.",
      "Mangelnde Datenkompetenz hat laut der im Podcast zitierten Statistik keinen messbaren effekt auf die Arbeitszeit.",
      "Etwa 5 Stunden pro Mitarbeiter und Jahr, was im Podcast ausdrücklich als vernachlässigbar gering eingestuft wird."
    ],
    correct: 0,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Wie hoch ist laut Podcast der Anteil gescheiterter BI-Initiativen?",
    options: [
      "Etwa 5 Prozent, was im Podcast als branchenüblich und grundsätzlich unproblematisch dargestellt wird.",
      "Rund 60 Prozent aller BI-Initiativen scheitern, oft wegen unrealistischer Migrationsansätze statt echter Prozessoptimierung.",
      "BI-Initiativen scheitern laut Podcast praktisch nie, sofern ein ausreichend großes Budget zur Verfügung steht.",
      "Etwa 95 Prozent, was laut Podcast das gesamte Konzept von BI als Methode grundsätzlich infrage stellen würde."
    ],
    correct: 1,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Welche Rolle spielen klare Verantwortlichkeiten für Datenmodelle, Pipelines und Dashboard-Freigaben in der BI-Governance?",
    options: [
      "Sie sind laut Podcast reine organisatorische Formalität ohne erkennbaren Einfluss auf die tatsächliche Projektgeschwindigkeit.",
      "Nur wenn eindeutig geregelt ist, wer wofür zuständig ist, lassen sich Konflikte vermeiden und Entscheidungsstaus auflösen, die sonst Projekte verlangsamen.",
      "Verantwortlichkeiten sollten laut Podcast bewusst offen gelassen werden, um eine möglichst hohe organisatorische Flexibilität zu erhalten.",
      "Sie sind laut Podcast ausschließlich für börsennotierte Unternehmen gesetzlich verpflichtend vorgeschrieben."
    ],
    correct: 1,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Wie kann BI laut Podcast-Kontext zur Verkürzung von Innovationszyklen beitragen?",
    options: [
      "Indem es jegliche Notwendigkeit für eigenständige Produktinnovation durch vollständig automatisierte algorithmische Entscheidungen ersetzt.",
      "Durch die schnelle Auswertung von Kundenfeedback und Markttrends können Produktentscheidungen beschleunigt und Fehlentwicklungen frühzeitig erkannt werden, etwa durch einheitliche Echtzeit-Metriken.",
      "BI verlängert Innovationszyklen laut Podcast grundsätzlich durch zusätzliche, zeitaufwändige Analyseschritte vor jeder einzelnen Entscheidung.",
      "Innovation und datengetriebene Unternehmenssteuerung schließen sich laut Podcast konzeptionell vollständig gegenseitig aus."
    ],
    correct: 1,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Was unterscheidet einen rein zentralisierten BI-Ansatz vom hybriden Modell mit BICC hinsichtlich der Agilität der Fachbereiche?",
    options: [
      "Beide Modelle bieten laut Podcast praktisch identische Agilität für die Fachbereiche, der einzige Unterschied liegt in den anfallenden Lizenzkosten.",
      "Im rein zentralisierten Modell müssen Fachbereiche für jede neue Analyse auf die IT warten, während das hybride Modell ihnen über Self-Service direkten Zugriff auf validierte Datenmodelle gibt.",
      "Der hybride Ansatz reduziert laut Podcast die Agilität der Fachbereiche im direkten Vergleich zum rein zentralisierten Modell sogar deutlich.",
      "Zentralisierte Modelle bieten laut Podcast grundsätzlich mehr Agilität, da sie angeblich vollständig ohne jegliche Governance-Regeln auskommen."
    ],
    correct: 1,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Welche abschließende Reflexionsfrage stellt der Podcast zum Verhältnis von Augmented Analytics und menschlicher Entscheidungsfindung?",
    options: [
      "Ob Algorithmen künftig ausschließlich für die rein gestalterische Auswahl passender Dashboard-Farben zuständig sein sollten.",
      "Welche Rolle dem menschlichen Bauchgefühl und Management noch bleibt, wenn Algorithmen strategische Entscheidungen zunehmend mit hoher Konfidenz mundgerecht vorbereiten.",
      "Ob BI-Systeme in absehbarer Zukunft vollständig ohne jegliche Form von menschlicher Dateneingabe auskommen werden können.",
      "Wie viele zusätzliche IT-Mitarbeiter konkret für den dauerhaften Betrieb komplexer Augmented-Analytics-Systeme benötigt würden."
    ],
    correct: 1,
    topic: "Organisation, Strategie & Governance"
  },
  {
    text: "Wie lässt sich laut Podcast Widerstand gegen neue BI-Systeme im Unternehmen wirksam abbauen?",
    options: [
      "Durch eine reine Anordnung der Geschäftsführung von oben herab, vollständig ohne weitere Erklärung oder Einbindung der betroffenen Mitarbeiter.",
      "Indem man bewusst vollständig auf jegliche Kommunikation verzichtet und schlicht davon ausgeht, dass sich Widerstände von selbst auflösen.",
      "Indem frühzeitig Erfolge aus Pilotprojekten sichtbar gemacht, Multiplikatoren in den Fachbereichen gewonnen und der konkrete Nutzen für den Arbeitsalltag aufgezeigt werden.",
      "Indem ausschließlich externe Berater eingesetzt werden, vollständig ohne jede Einbindung interner Mitarbeiter und Führungskräfte."
    ],
    correct: 2,
    topic: "Organisation, Strategie & Governance"
  }
];
