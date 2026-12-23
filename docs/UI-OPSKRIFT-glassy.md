> **CRM v2 Pro:** Denne opskrift bruges til CRM v2 Pro (kopi af CRM-Pro med hele backenden). Overalt hvor der står **Novotek**, gælder **Plesner Tech** — Novotek var kun et eksempel. Logo, navn og brandfarve er Plesner Techs. Login er initialer + PIN (ingen e-mail/adgangskode, ingen oprettelse af konto → ingen flip).

# Prompt til Claude: Novotek UI — Glassy Dashboard V7 + tilpasset Glassy Login V3

Kopiér hele teksten herunder til din Claude i det projekt, hvor programmet allerede ligger.

---

Du skal redesigne brugergrænsefladen i mit eksisterende program.

Dette er **ikke** et nyt program. Det er **ikke** en ny CRM. Det er **ikke** en
kopi af demo-data eller demo-funktioner. Det er udelukkende et nyt visuelt lag
oven på mit eksisterende program.

Designreferencen er:

1. **Glassy Dashboard V7 + CRM**: et mørkt, svævende frosted-glass dashboard
   med ikon-sidebar, topbar med pill-søgning, KPI-kort, grafer, tabeller,
   lister, statusbadges, mørke dropdowns og popovers. Violet er den primære
   UI-accent.
2. **Glassy Login Form V3**, tilpasset til samme udtryk: ét centreret
   glaskort med afskårne hjørner, foldede hjørneflige, labels over felter,
   ikoner inde i felter, primær gradientknap og — kun hvis programmet allerede
   har både login og oprettelse af konto — et 3D-flip mellem de to tilstande.

Oven på referencerne gælder mine faste krav:

- **Ren sort baggrund** i hele programmet: `#000000`.
- **Novotek-branding inklusive det officielle logo** fra Novotek.com.
- **Alle eksisterende funktioner og menuer skal bevares.**
- Ingen eksisterende funktion må fjernes, omdøbes, slås sammen, skjules eller
  gøres sværere at nå uden min udtrykkelige godkendelse.

Hvis noget i designreferencen konflikter med bevarelsen af eksisterende
funktioner, vinder bevarelsen altid. Designet skal tilpasses programmet —
programmet skal ikke amputeres, så det passer til designet.

## 1. Den ufravigelige kontrakt

Før du ændrer én eneste fil, skal du forstå og følge denne kontrakt:

1. Bevar alle eksisterende sider, ruter, menuer, undermenuer, knapper,
   handlinger, formularer, felter, tabeller, filtre, søgninger, dialoger,
   indstillinger, tilladelser, tilstande, tastaturgenveje, integrationer og
   dataflows.
2. Bevar eksisterende navne, labels, terminologi, sprog, talformater,
   datoformater og valutaformater, medmindre jeg udtrykkeligt godkender en
   ændring.
3. Bevar al eksisterende logik: validering, fejlhåndtering, rettigheder,
   sessioner, API-kald, databaseadgang, filhåndtering, eksport, import,
   udskrivning og baggrundsprocesser.
4. Du må ændre layout, farver, typografi, afstande, kort, navigationens
   visuelle form og komponenternes udseende.
5. Du må ikke ændre, hvad en handling gør, kun fordi den får et nyt udseende.
6. Hvis reference-UI'et ikke har en oplagt plads til en eksisterende funktion,
   skal du skabe en plads til den i samme designsprog. Du må aldrig udelade
   funktionen.
7. Hvis en funktion ikke kan kortlægges entydigt til det nye UI, skal du
   stoppe og spørge mig. Du må ikke gætte, og du må ikke droppe den.
8. Demoens navne, tal, kunder, ordrer, produkter, grafer og tekster er
   eksempeldata. De må ikke kopieres ind i mit program.
9. Demoens ikke-fungerende søgning, filtre, alerts og placeholder-knapper er
   ikke funktioner. Mit programs rigtige funktioner skal fortsat virke rigtigt.
10. Ingen kodeeditor, salgsramme, reel-tekst, baggrundsfoto eller
    marketingelementer fra referencerne må ind i programmet.

## 2. Arbejdsrækkefølge — obligatorisk

Arbejd i denne rækkefølge. Spring ingen trin over.

### Trin A: Inventar før design

Gennemgå hele det eksisterende program og lav en komplet liste over:

