import type { CategoryGuide } from "@/lib/types";

// Guide delle categorie proposte a dicembre 2026 (PROPOSTE_DICEMBRE_2026 in categorie-nuove.ts).
// Restano invisibili finché la categoria non viene pubblicata.

const reviewedAt = "2026-12-11";

export const guides: CategoryGuide[] = [
  {
    slug: "fitness-tracker",
    reviewedAt,
    intro: [
      "Un fitness tracker conta passi, calorie, ore di sonno e battito cardiaco senza il peso e il prezzo di uno smartwatch. È pensato per chi vuole muoversi di più e capire come dorme, più che per rispondere ai messaggi dal polso.",
      "Rispetto a uno smartwatch rinuncia a molte app, ma in cambio la batteria dura in genere da una a due settimane e il braccialetto si dimentica di averlo addosso.",
    ],
    types: [
      { name: "Smartband essenziali", text: "Passi, sonno, battito e notifiche di base: leggerissime ed economiche." },
      { name: "Tracker con GPS integrato", text: "Registrano corse e uscite in bici senza portare il telefono." },
      { name: "Tracker per la salute", text: "Aggiungono sensori di ossigenazione, temperatura cutanea o ECG, con app più ricche." },
    ],
    considerations: [
      { name: "App e abbonamenti", text: "Controllate che l'app sia in italiano e quali funzioni richiedono un abbonamento a pagamento." },
      { name: "Display", text: "Uno schermo AMOLED si legge meglio, uno più piccolo fa durare di più la batteria." },
      { name: "GPS", text: "Se correte senza telefono serve il GPS integrato; altrimenti basta quello dello smartphone." },
      { name: "Resistenza all'acqua", text: "Con 5 ATM si può nuotare in piscina e farsi la doccia senza toglierlo." },
    ],
    buyingGuide: [
      { profile: "Più movimento e sonno migliore", text: "Una smartband essenziale con buona app e batteria lunga." },
      { profile: "Corsa e bici", text: "Un tracker con GPS integrato e misurazione continua del battito." },
      { profile: "Attenzione alla salute", text: "Un modello con sensori aggiuntivi e analisi del sonno dettagliata." },
    ],
    faq: [
      { q: "Che differenza c'è con uno smartwatch?", a: "Il tracker si concentra su attività e salute, ha meno app e una batteria che dura molto di più." },
      { q: "Le calorie misurate sono precise?", a: "Sono stime utili per vedere l'andamento nel tempo, non un valore esatto." },
      { q: "Funziona con iPhone e Android?", a: "Quasi tutti sì, ma conviene verificare la compatibilità dell'app prima dell'acquisto." },
    ],
  },
  {
    slug: "radio-dab",
    reviewedAt,
    intro: [
      "La radio DAB+ riceve le stazioni in digitale: niente fruscii, più emittenti disponibili e il nome del programma o della canzone sul display. In Italia la copertura è ormai ampia, soprattutto nelle città e lungo le principali vie di comunicazione.",
      "Molti modelli ricevono anche la FM e aggiungono Bluetooth, sveglia o radio via internet, così sostituiscono più apparecchi.",
    ],
    types: [
      { name: "Radio portatili", text: "Compatte, spesso a batteria, da spostare tra cucina, bagno e terrazzo." },
      { name: "Radiosveglie DAB+", text: "Da comodino, con allarmi multipli e luminosità del display regolabile." },
      { name: "Radio da tavolo e sistemi hi-fi", text: "Audio più pieno, con Bluetooth, CD o radio internet." },
    ],
    considerations: [
      { name: "Copertura", text: "Prima dell'acquisto verificate la copertura DAB+ nella vostra zona sui siti delle emittenti." },
      { name: "Antenna", text: "Un'antenna telescopica orientabile aiuta molto in casa e nelle zone di confine." },
      { name: "Preselezioni", text: "Tasti dedicati per le stazioni preferite rendono la radio più comoda di ogni giorno." },
      { name: "Alimentazione", text: "La batteria ricaricabile permette di usarla anche all'aperto e durante un blackout." },
    ],
    buyingGuide: [
      { profile: "Radio in cucina", text: "Un modello portatile con preselezioni e altoparlante chiaro sulla voce." },
      { profile: "Comodino", text: "Una radiosveglia DAB+ con display che si attenua di notte." },
      { profile: "Musica in salotto", text: "Una radio da tavolo con Bluetooth e audio stereo." },
    ],
    faq: [
      { q: "La DAB+ sostituirà la FM?", a: "Per ora convivono; la maggior parte delle radio DAB+ riceve comunque anche la FM." },
      { q: "Serve internet?", a: "No: la DAB+ arriva via antenna come la FM. Solo la radio internet richiede il Wi-Fi." },
      { q: "DAB e DAB+ sono uguali?", a: "In Italia si trasmette in DAB+: scegliete una radio che lo indichi espressamente." },
    ],
  },
  {
    slug: "cornici-digitali",
    reviewedAt,
    intro: [
      "Una cornice digitale mostra a rotazione le foto preferite, senza doverle stampare. È un regalo molto apprezzato da nonni e parenti lontani, perché i modelli Wi-Fi ricevono nuove foto direttamente dallo smartphone di chi le scatta.",
      "Contano soprattutto la qualità dello schermo, la facilità dell'app e la possibilità di gestire la cornice a distanza.",
    ],
    types: [
      { name: "Cornici Wi-Fi con app", text: "Si caricano foto e video dal telefono, anche da un'altra città." },
      { name: "Cornici con scheda o chiavetta", text: "Senza connessione: si inseriscono le foto da una memoria USB o SD." },
      { name: "Schermi smart con cornice", text: "Display intelligenti che fanno anche da cornice quando non si usano." },
    ],
    considerations: [
      { name: "Schermo", text: "Un display IPS con buona risoluzione mostra colori corretti anche guardato di lato." },
      { name: "App e invio remoto", text: "Verificate che l'app sia semplice e gratuita, e quante persone possono inviare foto." },
      { name: "Orientamento", text: "Il sensore di rotazione adatta foto verticali e orizzontali." },
      { name: "Spegnimento programmato", text: "Lo spegnimento notturno o con sensore di presenza riduce i consumi." },
    ],
    buyingGuide: [
      { profile: "Regalo per i nonni", text: "Una cornice Wi-Fi che i familiari possano aggiornare a distanza." },
      { profile: "Senza Wi-Fi in casa", text: "Una cornice che legge le foto da chiavetta o scheda SD." },
      { profile: "Foto grandi in salotto", text: "Uno schermo da 10 pollici o più con buona risoluzione." },
    ],
    faq: [
      { q: "Serve un abbonamento?", a: "Molte cornici funzionano gratis; alcune offrono spazio cloud extra a pagamento." },
      { q: "Mostra anche i video?", a: "Molti modelli Wi-Fi riproducono brevi video; controllate la durata massima supportata." },
      { q: "Chi riceve la cornice deve configurarla?", a: "Basta collegarla al Wi-Fi la prima volta; poi la gestisce chi invia le foto." },
    ],
  },
  {
    slug: "stampanti-3d",
    reviewedAt,
    intro: [
      "Le stampanti 3D domestiche sono diventate molto più semplici da usare: livellamento automatico, profili pronti e velocità elevate permettono di stampare oggetti, ricambi e prototipi già dal primo giorno.",
      "La scelta principale è tra stampanti a filamento, versatili e adatte a pezzi funzionali, e stampanti a resina, più precise sui dettagli ma più impegnative da gestire.",
    ],
    types: [
      { name: "A filamento (FDM) aperte", text: "Le più diffuse: economiche, versatili, ideali per iniziare." },
      { name: "A filamento chiuse o multicolore", text: "Più veloci e stabili, adatte a materiali tecnici e stampe a più colori." },
      { name: "A resina", text: "Dettagli finissimi per miniature e gioielli, ma richiedono lavaggio e ventilazione." },
    ],
    considerations: [
      { name: "Volume di stampa", text: "Indica l'oggetto più grande stampabile in un solo pezzo." },
      { name: "Livellamento automatico", text: "Evita la parte più frustrante per chi inizia: la regolazione manuale del piano." },
      { name: "Software", text: "Uno slicer semplice con profili già pronti fa risparmiare molte prove." },
      { name: "Rumore e fumi", text: "Le stampe durano ore: scegliete dove tenerla, soprattutto per la resina." },
    ],
    buyingGuide: [
      { profile: "Prima stampante", text: "Una FDM con livellamento automatico e una community ampia." },
      { profile: "Pezzi funzionali e materiali tecnici", text: "Una stampante chiusa con piano riscaldato e alte temperature." },
      { profile: "Miniature e modellismo", text: "Una stampante a resina, con stazione di lavaggio e polimerizzazione." },
    ],
    faq: [
      { q: "Che materiale usare per iniziare?", a: "Il PLA: è facile da stampare, economico e non richiede un ambiente chiuso." },
      { q: "Serve saper modellare in 3D?", a: "No: si può partire da modelli già pronti, poi imparare un software gratuito." },
      { q: "Quanto costa stampare un oggetto?", a: "Soprattutto il filamento: una bobina da 1 kg basta per decine di oggetti piccoli." },
    ],
  },
  {
    slug: "nas",
    reviewedAt,
    intro: [
      "Un NAS è un piccolo server di archiviazione collegato alla rete di casa: raccoglie in un unico posto foto, documenti e backup di tutti i dispositivi, accessibili anche da fuori.",
      "È l'alternativa al cloud a pagamento per chi ha molti dati e vuole tenerli sotto controllo, con la possibilità di duplicarli su due dischi per proteggersi dai guasti.",
    ],
    types: [
      { name: "NAS a un alloggiamento", text: "Semplici ed economici, per backup e archivio personale." },
      { name: "NAS a due alloggiamenti", text: "Permettono il mirroring dei dischi: se uno si guasta, i dati restano." },
      { name: "NAS a quattro o più alloggiamenti", text: "Per famiglie numerose, piccoli uffici e archivi multimediali grandi." },
    ],
    considerations: [
      { name: "Dischi inclusi o no", text: "Molti NAS si vendono vuoti: considerate il costo dei dischi, meglio se specifici per NAS." },
      { name: "Software", text: "App per foto, backup automatici e accesso remoto fanno la differenza nell'uso quotidiano." },
      { name: "Processore e RAM", text: "Contano se volete transcodificare video o far girare più servizi insieme." },
      { name: "Rete", text: "Porte da 2,5 Gbit rendono molto più veloci le copie di file grandi." },
    ],
    buyingGuide: [
      { profile: "Backup di casa", text: "Un NAS a due alloggiamenti con dischi in mirroring." },
      { profile: "Archivio foto di famiglia", text: "Un NAS con buona app per foto e backup automatico dallo smartphone." },
      { profile: "Piccolo ufficio", text: "Un NAS a quattro alloggiamenti con utenti e permessi separati." },
    ],
    faq: [
      { q: "Il mirroring è un backup?", a: "No: protegge dal guasto di un disco, ma serve comunque una copia in un altro posto." },
      { q: "Si può accedere da fuori casa?", a: "Sì, tramite le app del produttore; proteggete l'accesso con password robuste e verifica in due passaggi." },
      { q: "Consuma molta corrente?", a: "Un NAS domestico consuma poco, paragonabile a un router con qualche disco in più." },
    ],
  },
  {
    slug: "ssd-interni",
    reviewedAt,
    intro: [
      "Sostituire o aggiungere un SSD è il modo più economico per rendere più veloce un computer: avvio in pochi secondi, programmi pronti subito e caricamenti dei giochi più brevi.",
      "La prima cosa da verificare è il formato supportato dal vostro PC o dalla console: M.2 NVMe, M.2 SATA o 2,5 pollici SATA non sono intercambiabili.",
    ],
    types: [
      { name: "M.2 NVMe PCIe 4.0 e 5.0", text: "I più veloci, per PC recenti, portatili e PlayStation 5." },
      { name: "M.2 NVMe PCIe 3.0", text: "Ancora molto rapidi e spesso più economici, per PC di qualche anno fa." },
      { name: "SATA da 2,5 pollici", text: "Per dare nuova vita a portatili e desktop con il vecchio disco meccanico." },
    ],
    considerations: [
      { name: "Compatibilità", text: "Controllate il manuale della scheda madre o del portatile: formato, lunghezza e generazione PCIe." },
      { name: "Capacità", text: "1 TB è oggi il punto di partenza consigliato; 2 TB per giochi e video." },
      { name: "Durata (TBW)", text: "Il valore TBW indica quanti dati si possono scrivere nella vita dell'unità." },
      { name: "Dissipatore", text: "Per PS5 e PC con molto carico un dissipatore evita cali di prestazioni." },
    ],
    buyingGuide: [
      { profile: "Velocizzare un vecchio portatile", text: "Un SSD SATA da 2,5 pollici al posto del disco meccanico." },
      { profile: "PC da gioco o PS5", text: "Un NVMe PCIe 4.0 da 2 TB, con dissipatore." },
      { profile: "Spazio in più a buon prezzo", text: "Un NVMe PCIe 3.0 o 4.0 di fascia media." },
    ],
    faq: [
      { q: "Un SSD più veloce si nota davvero?", a: "Il salto da disco meccanico a SSD è enorme; tra SSD NVMe la differenza nell'uso quotidiano è piccola." },
      { q: "Come trasferisco il sistema operativo?", a: "Con un software di clonazione, spesso offerto gratuitamente dal produttore dell'SSD." },
      { q: "Serve un dissipatore?", a: "Per la PS5 sì; nei PC solo se la scheda madre non ne ha già uno." },
    ],
  },
  {
    slug: "mini-pc",
    reviewedAt,
    intro: [
      "I mini PC hanno le dimensioni di un libro ma bastano per ufficio, studio, navigazione e multimedia. Si fissano anche dietro al monitor, consumano poco e sono quasi silenziosi.",
      "Sono un'ottima alternativa a un desktop tradizionale per chi non ha bisogno di una scheda video dedicata per giochi pesanti o grafica 3D.",
    ],
    types: [
      { name: "Mini PC da ufficio", text: "Processori efficienti, ideali per navigare, documenti e videochiamate." },
      { name: "Mini PC ad alte prestazioni", text: "Processori potenti con grafica integrata capace anche di giochi leggeri." },
      { name: "Barebone", text: "Si vendono senza RAM e disco, da completare a scelta." },
    ],
    considerations: [
      { name: "Processore", text: "Per l'ufficio bastano le fasce base; per foto, video e multitasking serve di più." },
      { name: "RAM e archiviazione", text: "Almeno 16 GB di RAM e 512 GB di SSD, meglio se espandibili." },
      { name: "Porte", text: "Contate uscite video, USB e rete: devono bastare per monitor e periferiche." },
      { name: "Sistema operativo", text: "Verificate che Windows sia incluso con licenza originale." },
    ],
    buyingGuide: [
      { profile: "Ufficio e studio", text: "Un mini PC con processore efficiente, 16 GB di RAM e Windows incluso." },
      { profile: "Media center in salotto", text: "Un modello silenzioso con HDMI 4K e Wi-Fi veloce." },
      { profile: "Lavoro creativo leggero", text: "Un mini PC ad alte prestazioni con 32 GB di RAM." },
    ],
    faq: [
      { q: "Si può usare per giocare?", a: "Con i giochi leggeri o meno recenti sì; per i titoli più pesanti serve una scheda video dedicata." },
      { q: "Si scalda molto?", a: "I modelli di qualità gestiscono bene il calore; teneteli in un punto ventilato." },
      { q: "Posso collegare due monitor?", a: "Spesso sì: controllate quante uscite video supporta contemporaneamente." },
    ],
  },
  {
    slug: "tavolette-grafiche",
    reviewedAt,
    intro: [
      "Una tavoletta grafica sostituisce il mouse con una penna sensibile alla pressione: è lo strumento base per disegno digitale, fotoritocco preciso e annotazioni a mano.",
      "La scelta principale è tra tavolette senza schermo, dove si guarda il monitor mentre si disegna, e display a penna, dove si disegna direttamente sull'immagine.",
    ],
    types: [
      { name: "Tavolette senza schermo", text: "Economiche e resistenti, richiedono qualche giorno di abitudine." },
      { name: "Display a penna", text: "Si disegna sullo schermo: più naturale, ma ingombra di più e costa di più." },
      { name: "Tavolette autonome", text: "Funzionano senza computer, con sistema e app di disegno integrati." },
    ],
    considerations: [
      { name: "Area attiva", text: "Più grande non è sempre meglio: deve stare comoda sulla scrivania e rispetto al monitor." },
      { name: "Penna", text: "Penna senza batteria, tasti laterali e punte di ricambio incluse sono un vantaggio." },
      { name: "Compatibilità", text: "Verificate driver per il vostro sistema e il supporto ai programmi che usate." },
      { name: "Tasti rapidi", text: "Tasti programmabili velocizzano annulla, zoom e cambio strumento." },
    ],
    buyingGuide: [
      { profile: "Primi passi nel disegno digitale", text: "Una tavoletta senza schermo di dimensione media." },
      { profile: "Illustrazione frequente", text: "Un display a penna con buona copertura colore." },
      { profile: "Firme e note durante le lezioni", text: "Una tavoletta piccola e leggera, collegabile anche al tablet." },
    ],
    faq: [
      { q: "Quanti livelli di pressione servono?", a: "Oltre 4.000 livelli la differenza è minima: conta di più la qualità della penna." },
      { q: "Funziona con smartphone e tablet?", a: "Alcuni modelli sì, con app compatibili: controllate la scheda tecnica." },
      { q: "Le punte si consumano?", a: "Sì, lentamente: è utile che ce ne siano di ricambio nella confezione." },
    ],
  },
  {
    slug: "macchine-cucire",
    reviewedAt,
    intro: [
      "Una macchina da cucire domestica permette di fare orli, sistemare abiti e realizzare piccoli progetti come tende, borse e cuscini. I modelli di oggi sono più semplici da usare e con tante funzioni anche a prezzi contenuti.",
      "Per iniziare non servono centinaia di punti: contano stabilità, regolazioni chiare e un buon trasporto del tessuto.",
    ],
    types: [
      { name: "Meccaniche", text: "Robuste e semplici, con i punti principali: ideali per iniziare e per riparazioni." },
      { name: "Elettroniche", text: "Display, molti punti e asole automatiche, per progetti più creativi." },
      { name: "Taglia e cuci", text: "Rifiniscono i bordi come nei capi industriali; affiancano la macchina da cucire." },
    ],
    considerations: [
      { name: "Asola", text: "L'asola automatica in un passaggio fa risparmiare molto tempo." },
      { name: "Infila-ago", text: "L'infila-ago automatico è comodo, soprattutto con poca vista." },
      { name: "Tessuti pesanti", text: "Per jeans e stoffe spesse servono motore robusto e piedini adatti." },
      { name: "Piedini inclusi", text: "Cerniera, orlo invisibile e bottoni sono i piedini più utili." },
    ],
    buyingGuide: [
      { profile: "Orli e riparazioni", text: "Una macchina meccanica con i punti base e asola automatica." },
      { profile: "Progetti creativi", text: "Un modello elettronico con molti punti e regolazioni fini." },
      { profile: "Abiti con finitura professionale", text: "Una macchina da cucire affiancata da una taglia e cuci." },
    ],
    faq: [
      { q: "Quanti punti servono?", a: "Per la maggior parte dei lavori bastano dritto, zig-zag, elastico e asola." },
      { q: "Che ago usare?", a: "Dipende dal tessuto: aghi universali per cotone, specifici per jeans e jersey." },
      { q: "Serve manutenzione?", a: "Pulite spesso la zona della spolina e seguite le indicazioni sulla lubrificazione." },
    ],
  },
  {
    slug: "aspirapolvere-traino",
    reviewedAt,
    intro: [
      "L'aspirapolvere a traino resta la scelta più potente per pulizie a fondo: non ha limiti di batteria, ha serbatoi capienti ed è efficace su tappeti e moquette.",
      "La scelta principale è tra modelli con sacco, più igienici da svuotare, e senza sacco, che evitano il costo dei sacchetti di ricambio.",
    ],
    types: [
      { name: "Con sacco", text: "La polvere resta chiusa nel sacco: ideali per chi soffre di allergie." },
      { name: "Senza sacco (ciclonici)", text: "Nessun ricambio da comprare, contenitore da svuotare e lavare." },
      { name: "Compatti", text: "Leggeri e piccoli, per appartamenti e chi deve portarli su per le scale." },
    ],
    considerations: [
      { name: "Filtrazione", text: "Un filtro HEPA trattiene le polveri sottili ed è importante con allergie e animali." },
      { name: "Spazzole", text: "Spazzola per parquet, turbospazzola per peli e bocchette per angoli." },
      { name: "Raggio d'azione", text: "Cavo lungo e tubo telescopico evitano di cambiare spesso presa." },
      { name: "Rumore", text: "I modelli più silenziosi si usano anche la sera senza disturbare." },
    ],
    buyingGuide: [
      { profile: "Allergie", text: "Un modello con sacco e filtro HEPA." },
      { profile: "Animali in casa", text: "Un aspirapolvere con turbospazzola per peli." },
      { profile: "Nessun costo di ricambi", text: "Un modello senza sacco con filtro lavabile." },
    ],
    faq: [
      { q: "Meglio a traino o senza filo?", a: "Il traino è più potente e non si scarica; la scopa senza filo è più comoda per la pulizia quotidiana." },
      { q: "Ogni quanto cambiare il sacco?", a: "Quando l'indicatore lo segnala: un sacco pieno riduce molto l'aspirazione." },
      { q: "I filtri si lavano?", a: "Dipende dal modello: alcuni sono lavabili, altri vanno sostituiti." },
    ],
  },
  {
    slug: "piumoni",
    reviewedAt,
    intro: [
      "Un buon piumino tiene caldo senza pesare e lascia respirare il corpo durante la notte. La differenza la fanno l'imbottitura, la grammatura e la cucitura che tiene ferma l'imbottitura.",
      "Prima di scegliere conviene pensare a quanto è riscaldata la camera e se si soffre il caldo o il freddo di notte.",
    ],
    types: [
      { name: "In piuma d'oca o d'anatra", text: "Leggeri, caldi e traspiranti; richiedono più cura nel lavaggio." },
      { name: "In fibra sintetica", text: "Anallergici, economici e lavabili in lavatrice." },
      { name: "Quattro stagioni", text: "Due piumini da unire o separare per l'inverno e le mezze stagioni." },
    ],
    considerations: [
      { name: "Grammatura", text: "Indica il calore: valori alti per camere fredde, bassi per case ben riscaldate." },
      { name: "Composizione", text: "Nei piumini naturali una percentuale alta di piumino (non piuma) significa più leggerezza." },
      { name: "Cucitura a quadri", text: "Le cuciture a quadri tengono l'imbottitura distribuita in modo uniforme." },
      { name: "Allergie", text: "Con allergie preferite fibre sintetiche anallergiche o piuma trattata e certificata." },
    ],
    buyingGuide: [
      { profile: "Camera fredda", text: "Un piumino in piuma d'oca ad alta grammatura." },
      { profile: "Allergie o bambini", text: "Un piumino sintetico lavabile in lavatrice." },
      { profile: "Tutto l'anno", text: "Un modello quattro stagioni." },
    ],
    faq: [
      { q: "Come si lava un piumino in piuma?", a: "In lavatrice capiente a bassa temperatura o in lavanderia, asciugandolo bene con palline da asciugatrice." },
      { q: "Che misura scegliere?", a: "Più largo del materasso di circa 50-60 cm, per coprire bene i lati." },
      { q: "Serve un copripiumino?", a: "Sì: protegge il piumino e si lava molto più spesso." },
    ],
  },
  {
    slug: "casseforti",
    reviewedAt,
    intro: [
      "Una cassaforte domestica protegge documenti, gioielli e contanti dai furti occasionali e, nei modelli ignifughi, anche dal fuoco. Funziona davvero solo se è ben fissata a muro o al pavimento.",
      "La scelta dipende da cosa volete conservare, da dove la installerete e dal livello di protezione che vi serve.",
    ],
    types: [
      { name: "Casseforti a mobile", text: "Si fissano dentro un armadio o al pavimento con tasselli." },
      { name: "Casseforti a muro", text: "Si murano nella parete: più protette, ma richiedono un intervento di muratura." },
      { name: "Casseforti ignifughe", text: "Proteggono documenti e supporti per un tempo certificato in caso di incendio." },
    ],
    considerations: [
      { name: "Fissaggio", text: "Una cassaforte non fissata si porta via intera: controllate i fori e i tasselli inclusi." },
      { name: "Serratura", text: "Elettronica con codice, a chiave o con impronta; meglio se con chiave di emergenza." },
      { name: "Spessore delle pareti", text: "Pareti e porta più spesse resistono meglio allo scasso." },
      { name: "Dimensioni interne", text: "Misurate i documenti in formato A4 e gli oggetti che volete conservare." },
    ],
    buyingGuide: [
      { profile: "Documenti e piccoli valori", text: "Una cassaforte elettronica da mobile, fissata con tasselli." },
      { profile: "Protezione dal fuoco", text: "Un modello ignifugo certificato." },
      { profile: "Massima sicurezza", text: "Una cassaforte a muro installata da un professionista." },
    ],
    faq: [
      { q: "Dove conviene metterla?", a: "In un punto poco visibile, fissata a una parete portante o al pavimento." },
      { q: "Cosa succede se si scaricano le batterie?", a: "Molti modelli hanno una chiave di emergenza o un contatto per batterie esterne." },
      { q: "L'assicurazione la richiede?", a: "Alcune polizze sì, con requisiti precisi: chiedete alla vostra compagnia." },
    ],
  },
  {
    slug: "cantinette-vino",
    reviewedAt,
    intro: [
      "Una cantinetta mantiene il vino a temperatura e umidità costanti, al riparo da luce e vibrazioni: è il modo più semplice per conservare bene le bottiglie in casa e servirle alla temperatura giusta.",
      "Il frigorifero di casa è troppo freddo e secco per il vino: per pochi giorni va bene, per mesi no.",
    ],
    types: [
      { name: "Monozona", text: "Una sola temperatura, ideale per conservare o per un solo tipo di vino." },
      { name: "Bizona", text: "Due scomparti a temperature diverse, per bianchi e rossi pronti da servire." },
      { name: "Da incasso", text: "Si inseriscono sotto il piano della cucina, con ventilazione frontale." },
    ],
    considerations: [
      { name: "Capacità reale", text: "Il numero di bottiglie si riferisce spesso alle bordolesi: le bottiglie più larghe riducono lo spazio." },
      { name: "Raffreddamento", text: "Il compressore raffredda meglio anche d'estate; i termoelettrici sono più silenziosi ma meno efficaci." },
      { name: "Vetro anti UV", text: "Protegge il vino dalla luce, che ne altera il gusto." },
      { name: "Rumore", text: "Se la tenete in soggiorno, controllate la rumorosità dichiarata." },
    ],
    buyingGuide: [
      { profile: "Poche bottiglie da servire", text: "Una cantinetta compatta monozona." },
      { profile: "Bianchi e rossi insieme", text: "Un modello bizona." },
      { profile: "Cucina su misura", text: "Una cantinetta da incasso sotto il piano." },
    ],
    faq: [
      { q: "A che temperatura conservare il vino?", a: "Per l'invecchiamento intorno ai 12-14 °C; per servire dipende dal tipo di vino." },
      { q: "Si può mettere in garage?", a: "Solo se la temperatura dell'ambiente resta nei limiti indicati dal produttore." },
      { q: "Le bottiglie vanno sdraiate?", a: "Sì, quelle con tappo di sughero, per mantenerlo umido." },
    ],
  },
  {
    slug: "gasatori-acqua",
    reviewedAt,
    intro: [
      "Un gasatore trasforma l'acqua del rubinetto in acqua frizzante in pochi secondi: niente più casse di bottiglie da portare a casa e molta meno plastica.",
      "Il costo di gestione dipende soprattutto dalla ricarica del cilindro di CO2 e dalla disponibilità dei ricambi nella vostra zona.",
    ],
    types: [
      { name: "Manuali", text: "Senza corrente: si preme un pulsante fino alla gasatura desiderata." },
      { name: "Elettrici", text: "Livelli di gasatura preimpostati con un tasto, risultati sempre uguali." },
      { name: "Con bottiglie in vetro", text: "Più eleganti in tavola e lavabili in lavastoviglie." },
    ],
    considerations: [
      { name: "Sistema del cilindro", text: "Verificate quale attacco usa e dove si trovano le ricariche in negozio." },
      { name: "Bottiglie", text: "Le bottiglie hanno una scadenza: controllate prezzo e disponibilità dei ricambi." },
      { name: "Livelli di gasatura", text: "Nei modelli elettrici si sceglie tra leggermente frizzante e molto gasata." },
      { name: "Ingombro", text: "Misurate lo spazio sul piano di lavoro, cilindro compreso." },
    ],
    buyingGuide: [
      { profile: "Acqua frizzante ogni giorno", text: "Un gasatore con cilindri facili da ricaricare vicino a casa." },
      { profile: "Comodità", text: "Un modello elettrico con livelli preimpostati." },
      { profile: "Tavola elegante", text: "Un gasatore con bottiglie in vetro." },
    ],
    faq: [
      { q: "Quanti litri fa un cilindro?", a: "Dipende dal cilindro e dal livello di gasatura; i produttori indicano un valore indicativo." },
      { q: "Si possono gasare altre bevande?", a: "Di solito solo acqua: aggiungete sciroppi e aromi dopo la gasatura." },
      { q: "Conviene rispetto all'acqua in bottiglia?", a: "Per chi beve molta acqua frizzante sì, oltre a ridurre plastica e trasporto." },
    ],
  },
  {
    slug: "multicooker",
    reviewedAt,
    intro: [
      "Un multicooker riunisce in un solo apparecchio pentola a pressione, cottura lenta, riso, yogurt e spesso anche frittura ad aria. Si mettono gli ingredienti, si sceglie il programma e si può fare altro.",
      "È particolarmente utile per legumi, stufati, zuppe e piatti unici, che cuoce in meno tempo e senza controllare il fornello.",
    ],
    types: [
      { name: "Pentole a pressione elettriche", text: "Cotture veloci di legumi, carni e risotti, con programmi automatici." },
      { name: "Slow cooker", text: "Cottura lenta a bassa temperatura per stufati e ragù, anche per tutto il giorno." },
      { name: "Multicooker con coperchio friggitrice", text: "Aggiungono gratinatura e frittura ad aria." },
    ],
    considerations: [
      { name: "Capacità", text: "3 litri per una o due persone, 5-6 litri per una famiglia." },
      { name: "Pentola interna", text: "In acciaio è più durevole; antiaderente è più facile da pulire." },
      { name: "Sicurezza", text: "Valvole di sicurezza e blocco del coperchio sotto pressione sono indispensabili." },
      { name: "Partenza ritardata", text: "Permette di trovare la cena pronta al rientro." },
    ],
    buyingGuide: [
      { profile: "Legumi e piatti unici", text: "Una pentola a pressione elettrica da 5-6 litri." },
      { profile: "Cucina lenta", text: "Uno slow cooker capiente." },
      { profile: "Un solo apparecchio per tutto", text: "Un multicooker con coperchio per frittura ad aria." },
    ],
    faq: [
      { q: "È sicura la pressione elettrica?", a: "Sì, se si seguono le istruzioni: il coperchio resta bloccato finché c'è pressione." },
      { q: "Si può fare il risotto?", a: "Sì, molti modelli hanno un programma dedicato e non serve mescolare." },
      { q: "Consuma molto?", a: "Meno di un fornello acceso a lungo, perché la cottura è chiusa e più rapida." },
    ],
  },
  {
    slug: "gelatiere",
    reviewedAt,
    intro: [
      "Con una gelatiera si prepara gelato in casa scegliendo ingredienti, zuccheri e gusti: dal fiordilatte ai sorbetti di frutta, fino a versioni senza lattosio.",
      "La differenza principale è tra gelatiere con compressore, che raffreddano da sole, e modelli con cestello da tenere in freezer prima dell'uso.",
    ],
    types: [
      { name: "Con cestello refrigerante", text: "Economiche: il cestello va messo in freezer molte ore prima." },
      { name: "Con compressore", text: "Pronte in ogni momento e capaci di più gelati di seguito." },
      { name: "Macchine per gelato da cialde o capsule", text: "Porzioni singole veloci, con meno libertà sulle ricette." },
    ],
    considerations: [
      { name: "Compressore", text: "Se fate gelato spesso, il compressore elimina l'attesa del cestello." },
      { name: "Capacità", text: "Indica il gelato pronto: circa 1 litro basta per 4-6 persone." },
      { name: "Pulizia", text: "Cestello e pala estraibili si lavano molto più facilmente." },
      { name: "Ingombro", text: "I modelli a compressore sono pesanti e occupano spazio fisso." },
    ],
    buyingGuide: [
      { profile: "Gelato qualche volta d'estate", text: "Una gelatiera con cestello refrigerante." },
      { profile: "Gelato tutto l'anno", text: "Una gelatiera con compressore." },
      { profile: "Famiglia numerosa", text: "Un modello con compressore da oltre un litro." },
    ],
    faq: [
      { q: "Quanto ci vuole a fare il gelato?", a: "In genere tra i 30 e i 60 minuti, più l'eventuale raffreddamento del cestello." },
      { q: "Si conserva in freezer?", a: "Sì, ma il gelato fatto in casa indurisce: toglietelo qualche minuto prima di servirlo." },
      { q: "Si possono fare sorbetti?", a: "Sì, con frutta, acqua e zucchero, anche senza latte." },
    ],
  },
  {
    slug: "montalatte",
    reviewedAt,
    intro: [
      "Un montalatte elettrico prepara in un minuto schiuma calda o fredda per cappuccino, latte macchiato e cioccolata, anche con una macchina da caffè senza lancia vapore.",
      "I modelli a induzione sono più facili da pulire, quelli con frusta magnetica sono i più diffusi e convenienti.",
    ],
    types: [
      { name: "Con frusta magnetica", text: "Compatti e semplici: schiuma calda, fredda e latte caldo." },
      { name: "A induzione", text: "Bricco lavabile in lavastoviglie e più funzioni, anche per cioccolata." },
      { name: "Montalatte a mano", text: "Frustini a batteria economici, senza riscaldamento." },
    ],
    considerations: [
      { name: "Capacità", text: "Distinguete tra capacità per la schiuma e per il latte caldo." },
      { name: "Schiuma fredda", text: "Utile d'estate per cappuccini freddi e bevande al latte." },
      { name: "Pulizia", text: "L'interno antiaderente o il bricco lavabile in lavastoviglie fanno risparmiare tempo." },
      { name: "Latti vegetali", text: "Alcuni montano meglio di altri: verificate le indicazioni del produttore." },
    ],
    buyingGuide: [
      { profile: "Un cappuccino al giorno", text: "Un montalatte con frusta magnetica." },
      { profile: "Più bevande e pulizia facile", text: "Un modello a induzione con bricco lavabile." },
      { profile: "Latte vegetale", text: "Un montalatte con programma dedicato o buone recensioni sulla schiuma vegetale." },
    ],
    faq: [
      { q: "Che latte monta meglio?", a: "Il latte intero freddo di frigorifero dà la schiuma più cremosa." },
      { q: "Funziona con il latte di soia?", a: "Sì, soprattutto con le versioni barista pensate per la schiuma." },
      { q: "Come si pulisce?", a: "Subito dopo l'uso, con acqua tiepida, prima che il latte si attacchi." },
    ],
  },
  {
    slug: "panche-allenamento",
    reviewedAt,
    intro: [
      "Una panca regolabile moltiplica gli esercizi possibili con manubri e bilanciere: distensioni, rematori, esercizi per spalle e addominali, tutti in poco spazio.",
      "Prima delle regolazioni conta la stabilità: una panca che oscilla sotto carico è scomoda e pericolosa.",
    ],
    types: [
      { name: "Panche piane", text: "Semplici e stabilissime, per distensioni e lavoro di base." },
      { name: "Panche regolabili", text: "Schienale inclinabile e spesso declinabile, per allenamenti completi." },
      { name: "Panche pieghevoli", text: "Si chiudono e si ripongono, ideali per stanze piccole." },
    ],
    considerations: [
      { name: "Carico massimo", text: "Deve superare il vostro peso più il carico che solleverete." },
      { name: "Regolazioni", text: "Più inclinazioni dello schienale permettono più esercizi; utile anche la seduta regolabile." },
      { name: "Imbottitura", text: "Un'imbottitura spessa e rivestimento resistente durano di più." },
      { name: "Fermapiedi", text: "Il fermapiedi serve per esercizi declinati e addominali." },
    ],
    buyingGuide: [
      { profile: "Allenamento con manubri", text: "Una panca regolabile con più inclinazioni." },
      { profile: "Poco spazio", text: "Una panca pieghevole con ruote per spostarla." },
      { profile: "Carichi pesanti", text: "Una panca robusta con carico massimo elevato." },
    ],
    faq: [
      { q: "Serve anche il rack?", a: "Solo se volete usare il bilanciere con carichi importanti: per i manubri basta la panca." },
      { q: "Quanto spazio occupa?", a: "Circa 1,3 metri di lunghezza, più lo spazio per muovere i pesi ai lati." },
      { q: "Va bene per gli addominali?", a: "Sì, soprattutto i modelli declinabili con fermapiedi." },
    ],
  },
  {
    slug: "tavole-sup",
    reviewedAt,
    intro: [
      "Il SUP gonfiabile si porta nel bagagliaio come uno zaino e in pochi minuti diventa una tavola rigida per pagaiare in mare o al lago. È uno sport adatto a tutte le età e facile da imparare con acqua calma.",
      "Le tavole complete includono pagaia, pompa, leash e zaino: conviene comunque controllare la qualità di ogni accessorio.",
    ],
    types: [
      { name: "All-round", text: "Larghe e stabili, perfette per iniziare e per escursioni tranquille." },
      { name: "Touring", text: "Più lunghe e affusolate, per percorrere distanze maggiori con meno fatica." },
      { name: "Yoga e famiglia", text: "Molto larghe e stabili, per fare esercizi o salire in due." },
    ],
    considerations: [
      { name: "Portata", text: "Scegliete una portata ben superiore al peso di chi la userà." },
      { name: "Dimensioni", text: "Più larghezza significa più stabilità; più lunghezza più velocità." },
      { name: "Costruzione", text: "La doppia camera o il drop-stitch rinforzato rendono la tavola più rigida." },
      { name: "Accessori", text: "Pompa con manometro, pagaia regolabile e leash sono essenziali." },
    ],
    buyingGuide: [
      { profile: "Principianti", text: "Una tavola all-round larga con kit completo." },
      { profile: "Escursioni lunghe", text: "Una tavola touring più lunga e rigida." },
      { profile: "Due persone o yoga", text: "Una tavola molto larga con portata elevata." },
    ],
    faq: [
      { q: "A che pressione si gonfia?", a: "Quella indicata dal produttore, di solito tra 12 e 15 PSI." },
      { q: "Serve il giubbotto salvagente?", a: "È consigliato, insieme al leash, soprattutto lontano dalla riva." },
      { q: "Come si conserva?", a: "Sciacquata, asciutta e lontana dal sole; si può tenere sgonfia nello zaino." },
    ],
  },
  {
    slug: "binocoli",
    reviewedAt,
    intro: [
      "Un buon binocolo avvicina panorami, animali, eventi sportivi e cielo stellato. Due numeri ne descrivono il carattere: l'ingrandimento e il diametro delle lenti frontali, come in 8x42 o 10x50.",
      "Più ingrandimento non significa sempre vedere meglio: l'immagine trema di più ed è più difficile seguire ciò che si osserva.",
    ],
    types: [
      { name: "Compatti", text: "Leggeri e tascabili, per viaggi, concerti ed escursioni." },
      { name: "Per uso generale", text: "Formati come 8x42 o 10x42, il miglior compromesso per natura e birdwatching." },
      { name: "Grandi e luminosi", text: "Lenti da 50 mm o più, per l'alba, il tramonto e l'astronomia." },
    ],
    considerations: [
      { name: "Ingrandimento", text: "8x è stabile e ha un campo visivo ampio; 10x avvicina di più ma trema di più." },
      { name: "Luminosità", text: "Lenti frontali più grandi raccolgono più luce, ma aumentano il peso." },
      { name: "Prismi e trattamenti", text: "Prismi BaK-4 e lenti multitrattate danno immagini più nitide e contrastate." },
      { name: "Impermeabilità", text: "I modelli impermeabili e riempiti di azoto non si appannano dentro." },
    ],
    buyingGuide: [
      { profile: "Escursioni e viaggi", text: "Un binocolo compatto 8x25 o 10x25." },
      { profile: "Birdwatching", text: "Un 8x42 impermeabile con buon campo visivo." },
      { profile: "Cielo e luce scarsa", text: "Un 10x50 o un modello con obiettivi grandi, su treppiede." },
    ],
    faq: [
      { q: "Cosa significa 10x42?", a: "Ingrandisce 10 volte e ha lenti frontali di 42 mm di diametro." },
      { q: "Chi porta gli occhiali può usarlo?", a: "Sì, con oculari a lunga estrazione pupillare e conchiglie ripiegabili." },
      { q: "Serve un treppiede?", a: "Oltre i 10 ingrandimenti o per osservazioni lunghe aiuta molto." },
    ],
  },
  {
    slug: "frigoriferi-portatili",
    reviewedAt,
    intro: [
      "Un frigorifero portatile mantiene freschi cibo e bevande in auto, in campeggio, in barca o in camper. I modelli a compressore funzionano come un vero frigorifero, anche con temperature esterne alte.",
      "Le borse termoelettriche sono più economiche, ma raffreddano solo di qualche decina di gradi rispetto all'ambiente.",
    ],
    types: [
      { name: "A compressore", text: "Raffreddano davvero, anche sotto zero, con consumi contenuti." },
      { name: "Termoelettrici", text: "Leggeri ed economici, adatti a gite in giornata." },
      { name: "Ad assorbimento", text: "Silenziosi e alimentabili anche a gas, tipici dei camper." },
    ],
    considerations: [
      { name: "Alimentazione", text: "12 V per l'auto, 230 V per la casa; alcuni hanno anche batteria integrata." },
      { name: "Protezione batteria", text: "Evita di scaricare la batteria dell'auto a motore spento." },
      { name: "Capacità", text: "Valutate se deve contenere bottiglie da 1,5 litri in piedi." },
      { name: "Doppia zona", text: "Un vano frigo e uno freezer sono utili nei viaggi lunghi." },
    ],
    buyingGuide: [
      { profile: "Gite in giornata", text: "Una borsa termoelettrica a 12 V." },
      { profile: "Campeggio e viaggi lunghi", text: "Un frigorifero a compressore con protezione della batteria." },
      { profile: "Camper e barca", text: "Un modello a compressore a doppia zona, collegabile anche a pannelli solari." },
    ],
    faq: [
      { q: "Consuma molto la batteria dell'auto?", a: "I modelli a compressore consumano poco, e la protezione batteria li spegne in tempo." },
      { q: "Può fare da freezer?", a: "I modelli a compressore sì; i termoelettrici no." },
      { q: "Si può collegare a una power station?", a: "Sì, ed è una soluzione comune per il campeggio senza corrente." },
    ],
  },
  {
    slug: "levigatrici",
    reviewedAt,
    intro: [
      "La levigatrice rende lisce superfici in legno, toglie vecchie vernici e prepara i mobili alla verniciatura con molta meno fatica della carta abrasiva a mano.",
      "Ogni forma ha il suo lavoro: le roto-orbitali sono le più versatili, le orbitali rifiniscono, quelle a nastro asportano molto materiale.",
    ],
    types: [
      { name: "Roto-orbitali", text: "Le più versatili: asportano bene e lasciano una finitura uniforme." },
      { name: "Orbitali e palmari", text: "Piccole e precise, per rifiniture e angoli." },
      { name: "A nastro", text: "Molto aggressive, per superfici grandi e vernici spesse." },
    ],
    considerations: [
      { name: "Aspirazione", text: "Un buon sacchetto o il collegamento a un aspiratore riducono la polvere." },
      { name: "Velocità regolabile", text: "Permette di adattarsi a legno, vernice e materiali delicati." },
      { name: "Vibrazioni", text: "Impugnature morbide e basse vibrazioni contano nei lavori lunghi." },
      { name: "Fogli abrasivi", text: "Verificate che i ricambi siano facili da trovare." },
    ],
    buyingGuide: [
      { profile: "Restauro di mobili", text: "Una roto-orbitale con velocità regolabile e aspirazione." },
      { profile: "Piccole rifiniture", text: "Una levigatrice palmare o delta." },
      { profile: "Superfici grandi", text: "Una levigatrice a nastro." },
    ],
    faq: [
      { q: "Che grana usare?", a: "Si parte da grana grossa per asportare e si sale per rifinire." },
      { q: "Serve una mascherina?", a: "Sì, la polvere di legno e vernice va evitata, anche con aspirazione." },
      { q: "A batteria basta?", a: "Per lavori brevi sì; per restauri lunghi conviene il filo." },
    ],
  },
  {
    slug: "seghetti-alternativi",
    reviewedAt,
    intro: [
      "Il seghetto alternativo è l'elettroutensile più versatile per tagliare legno, pannelli, plastica e metallo sottile, sia in linea retta sia in curva.",
      "Con la lama giusta e un buon pendolamento si ottengono tagli puliti anche senza esperienza.",
    ],
    types: [
      { name: "A filo", text: "Potenza costante e prezzo contenuto, per il laboratorio di casa." },
      { name: "A batteria", text: "Liberi dal cavo, comodi in cantiere e in giardino." },
      { name: "Con impugnatura a staffa o a fungo", text: "Due stili di presa: la staffa è più comune, il fungo più preciso nelle curve." },
    ],
    considerations: [
      { name: "Pendolamento", text: "Il movimento oscillante della lama velocizza i tagli nel legno." },
      { name: "Cambio lama", text: "L'attacco senza attrezzi rende rapido il cambio." },
      { name: "Base inclinabile", text: "Serve per i tagli obliqui, fino a 45°." },
      { name: "Soffiatore e luce", text: "Tengono visibile la linea di taglio." },
    ],
    buyingGuide: [
      { profile: "Lavori occasionali in casa", text: "Un seghetto a filo con pendolamento." },
      { profile: "Più attrezzi a batteria", text: "Un seghetto della stessa piattaforma di batterie." },
      { profile: "Tagli curvi precisi", text: "Un modello con buona stabilità e lame sottili." },
    ],
    faq: [
      { q: "Che lama usare?", a: "Lame a denti grossi per legno veloce, fini per tagli puliti, specifiche per metallo." },
      { q: "Come evitare le scheggiature?", a: "Nastro di carta sulla linea di taglio e lame per tagli fini." },
      { q: "Taglia anche le piastrelle?", a: "Con lame specifiche alcuni materiali sì, ma per le piastrelle è meglio un tagliapiastrelle." },
    ],
  },
  {
    slug: "bidoni-aspiratutto",
    reviewedAt,
    intro: [
      "Il bidone aspiratutto aspira polvere, calcinacci, segatura e liquidi dove un normale aspirapolvere si rovinerebbe: garage, cantina, laboratorio, auto e cantieri di casa.",
      "Collegato agli elettroutensili, raccoglie la polvere direttamente mentre si taglia o si leviga.",
    ],
    types: [
      { name: "Compatti", text: "15-20 litri, facili da riporre, per auto e piccoli lavori." },
      { name: "Medi", text: "25-30 litri, il formato più versatile per casa e laboratorio." },
      { name: "Con presa per elettroutensili", text: "Si accendono insieme all'attrezzo collegato." },
    ],
    considerations: [
      { name: "Filtro", text: "Un filtro lavabile o con pulizia automatica mantiene costante l'aspirazione." },
      { name: "Capacità", text: "Un bidone più grande si svuota meno spesso ma ingombra di più." },
      { name: "Soffiaggio", text: "La funzione soffiante serve per foglie e polvere negli angoli." },
      { name: "Accessori", text: "Bocchette per liquidi, lancia piatta e tubo lungo sono i più utili." },
    ],
    buyingGuide: [
      { profile: "Pulizia dell'auto", text: "Un bidone compatto con bocchette sottili." },
      { profile: "Laboratorio e fai da te", text: "Un modello con presa per elettroutensili." },
      { profile: "Lavori di ristrutturazione", text: "Un bidone grande con filtro robusto." },
    ],
    faq: [
      { q: "Si può aspirare acqua?", a: "Sì, se il modello lo prevede: si toglie il filtro carta o si usa quello per liquidi." },
      { q: "Va bene per la cenere?", a: "Solo cenere fredda e con filtri adatti; esistono aspiracenere dedicati." },
      { q: "Sostituisce l'aspirapolvere di casa?", a: "No: è più rumoroso e ingombrante, ma molto più robusto." },
    ],
  },
  {
    slug: "spazzole-asciugacapelli",
    reviewedAt,
    intro: [
      "Le spazzole ad aria calda e i multistyler asciugano e modellano i capelli contemporaneamente: volume alla radice, punte morbide e onde, senza alternare phon e spazzola.",
      "Danno il meglio su capelli lunghi e medi; per asciugature rapide di capelli molto folti il phon resta più veloce.",
    ],
    types: [
      { name: "Spazzole rotanti o volumizzanti", text: "Asciugano e danno volume in un solo gesto." },
      { name: "Multistyler", text: "Più accessori intercambiabili: spazzola, arricciacapelli e diffusore." },
      { name: "Spazzole lisciaticapelli", text: "Per lisciare in modo più delicato di una piastra." },
    ],
    considerations: [
      { name: "Temperature", text: "Più livelli, compresa l'aria fredda, proteggono i capelli." },
      { name: "Ioni", text: "La tecnologia agli ioni riduce l'effetto crespo." },
      { name: "Peso", text: "Una spazzola leggera stanca meno il braccio." },
      { name: "Accessori", text: "Scegliete in base all'acconciatura che fate davvero ogni giorno." },
    ],
    buyingGuide: [
      { profile: "Volume e piega veloce", text: "Una spazzola volumizzante ad aria calda." },
      { profile: "Acconciature diverse", text: "Un multistyler con più accessori." },
      { profile: "Capelli crespi", text: "Una spazzola lisciante con ioni e temperatura moderata." },
    ],
    faq: [
      { q: "Si usa sui capelli bagnati?", a: "Meglio tamponarli e asciugarli in parte prima, per ridurre tempi e calore." },
      { q: "Rovina i capelli?", a: "Con temperature moderate e un termoprotettore il rischio si riduce molto." },
      { q: "Sostituisce il phon?", a: "Per molte persone sì, ma su capelli molto folti è più lenta." },
    ],
  },
  {
    slug: "sveglie-luce",
    reviewedAt,
    intro: [
      "Una sveglia a luce aumenta gradualmente la luminosità prima dell'orario impostato, simulando l'alba: il risveglio è più graduale, soprattutto nei mesi in cui ci si alza al buio.",
      "Molti modelli aggiungono suoni naturali, radio e simulazione del tramonto per rilassarsi prima di dormire.",
    ],
    types: [
      { name: "Sveglie a luce essenziali", text: "Simulazione dell'alba e qualche suono, a prezzi contenuti." },
      { name: "Sveglie con radio e tramonto", text: "Più suoni, radio FM e luce che cala la sera." },
      { name: "Sveglie smart", text: "Si gestiscono dall'app e si integrano con la casa connessa." },
    ],
    considerations: [
      { name: "Luminosità massima", text: "Una luce intensa rende più efficace il risveglio graduale." },
      { name: "Durata dell'alba", text: "Regolabile, di solito tra 10 e 40 minuti." },
      { name: "Display", text: "Uno schermo che si spegne o si attenua non disturba il sonno." },
      { name: "Suoni", text: "Scegliete suoni piacevoli o la radio, per non svegliarvi di soprassalto." },
    ],
    buyingGuide: [
      { profile: "Risvegli invernali difficili", text: "Una sveglia a luce con luminosità elevata." },
      { profile: "Addormentarsi meglio", text: "Un modello con simulazione del tramonto." },
      { profile: "Camera condivisa", text: "Una sveglia con luce efficace e volume basso o solo luce." },
    ],
    faq: [
      { q: "Funziona davvero?", a: "Molte persone trovano più semplice svegliarsi con la luce graduale, soprattutto in inverno." },
      { q: "È una lampada per la terapia della luce?", a: "No: per la terapia della luce servono lampade specifiche, da usare con il consiglio di un medico." },
      { q: "Si usa anche come lampada da lettura?", a: "Molti modelli sì, con luminosità regolabile." },
    ],
  },
  {
    slug: "visori-vr",
    reviewedAt,
    intro: [
      "I visori per la realtà virtuale portano dentro giochi, allenamenti e video a 360 gradi. Quelli autonomi funzionano senza cavi né computer, e molti si collegano anche al PC per titoli più complessi.",
      "Prima di comprare conviene guardare il catalogo di giochi e app disponibili, oltre alla comodità per sessioni lunghe.",
    ],
    types: [
      { name: "Visori autonomi", text: "Tutto integrato: si accendono e si gioca, anche in salotto." },
      { name: "Visori per console", text: "Si collegano alla console e sfruttano il suo catalogo VR." },
      { name: "Visori per PC", text: "Massima qualità grafica, ma richiedono un PC potente." },
    ],
    considerations: [
      { name: "Catalogo", text: "Verificate che ci siano i giochi e le app che vi interessano." },
      { name: "Comfort", text: "Peso, distribuzione e imbottitura contano più della risoluzione nelle sessioni lunghe." },
      { name: "Occhiali", text: "Controllate lo spazio per occhiali o la disponibilità di lenti graduate." },
      { name: "Spazio", text: "Per giocare in piedi serve un'area libera di almeno 2 x 2 metri." },
    ],
    buyingGuide: [
      { profile: "Prima esperienza VR", text: "Un visore autonomo con catalogo ampio." },
      { profile: "Possessori di console", text: "Il visore compatibile con la vostra console." },
      { profile: "Simulatori su PC", text: "Un visore per PC ad alta risoluzione, o uno autonomo collegabile via cavo." },
    ],
    faq: [
      { q: "Dà nausea?", a: "Ad alcune persone, soprattutto all'inizio: partite da giochi con movimento lento e sessioni brevi." },
      { q: "Da che età si può usare?", a: "Seguite l'età minima indicata dal produttore, spesso intorno ai 10-13 anni." },
      { q: "Serve un abbonamento?", a: "No, ma alcuni servizi di giochi e fitness sono a pagamento." },
    ],
  },
  {
    slug: "microfoni-usb",
    reviewedAt,
    intro: [
      "Un microfono USB migliora subito la voce in videochiamate, podcast, streaming e lezioni online: si collega al computer e funziona senza schede audio o mixer.",
      "Più del prezzo conta l'ambiente: un buon microfono in una stanza rimbombante si sente comunque male.",
    ],
    types: [
      { name: "A condensatore da tavolo", text: "Voce ricca e dettagliata, ideali in stanze silenziose." },
      { name: "Dinamici USB", text: "Captano meno i rumori di fondo: adatti a stanze non trattate." },
      { name: "Microfoni ibridi USB e XLR", text: "Si collegano al PC oggi e a un'interfaccia audio domani." },
    ],
    considerations: [
      { name: "Diagramma polare", text: "Cardioide per una voce sola; omnidirezionale o bidirezionale per più persone." },
      { name: "Uscita cuffie", text: "Permette di ascoltarsi senza ritardo mentre si parla." },
      { name: "Supporto e antivibrazione", text: "Un braccio o un supporto antishock riducono i colpi sulla scrivania." },
      { name: "Comandi", text: "Mute e volume sul microfono sono comodi durante le dirette." },
    ],
    buyingGuide: [
      { profile: "Videochiamate e lezioni", text: "Un microfono USB cardioide semplice da usare." },
      { profile: "Streaming in stanza rumorosa", text: "Un microfono dinamico USB." },
      { profile: "Podcast con crescita futura", text: "Un microfono ibrido USB e XLR." },
    ],
    faq: [
      { q: "Serve un filtro antipop?", a: "Aiuta a ridurre le consonanti esplosive, soprattutto con i microfoni a condensatore." },
      { q: "Funziona con il Mac e con la console?", a: "Quasi sempre con il computer; con le console dipende dal modello." },
      { q: "A che distanza parlare?", a: "In genere a 10-20 cm, frontalmente o di lato secondo il modello." },
    ],
  },
  {
    slug: "giochi-da-tavolo",
    reviewedAt,
    intro: [
      "I giochi da tavolo sono tornati protagonisti delle serate in famiglia e tra amici: dai giochi di parole e di carte veloci alle sfide di strategia che durano tutta la sera.",
      "Il gioco giusto dipende soprattutto da quante persone giocano, da quanto tempo avete e da quanta voglia c'è di imparare regole nuove.",
    ],
    types: [
      { name: "Party game", text: "Regole in pochi minuti, ideali per gruppi numerosi e feste." },
      { name: "Giochi per famiglie", text: "Adatti anche ai bambini, con partite di 30-45 minuti." },
      { name: "Giochi di strategia", text: "Più profondi e lunghi, per appassionati e serate dedicate." },
    ],
    considerations: [
      { name: "Numero di giocatori", text: "Controllate il numero minimo e massimo, e con quanti giocatori rende meglio." },
      { name: "Età consigliata", text: "Indica la complessità delle regole, non solo i contenuti." },
      { name: "Durata", text: "Un gioco breve si rigioca volentieri; uno lungo richiede una serata intera." },
      { name: "Lingua", text: "Scegliete l'edizione italiana se le carte contengono testo." },
    ],
    buyingGuide: [
      { profile: "Serate con tanti amici", text: "Un party game veloce e divertente." },
      { profile: "Famiglia con bambini", text: "Un gioco per famiglie con regole semplici." },
      { profile: "Appassionati di strategia", text: "Un gioco di strategia con buona rigiocabilità." },
    ],
    faq: [
      { q: "Esistono giochi per due?", a: "Sì, molti giochi funzionano bene in due e alcuni sono pensati solo per coppie." },
      { q: "Ci sono giochi cooperativi?", a: "Sì: si vince o si perde tutti insieme contro il gioco, ottimi con i bambini." },
      { q: "Le espansioni servono?", a: "No: aggiungono varietà, ma il gioco base è completo." },
    ],
  },
  {
    slug: "tiragraffi",
    reviewedAt,
    intro: [
      "Il tiragraffi soddisfa un bisogno naturale del gatto: farsi le unghie, arrampicarsi e osservare la casa dall'alto. Un albero ben fatto salva divani e tende.",
      "Il gatto lo userà davvero se è stabile, alto abbastanza e messo nel posto giusto, vicino a dove passa più tempo.",
    ],
    types: [
      { name: "Tiragraffi a colonna o tappetino", text: "Piccoli ed economici, da mettere vicino ai mobili da proteggere." },
      { name: "Alberi per gatti", text: "Più piani, cucce e piattaforme per arrampicarsi e riposare." },
      { name: "Tiragraffi a soffitto o a parete", text: "Sfruttano lo spazio verticale con un ingombro ridotto." },
    ],
    considerations: [
      { name: "Stabilità", text: "Un albero che oscilla spaventa il gatto: base larga e fissaggio a muro per i modelli alti." },
      { name: "Sisal naturale", text: "Le colonne in sisal sono le più gradite e resistenti." },
      { name: "Dimensioni delle cucce", text: "Per gatti grandi controllate misure di cucce e piattaforme." },
      { name: "Parti sostituibili", text: "Colonne e cuscini sostituibili allungano la vita dell'albero." },
    ],
    buyingGuide: [
      { profile: "Gattino o spazio ridotto", text: "Un tiragraffi a colonna o un albero basso." },
      { profile: "Più gatti", text: "Un albero alto con più piattaforme e cucce." },
      { profile: "Gatti grandi", text: "Un albero robusto con colonne spesse e cucce ampie." },
    ],
    faq: [
      { q: "Come convincere il gatto a usarlo?", a: "Mettetelo vicino al suo posto preferito e strofinatelo con erba gatta." },
      { q: "Quante colonne servono?", a: "Almeno una alta abbastanza da permettere al gatto di stirarsi in piedi." },
      { q: "Quando va sostituito?", a: "Quando il sisal è consumato: in molti modelli basta cambiare la colonna." },
    ],
  },
];
