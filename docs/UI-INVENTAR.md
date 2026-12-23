# CRM v2 Pro — inventar og kortlægning (Trin A + B)

Grundlag: `docs/UI-OPSKRIFT-glassy.md`. **Novotek = Plesner Tech** overalt.
Koden er gennemgået side for side (`app/**/page.tsx`, deres komponenter og server-handlinger).
Intet i dette dokument ændrer funktioner — det beskriver, hvad der findes, og hvor det skal stå i det nye udseende.

---

## A. Inventar

### A1. Rammen (vises på alle sider efter login)

| Element | Hvad det gør |
|---|---|
| Sidebjælke: firmalogo + "CRM v2 Pro" + undertekst (Whitelabel) | Link til Dashboard; pil åbner firmamenu |
| Sidebjælke: 4 grupper | **Min dag**: Dashboard, Kalender, Aktiviteter (tæller) · **Kunder**: Kunder (hot-badge → `/kunder?hot=1`), Kontakter · **Salg**: Leads, Opportunities, Tilbud & ordrer, Kommende udløb · **Drift**: Intern salg (tæller), Licenser & tilkøb (`/produkter`, `/tilkoeb`) |
| Sidebjælke bund | Hjælp (dialog), Indstillinger (kun superadmin/opsætning), Log ud · initialer |
| Toolbar-pille | Tilbage, Frem, Genindlæs, Kopiér link, Notifikationer (klokke + tal, popover), Ny opportunity (+), Alle sider (popover) |
| Søgefelt (pille) | Global søgning i kunder, kontakter, ordrer (`/api/soeg`) · **Ctrl K** |
| Højre kolonne | **Årsmål** (gauge pr. produktfamilie, Årsværdi-vælger, "Sæt/Justér årsmål i Kataloget") · **Signaturer** (tilbud der venter, "Påmind/Forny", Vis alle) |
| Hjørneknapper i midterpanelet | Fokus (fuld bredde) · Minimér |
| Sidetitel + hovedhandling | Titel øverst; "+ Opret …"-knap til højre (pop-op) |
| Klikbare linjer | Hele linjen åbner det, den står for; Ctrl/⌘-klik = ny fane |
| Inaktiv-dialog | Admin får forslag om at sætte kunder uden produkter inaktive (Spørg senere / Sæt inaktiv) |
| Mobil | Egen topbar + mobilmenu (`MobilNav`) under 1024 px |

### A2. Sider og ruter