- alle sider og ruter
- alle menuer og undermenuer i deres nuværende rækkefølge
- alle knapper og handlinger pr. side
- alle formularer og felter, inklusive påkrævede felter og validering
- alle tabeller, kolonner, sorteringer, filtre, søgninger og pagination
- alle dialoger, modaler, drawers, popovers, toasts og bekræftelser
- login, logout, glemt adgangskode, husk-mig, oprettelse af konto og SSO,
  hvis de findes
- indstillinger, profil, notifikationer og hjælp, hvis de findes
- roller, rettigheder og betinget synlighed
- tastaturgenveje, fokusadfærd og tilgængelighed
- tomme tilstande, loading-tilstande, fejltilstande og succes-tilstande
- integrationer, eksport/import, udskrivning og eksterne links

### Trin B: Kortlægning gammel → ny

Lav en tabel med én række pr. eksisterende menu, side og funktion:

| Eksisterende element | Nuværende placering | Ny placering i Novotek-UI'et | Handling bevaret? |
|---|---|---|---|

Hver eneste række skal have en ny placering. En tom celle er en fejl.
Vis mig kortlægningen, før du begynder den store ombygning, hvis der er
elementer, der ikke passer naturligt ind i reference-layoutet.

### Trin C: Designsystem først

Byg først de fælles design-tokens og komponenter: farver, typografi, glas,
kanter, radier, skygger, knapper, inputs, badges, kort, tabeller, dropdowns,
popovers, modaler og tilstande. Restyl derefter side for side med de samme
komponenter. Opfind ikke en ny stil pr. side.

### Trin D: Side-for-side restyling

Tag én eksisterende side ad gangen. Bevar sidens indhold og handlinger.
Sammenlign med inventaret, før du går videre til næste side.

### Trin E: Paritetstest

Til sidst skal du gennemgå hele inventaret og kortlægningen punkt for punkt og
bekræfte, at hvert element findes i det nye UI og virker som før. Rapportér
resultatet som en tjekliste. Et punkt må ikke markeres som færdigt, fordi det
"burde" virke — det skal være kontrolleret.

## 3. Novotek-branding og logo

Brug det officielle Novotek-logo fra Novotek.com. Logoet er et vandret lockup:

- Ordmærket **"Novotek"** med stort N og resten med minuskler. Ikke "NOVOTEK"
  og ikke "novotek".
- Umiddelbart til højre for ordmærket sidder et tykt, højrevendt rødt
  chevron-/pilesymbol, næsten som et fremadrettet accenttegn efter det
  afsluttende "k".
- Symbolet er todelt vandret ved spidsen: øverste halvdel klar rød, nederste
  halvdel mørk rød. Flade farver, ingen gradient, ingen kontur.
- På sort baggrund bruges den hvide/negative version: hvidt ordmærke og
  uændret todelt rødt symbol. Det er den version, Novotek selv bruger i
  footeren på mørk baggrund.
- Logoets bredde:højde-forhold er ca. 4,8:1. Bevar altid det oprindelige
  forhold.

Officielle logo-filer, som Novotek.com selv bruger:

- Hvid version til mørk baggrund:
  `https://www.novotek.com/wp-content/uploads/2025/04/Novotek-logo-vit.svg`
- Sort version til lys baggrund (skal ikke bruges på sort):
  `https://www.novotek.com/wp-content/uploads/2025/04/Novotek-logo-svart.svg`

Regler for logoet:

1. Brug den officielle logo-fil. Tegn ikke logoet om, og genskab ikke
   ordmærket med en tilfældig skrifttype.
2. Stræk, forvræng, rotér eller beskær ikke logoet.
3. Omfarv ikke ordmærke eller symbol. Gør ikke symbolet ensfarvet.
4. Læg ingen skygge, glow, kontur, gradient eller badge-baggrund på logoet.
5. Skriv ikke "Novotek" igen ved siden af logoet. Logoet er allerede navnet.
6. Hold mindst én logo-højde fri luft omkring logoet på alle sider. I en
   kompakt topbar mindst ca. 16–24 px luft omkring et logo på ca. 24–28 px
   højde.
7. Logoet skal stå på ren sort eller på den mørkeste glasflade, aldrig på et
   foto, en graf eller en travl baggrund.
8. Hvis logo-filen ikke kan hentes eller bruges i projektet, skal du stoppe
   og spørge mig om filen. Du må ikke erstatte den med et hjemmelavet logo.

Brandfarver, aflæst fra Novotek.com og derfor omtrentlige:

- Klar Novotek-rød: ca. `#E30613` til `#E70029`
- Logoets mørkerøde: ca. `#A70F08`
- Næsten sort: ca. `#1D1D1B`
- Hvid: `#FFFFFF`

Den røde farve er brandfarven. Brug den sparsomt og præcist: i logoet, som
tynd aktiv-markør i navigationen og til destruktive/fejl-tilstande, hvor rød
allerede betyder fare i programmet. Den violette farve fra dashboardet er
UI-accenten til grafer, fokus, fremhævede kort og primære gradientknapper.
Rød og violet skal ikke konkurrere overalt: rød = Novotek og fare,
violet = interaktion og data.

## 4. Den sorte scene

- Hele programmets baggrund er ren sort: `#000000`. Det gælder login,
  dashboard, alle undersider, modaler baggrundsslør og tomme områder.
- Ingen baggrundsfoto, ingen levende stue, ingen blå silke, ingen geometriske
  3D-former og intet mønster.
- For at glasset kan ses mod sort, må der ligge to meget svage, store,
  slørede violette lyspletter bag hovedpanelet og bag login-kortet: radial
  gradient fra ca. `rgba(59,29,99,0.35)` i centrum til transparent, diameter
  ca. 700–900 px, én bag øverste højre hjørne og én svagere bag nederste
  venstre. Det er lys, ikke et baggrundsbillede. Selve sidebaggrunden
  forbliver `#000000`.
- Hovedpanelet svæver centreret på den sorte baggrund med synlig sort luft
  omkring, især i siderne. På store skærme ca. 1320 px bredt som reference,
  men det skal tilpasse sig viewporten og aldrig klippe eksisterende indhold.
- Hvis en eksisterende side har mere indhold, end der kan være på én
  skærmhøjde, skal hovedområdet scrolle lodret i panelet. Indhold må aldrig
  forsvinde, fordi demoen tilfældigvis passede på én skærm.

## 5. Glas, farver og typografi

### Glasflader

- Hovedglas: mørk, halvgennemsigtig flade, ca. `rgba(18,16,26,0.72)`, med
  kraftig backdrop-blur, ca. 18–24 px.
- Kortglas: ca. `rgba(255,255,255,0.04)` til `rgba(255,255,255,0.08)` med en
  let gradient mod mørkere forneden, ca. `rgba(10,10,16,0.55)`.
- Kanter: 1 px lys, halvgennemsigtig, ca. `rgba(255,255,255,0.12)` til
  `rgba(255,255,255,0.20)`, skarpest langs overkanten som en poleret
  glaskant. Diskret indre top-highlight op til ca.
  `rgba(255,255,255,0.35)`.
- Hjørneradier: hovedvindue 28–32 px, store kort 20–24 px, små kort og
  inputs 12–16 px, knapper og badges ofte fuldt pill-formede, avatarer og
  ikonknapper cirkulære.
- Skygger: bred, blød sort skygge under hovedpanelet. Kort får dybde primært
  via kant, gradient og indre highlight, ikke via hårde drop-shadows.
  Violette grafer og det fremhævede KPI-kort må have et blødt violet glow.

### Farver

- Baggrund: `#000000`
- Primær tekst: `#F4F6F8`
- Sekundær tekst: `#A7B0BC`
- Dæmpet tekst og labels: `#7E8593`
- Violet accent: `#7C6CFF`
- Lysere grafviolet: `#9A8CFF`
- Dyb indigo i fremhævet kort: ca. `#2F2AA6` til `#655DEB`
- Novotek-rød: ca. `#E30613`, mørkerød ca. `#A70F08`
- Blå info: `#4DA3FF`, cyan info: `#38BDF8`
- Grøn positiv/online: `#22C55E`
- Rød negativ/fejl: `#F87171` til tekst på mørkt; Novotek-rød til markører
- Orange: `#FB923C`, gul: `#FACC15`, rose: `#FB7185`
- Statusbadges: mørk tonet baggrund med lys tekst, fx grøn
  `rgba(34,197,94,0.16)`, rød `rgba(248,113,113,0.16)`, orange
  `rgba(251,146,60,0.16)`, blå `rgba(56,189,248,0.16)`, violet
  `rgba(124,108,255,0.18)`
