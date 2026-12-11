/* pulicny · site script (vanilla JS, no dependencies) */
(function () {
  "use strict";

  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ------------------------------------------------------------------------
     1. Translations. Slovak lives in the HTML; English and German are defined here.
     ------------------------------------------------------------------------ */
  const PH = (text) => `<mark class="ph">${text}</mark>`;

  const EN = {
    "meta.title": "pulicny · Peter Uličný – IT programme management",
    "meta.desc": "Ing. Peter Uličný – IT programme manager: data centre migrations, legacy technology retirement, divestitures, hardware refresh, application rationalisation and AI delivery. PRINCE2 Practitioner, ITIL.",
    "skip": "Skip to content",
    "brand.aria": "pulicny – home",
    "nav.aria": "Main navigation",
    "nav.about": "About",
    "nav.services": "Services",
    "nav.approach": "Approach",
    "nav.experience": "Experience",
    "nav.contact": "Contact",
    "nav.menu": "Menu",

    "hero.role": "IT Program Manager",
    "hero.title": "I lead IT programmes from strategy to&nbsp;go&#8209;live.",
    "hero.lead": "I lead cross-functional IT programmes: data centre migrations, legacy technology retirement, divestitures, hardware refresh and digital innovation including AI. I coordinate infrastructure, architecture, security, application and operations teams as one whole, so leadership always has a true picture of status.",
    "hero.cta1": "Let’s talk",
    "cv.download": "Download CV",
    "cv.downloadLong": "Download CV (PDF, English)",
    "cv.file": "PDF download",

    "rm.title": "Data centre migration",
    "rm.siteA": "Current site",
    "rm.siteB": "New site",
    "rm.legend": "Milestone",
    "rm.l1": "Inventory and dependencies",
    "rm.l2": "Site B build-out",
    "rm.l3": "Migration waves A&nbsp;→&nbsp;B",
    "rm.l4": "Testing and cutover",
    "rm.l5": "Site A decommissioning",
    "rm.today": "Today",
    "rm.hint": "Move your cursor across the roadmap",

    "mig.label": "What I lead",
    "mig.title": "From a legacy data centre to new&nbsp;infrastructure",
    "mig.hint": "Swipe the picture sideways to see all of it.",
    "mig.s1t": "Legacy data centre",
    "mig.s1d": "Application inventory, rationalisation and step-by-step decommissioning of infrastructure you no longer need.",
    "mig.s2t": "Migration waves",
    "mig.s2d": "Applications and data move in waves based on dependencies, each with a cutover and rollback plan.",
    "mig.s3t": "New DC and hardware refresh",
    "mig.s3d": "New infrastructure, refreshed hardware and operations ready to take over the services.",
    "mig.s4t": "AI workloads",
    "mig.s4d": "Infrastructure and delivery for projects that bring AI into operation.",

    "about.photoAlt": "Peter Uličný, portrait",
    "about.label": "About",
    "about.title": "I bring business, IT and vendors together as one team.",
    "about.p1": "I have more than 12 years of experience in IT: technology operations, infrastructure transformation, service transition and enterprise programme delivery. Today, as an IT programme manager at Diebold Nixdorf, I lead cross-functional initiatives – data centre migrations, legacy technology retirement, divestitures and digital innovation.",
    "about.p2": "Before that, as a Service Transition Manager, I managed IT infrastructure build-up and service transition for international banking and retail clients, such as a large-scale payment terminal replacement programme in Europe. At T-Systems I planned capacity for cloud platforms. I am a certified PRINCE2 Practitioner and hold ITIL Foundation.",
    "about.v1t": "The real status, not green traffic lights",
    "about.v1d": "I report where the programme really stands, even when it is uncomfortable. Leadership can then decide based on facts.",
    "about.v2t": "Decisions at the right time",
    "about.v2d": "I raise risks and dependencies early, while they are still cheap to solve. Not a week before the migration weekend.",
    "about.v3t": "Operations ready to take over",
    "about.v3d": "A project does not end at go-live. I hand over with documentation, acceptance criteria and a support team that is ready.",

    "services.label": "Services",
    "services.title": "How I can help",
    "services.lead": "I focus on IT infrastructure and transformation. I work as a programme or project manager, per project or long-term, embedded in your team.",
    "s1.t": "Data centre migrations",
    "s1.d": "Moving workloads, applications and services to another data centre, a private cloud or a third-party provider. Discovery, architecture and infrastructure dependencies, migration waves, cutover and service continuity.",
    "s1.o": "Migration wave plan · dependency map · cutover and rollback plan",
    "s2.t": "Application rationalisation and legacy retirement",
    "s2.d": "Application inventory, ownership, business value, hosting and licensing. A decision on what to keep, merge, move or retire, and safe decommissioning of legacy systems including identities, servers and service accounts.",
    "s2.o": "Application inventory · decommissioning candidates · shutdown plan",
    "s3.t": "Hardware refresh and rollouts",
    "s3.d": "Replacing end-of-life equipment such as network switches and Wi‑Fi: site prioritisation, surveys, design, procurement, installation and testing without disrupting operations.",
    "s3.o": "WBS and site budgets · site-by-site schedule · risks and issues",
    "s4.t": "Divestitures and site exits",
    "s4.d": "Separating the IT of part of a business when it is sold or a site is closed: assets and devices, infrastructure and applications, licensing, user transition, decommissioning and Day 1 readiness.",
    "s4.o": "IT transition plan · Day 1 readiness · infrastructure decommissioning",
    "s5.t": "AI delivery projects",
    "s5.d": "Coordinating IT delivery of AI solutions: MVP scope, infrastructure, access, integrations, sprint planning, dependencies and rollout readiness.",
    "s5.o": "MVP scope · delivery plan · rollout readiness",
    "s6.t": "Service transition",
    "s6.d": "I hand over a new solution so that support can own it from day one: operational readiness, support documentation and acceptance criteria based on ITIL.",
    "s6.o": "Transition plan · acceptance checklists · support documentation",

    "approach.label": "Approach",
    "approach.title": "Four steps, one rhythm",
    "approach.lead": "Every programme is different, but the way to keep things under control is always the same.",
    "approach.aria": "Phases of working together",
    "a1.tab": "Understand",
    "a2.tab": "Plan",
    "a3.tab": "Deliver",
    "a4.tab": "Hand over",
    "a.out": "Outputs",
    "a1.d": "Goals, stakeholders, constraints and risks. First we map what exists and what depends on what, and agree what success means.",
    "a1.o": "<li>Project charter</li><li>Inventory and dependency map</li><li>Initial risk register</li>",
    "a2.d": "A realistic plan with clear milestones, responsibilities and budget. Dependencies between teams and vendors are visible from day one.",
    "a2.o": "<li>Roadmap and schedule</li><li>Responsibility matrix (RACI)</li><li>Budget and governance model</li>",
    "a3.d": "A steady management rhythm, transparent reporting and decisions at the right time. I solve problems while they are still small.",
    "a3.o": "<li>Regular status reports</li><li>Change and risk management</li><li>Steering committee materials</li>",
    "a4.d": "A smooth go-live, handover to operations and a review of benefits. Support knows what it is taking over, and the organisation knows what comes next.",
    "a4.o": "<li>Cutover and go-live plan</li><li>Handover to operations</li><li>Review and lessons learned</li>",

    "exp.label": "Experience",
    "exp.title": "Where I have worked",
    "exp.cta": "Full profile on LinkedIn",
    "e1.period": "Current role",
    "e1.co": "Diebold Nixdorf · Košice",
    "e1.d": "I lead programme plans, milestones and delivery governance. I coordinate infrastructure, architecture, security, application and operations teams, manage RAID, dependencies, decisions, change control and executive reporting, and drive migration readiness, cutover, service continuity and operational handover.",
    "e1.p": "<li><strong>Data centre migration to a third-party provider</strong><span class=\"tl-status\">ongoing</span><span class=\"tl-pd\">Moving the production workloads and services of an entire data centre to a third-party provider: discovery, architecture and infrastructure dependencies, migration governance, vendor coordination, continuity, security and operational handover. Several parallel streams across business divisions, internal IT and development environments.</span></li><li><strong>Legacy Active Directory domain decommission</strong><span class=\"tl-status\">ongoing</span><span class=\"tl-pd\">Retiring a legacy domain, including identity, server, network, storage, application and service-account dependencies, to reduce security and operational risk.</span></li><li><strong>AI solution for logistics management</strong><span class=\"tl-status\">ongoing</span><span class=\"tl-pd\">IT delivery coordination for an AI-enabled logistics visibility and decision-support solution: MVP scope, infrastructure, access, integrations, sprint planning and rollout readiness.</span></li><li><strong>IT transition in a divestiture</strong><span class=\"tl-status\">2026</span><span class=\"tl-pd\">IT transition governance for handing over the operation in one country to a partner: assets and devices, infrastructure and applications, licensing, user transition, decommissioning and Day 1 readiness, including data erasure, network shutdown and equipment removal.</span></li><li><strong>Customer services migration to private cloud</strong><span class=\"tl-status\">completed, 2026</span><span class=\"tl-pd\">Moving customer services from regional infrastructure to the company's private cloud. All customers migrated and legacy dependencies removed.</span></li><li><strong>Global network infrastructure refresh</strong><span class=\"tl-status\">2024–2025</span><span class=\"tl-pd\">Replacing end-of-life network switches and wireless infrastructure: site prioritisation, surveys, design, procurement, installation and testing. Scope, WBS, site budgets, and support for relocating manufacturing units while keeping production running.</span></li><li><strong>Application rationalisation across business functions</strong><span class=\"tl-status\">2024–2025</span><span class=\"tl-pd\">Assessing the application inventories of several business functions – ownership, business value, hosting and licensing – triage and identification of decommissioning candidates.</span></li>",
    "e2.d": "IT infrastructure build-up projects for banking and retail, and transition of IT services from design to operation: operational readiness, support documentation, acceptance criteria and compliance with security policies. I built a web application that automates rollout and transition management (Quickbase).",
    "e2.p": "<li><strong>Payment terminal replacement</strong> – a large-scale programme for an international customer in Europe.</li><li><strong>Managed service for ATMs</strong> – deployment of a service for monitoring and managing a major bank's ATM network in the UK.</li><li><strong>SaaS platform for a bank</strong> – deployment of a SaaS platform for an international bank, including IT infrastructure build-up.</li><li><strong>Rollout for a retail chain</strong> – development, operation and support of a Quickbase application during a rollout in France.</li>",
    "e3.d": "Capacity planning for cloud platforms based on utilisation and forecasts, hardware forecasts, vendor capacity strategy and CAPEX investments. Set up the capacity process for new cloud products, including thresholds and KPIs.",
    "e4.d": "Internal orders, technical concept approvals and document management.",
    "exp.certT": "Certifications",
    "exp.toolsT": "Tools",
    "exp.tools": "Microsoft Project, Planner (Basic and Premium), Microsoft Lists, SharePoint and Teams, Excel / Gantt / RAID, Power Automate, OneNote and Visio, Quickbase, Jira, Asana, Monday.com",
    "exp.courseT": "Courses",
    "exp.courses": "<li>Agile Practice Workshop, PSM</li><li>Change Management</li><li>Effective communication, negotiation and presentation</li><li>Advanced Excel, HP Service Manager 9</li><li>CCNA Foundation 1–4, IPv6, Quickbase University</li>",
    "exp.eduT": "Education",
    "exp.edu": "<li>MSc (Ing.) – Technical University of Košice <span>2014</span></li><li>BSc (Bc.) – Technical University of Košice <span>2012</span></li>",
    "exp.langT": "Languages",
    "exp.lang": "<li>Slovak <span>native</span></li><li>English <span>C1</span></li><li>German <span>A2</span></li>",

    "contact.label": "Contact",
    "contact.title": "Do you have a programme that needs steady leadership?",
    "contact.lead": "Tell me what it is about. I will get back to you and we can set up a short introductory call.",
    "contact.cta": "Send me an email",
    "contact.emailT": "Email",
    "contact.phoneT": "Phone",
    "contact.locT": "Based in",
    "contact.loc": "Košice · on site and remote",

    "footer.top": "Back to top",
    "footer.topAria": "pulicny – back to top",
  };

  const DE = {
    "meta.title": "pulicny · Peter Uličný – IT-Programmmanagement",
    "meta.desc": "Ing. Peter Uličný – IT Program Manager: Rechenzentrumsmigrationen, Ablösung von Legacy-Technologien, Divestitures, Hardware-Refresh, Applikationsrationalisierung und KI-Projekte. PRINCE2 Practitioner, ITIL.",
    "skip": "Zum Inhalt springen",
    "brand.aria": "pulicny – Startseite",
    "nav.aria": "Hauptnavigation",
    "nav.about": "Über mich",
    "nav.services": "Leistungen",
    "nav.approach": "Vorgehen",
    "nav.experience": "Erfahrung",
    "nav.contact": "Kontakt",
    "nav.menu": "Menü",
    "hero.role": "IT Program Manager",
    "hero.title": "Ich führe IT&#8209;Programme von der Strategie bis zum&nbsp;Go&#8209;live.",
    "hero.lead": "Ich leite bereichsübergreifende IT-Programme: Rechenzentrumsmigrationen, die Ablösung von Legacy-Technologien, Divestitures, Hardware-Refresh und digitale Innovation einschließlich KI. Infrastruktur-, Architektur-, Security-, Applikations- und Betriebsteams koordiniere ich als ein Ganzes, damit das Management jederzeit ein ehrliches Bild vom Stand hat.",
    "hero.cta1": "Lassen Sie uns sprechen",
    "cv.download": "CV herunterladen",
    "cv.downloadLong": "Lebenslauf herunterladen (PDF, Englisch)",
    "cv.file": "PDF herunterladen",
    "rm.title": "Rechenzentrumsmigration",
    "rm.siteA": "Alter Standort",
    "rm.siteB": "Neuer Standort",
    "rm.legend": "Meilenstein",
    "rm.l1": "Inventar und Abhängigkeiten",
    "rm.l2": "Aufbau Standort B",
    "rm.l3": "Migrationswellen A&nbsp;→&nbsp;B",
    "rm.l4": "Tests und Cutover",
    "rm.l5": "Rückbau Standort A",
    "rm.today": "Heute",
    "rm.hint": "Bewegen Sie den Cursor über die Roadmap",
    "mig.label": "Was ich leite",
    "mig.title": "Vom alten Rechenzentrum zur neuen&nbsp;Infrastruktur",
    "mig.hint": "Wischen Sie das Bild zur Seite, um alles zu sehen.",
    "mig.s1t": "Altes Rechenzentrum",
    "mig.s1d": "Applikationsinventar, Rationalisierung und schrittweiser Rückbau nicht mehr benötigter Infrastruktur.",
    "mig.s2t": "Migrationswellen",
    "mig.s2d": "Applikationen und Daten wandern in Wellen entlang ihrer Abhängigkeiten, jede mit Cutover- und Rollback-Plan.",
    "mig.s3t": "Neues RZ und Hardware-Refresh",
    "mig.s3d": "Neue Infrastruktur, erneuerte Hardware und ein Betrieb, der die Services übernehmen kann.",
    "mig.s4t": "KI-Workloads",
    "mig.s4d": "Infrastruktur und Umsetzung für Projekte, die KI in den Betrieb bringen.",
    "about.photoAlt": "Peter Uličný, Porträt",
    "about.label": "Über mich",
    "about.title": "Ich bringe Business, IT und Lieferanten zu einem Team zusammen.",
    "about.p1": "Ich habe mehr als 12 Jahre Erfahrung in der IT: Technologiebetrieb, Infrastrukturtransformation, Service Transition und die Umsetzung unternehmensweiter Programme. Heute leite ich als IT Program Manager bei Diebold Nixdorf bereichsübergreifende Initiativen – Rechenzentrumsmigrationen, die Ablösung von Legacy-Technologien, Divestitures und digitale Innovation.",
    "about.p2": "Zuvor habe ich als Service Transition Manager den Aufbau von IT-Infrastruktur und die Überführung von Services in den Betrieb für internationale Kunden aus Banking und Retail verantwortet, zum Beispiel einen umfangreichen Austausch von Zahlungsterminals in Europa. Bei T-Systems habe ich Kapazitäten für Cloud-Plattformen geplant. Ich bin zertifizierter PRINCE2 Practitioner und habe die ITIL Foundation.",
    "about.v1t": "Der echte Stand statt grüner Ampeln",
    "about.v1d": "Ich berichte, wo das Programm wirklich steht, auch wenn es unbequem ist. So kann das Management auf Basis von Fakten entscheiden.",
    "about.v2t": "Entscheidungen zur richtigen Zeit",
    "about.v2d": "Risiken und Abhängigkeiten spreche ich früh an, solange sie noch günstig zu lösen sind. Nicht eine Woche vor dem Migrationswochenende.",
    "about.v3t": "Ein Betrieb, der übernehmen kann",
    "about.v3d": "Ein Projekt endet nicht mit dem Go-live. Ich übergebe mit Dokumentation, Abnahmekriterien und einem vorbereiteten Support-Team.",
    "services.label": "Leistungen",
    "services.title": "Wobei ich Sie unterstütze",
    "services.lead": "Mein Schwerpunkt sind IT-Infrastruktur und Transformation. Ich arbeite als Programm- oder Projektmanager, projektbezogen oder langfristig, direkt in Ihrem Team.",
    "s1.t": "Rechenzentrumsmigrationen",
    "s1.d": "Verlagerung von Workloads, Applikationen und Services in ein anderes Rechenzentrum, eine Private Cloud oder zu einem externen Provider. Discovery, Architektur- und Infrastrukturabhängigkeiten, Migrationswellen, Cutover und Servicekontinuität.",
    "s1.o": "Plan der Migrationswellen · Abhängigkeitskarte · Cutover- und Rollback-Plan",
    "s2.t": "Applikationsrationalisierung und Ablösung von Legacy-Systemen",
    "s2.d": "Applikationsinventar, Ownership, Geschäftswert, Hosting und Lizenzen. Die Entscheidung, was bleibt, zusammengeführt, verlagert oder abgeschaltet wird, und die sichere Ablösung von Legacy-Systemen einschließlich Identitäten, Servern und Servicekonten.",
    "s2.o": "Applikationsinventar · Abschaltkandidaten · Abschaltplan",
    "s3.t": "Hardware-Refresh und Rollouts",
    "s3.d": "Austausch von Geräten am Ende ihres Lebenszyklus, etwa Netzwerk-Switches und WLAN: Priorisierung der Standorte, Begehungen, Design, Beschaffung, Installation und Tests ohne Unterbrechung des Betriebs.",
    "s3.o": "PSP und Standortbudgets · Zeitplan je Standort · Risiken und Issues",
    "s4.t": "Divestitures und Standortschließungen",
    "s4.d": "Herauslösen der IT eines Unternehmensteils bei Verkauf oder Schließung eines Standorts: Assets und Geräte, Infrastruktur und Applikationen, Lizenzen, Überführung der Anwender, Rückbau und Day-1-Readiness.",
    "s4.o": "IT-Übergangsplan · Day-1-Readiness · Rückbau der Infrastruktur",
    "s5.t": "Umsetzung von KI-Projekten",
    "s5.d": "Koordination der IT-Umsetzung von KI-Lösungen: MVP-Scope, Infrastruktur, Zugänge, Integrationen, Sprintplanung, Abhängigkeiten und Rollout-Readiness.",
    "s5.o": "MVP-Scope · Umsetzungsplan · Rollout-Readiness",
    "s6.t": "Service Transition",
    "s6.d": "Ich übergebe eine neue Lösung so, dass der Support sie ab dem ersten Tag übernehmen kann: Betriebsbereitschaft, Support-Dokumentation und Abnahmekriterien nach ITIL.",
    "s6.o": "Transition-Plan · Abnahme-Checklisten · Support-Dokumentation",
    "approach.label": "Vorgehen",
    "approach.title": "Vier Schritte, ein Rhythmus",
    "approach.lead": "Jedes Programm ist anders, aber der Weg, die Dinge unter Kontrolle zu halten, ist immer derselbe.",
    "approach.aria": "Phasen der Zusammenarbeit",
    "a1.tab": "Verstehen",
    "a2.tab": "Planen",
    "a3.tab": "Umsetzen",
    "a4.tab": "Übergeben",
    "a.out": "Ergebnisse",
    "a1.d": "Ziele, Stakeholder, Rahmenbedingungen und Risiken. Zuerst erfassen wir, was existiert und was wovon abhängt, und klären, was Erfolg bedeutet.",
    "a1.o": "<li>Projektauftrag</li><li>Inventar und Abhängigkeitskarte</li><li>Erstes Risikoregister</li>",
    "a2.d": "Ein realistischer Plan mit klaren Meilensteinen, Verantwortlichkeiten und Budget. Abhängigkeiten zwischen Teams und Lieferanten sind vom ersten Tag an sichtbar.",
    "a2.o": "<li>Roadmap und Zeitplan</li><li>Verantwortlichkeitsmatrix (RACI)</li><li>Budget und Governance-Modell</li>",
    "a3.d": "Ein stabiler Steuerungsrhythmus, transparentes Reporting und Entscheidungen zur richtigen Zeit. Probleme löse ich, solange sie noch klein sind.",
    "a3.o": "<li>Regelmäßige Statusberichte</li><li>Change- und Risikomanagement</li><li>Unterlagen für den Lenkungsausschuss</li>",
    "a4.d": "Ein reibungsloser Go-live, die Übergabe an den Betrieb und eine Bewertung des Nutzens. Der Support weiß, was er übernimmt, und die Organisation weiß, wie es weitergeht.",
    "a4.o": "<li>Cutover- und Go-live-Plan</li><li>Übergabe an den Betrieb</li><li>Review und Lessons Learned</li>",
    "exp.label": "Erfahrung",
    "exp.title": "Wo ich gearbeitet habe",
    "exp.cta": "Vollständiges Profil auf LinkedIn",
    "e1.period": "Aktuelle Position",
    "e1.co": "Diebold Nixdorf · Košice",
    "e1.d": "Ich verantworte Programmpläne, Meilensteine und Delivery-Governance. Ich koordiniere Infrastruktur-, Architektur-, Security-, Applikations- und Betriebsteams, steuere RAID, Abhängigkeiten, Entscheidungen, Change Control und Management-Reporting und treibe Migrationsbereitschaft, Cutover, Servicekontinuität und die Übergabe an den Betrieb voran.",
    "e1.p": "<li><strong>Rechenzentrumsmigration zu einem externen Provider</strong><span class=\"tl-status\">läuft</span><span class=\"tl-pd\">Verlagerung der produktiven Workloads und Services eines gesamten Rechenzentrums zu einem externen Provider: Discovery, Architektur- und Infrastrukturabhängigkeiten, Migrations-Governance, Lieferantensteuerung, Kontinuität, Security und Übergabe an den Betrieb. Mehrere parallele Streams über Geschäftsbereiche, interne IT und Entwicklungsumgebungen.</span></li><li><strong>Ablösung einer Legacy-Active-Directory-Domäne</strong><span class=\"tl-status\">läuft</span><span class=\"tl-pd\">Ablösung einer Legacy-Domäne einschließlich der Abhängigkeiten von Identitäten, Servern, Netzwerk, Storage, Applikationen und Servicekonten, um Sicherheits- und Betriebsrisiken zu senken.</span></li><li><strong>KI-Lösung für die Logistiksteuerung</strong><span class=\"tl-status\">läuft</span><span class=\"tl-pd\">Koordination der IT-Umsetzung einer KI-gestützten Lösung für Transparenz und Entscheidungsunterstützung in der Logistik: MVP-Scope, Infrastruktur, Zugänge, Integrationen, Sprintplanung und Rollout-Readiness.</span></li><li><strong>IT-Übergang bei einem Divestiture</strong><span class=\"tl-status\">2026</span><span class=\"tl-pd\">Governance des IT-Übergangs bei der Übergabe des Betriebs in einem Land an einen Partner: Assets und Geräte, Infrastruktur und Applikationen, Lizenzen, Überführung der Anwender, Rückbau und Day-1-Readiness, einschließlich Datenlöschung, Netzabschaltung und Abtransport der Geräte.</span></li><li><strong>Migration von Kundenservices in die Private Cloud</strong><span class=\"tl-status\">abgeschlossen, 2026</span><span class=\"tl-pd\">Verlagerung von Kundenservices aus regionaler Infrastruktur in die Private Cloud des Unternehmens. Alle Kunden migriert und Altabhängigkeiten entfernt.</span></li><li><strong>Globale Erneuerung der Netzwerkinfrastruktur</strong><span class=\"tl-status\">2024–2025</span><span class=\"tl-pd\">Austausch von Netzwerk-Switches und WLAN-Infrastruktur am Ende des Lebenszyklus: Priorisierung der Standorte, Begehungen, Design, Beschaffung, Installation und Tests. Scope, PSP, Standortbudgets sowie Unterstützung bei der Verlagerung von Fertigungsbereichen ohne Produktionsunterbrechung.</span></li><li><strong>Applikationsrationalisierung über Geschäftsbereiche hinweg</strong><span class=\"tl-status\">2024–2025</span><span class=\"tl-pd\">Bewertung der Applikationsinventare mehrerer Geschäftsbereiche – Ownership, Geschäftswert, Hosting und Lizenzen – Triage und Identifikation von Abschaltkandidaten.</span></li>",
    "e2.d": "Projekte zum Aufbau von IT-Infrastruktur für Banking und Retail sowie die Überführung von IT-Services vom Design in den Betrieb: Betriebsbereitschaft, Support-Dokumentation, Abnahmekriterien und Einhaltung von Sicherheitsrichtlinien. Ich habe eine Webanwendung entwickelt, die Rollout- und Transition-Management automatisiert (Quickbase).",
    "e2.p": "<li><strong>Austausch von Zahlungsterminals</strong> – ein umfangreiches Programm für einen internationalen Kunden in Europa.</li><li><strong>Managed Service für Geldautomaten</strong> – Einführung eines Service zur Überwachung und Verwaltung des Geldautomatennetzes einer großen Bank in Großbritannien.</li><li><strong>SaaS-Plattform für eine Bank</strong> – Einführung einer SaaS-Plattform für eine internationale Bank einschließlich Aufbau der IT-Infrastruktur.</li><li><strong>Rollout für eine Handelskette</strong> – Entwicklung, Betrieb und Support einer Quickbase-Anwendung während eines Rollouts in Frankreich.</li>",
    "e3.d": "Kapazitätsplanung für Cloud-Plattformen auf Basis von Auslastung und Prognosen, Hardwareprognosen, Kapazitätsstrategie mit Lieferanten und CAPEX-Investitionen. Aufbau des Kapazitätsprozesses für neue Cloud-Produkte einschließlich Schwellenwerten und KPIs.",
    "e4.d": "Interne Bestellungen, Freigabe technischer Konzepte und Dokumentenmanagement.",
    "exp.certT": "Zertifizierungen",
    "exp.toolsT": "Tools",
    "exp.tools": "Microsoft Project, Planner (Basic und Premium), Microsoft Lists, SharePoint und Teams, Excel / Gantt / RAID, Power Automate, OneNote und Visio, Quickbase, Jira, Asana, Monday.com",
    "exp.courseT": "Weiterbildung",
    "exp.courses": "<li>Agile Practice Workshop, PSM</li><li>Change Management</li><li>Effektive Kommunikation, Verhandlung und Präsentation</li><li>Advanced Excel, HP Service Manager 9</li><li>CCNA Foundation 1–4, IPv6, Quickbase University</li>",
    "exp.eduT": "Ausbildung",
    "exp.edu": "<li>Ing. (Master) – Technische Universität Košice <span>2014</span></li><li>Bc. (Bachelor) – Technische Universität Košice <span>2012</span></li>",
    "exp.langT": "Sprachen",
    "exp.lang": "<li>Slowakisch <span>Muttersprache</span></li><li>Englisch <span>C1</span></li><li>Deutsch <span>A2</span></li>",
    "contact.label": "Kontakt",
    "contact.title": "Haben Sie ein Programm, das eine sichere Führung braucht?",
    "contact.lead": "Schreiben Sie mir, worum es geht. Ich melde mich, und wir vereinbaren ein kurzes Kennenlerngespräch.",
    "contact.cta": "Schreiben Sie mir eine E-Mail",
    "contact.emailT": "E-Mail",
    "contact.phoneT": "Telefon",
    "contact.locT": "Standort",
    "contact.loc": "Košice · vor Ort und remote",
    "footer.top": "Nach oben",
    "footer.topAria": "pulicny – nach oben",
  };

  const nodes = Array.from(document.querySelectorAll("[data-i18n]"));
  const ariaNodes = Array.from(document.querySelectorAll("[data-i18n-aria]"));
  const altNodes = Array.from(document.querySelectorAll("[data-i18n-alt]"));
  const metaDesc = document.querySelector('meta[name="description"]');

  // Capture the Slovak originals from the markup so there is one source of truth.
  const SK = {
    "meta.title": document.title,
    "meta.desc": metaDesc ? metaDesc.content : "",
  };
  nodes.forEach((el) => {
    const k = el.dataset.i18n;
    if (!(k in SK)) SK[k] = el.innerHTML;
  });
  ariaNodes.forEach((el) => {
    const k = el.dataset.i18nAria;
    if (!(k in SK)) SK[k] = el.getAttribute("aria-label");
  });
  altNodes.forEach((el) => {
    const k = el.dataset.i18nAlt;
    if (!(k in SK)) SK[k] = el.getAttribute("alt");
  });

  const DICT = { sk: SK, en: EN, de: DE };
  const langButtons = Array.from(document.querySelectorAll("[data-lang]"));

  function setLang(lang, persist) {
    const dict = DICT[lang] || SK;
    const t = (k) => (k in dict ? dict[k] : SK[k]);
    root.lang = lang;
    document.title = t("meta.title");
    if (metaDesc) metaDesc.content = t("meta.desc");
    nodes.forEach((el) => { el.innerHTML = t(el.dataset.i18n); });
    ariaNodes.forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
    altNodes.forEach((el) => { el.setAttribute("alt", t(el.dataset.i18nAlt)); });
    langButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    if (persist) {
      try { localStorage.setItem("nv-lang", lang); } catch (e) { /* storage blocked */ }
    }
  }

  langButtons.forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang, true)));

  // Initial language: ?lang= in URL, then saved choice, else Slovak.
  let initial = new URLSearchParams(location.search).get("lang");
  if (!initial) { try { initial = localStorage.getItem("nv-lang"); } catch (e) { initial = null; } }
  if (initial === "en" || initial === "de") setLang(initial, false);

  /* ------------------------------------------------------------------------
     2. Header: scrolled state, mobile menu, active section
     ------------------------------------------------------------------------ */
  const header = document.querySelector("[data-header]");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const menuBtn = document.querySelector("[data-menu-btn]");
  const navList = document.querySelector("[data-nav-list]");

  function setMenu(open) {
    menuBtn.setAttribute("aria-expanded", String(open));
    navList.classList.toggle("is-open", open);
  }
  menuBtn.addEventListener("click", () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
  navList.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      menuBtn.focus();
    }
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".site-header")) setMenu(false);
  });

  const navLinks = Array.from(navList.querySelectorAll('a[href^="#"]'));
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((a) => {
          const on = a.getAttribute("href") === "#" + entry.target.id;
          if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    navLinks.forEach((a) => {
      const target = document.querySelector(a.getAttribute("href"));
      if (target) spy.observe(target);
    });
  }

  /* ------------------------------------------------------------------------
     3. Scroll reveal (plays once)
     ------------------------------------------------------------------------ */
  const reveals = Array.from(document.querySelectorAll(".reveal"));
  reveals.forEach((el) => {
    const d = Math.min(Number(el.dataset.delay || 0), 4);
    el.style.setProperty("--d", d);
  });
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------------
     4. Interactive roadmap: the "today" line follows the pointer
     ------------------------------------------------------------------------ */
  const roadmap = document.querySelector("[data-roadmap]");
  if (roadmap) {
    const area = roadmap.querySelector("[data-rm-cursor]");
    const line = roadmap.querySelector("[data-rm-line]");
    const tracks = Array.from(roadmap.querySelectorAll(".rm-track"));
    const progress = roadmap.querySelector("[data-rm-progress]");
    const dot = roadmap.querySelector("[data-rm-dot]");
    const DEFAULT_PCT = 58;

    function moveTo(pct) {
      const w = area.getBoundingClientRect().width;
      line.style.setProperty("--x", (w * pct) / 100 + "px");
      if (progress && dot) {
        const pw = dot.parentElement.getBoundingClientRect().width;
        progress.style.setProperty("--p", pct / 100);
        dot.style.setProperty("--x", (pw * pct) / 100 + "px");
      }
      tracks.forEach((tr) => {
        const on = pct >= Number(tr.dataset.start) && pct <= Number(tr.dataset.end);
        tr.classList.toggle("is-on", on);
        const label = tr.previousElementSibling;
        if (label) label.classList.toggle("is-on", on);
      });
    }

    let raf = 0;
    roadmap.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch") return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = area.getBoundingClientRect();
        const pct = Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100));
        moveTo(pct);
      });
    });
    roadmap.addEventListener("pointerleave", () => moveTo(DEFAULT_PCT));
    window.addEventListener("resize", () => moveTo(DEFAULT_PCT));

    moveTo(DEFAULT_PCT);
    // Draw the bars in shortly after load.
    requestAnimationFrame(() => setTimeout(() => roadmap.classList.add("is-drawn"), 120));
  }

  /* ------------------------------------------------------------------------
     5. Tabs (WAI-ARIA tabs pattern with arrow-key support)
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-tabs]").forEach((wrap) => {
    const tabs = Array.from(wrap.querySelectorAll('[role="tab"]'));
    const panels = tabs.map((t) => document.getElementById(t.getAttribute("aria-controls")));

    function select(i, focus) {
      tabs.forEach((t, j) => {
        const on = i === j;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        panels[j].hidden = !on;
        if (on && !reduceMotion.matches) {
          panels[j].classList.remove("is-entering");
          void panels[j].offsetWidth; // restart animation
          panels[j].classList.add("is-entering");
        }
      });
      if (focus) tabs[i].focus();
    }

    tabs.forEach((t, i) => {
      t.addEventListener("click", () => select(i, false));
      t.addEventListener("keydown", (e) => {
        let n = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") n = (i + 1) % tabs.length;
        if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = (i - 1 + tabs.length) % tabs.length;
        if (e.key === "Home") n = 0;
        if (e.key === "End") n = tabs.length - 1;
        if (n !== null) { e.preventDefault(); select(n, true); }
      });
    });
  });

  /* ------------------------------------------------------------------------
     6. Background scenes (decorative SVG): racks, migration story, network
     ------------------------------------------------------------------------ */
  // Small seeded random so the drawing is the same on every load.
  function seeded(seed) {
    let s = seed;
    return () => (s = (s * 16807) % 2147483647) / 2147483647;
  }
  const f1 = (n) => n.toFixed(1);

  function rack(x, y, w, h, opts) {
    const { cls = "", units = 10, leds = 4, rand, ledCls = "led" } = opts;
    const step = h / (units + 1);
    let out = `<g class="rk ${cls}"><rect class="rk-body" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/>`;
    for (let u = 1; u <= units; u++) {
      const ly = f1(y + u * step);
      out += `<line class="rk-unit" x1="${x + 6}" x2="${x + w - 6}" y1="${ly}" y2="${ly}"/>`;
    }
    for (let k = 0; k < leds; k++) {
      const u = 1 + Math.floor(rand() * units);
      out += `<circle class="${ledCls}" cx="${x + w - 10}" cy="${f1(y + u * step - step / 2)}" r="2.2" style="animation-delay:-${f1(rand() * 4)}s;animation-duration:${f1(1.8 + rand() * 2.4)}s"/>`;
    }
    return out + "</g>";
  }

  function packet(x, y, w, h, dist, delay, dur, frac) {
    return `<rect class="pkt" x="${x}" y="${y}" width="${w}" height="${h}" rx="2.5" style="--dist:${dist}px;--f:${frac};animation-delay:-${f1(delay)}s;animation-duration:${f1(dur)}s"/>`;
  }

  // Migration story: legacy DC -> migration waves -> new DC + refresh -> AI.
  function drawMigration(svg) {
    const rand = seeded(11);
    let s = `<line class="ground" x1="16" x2="1184" y1="250" y2="250"/>`;
    // Legacy racks; the first two are being decommissioned.
    [30, 92, 154, 216].forEach((x, i) => {
      const r = rack(x, 60, 54, 190, { cls: "rk-old", units: 9, leds: 3, rand, ledCls: "led led-old" });
      s += i < 2 ? `<g class="decom" style="animation-delay:${i * 1.4}s">${r}</g>` : r;
    });
    // Migration lanes with packets.
    [98, 134, 170, 206].forEach((y, li) => {
      s += `<line class="lane" x1="290" x2="706" y1="${y}" y2="${y}"/>`;
      for (let p = 0; p < 2; p++) s += packet(284, y - 5, 18, 10, 416, li * 0.8 + p * 1.9, 3.8, f1(0.2 + p * 0.45 + li * 0.05));
    });
    // Cutover marker.
    s += `<line class="cutover" x1="498" x2="498" y1="78" y2="230"/><rect class="ms-svg" x="491" y="60" width="14" height="14" transform="rotate(45 498 67)"/>`;
    // New racks with a hardware-refresh symbol and a cloud.
    [716, 780, 844].forEach((x) => { s += rack(x, 60, 54, 190, { cls: "rk-new", units: 9, leds: 4, rand }); });
    s += `<g class="spin"><path d="M823 34a16 16 0 0 1-27.3 11.3"/><path d="M791 34a16 16 0 0 1 27.3-11.3"/><path d="M819 15.5v7h-7"/><path d="M795 52.5v-7h7"/></g>`;
    s += `<path class="cloud" d="M856 50h48a12 12 0 0 0 1-24 18 18 0 0 0-34-5 13 13 0 0 0-15 29z"/>`;
    // Link to the AI chip.
    s += `<line class="lane" x1="904" x2="1010" y1="150" y2="150"/>`;
    for (let p = 0; p < 2; p++) s += packet(900, 145, 14, 10, 106, p * 1.4, 2.8, f1(0.3 + p * 0.4));
    // AI chip with a small neural network.
    const cx = 1027, cy = 100, cw = 100;
    s += `<rect class="chip" x="${cx}" y="${cy}" width="${cw}" height="${cw}" rx="12"/>`;
    for (let k = 0; k < 5; k++) {
      const o = 18 + k * 16;
      s += `<line class="pin" x1="${cx + o}" x2="${cx + o}" y1="${cy - 12}" y2="${cy - 2}"/>`;
      s += `<line class="pin" x1="${cx + o}" x2="${cx + o}" y1="${cy + cw + 2}" y2="${cy + cw + 12}"/>`;
      s += `<line class="pin" x1="${cx + cw + 2}" x2="${cx + cw + 12}" y1="${cy + o}" y2="${cy + o}"/>`;
    }
    const layers = [[1049, [124, 150, 176]], [1077, [137, 163]], [1105, [150]]];
    for (let l = 0; l < layers.length - 1; l++) {
      const [x1, ys1] = layers[l], [x2, ys2] = layers[l + 1];
      ys1.forEach((a) => ys2.forEach((b) => { s += `<line class="edge" x1="${x1}" y1="${a}" x2="${x2}" y2="${b}"/>`; }));
    }
    let ni = 0;
    layers.forEach(([x, ys]) => ys.forEach((y) => {
      s += `<circle class="node" cx="${x}" cy="${y}" r="5" style="animation-delay:-${f1(ni++ * 0.35)}s"/>`;
    }));
    svg.innerHTML = s;
  }

  // Network topology on the dark band.
  function drawNetwork(svg) {
    const xs = [30, 150, 270, 390], ys = [30, 120, 210];
    const on = new Set(["1-0", "3-1", "0-2", "2-2"]);
    let s = "";
    ys.forEach((y) => { s += `<line class="net-line" x1="${xs[0]}" x2="${xs[3]}" y1="${y}" y2="${y}"/>`; });
    [0, 2, 3].forEach((c) => { s += `<line class="net-line" x1="${xs[c]}" x2="${xs[c]}" y1="${ys[0]}" y2="${ys[2]}"/>`; });
    // Pulses travelling along the links.
    [[0, 0, 0], [1, 1, 1.1], [2, 2, 2.2]].forEach(([row, col, d]) => {
      s += `<circle class="net-pulse" cx="${xs[col]}" cy="${ys[row]}" r="3.5" style="--dist:120px;--f:0.5;animation-delay:-${d}s"/>`;
    });
    [[2, 0, 0.6], [0, 0, 1.8]].forEach(([col, row, d]) => {
      s += `<circle class="net-pulse-y" cx="${xs[col]}" cy="${ys[row]}" r="3.5" style="--dist:90px;--f:0.5;animation-delay:-${d}s"/>`;
    });
    xs.forEach((x, c) => ys.forEach((y, r) => {
      const key = `${c}-${r}`;
      s += `<rect class="net-node" x="${x - 9}" y="${y - 9}" width="18" height="18" rx="4"/>`;
      if (on.has(key)) s += `<rect class="net-on" x="${x - 5}" y="${y - 5}" width="10" height="10" rx="2" style="animation-delay:-${f1((c + r) * 0.5)}s"/>`;
    }));
    svg.innerHTML = s;
  }

  const scenes = Array.from(document.querySelectorAll("[data-scene]"));
  const draw = {
    migration: drawMigration,
    network: drawNetwork,
  };
  scenes.forEach((svg) => {
    const fn = draw[svg.dataset.scene];
    if (fn) fn(svg);
  });

  // Run animations only while a scene is visible.
  if ("IntersectionObserver" in window) {
    const sceneObserver = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.target.classList.toggle("is-live", e.isIntersecting));
    });
    scenes.forEach((svg) => sceneObserver.observe(svg));
  } else {
    scenes.forEach((svg) => svg.classList.add("is-live"));
  }

  /* ------------------------------------------------------------------------
     7. Footer year
     ------------------------------------------------------------------------ */
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
})();