| Rute | Vagt | Indhold og handlinger |
|---|---|---|
| `/login` | åben | Initialer, PIN, Log ind · fejl: forkert / spærret / mangler · ingen glemt-adgangskode, husk-mig, oprettelse eller SSO |
| `/opsaetning` | åben ved 0 brugere + kode | Første superadministrator (initialer, navn, PIN) |
| `/dashboard` | bruger | KPI-kort, diagrammer (søjler), Hot-kunder, Leveringer med datofilter (fra/til/presets), Fornyelser, Pipeline, kundetabel (Kunde · Produkter · Licenser · Udnyt. · Årsværdi · Ansatte · Omsætning) |
| `/kalender` | bruger | Kalender over aktiviteter/leverancer |
| `/aktiviteter` | bruger | Åbne + afsluttede aktiviteter · afkryds (bekræftelse) · genåbn · slet (bekræftelse) · **+ Ny aktivitet** (pop-op: type, emne, kunde, dato, beskrivelse) |
| `/kunder` | bruger | Aktive/Inaktive, hot-filter, søgning, sortering · tabel (Kunde · Tilstand · Land · Branche · Aktive produkter · Udnyt. · Årsværdi · Ansatte · Omsætning · Prioritet) · Ny kunde |
| `/kunder/ny` | skriv | Kundeformular (egen side) · retur-flow til leads/kontakter |
| `/kunder/[id]` | bruger | Header (Marker Hot, Ny afdeling, Rediger, Sæt inaktiv, Slet) · faner: Overblik, Kontakter, Salg (statustavle: Opret tilbud, Sendt til kunden, Videre/Vundet, Lav ordre), Produkter (SUB-nøgler, licensdata, tilkøb/reduktion, licensbevis), Dokumenter, Filer (kategorier), Notater, Logbog |
| `/kunder/[id]/rediger` · `/slet` · `/licensbevis` | skriv · admin · bruger | Rediger kunde · slet permanent (bekræftelse) · hent licensbevis-PDF |
| `/kontakter` | bruger | Kontaktsøgning · **+ Ny kontakt** (pop-op) |
| `/leads` | bruger | Tabel (Kunde · Lead · Pakke · Licenser · Årsværdi · Alder · Handling: Kvalificér) · **+ Nyt lead** (pop-op, "+ Ny kunde…") |
| `/opportunities` | bruger | KPI · stadie-filtre · tabel (Kunde · Opportunity · Stadie-vælger · Sandsynl. · Forv. luk · Licenser · Årsværdi · Af · Slet) · **+ Opret opportunity** (pop-op) |
| `/ordrer` | bruger | KPI · Alle/Ordrer/Tilbud · søgning · tabel (Nummer · Type · Dato · Kunde · Reference · Linjer · Beløb · Status · Af · PDF) · + Tilbud · + Ordrebekræftelse |
| `/ordrer/ny` | skriv | Tilbud/ordre med linjer, priser, afsender, salgsmulighed (egen side) |
| `/ordrer/[id]` | bruger | Linjer, PDF, Salesforce-link, tilbudsstatus (Ikke sendt/Sendt, Godkend, Nej, Genåbn), Lav ordrebekræftelse, Overfør til kundens aftaler, Send til intern salg, intern-data, licensbevis, slet |
| `/fornyelser` · `/fornyelser/[id]` | bruger | Kommende udløb · sag: mail, accept 1/2/3 år, afvis, genåbn, send til intern |
| `/intern` | bruger | Status-KPI, filtre, søgning · tabel (Ordre · Kunde · Status · Ansvarlig · Lev. ordrenr. · Beløb · Næste trin) |
| `/produkter` · `/tilkoeb` | bruger | Licenser (Rediger i katalog) · Tilkøb (Licens · + · − · Værdi) |
| `/notater` | bruger | Kundenotater-tavle (flyt, færdig, ryd) |
| `/pipeline` | — | Omdirigering |
| `/indstillinger` | superadmin/opsætning | Generelt: pipeline-indstilling, backup (JSON), demomiljø (kræver PIN) |
| `/indstillinger/brugere` | superadmin | Roller (sammenklappet), brugerliste, **+ Tilføj bruger** (pop-op), rediger, ny PIN, log ud alle steder, ophæv spærring, slet, sikkerhedslog |
| `/indstillinger/whitelabel` | superadmin | Logo, undertekst, bogstaver, datagrundlag-note |
| `/indstillinger/udseende` | superadmin | Bue, bevægelse, sidebjælke (pr. enhed) |
| `/indstillinger/katalog` | opsætning | Produktfamilier (årsmål), licenser, priser/prisændringer, varenumre |
| `/indstillinger/salg` | opsætning | Logbogs-hurtigtekster, fornyelsesmail |
| `/indstillinger/dokumenter` | opsætning | Opdater dokumenter, salgs- og leveringsbetingelser (superadmin), afsenderprofiler, dokumenttekster |
| `/indstillinger/eksport` | superadmin | Hent eksport (med/uden filer) |
| `/indstillinger/produkter` | opsætning | Aktivér/deaktivér, slet produkt endeligt |
| `/ingen-adgang` | — | Besked ved manglende rettighed |

### A3. Roller og betinget synlighed
Superadministrator · Administrator · Sælger · Intern salg · Læser. Salg-menuer skjules uden salgsadgang; Indstillinger kun for superadmin/opsætning; slet/inaktiv kun admin+; afkrydsning også for Læser/Intern salg; intern-notifikation kun rollen Intern salg.

### A4. Genveje, fokus og tilstande
Ctrl K (søgning) · Esc lukker pop-op/dialog · Enter åbner fokuseret linje · fokus flyttes ind i pop-op og tilbage · tomme tilstande på alle lister · fejl-/succesbannere (`?besked=` / `?fejl=`) · bekræftelser før slet, afkryds, log ud alle, demo.

### A5. Integrationer og udtræk
PDF: tilbud, ordrebekræftelse (+ salgsbetingelser), licensbevis · backup JSON · eksport JSON · filboks (upload/download) · Salesforce-links · fornyelsesmail (mailto/tekst) · sikkerhedslog.

---

## B. Kortlægning gammel → ny