- Primær knap i dashboardet: hvid eller meget lys grå pill med sort tekst.
- Sekundær knap: mørkt glas med lys kant og hvid/grå tekst.
- Dropdowns og popovers: næsten sort, ca. `#101318`, med lys kant og blød
  skygge, tydeligt mørkere end kortene.

Bevar programmets eksisterende statusbetydninger. Hvis en status før var grøn,
gul eller rød, skal den stadig betyde det samme. Du må tone farverne til det
mørke glas, men ikke bytte om på betydninger.

### Typografi

- Moderne grotesk/humanistisk sans-serif i Inter-/system-sans-familien.
  Ingen serif, ingen display-font. Brug programmets eksisterende font, hvis
  den allerede er en moderne sans; skift ikke font bare for at skifte.
- Hovedtitel: 26–32 px, semibold/bold, tæt linjeafstand.
- Korttitler: 15–18 px, semibold. Sektionstitler i små kort: 14–16 px.
- KPI-tal: 28–36 px, bold. Store procent-/donuttal op til ca. 40 px.
- Brødtekst: 13–15 px. Undertekster og meta: 11–13 px, grå.
- Tabeltekst: 13–14 px. Kolonneoverskrifter: 11–12 px, ofte uppercase og
  dæmpede.
- Labels og badges: 10–12 px, medium/semibold. Statuslabels ofte uppercase
  med lille bogstavafstand.
- Bevar programmets eksisterende sprog, talformater og datoformater. Kopiér
  ikke demoens blandede talformater.

## 6. Dashboardets ramme

### Sidebar

- Fast venstre navigation i samme glas som resten, adskilt af en svag lodret
  linje.
- Øverst står Novotek-logoet. I en bred sidebar står hele logoet. I en smal
  ikon-sidebar på ca. 68–76 px kan hele logoet ikke være der uden at blive
  ulæseligt; i så fald skal logoet stå i topbaren til venstre i stedet, og
  sidebarens top må ikke indeholde et beskåret eller hjemmelavet symbol.
  Vælg den løsning, hvor det officielle logo står helt og læseligt.
- Menupunkterne er programmets eksisterende menuer i deres eksisterende
  rækkefølge og med deres eksisterende navne. Demoens seks CRM-menupunkter er
  ikke en menu, du skal kopiere.
- Hvis alle eksisterende menupunkter kan vises sikkert som ikoner med
  tilgængelige navne og tooltips, må sidebaren være en ikonkolonne som i
  referencen. Hvis der er mange menupunkter, undermenuer eller navne, der
  skal kunne læses, skal sidebaren være bredere med ikon + tekstlabel.
  Tekstlabels må aldrig fjernes, hvis det gør navigationen sværere at forstå.
- Aktivt menupunkt: lys grå/glasagtig afrundet flade, ca. `#2A2F37`, med en
  tynd lodret Novotek-rød indikator ved kanten. Inaktive ikoner er grå og
  bliver lysere ved hover.
- Undermenuer skal bevares som undermenuer, enten udfoldet i sidebaren eller
  som en flyout i samme mørke glasstil. Et undermenupunkt må ikke forsvinde,
  fordi sidebaren er smal.
- Logout står nederst, hvis programmet har logout. Collapse/expand må kun
  tilføjes, hvis den virker fuldt ud og ikke skjuler funktioner permanent.
- Navigationen skal virke med tastatur, have synlig fokusmarkering og korrekte
  tilgængelige navne. Et ikon uden navn er ikke nok.

### Topbar

- Samme glasflade som resten, ingen separat farvet bjælke.
- Venstre: Novotek-logo, hvis det ikke står i sidebaren, derefter
  programmets eksisterende søgning som pill-formet felt med lupikon, hvis
  programmet har søgning. Søgningen skal søge i det samme som før.
- Dato eller konteksttekst må kun vises, hvis programmet allerede bruger den
  eller den er reel information. Kopiér ikke demoens datotekst som pynt.
- Højre: programmets eksisterende indstillinger, notifikationer, hjælp,
  profil og lignende som cirkulære glas-ikonknapper. Profilavatar med
  online-prik kun, hvis programmet har reel online-status.
- Tilføj ikke indstillinger, notifikationer eller profilmenu, hvis programmet
  ikke har dem. Fjern dem heller ikke, hvis det har dem.

### Sidehoved og grid

- Stor titel til venstre med programmets eksisterende sidetitel, ofte med
  undertekst på samme linje eller lige under.
- Sidens eksisterende handlinger — filtre, kalender, tilføj, eksport,
  statusfiltre og lignende — står højrejusteret i sidehovedet eller i det
  relevante kort, præcis som deres funktion kræver.
- Hovedgrid: 12-kolonne-lignende grid med 14–18 px mellemrum. Sidepadding
  ca. 22–28 px, kortpadding ca. 18–24 px, 12–16 px mellem tætte elementer.
- Typiske mønstre fra referencen, brugt kun hvor de passer til eksisterende
  indhold:
  - 2×2 KPI-kort i venstre halvdel, bredt grafkort i højre halvdel og tre
    store kort i bundrækken.
  - Fire KPI-kort over en stor tabel.
  - Bredt venstrekort plus smallere højrekolonne med liste eller opgaver.
- Et eksisterende indholdselement må ikke presses ind i et mønster, der
  klipper tekst, skjuler kolonner eller fjerner handlinger. Vælg da et større
  kort eller en anden placering i samme stil.

## 7. Komponentmønstre

Brug disse mønstre konsekvent til eksisterende indhold:

- **Stat/KPI-kort:** label øverst, ikon eller pil-knap øverst til højre, stort
  tal nederst, lille sammenligningstekst og tonet delta-badge. Ét fremhævet
  violet/indigo kort pr. overblik er tilladt; resten er mørkt glas. Pil-knappen
  må kun findes, hvis den fører til en reel eksisterende side eller detalje.
- **Grafkort:** titel, undertekst og eventuel reel pil-handling, stiplede
  gitterlinjer, dæmpede akser, violet gradient-søjler eller violet/cyan
  linje/areal, donut med legend og farvede prikker, hvid pill-tooltip ved
  hover. Grafer skal vise programmets rigtige data med korrekte akser og
  enheder.
- **Tabelkort:** titel, eksisterende søgning/filter, eksisterende primær
  handling, uppercase kolonneoverskrifter, tynde rækkeseparatorer,
  statusbadges og tekst-/pilhandlinger. Alle eksisterende kolonner og
  rækkehandlinger skal bevares. Hvis tabellen er bred, skal den scrolle
  vandret i kortet eller bruge programmets eksisterende responsive løsning —
  kolonner må ikke slettes for at få den til at passe.
- **Listekort:** ikon eller avatar, primær tekst, sekundær meta,
  højrejusteret værdi eller badge, svag separator.
- **Segmenteret filter:** mørk pill-container; aktivt valg lysere/hvidt med
  mørk tekst. Filteret skal filtrere rigtigt, som det gjorde før.
- **Dropdown:** mørk afrundet menu, ca. `#101318`, aktivt valg markeret, lille
  chevron i triggeren.
- **Popover:** indstillinger og notifikationer som mørke flydende paneler med
  kant, skygge og kompakte rækker.
- **Søgefelt:** pill-form, lupikon, mørk halvgennemsigtig baggrund, lysere
  kant ved fokus/hover.
- **Badges:** små pill-former med tonet baggrund og mættet tekst. Prikker til
  online, notifikation og prioritet, kun med reel betydning.
- **Avatarer:** cirkulære billeder eller initialer, med online-prik kun ved
  reel status.
- **Checkbox-opgaver:** små afrundede checkboxes med titel og meta, hvis
  programmet har opgaver eller afkrydsning.

Komponenter, som referencen ikke viser, skal arve samme designsprog, hvis
programmet har dem: modaler, drawers, formularfelter, textarea, select,
date-picker, tabs, pagination, toasts, tomme tilstande, loading-skeletons,
fejltilstande og bekræftelsesdialoger. De skal bruge samme glas, 16–24 px
radius på store flader, mørke popover-flader, violet fokus, hvide
primærknapper i dashboardet og tonede statusfarver. Det er en
designafledning, ikke en tilladelse til at ændre deres funktion.

Formularer i programmet:

- Labels over felter, 13 px, medium, lys gråhvid.
- Inputs i mørk halvgennemsigtig glasbaggrund, tynd lys kant, radius
  10–14 px, højde ca. 40–44 px.
- Fokus: violet kant, lysere feltbaggrund og violet felt-ikon, hvis feltet
  har ikon. Fokus skal også være synlig for tastaturbrugere.
- Fejl: rød kant eller rød fejltekst plus den eksisterende fejlbesked.
  Fejlbeskeder må ikke fjernes eller gøres vagere.
- Påkrævede felter, hjælpetekster, enheder og valideringsregler bevares
  præcis.