| Eksisterende element | Nuværende placering | Ny placering i det nye UI | Handling bevaret? |
|---|---|---|---|
| Baggrund (stue-foto) | Hele skærmen | Ren sort `#000000` + to svage violette lyspletter | Ja (kun visuelt) |
| Midterpanel + sidebjælke | Tre svævende paneler | Ét svævende mørkt glasvindue (~1320 px+, tilpasser sig), sidebjælke indeni til venstre | Ja |
| Firmalogo + navn | Sidebjælke top | Sidebjælke top: Plesner Tech-logo (hvid version) + "CRM v2 Pro" | Ja |
| Menu: 4 grupper, 11 punkter, tællere, hot-badge | Sidebjælke | Bred sidebjælke med ikon **+ tekst** (for mange punkter til ren ikonkolonne), samme rækkefølge og navne; aktiv = lys glasflade + tynd brandfarvet markør | Ja |
| Licenser/Tilkøb-undermenu | Faner på siden | Uændret som faner (undermenu) | Ja |
| Hjælp, Indstillinger, Log ud | Sidebjælke bund | Sidebjælke bund (Log ud nederst) | Ja |
| Søgefelt + Ctrl K | Pille over vinduet | Topbar i vinduet, venstre: pill-søgning | Ja |
| Tilbage/Frem/Genindlæs/Kopiér link | Toolbar-pille | Topbar højre: cirkulære glas-ikonknapper | Ja |
| Notifikationer | Toolbar-pille | Topbar højre: klokke-ikonknap + mørk popover | Ja |
| Ny opportunity (+) / Alle sider | Toolbar-pille | Topbar højre: ikonknapper | Ja |
| Fokus / Minimér | Hjørne af midterpanel | Topbar højre (ikonknapper) | Ja |
| **Årsmål + Signaturer** | Højre kolonne | **Åbent punkt 2** | Ja |
| Sidetitel + "+ Opret …" | Øverst i panel | Sidehoved: stor titel venstre, handling højre | Ja |
| KPI-kort | Over lister | Stat-kort (mørkt glas, ét fremhævet violet) | Ja |
| Diagrammer | Dashboard | Grafkort: violette søjler, stiplede gitterlinjer | Ja |
| Tabeller (alle kolonner, filtre, søgning, klikbare linjer) | Kort | Tabelkort: uppercase-overskrifter, tynde skillelinjer, tonede badges; sekundære kolonner skjules kun i smalle paneler | Ja |
| Segmenterede filtre (Alle/Ordrer/Tilbud, stadier) | Over tabeller | Mørk pille, aktivt valg hvidt med mørk tekst | Ja |
| Pop-op'er (Opret …), bekræftelser, Hjælp, Inaktiv-dialog | Glas-dialoger | Mørke glas-modaler, Esc/klik udenfor lukker | Ja |
| Formularer | Kort/sider | Labels over felter, mørke glasfelter 40–44 px, violet fokus, eksisterende fejltekster | Ja |
| Status-/tilbud-/ordrefarver | Badges, rækkefarver | Samme betydning, tonet til mørkt glas | Ja |
| Klikbare linjer | Alle lister | Uændret | Ja |
| Login (initialer + PIN) | `/login` | Glassy Login V3-kort: afskårne hjørner + flige, logo øverst til venstre, labels + ikoner i felter, violet gradientknap, ingen flip (ingen oprettelse af konto) | Ja |
| Opsætning (første superadmin) | `/opsaetning` | Samme kort-stil som login | Ja |
| Mobil (<1024 px) | Mobil topbar + menu | Samme mobile navigation i sort/glas | Ja |
| Udseende: Bue / Bevægelse / Sidebjælke | Indstillinger → Udseende | **Åbent punkt 3** | Ja |
| Whitelabel (logo, undertekst, bogstaver) | Indstillinger | Uændret | Ja |

### Åbne punkter (jeg gætter ikke — du bestemmer)

1. **Brandfarve.** Opskriften bruger Novotek-rød til logo, aktiv-markør og fare. For Plesner Tech: logoets **blå** (#3B7BFF) som brandmarkør — eller **rød**? Violet forbliver interaktions-/datafarve i begge tilfælde. Bemærk: blå brandfarve + violet accent ligger tæt; rød giver tydeligere adskillelse.
2. **Højre kolonne (Årsmål + Signaturer).** Referencen har ét vindue uden højre kolonne. Forslag: (a) behold den som en smal glaskolonne til højre i vinduet, (b) flyt de to kort øverst på Dashboard og fjern kolonnen fra de andre sider (mere plads til tabeller), eller (c) gør den sammenklappelig.
3. **Udseende-indstillingerne.** "Bue" (hjørneradius) strider mod opskriftens faste radier. Forslag: behold **Bevægelse** og **Sidebjælke** (tekst/ikoner), fjern **Bue** — eller behold alle tre.
4. **Logo.** Jeg bruger det Plesner Tech-logo, jeg lavede (hvid tekst på mørk baggrund). Er det det officielle, eller har du en anden fil?