## 8. Login — Glassy Login V3 tilpasset Novotek og dashboardet

Login-siden skal ligne en del af det samme program som dashboardet: ren sort
baggrund, Novotek-logo, mørk violet glas i stedet for blå silke og cyan.

### Scenen og kortet

- Baggrund: ren sort `#000000` med de samme to svage violette lyspletter bag
  kortet som beskrevet i afsnit 4. Ingen silke-bølge, intet foto.
- Ét kort, vandret og lodret centreret. Reference-størrelse på desktop ca.
  580×535 px, indholdskolonne ca. 495 px med ca. 42 px sidepadding, ca.
  38 px toppadding og ca. 36 px bundpadding. På små skærme skal kortet
  tilpasse sig uden at klippe felter eller knapper.
- Kortet er mørk violet glas: let diagonal gradient fra ca.
  `rgba(26,18,42,0.55)` til `rgba(16,10,28,0.65)`, lysere øverst til højre,
  backdrop-blur ca. 20 px.
- Kant: 1 px violet-hvid, ca. `rgba(196,181,253,0.28)`, skarpest langs over-
  og højrekanten. Blød sort slagskygge og svag violet glow, ca.
  `rgba(139,92,246,0.18)`.
- Formgreb fra referencen, som skal bevares: øverste højre og nederste
  venstre hjørne er afrundede med radius ca. 16–20 px. Øverste venstre og
  nederste højre hjørne er skråt afskårne med ca. 55–65 px diagonal. Uden for
  hver afskæring sidder en lille løs trekantet glasflig med samme kant og
  fyld, forskudt ca. 8–12 px udad, som om hjørnet er foldet tilbage.
- Hvis de afskårne hjørner kolliderer med indhold på små skærme, skal
  afskæringen reduceres responsivt frem for at dække tekst eller felter.

### Logo og overskrift på login-kortet

- Novotek-logoet står inde i kortet øverst, venstrejusteret på samme lodrette
  akse som overskrift og felter, ca. 42 px fra kortets venstrekant og med
  logoets top ca. 34 px fra kortets overkant.
- Logo-højde ca. 30–32 px, bredde automatisk efter proportionerne, maks. ca.
  160 px bred. Brug den hvide version. Ingen ekstra "Novotek"-tekst ved siden
  af.
- Afstand fra logoets bund til overskriften ca. 20–22 px.
- Overskrift venstrejusteret, ca. 30–32 px, semibold. Første del hvid, sidste
  ord i violet gradient fra ca. `#C4B5FD` til `#8B5CF6`. Brug programmets
  eksisterende login-overskrift og sprog; demoens engelske tekster er kun
  stil-eksempler.
- Undertekst direkte under overskriften, ca. 13 px, dæmpet violet-grå
  `#A79BC0`, kun hvis programmet har eller reelt behøver en undertekst.
- Det store tomrum under underteksten i referencen reduceres, så logo,
  overskrift og felter passer i kortet uden at presse felterne sammen.

### Felter og handlinger — kun det, programmet allerede har

Dette er afgørende: login-kortet skal indeholde præcis programmets eksisterende
login-elementer, hverken flere eller færre.

- Brug de eksisterende felter i deres eksisterende rækkefølge og med deres
  eksisterende labels. Hvis programmet bruger brugernavn i stedet for e-mail,
  skal feltet hedde brugernavn. Hvis det bruger medarbejdernummer, domæne,
  virksomhed eller en anden identifikator, skal det felt bevares.
- Labels over felterne, ca. 13 px, medium, `#E4DEF2`, ca. 8 px over feltet.
- Inputs i fuld indholdsbredde, ca. 40–44 px høje, radius ca. 8–10 px, mørk
  violet halvgennemsigtig baggrund ca. `rgba(30,20,50,0.55)`, tynd kant ca.
  `rgba(196,181,253,0.20)`.
- Ikon til venstre inde i feltet, ca. 16 px, violet-gråt `#9488B3`, passende
  til feltets type: kuvert til e-mail, person til brugernavn, hængelås til
  adgangskode. Placeholder i dæmpet violet-grå `#7E7398`. Brug programmets
  eksisterende placeholders; opfind ikke eksempeldata med rigtige navne.
- Adgangskodefeltet har øje-ikon til højre, hvis programmet har eller kan
  understøtte vis/skjul uden at ændre sikkerhedslogikken. Aktiv tilstand er
  violet `#A78BFA`. Hvis vis/skjul ikke findes og ikke må tilføjes, udelades
  ikonet frem for at lave en død knap.
- Fokus i et felt: violet kant `#A78BFA`, lysere feltbaggrund ca.
  `rgba(76,45,130,0.35)` og violet felt-ikon. Blød overgang.
- Rækken under adgangskoden findes kun med de elementer, programmet har:
  husk-mig-checkbox til venstre og glemt-adgangskode-link til højre, hvis de
  findes. Checkbox ca. 16×16 px, radius ca. 4 px, markeret med violet fyld
  `#8B5CF6` og hvidt flueben. Husk-mig må ikke være forudafkrydset, medmindre
  programmet allerede gør det eller jeg godkender det.
- Primær login-knap: fuld indholdsbredde, ca. 46 px høj, radius ca. 10 px,
  violet gradient fra ca. `#A78BFA` til `#7C3AED`, hvid semibold tekst ca.
  14 px, lille højrepil efter teksten, violet glow ca.
  `rgba(124,58,237,0.45)`. Ved hover lysner gradienten, glowen forstærkes,
  og pilen rykker 2–4 px til højre.
- Divider og social-login kun, hvis programmet allerede har SSO/social-login:
  centreret mikrotekst med versaler og øget bogstavafstand, ca. 10 px,
  dæmpet, uden synlige linjer. Derefter programmets eksisterende
  SSO-knapper side om side, centrerede, hver ca. 150×40 px, mørk violet glas,
  tynd lys kant, radius ca. 10 px, udbyderens eget logo til venstre for
  navnet. Tilføj aldrig Google, Apple eller andre udbydere, som programmet
  ikke allerede understøtter.
- Bundlinje med link til oprettelse af konto kun, hvis programmet har
  selvbetjent oprettelse. Ellers ingen bundlinje og ingen død tekst om at
  oprette konto.
- Fejl ved login skal vises med programmets eksisterende fejlbeskeder og
  sikkerhedsadfærd. Demoens fake-succes ved tomme felter må aldrig kopieres.
  Tomme eller forkerte oplysninger skal fejle præcis som før.
- Loading på knappen: spinner og eksisterende loading-tekst, hvis programmet
  har den tilstand. Succes skal føre til programmets eksisterende destination
  efter login, ikke til en demo-velkomst.

### Oprettelse af konto og flip — kun hvis det allerede findes

Hvis programmet har både login og oprettelse af konto:

- De to tilstande deler samme kort, samme ydre mål og samme placering.
  Kortet må ikke hoppe i højde ved skift; afstandene komprimeres i stedet.
- Skiftet er et ægte 3D-flip om lodret akse, ca. 0,6–0,9 s med blød ease.
  Midt i rotationen ses kortets bagside: samme glaskort med det officielle
  Novotek-logo centreret i hvid version, ca. 48–64 px højt, og intet andet
  indhold. Beskær ikke logoet til kun symbolet.
- Oprettelsesformularen indeholder præcis programmets eksisterende felter.
  Reference-mønsteret er: fuldt navn, e-mail, derefter adgangskode og
  gentag adgangskode side om side i to lige kolonner med ca. 14 px
  mellemrum, vilkårs-checkbox, primær knap, eventuel SSO-divider og
  bundlinje tilbage til login. Brug kun de felter og den vilkårsaccept, som
  programmet reelt har.
- Links til vilkår og privatlivspolitik skal føre til programmets rigtige
  dokumenter, hvis de findes.
- Respektér `prefers-reduced-motion`: erstat flip med en simpel crossfade.

Hvis programmet kun har login og ingen oprettelse af konto, skal der ikke være
flip, oprettelsesformular eller Sign Up-link. Kortet er da kun login-kortet i
samme stil.

## 9. Interaktioner og animationer

- Sideskift: indholdet animerer ind med fade og let opadgående bevægelse,
  ca. 250–450 ms. Aktiv navigation flytter med.
- Grafer: søjler vokser nedefra i forskudt rækkefølge; donut-segmenter
  tegnes ind. Animationen må ikke forsinke eller skjule data.
- KPI-tal må tælle op, kun hvis det ikke gør tallene sværere at læse eller
  skaber forkerte mellemværdier, som kan misforstås. Ellers vises de direkte.
- Hover: sidebar-ikoner lysner; grafsøjler viser hvid beløbs-tooltip;
  knapper og kort får svag lysning eller kantforstærkning. Ingen markant
  lift eller skalering.
- Dropdowns, popovers og modaler åbner blødt og lukker med klik udenfor,
  Escape og deres eksisterende lukkehandlinger.
- Alle animationer skal respektere `prefers-reduced-motion`.
- Ingen animation må blokere en handling, skjule en fejl eller ændre
  rækkefølgen af tastaturfokus.

## 10. Responsivitet og tilgængelighed

Referencerne er desktop-først. Mit program skal stadig virke på de skærmstørrelser,
det virker på i dag.

- Bevar programmets eksisterende responsive adfærd og breakpoints, medmindre
  en ændring er nødvendig for det nye design og ikke fjerner funktioner.
- På smalle skærme: sidebar bliver til programmets eksisterende mobile
  navigation eller en kompakt ikon-/bundnavigation i samme glasstil; grid
  stables i én kolonne; tabeller scroller vandret i kortet eller bruger
  eksisterende kortvisning; login-kortet fylder bredden med sikker margin.
- Tekst må ikke klippes, knapper må ikke overlappe, og logoet må ikke presses
  sammen.
- Kontrast: brødtekst og labels skal være læselige på sort glas. Dæmpet tekst
  må ikke blive så mørk, at den kun er pynt.
- Tastatur: alle menuer, knapper, felter, filtre og dialoger skal kunne nås
  og betjenes med tastatur, med synlig violet fokusmarkering.
- Skærmlæser: ikoner har tilgængelige navne, felter har labels, fejl er
  knyttet til felterne, og statusfarver er aldrig den eneste information.
- Klikmål skal være store nok til touch, hvor programmet bruges med touch.

## 11. Hvad der udtrykkeligt ikke må kopieres

- Demo-data: navne, tal, ordrer, kunder, produkter, grafer og tekster.
- Demo-menuer, som ikke er mine menuer.
- Ikke-fungerende søgning, filtre, kalender, dispatch, settings eller
  notifikationer som placeholder.
- Browser-alerts som erstatning for rigtige flows.
- Fake login-succes, fake validering eller manglende fejlbeskeder.
- Google/Apple-login eller oprettelse af konto, hvis programmet ikke har det.
- Baggrundsfotos, blå silke, geometriske baggrundsformer og reel-tekst.
- Kodeeditor, salgsramme, priser og marketing fra referencerne.
- Et hjemmelavet, omfarvet eller beskåret Novotek-logo.

## 12. Leverance og accept

Når du er færdig, skal du levere:

1. Inventaret over eksisterende sider, menuer og funktioner.
2. Kortlægningen gammel → ny, hvor hver række har en ny placering.
3. En liste over ændrede filer og nye komponenter.
4. Paritetstjeklisten, hvor hvert eksisterende element er kontrolleret i det
   nye UI.
5. En liste over eventuelle punkter, du stoppede ved og spurgte mig om, i
   stedet for at gætte.
6. Screenshots eller en beskrivelse af login og de vigtigste sider, så jeg kan
   se, at baggrunden er ren sort, Novotek-logoet står korrekt, og glasset,
   den violette accent og den røde brandmarkør hænger sammen.

Acceptkriterier:

- Baggrunden er ren sort `#000000` overalt.
- Det officielle hvide Novotek-logo står helt, læseligt og uforvrænget på
  login og i dashboardets ramme.
- Dashboardet ligner Glassy Dashboard V7: svævende mørkt glas, ikon- eller
  label-sidebar, pill-søgning hvis den findes, KPI-kort, grafer, tabeller,
  lister, statusbadges, mørke dropdowns og popovers, violet accent.
- Login ligner Glassy Login V3 tilpasset samme program: centreret violet
  glaskort med afskårne hjørner og foldede flige, logo øverst til venstre i
  kortet, labels over felter, ikoner i felter, violet gradientknap og flip
  kun hvis oprettelse af konto allerede findes.
- Hver eneste eksisterende menu, side, knap, formular, filter, dialog og
  handling findes stadig og virker som før.
- Ingen demo-funktion, demo-data eller død placeholder er tilføjet.
- Hvis noget ikke kunne bevares eller kortlægges entydigt, er det rapporteret
  til mig som et åbent punkt — ikke stille fjernet.

Begynd med inventaret og kortlægningen. Ændr ikke designet, før du ved præcis,
hvad der skal bevares.
