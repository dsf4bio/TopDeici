// Categorie aggiunte a novembre 2026. Stesso formato di categorie.ts:
// slug, nome, descrizione breve, caratteristiche "chiave:Etichetta:unità" separate da "|".

export type Row = [slug: string, name: string, summary: string, specs: string];

export const EXTRA: Record<string, Row[]> = {
  animali: [
    ["fontanelle-gatti", "Fontanelle per gatti", "Fontanelle filtranti che invogliano gatti e cani a bere di più, confrontate su capacità, silenziosità e facilità di pulizia.", "capacita:Capacità:L|materiale:Materiale|filtro:Filtro|senza-fili:Pompa senza fili"],
    ["distributori-cibo-animali", "Distributori automatici di cibo", "Mangiatoie programmabili per crocchette, per pasti regolari anche quando non siete in casa.", "capacita:Capacità:L|pasti:Pasti al giorno|app:App|alimentazione:Alimentazione"],
    ["tosatrici-animali", "Tosatrici per animali", "Tosatrici per cani e gatti da usare a casa, scelte per silenziosità, lame e autonomia della batteria.", "lame:Lame|autonomia:Autonomia:min|rumore:Rumore|pettini:Pettini inclusi"],
    ["cucce-cani", "Cucce e letti per cani", "Letti ortopedici e cucce imbottite per il riposo del cane, confrontati su supporto, misure e lavabilità.", "misura:Misura|imbottitura:Imbottitura|sfoderabile:Sfoderabile|antiscivolo:Fondo antiscivolo"],
    ["telecamere-animali", "Telecamere per animali", "Videocamere per controllare cani e gatti a distanza, parlare con loro e, in alcuni modelli, lanciare snack.", "risoluzione:Risoluzione|audio:Audio bidirezionale|snack:Lancia snack|visione-notturna:Visione notturna"],
    ["trasportini-animali", "Trasportini e passeggini per animali", "Trasportini, borse e passeggini per portare gatti e cani piccoli dal veterinario o in viaggio.", "tipo:Tipo|peso-max:Peso massimo:kg|omologato:Adatto all'aereo|pieghevole:Pieghevole"],
  ],
  bambini: [
    ["passeggini", "Passeggini", "Passeggini leggeri, trio e sistemi modulari per i primi anni, confrontati su peso, chiusura e comfort.", "peso:Peso:kg|eta:Età|chiusura:Chiusura|reclinabile:Schienale reclinabile"],
    ["baby-monitor", "Baby monitor", "Monitor audio e video per controllare il sonno del bambino da un'altra stanza, con o senza app.", "tipo:Tipo|schermo:Schermo:pollici|portata:Portata:m|visione-notturna:Visione notturna"],
    ["tiralatte", "Tiralatte elettrici", "Tiralatte singoli, doppi e indossabili per l'allattamento, valutati per comfort, silenziosità e portabilità.", "tipo:Tipo|livelli:Livelli di aspirazione|batteria:Batteria|rumore:Rumore"],
    ["sterilizzatori-biberon", "Sterilizzatori e scaldabiberon", "Sterilizzatori a vapore e scaldabiberon per preparare pappe e biberon in sicurezza e in pochi minuti.", "funzioni:Funzioni|capacita:Biberon contenuti|tempo:Tempo ciclo:min|asciugatura:Asciugatura"],
    ["seggioloni", "Seggioloni pappa", "Seggioloni fissi ed evolutivi per i pasti del bambino, confrontati su regolazioni, pulizia e ingombro.", "eta:Età|regolazioni:Regolazioni|pieghevole:Pieghevole|vassoio:Vassoio"],
    ["culle-co-sleeping", "Culle co-sleeping e lettini da viaggio", "Culle da affiancare al letto e lettini pieghevoli per far dormire il neonato vicino ai genitori e in viaggio.", "tipo:Tipo|eta:Età|altezze:Altezze regolabili|materasso:Materasso incluso"],
    ["marsupi", "Marsupi ergonomici", "Marsupi e fasce per portare il bambino a contatto, scelti per ergonomia, posizioni e traspirabilità.", "eta:Età|posizioni:Posizioni|peso-max:Peso massimo:kg|tessuto:Tessuto"],
    ["biciclette-bambini", "Biciclette per bambini", "Bici senza pedali e biciclette per bambini dai 2 anni in su, confrontate su misure, peso e sicurezza.", "ruote:Ruote:pollici|eta:Età|peso:Peso:kg|freni:Freni"],
  ],
  salute: [
    ["misuratori-pressione", "Misuratori di pressione", "Sfigmomanometri automatici da braccio e da polso per controllare la pressione a casa con misure affidabili.", "tipo:Tipo|bracciale:Bracciale|memoria:Memorie|validato:Validazione clinica"],
    ["aerosol", "Aerosol", "Apparecchi per aerosolterapia a pistone e a ultrasuoni per adulti e bambini, confrontati su velocità e silenziosità.", "tecnologia:Tecnologia|rumore:Rumore|ampolla:Ampolla|portatile:Portatile"],
    ["elettrostimolatori", "Elettrostimolatori TENS ed EMS", "Elettrostimolatori per alleviare il dolore (TENS) e per il tono muscolare (EMS), con programmi preimpostati.", "programmi:Programmi|canali:Canali|elettrodi:Elettrodi inclusi|batteria:Batteria"],
    ["termofori", "Termofori e cuscini riscaldanti", "Termofori elettrici per collo, schiena e pancia, con livelli di calore e spegnimento automatico.", "zona:Zona|livelli:Livelli di calore|spegnimento:Spegnimento automatico|lavabile:Lavabile"],
  ],
  casa: [
    ["stufette-elettriche", "Stufette elettriche", "Termoventilatori, radiatori a olio e stufette ceramiche per scaldare una stanza velocemente quando serve.", "tipo:Tipo|potenza:Potenza:W|termostato:Termostato|sicurezza:Sicurezza"],
    ["scaldasonno", "Scaldasonno e coperte elettriche", "Scaldasonno e coperte riscaldate per andare a letto al caldo spendendo poco in elettricità.", "misura:Misura|livelli:Livelli|zone:Zone|spegnimento:Spegnimento automatico"],
    ["lavapavimenti", "Lavapavimenti senza filo", "Lavasciuga che aspirano e lavano in un solo passaggio, per pavimenti puliti senza secchio e mocio.", "autonomia:Autonomia:min|serbatoio:Serbatoio:ml|autopulizia:Autopulizia|peso:Peso:kg"],
    ["ferri-da-stiro", "Ferri da stiro e generatori di vapore", "Ferri a vapore e ferri con caldaia per stirare più in fretta, confrontati su vapore, piastra e serbatoio.", "tipo:Tipo|vapore:Colpo vapore:g/min|serbatoio:Serbatoio:L|piastra:Piastra"],
    ["umidificatori", "Umidificatori", "Umidificatori a ultrasuoni ed evaporativi per l'aria secca dei mesi di riscaldamento.", "serbatoio:Serbatoio:L|copertura:Copertura:m²|igrostato:Igrostato|rumore:Rumore"],
    ["pulitori-vapore", "Pulitori a vapore", "Scope e pulitori a vapore per igienizzare pavimenti, fughe e superfici senza detergenti.", "tipo:Tipo|potenza:Potenza:W|serbatoio:Serbatoio:ml|accessori:Accessori"],
    ["serrature-smart", "Serrature smart", "Serrature elettroniche da aprire con smartphone, codice o impronta, da montare sulla porta esistente.", "apertura:Metodi di apertura|installazione:Installazione|compatibilita:Assistenti vocali|batteria:Batteria"],
    ["videocitofoni-smart", "Videocitofoni e campanelli smart", "Videocitofoni da parete e campanelli con videocamera per vedere e parlare con chi suona, anche dal telefono nei modelli connessi.", "risoluzione:Risoluzione|alimentazione:Alimentazione|abbonamento:Abbonamento|visione-notturna:Visione notturna"],
    ["topper-materasso", "Topper per materasso", "Topper in memory foam e lattice per rendere più comodo un materasso troppo rigido o un po' consumato.", "materiale:Materiale|altezza:Altezza:cm|rigidita:Rigidità|sfoderabile:Sfoderabile"],
    ["lampade-antizanzare", "Lampade e racchette antizanzare", "Lampade UV, zanzariere elettriche e racchette per tenere lontani zanzare e insetti senza spray, in casa e all'aperto.", "copertura:Copertura:m²|uso:Uso|alimentazione:Alimentazione|pulizia:Pulizia"],
  ],
  cucina: [
    ["macchine-caffe-capsule", "Macchine da caffè a capsule", "Macchine Nespresso, Dolce Gusto e altri sistemi a capsule per un espresso veloce, confrontate su sistema e costo a tazzina.", "sistema:Sistema capsule|pressione:Pressione:bar|latte:Latte|serbatoio:Serbatoio:L"],
    ["macinacaffe", "Macinacaffè elettrici", "Macinacaffè a macine e a lame per chi usa caffè in grani, scelti per uniformità e regolazioni della macinatura.", "macine:Macine|regolazioni:Regolazioni|capacita:Capacità:g|uso:Adatto a"],
    ["macchine-sottovuoto", "Macchine sottovuoto", "Macchine per il sottovuoto per conservare più a lungo carne, formaggi e avanzi e per la cottura a bassa temperatura.", "tipo:Tipo|larghezza:Larghezza saldatura:cm|modalita:Modalità|taglierina:Taglierina"],
    ["forni-microonde", "Forni a microonde", "Microonde con e senza grill per scaldare, scongelare e cuocere, confrontati su capacità e funzioni.", "capacita:Capacità:L|potenza:Potenza:W|grill:Grill|ventilato:Ventilato"],
    ["fornetti-elettrici", "Fornetti elettrici", "Forni elettrici da appoggio per cuocere, gratinare e fare pizze senza accendere il forno grande.", "capacita:Capacità:L|potenza:Potenza:W|ventilato:Ventilato|temperatura:Temperatura max:°C"],
    ["estrattori-succo", "Estrattori di succo", "Estrattori a freddo e centrifughe per succhi di frutta e verdura, confrontati su resa, pulizia e rumore.", "tipo:Tipo|giri:Velocità:giri/min|bocca:Bocca di inserimento|pulizia:Pulizia"],
    ["macchine-pasta-fresca", "Macchine per la pasta fresca", "Macchine elettriche e sfogliatrici per fare in casa tagliatelle, spaghetti e pasta ripiena.", "tipo:Tipo|trafile:Trafile|capacita:Capacità:g|pulizia:Pulizia"],
    ["affettatrici", "Affettatrici", "Affettatrici domestiche per salumi, formaggi e pane, valutate per lama, potenza e regolazione dello spessore.", "lama:Lama:mm|potenza:Potenza:W|spessore:Spessore|materiale:Materiale"],
    ["piastre-grill", "Piastre e grill elettrici", "Bistecchiere, tostiere e grill a contatto per carne, verdure e panini, anche in poco spazio.", "tipo:Tipo|potenza:Potenza:W|piastre:Piastre removibili|termostato:Termostato"],
    ["macchine-pane", "Macchine per il pane", "Macchine per impastare, lievitare e cuocere il pane in automatico, con programmi per diversi tipi di farina.", "capacita:Capacità:g|programmi:Programmi|ritardo:Partenza ritardata|lame:Lame"],
  ],
  tecnologia: [
    ["smart-speaker", "Smart speaker", "Altoparlanti con assistente vocale per musica, domande, promemoria e controllo della casa connessa.", "assistente:Assistente|audio:Audio|schermo:Schermo|smart-home:Hub smart home"],
    ["streaming-tv", "Dispositivi per lo streaming TV", "Chiavette e box per trasformare qualsiasi televisore in una smart TV con Netflix, Prime Video e le altre app.", "risoluzione:Risoluzione|hdr:HDR|telecomando:Telecomando vocale|sistema:Sistema"],
    ["power-station", "Power station portatili", "Batterie portatili ad alta capacità con prese di casa, per campeggio, camper e blackout.", "capacita:Capacità:Wh|potenza:Potenza:W|chimica:Batteria|ricarica-solare:Ricarica solare"],
    ["droni", "Droni con telecamera", "Droni per foto e video aerei, dai modelli leggeri sotto i 250 g a quelli per riprese avanzate.", "peso:Peso:g|video:Video|autonomia:Autonomia:min|portata:Portata:km"],
    ["cuffie-conduzione-ossea", "Cuffie a conduzione ossea", "Cuffie open-ear che lasciano libere le orecchie, per correre e pedalare sentendo il traffico.", "tecnologia:Tecnologia|autonomia:Autonomia:h|resistenza:Resistenza|memoria:Memoria interna"],
  ],
  informatica: [
    ["hard-disk-esterni", "Hard disk esterni", "Dischi esterni portatili e da scrivania per backup e archivio, con tanto spazio a un prezzo per terabyte basso.", "capacita:Capacità:TB|formato:Formato|interfaccia:Interfaccia|alimentazione:Alimentazione"],
  ],
  sport: [
    ["racchette-padel", "Racchette da padel", "Racchette da padel per principianti e giocatori esperti, confrontate su forma, bilanciamento e peso.", "forma:Forma|peso:Peso:g|bilanciamento:Bilanciamento|livello:Livello"],
    ["tende-campeggio", "Tende da campeggio", "Tende per campeggio e trekking, da quelle istantanee alle familiari, confrontate su posti, peso e impermeabilità.", "posti:Posti|peso:Peso:kg|impermeabilita:Colonna d'acqua:mm|montaggio:Montaggio"],
  ],
  "giardino-fai-da-te": [
    ["piscine-fuori-terra", "Piscine fuori terra", "Piscine autoportanti e con telaio per il giardino, confrontate su dimensioni, struttura e accessori inclusi.", "dimensioni:Dimensioni|capacita:Capacità:L|struttura:Struttura|pompa:Pompa inclusa"],
    ["decespugliatori", "Decespugliatori e tagliabordi", "Decespugliatori elettrici e a batteria per rifinire bordi e tagliare erba alta dove il tosaerba non arriva.", "alimentazione:Alimentazione|taglio:Larghezza di taglio:cm|testina:Testina|peso:Peso:kg"],
    ["motoseghe", "Motoseghe ed elettroseghe", "Motoseghe a batteria, elettroseghe e potatori per legna, rami e manutenzione del giardino.", "alimentazione:Alimentazione|barra:Barra:cm|velocita:Velocità catena|peso:Peso:kg"],
  ],
};

export type SearchSpec = { query?: string; searchIndex?: string; match?: string[]; exclude?: string[] };

export const EXTRA_SEARCH: Record<string, SearchSpec> = {
  "fontanelle-gatti": { query: "fontanella gatti" },
  "distributori-cibo-animali": { query: "distributore automatico cibo gatti" },
  "lettiere-autopulenti": { query: "lettiera autopulente", match: ["lettiera autopulente", "lettiera automatica", "toilette autopulente"] },
  "gps-cani": { query: "localizzatore gps cane", match: ["gps cane", "gps gatto", "tracker cane", "localizzatore gps"], exclude: ["modulo addestramento", "navigator"] },
  "tosatrici-animali": { query: "tosatrice cani" },
  "cucce-cani": { query: "cuccia cane ortopedica" },
  "telecamere-animali": { query: "telecamera per animali" },
  "trasportini-animali": { query: "trasportino gatto" },
  "baby-monitor": { query: "baby monitor video" },
  tiralatte: { query: "tiralatte elettrico" },
  "sterilizzatori-biberon": { query: "sterilizzatore biberon" },
  seggioloni: { query: "seggiolone pappa" },
  "culle-co-sleeping": { query: "culla co sleeping" },
  marsupi: { query: "marsupio neonato ergonomico" },
  "biciclette-bambini": { query: "bicicletta bambino", searchIndex: "SportsAndOutdoors" },
  "misuratori-pressione": { query: "misuratore di pressione" },
  elettrostimolatori: { query: "elettrostimolatore tens" },
  termofori: { query: "termoforo elettrico" },
  "condizionatori-portatili": { query: "condizionatore portatile", searchIndex: "Appliances", match: ["condizionatore portatile", "climatizzatore portatile"], exclude: ["kit finestra", "tubo", "raffreddatore", "mini", "camper"] },
  "stufette-elettriche": { query: "stufetta elettrica" },
  scaldasonno: { query: "scaldasonno" },
  lavapavimenti: { query: "lavapavimenti senza fili" },
  "ferri-da-stiro": { query: "ferro da stiro vapore" },
  "pulitori-vapore": { query: "pulitore a vapore" },
  "robot-lavavetri": { query: "robot lavavetri", exclude: ["lavapavimenti", "aspirapolvere"] },
  "serrature-smart": { query: "serratura smart", searchIndex: "ToolsAndHomeImprovement" },
  "videocitofoni-smart": { query: "campanello smart video", searchIndex: "Electronics" },
  "topper-materasso": { query: "topper materasso memory" },
  "lampade-antizanzare": { query: "lampada antizanzare" },
  "macchine-caffe-capsule": { query: "macchina caffè capsule" },
  macinacaffe: { query: "macinacaffè elettrico" },
  "macchine-sottovuoto": { query: "macchina sottovuoto" },
  "forni-microonde": { query: "forno microonde" },
  "fornetti-elettrici": { query: "fornetto elettrico" },
  "estrattori-succo": { query: "estrattore di succo" },
  "macchine-pasta-fresca": { query: "macchina pasta fresca" },
  "piastre-grill": { query: "piastra grill elettrica" },
  "macchine-pane": { query: "macchina per il pane" },
  "smart-speaker": { query: "smart speaker" },
  "streaming-tv": { query: "streaming tv stick" },
  "power-station": { query: "power station portatile" },
  droni: { query: "drone con telecamera" },
  "cuffie-conduzione-ossea": { query: "cuffie conduzione ossea" },
  "hard-disk-esterni": { query: "hard disk esterno", searchIndex: "Computers" },
  "racchette-padel": { query: "racchetta padel" },
  "tende-campeggio": { query: "tenda campeggio" },
  "piscine-fuori-terra": { query: "piscina fuori terra", searchIndex: "GardenAndOutdoor" },
  decespugliatori: { query: "decespugliatore", searchIndex: "GardenAndOutdoor" },
  motoseghe: { query: "motosega batteria", searchIndex: "GardenAndOutdoor" },
  // Proposte di dicembre 2026 (vedi PROPOSTE_DICEMBRE_2026)
  "fitness-tracker": { query: "smartband fitness tracker", match: ["fitness tracker", "smartband", "smart band", "activity tracker"], exclude: ["effettua", "chiamate", "smartwatch uomo", "smartwatch donna"] },
  "radio-dab": { query: "radio dab", match: ["radio dab"] },
  "cornici-digitali": { query: "cornice digitale wifi" },
  "stampanti-3d": { query: "stampante 3d", exclude: ["1kg", "500g", "filamento", "lavaggio", "ugell"] },
  nas: { query: "nas", match: ["nas"], exclude: ["hard disk", "disco rigido", "hdd", "mini pc", "ups"] },
  "ssd-interni": { query: "ssd nvme m.2", match: ["ssd nvme", "ssd sata", "ssd interno", "ssd m 2"], exclude: ["esterno", "portatile", "usb", "box", "case"] },
  "mini-pc": { query: "mini pc" },
  "tavolette-grafiche": { query: "tavoletta grafica", match: ["tavoletta grafica", "pen display", "display interattivo penna"] },
  "macchine-cucire": { query: "macchina da cucire", match: ["macchina da cucire", "macchina cucire"] },
  "aspirapolvere-traino": { query: "aspirapolvere a traino", match: ["aspirapolvere traino", "aspirapolvere sacco", "aspirapolvere senza sacco", "aspirapolvere filo", "aspirapolvere ciclonico"], exclude: ["scopa", "senza fili", "robot", "batteria", "portatile", "auto", "liquidi"] },
  piumoni: { query: "piumino letto matrimoniale", match: ["piumino", "piumone"], exclude: ["copripiumino", "biancheria", "lenzuola", "set copripiumino", "giacca", "gilet", "smanicato"] },
  casseforti: { query: "cassaforte elettronica", match: ["cassaforte"], exclude: ["salvadanaio", "portachiavi", "bambini", "bambina", "giocattolo", "coltell"] },
  "cantinette-vino": { query: "cantinetta vino", match: ["cantinetta", "cantina vino", "frigo vino", "frigorifero vino", "wine"] },
  "gasatori-acqua": { query: "gasatore acqua", match: ["gasatore"] },
  multicooker: { query: "multicooker pentola a pressione elettrica", match: ["multicooker", "pentola a pressione elettrica", "slow cooker", "pentola elettrica"], exclude: ["pentola interna", "vaso interno", "guarnizione"] },
  gelatiere: { query: "gelatiera", match: ["gelatiera", "macchina gelato", "macchina per il gelato", "ice cream maker"] },
  montalatte: { query: "montalatte elettrico", match: ["montalatte", "cappuccinatore", "schiumalatte"], exclude: ["matcha", "filtro acqua", "a mano", "manuale"] },
  "panche-allenamento": { query: "panca regolabile palestra", match: ["panca"], exclude: ["board", "blocco"] },
  "tavole-sup": { query: "tavola sup gonfiabile", match: ["tavola sup", "stand up paddle", "paddle board", "sup gonfiabile", "tavola paddle"] },
  binocoli: { query: "binocolo", match: ["binocolo", "binocoli"] },
  "frigoriferi-portatili": { query: "frigorifero portatile compressore", searchIndex: "Automotive", match: ["frigo portatile", "frigo compressore", "frigo auto", "frigorifero portatile", "frigorifero compressore", "frigorifero auto", "borsa termoelettrica", "frigo campeggio"] },
  levigatrici: { query: "levigatrice", exclude: ["carta abrasiva", "dischi", "fogli", "puleggia"] },
  "seghetti-alternativi": { query: "seghetto alternativo", match: ["seghe alternative", "seghetto alternativo"], exclude: ["lama", "lame", "seghe a nastro"] },
  "bidoni-aspiratutto": { query: "bidone aspiratutto", match: ["aspiratutto", "solidi liquidi", "aspiratore liquidi", "aspiratore umido secco", "aspirapolvere liquidi"], exclude: ["aspiracenere"] },
  "spazzole-asciugacapelli": { query: "spazzola asciugacapelli", searchIndex: "Beauty", match: ["spazzola aria calda", "spazzola ad aria", "spazzola asciugacapelli", "spazzola rotante", "multistyler", "air styler", "airwrap"], exclude: ["spazzola rotonda", "custodia"] },
  "sveglie-luce": { query: "sveglia luce alba", match: ["simulazione alba", "sveglia luminosa", "sveglia alba", "wake up light", "sveglia luce"] },
  "visori-vr": { query: "visore vr", match: ["visore vr", "visore realta", "meta quest", "vr headset", "playstation vr"], exclude: ["compatibile", "per quest", "per meta", "per oculus", "per playstation vr", "per psvr", "lenti graduate", "tracker", "occhiali 3d", "cardboard"] },
  "microfoni-usb": { query: "microfono usb", searchIndex: "Electronics" },
  "giochi-da-tavolo": { query: "gioco da tavolo", searchIndex: "ToysAndGames", match: ["gioco da tavolo", "giochi da tavolo", "gioco di carte", "gioco di societa", "gioco famiglia", "gioco strategico", "gioco di ruolo"], exclude: ["lego", "dadi", "espansione", "expansion", "libro", "versione inglese", "castellano", "jeu de", "english", "puzzle"] },
  tiragraffi: { query: "tiragraffi gatto albero", match: ["tiragraffi", "albero gatti", "albero per gatti"], exclude: ["scala", "gradini"] },
};

// Categorie pronte ma non ancora pubblicate: oggi su Amazon.it ci sono troppo pochi prodotti
// con almeno 4,4 stelle e più di 100 recensioni. Per pubblicarne una, spostare la riga in EXTRA.
// Categorie proposte a dicembre 2026, divise per area. Pronte (descrizione, caratteristiche,
// query di ricerca e guida all'acquisto) ma senza prodotti: restano fuori dal sito finché
// non ci sono prodotti verificati che rispettano i criteri. Per pubblicarne una, caricare i prodotti
// in data/prodotti/<slug>.json e spostare la riga nell'area giusta di EXTRA.
export const PROPOSTE_DICEMBRE_2026: Record<string, Row[]> = {
  tecnologia: [
    ["fitness-tracker", "Fitness tracker e smartband", "Braccialetti per contare passi, sonno e battito cardiaco, più leggeri ed economici di uno smartwatch e con batteria che dura settimane.", "display:Display|autonomia:Autonomia:giorni|gps:GPS|resistenza:Resistenza all'acqua"],
    ["radio-dab", "Radio DAB+", "Radio digitali DAB+ e FM da cucina, comodino e portatili, per ascoltare le stazioni italiane con un audio pulito e senza fruscii.", "bande:Bande|bluetooth:Bluetooth|alimentazione:Alimentazione|preselezioni:Preselezioni"],
    ["cornici-digitali", "Cornici digitali", "Cornici con schermo per mostrare le foto di famiglia, anche inviate a distanza dallo smartphone tramite app.", "schermo:Schermo:pollici|risoluzione:Risoluzione|connessione:Connessione|memoria:Memoria:GB"],
  ],
  informatica: [
    ["stampanti-3d", "Stampanti 3D", "Stampanti 3D a filamento e a resina per hobby, prototipi e ricambi fatti in casa, confrontate su volume di stampa, velocità e facilità d'uso.", "tecnologia:Tecnologia|volume:Volume di stampa:mm|velocita:Velocità max:mm/s|livellamento:Livellamento automatico"],
    ["nas", "NAS per casa e ufficio", "Server di archiviazione di rete per backup automatici, foto di famiglia e file condivisi, accessibili anche da fuori casa.", "alloggiamenti:Alloggiamenti dischi|processore:Processore|ram:RAM:GB|rete:Porta di rete"],
    ["ssd-interni", "SSD interni", "Unità SSD M.2 NVMe e SATA per velocizzare PC, portatili e console, confrontate su velocità, capacità e resistenza.", "formato:Formato|capacita:Capacità:TB|lettura:Lettura:MB/s|interfaccia:Interfaccia"],
    ["mini-pc", "Mini PC", "Computer desktop grandi come un libro per ufficio, studio e multimedia, silenziosi e con consumi ridotti.", "processore:Processore|ram:RAM:GB|archiviazione:Archiviazione:GB|porte:Porte video"],
    ["tavolette-grafiche", "Tavolette grafiche", "Tavolette con penna per disegno digitale, fotoritocco e firma dei documenti, con e senza schermo.", "area:Area attiva|schermo:Schermo|livelli:Livelli di pressione|connessione:Connessione"],
  ],
  casa: [
    ["macchine-cucire", "Macchine da cucire", "Macchine da cucire meccaniche ed elettroniche per orli, riparazioni e piccoli progetti sartoriali, dalle prime cuciture ai lavori più creativi.", "punti:Punti|asola:Asola|infila-ago:Infila-ago automatico|tipo:Tipo"],
    ["aspirapolvere-traino", "Aspirapolvere a traino", "Aspirapolvere con e senza sacco a filo, per pulizie profonde di tappeti e grandi superfici senza limiti di batteria.", "sacco:Sacco|potenza:Potenza:W|filtro:Filtro|raggio:Raggio d'azione:m"],
    ["piumoni", "Piumoni e piumini letto", "Piumini in piuma d'oca e in fibra sintetica per l'inverno o per tutto l'anno, confrontati su calore, peso e lavabilità.", "imbottitura:Imbottitura|peso:Grammatura:g/m²|misura:Misura|lavabile:Lavabile in lavatrice"],
    ["casseforti", "Casseforti", "Casseforti a muro e da mobile con serratura elettronica o a chiave, per documenti, gioielli e contanti.", "serratura:Serratura|capacita:Capacità:L|fissaggio:Fissaggio|ignifuga:Ignifuga"],
  ],
  cucina: [
    ["cantinette-vino", "Cantinette per vino", "Frigoriferi per vino a una o due zone per conservare le bottiglie alla temperatura giusta, da appoggio o da incasso.", "bottiglie:Bottiglie|zone:Zone di temperatura|compressore:Raffreddamento|installazione:Installazione"],
    ["gasatori-acqua", "Gasatori d'acqua", "Gasatori domestici per avere acqua frizzante dal rubinetto e ridurre bottiglie di plastica e trasporti.", "cilindro:Cilindro CO2|bottiglie:Bottiglie incluse|livelli:Livelli di gasatura|alimentazione:Alimentazione"],
    ["multicooker", "Multicooker e pentole elettriche", "Pentole a pressione elettriche e slow cooker che cuociono da sole risotti, stufati, legumi e yogurt.", "capacita:Capacità:L|programmi:Programmi|pressione:Cottura a pressione|ritardo:Partenza ritardata"],
    ["gelatiere", "Gelatiere", "Gelatiere con e senza compressore per fare gelato, sorbetti e frozen yogurt in casa con ingredienti scelti da voi.", "compressore:Compressore|capacita:Capacità:L|tempo:Tempo:min|potenza:Potenza:W"],
    ["montalatte", "Montalatte elettrici", "Montalatte a induzione e a frusta per cappuccini, latte macchiato e cioccolata calda con schiuma calda o fredda.", "capacita:Capacità schiuma:ml|funzioni:Funzioni|lavastoviglie:Lavabile in lavastoviglie|sistema:Sistema"],
  ],
  sport: [
    ["panche-allenamento", "Panche per allenamento", "Panche regolabili e piane per allenarsi con manubri e bilanciere a casa, confrontate su stabilità, regolazioni e carico.", "regolazioni:Regolazioni schienale|carico:Carico massimo:kg|pieghevole:Pieghevole|peso:Peso:kg"],
    ["tavole-sup", "Tavole SUP gonfiabili", "Tavole da stand up paddle gonfiabili per mare e lago, complete di pagaia, pompa e zaino per il trasporto.", "lunghezza:Lunghezza:cm|portata:Portata massima:kg|spessore:Spessore:cm|kit:Accessori inclusi"],
    ["binocoli", "Binocoli", "Binocoli per escursioni, birdwatching, viaggi e osservazione del cielo, confrontati su ingrandimento, luminosità e peso.", "ingrandimento:Ingrandimento|obiettivo:Obiettivo:mm|prismi:Prismi|impermeabile:Impermeabile"],
    ["frigoriferi-portatili", "Frigoriferi portatili", "Frigoriferi a compressore e borse termoelettriche per campeggio, camper, barca e viaggi in auto.", "capacita:Capacità:L|tecnologia:Tecnologia|alimentazione:Alimentazione|temperatura:Temperatura minima:°C"],
  ],
  "giardino-fai-da-te": [
    ["levigatrici", "Levigatrici", "Levigatrici orbitali, roto-orbitali e a nastro per legno, vernici e piccoli restauri, a filo e a batteria.", "tipo:Tipo|potenza:Potenza|aspirazione:Aspirazione polveri|platorello:Platorello:mm"],
    ["seghetti-alternativi", "Seghetti alternativi", "Seghetti per tagli dritti e curvi in legno, metallo e plastica, con attenzione a pendolamento, precisione e vibrazioni.", "potenza:Potenza|profondita:Taglio nel legno:mm|pendolamento:Pendolamento|alimentazione:Alimentazione"],
    ["bidoni-aspiratutto", "Bidoni aspiratutto", "Aspiratori per solidi e liquidi per garage, cantina, laboratorio e auto, utili anche collegati agli elettroutensili.", "capacita:Capacità:L|potenza:Potenza:W|soffiaggio:Funzione soffiaggio|presa:Presa per elettroutensili"],
  ],
  bellezza: [
    ["spazzole-asciugacapelli", "Spazzole asciugacapelli e multistyler", "Spazzole ad aria calda e multistyler per asciugare, dare volume e modellare i capelli in un solo passaggio.", "accessori:Accessori|temperature:Temperature|ioni:Ioni|potenza:Potenza:W"],
  ],
  salute: [
    ["sveglie-luce", "Sveglie a luce", "Sveglie con simulazione dell'alba e del tramonto per svegliarsi in modo graduale, soprattutto nei mesi più bui.", "luminosita:Luminosità|suoni:Suoni|radio:Radio|tramonto:Simulazione tramonto"],
  ],
  gaming: [
    ["visori-vr", "Visori per la realtà virtuale", "Visori VR autonomi e per PC o console, per giochi, fitness e video immersivi, confrontati su schermo, comfort e catalogo.", "tipo:Tipo|risoluzione:Risoluzione per occhio|memoria:Memoria:GB|tracciamento:Tracciamento"],
    ["microfoni-usb", "Microfoni USB e da streaming", "Microfoni per podcast, streaming, videochiamate e registrazioni a casa, collegabili via USB senza scheda audio.", "capsula:Capsula|diagramma:Diagramma polare|connessione:Connessione|monitoraggio:Uscita cuffie"],
    ["giochi-da-tavolo", "Giochi da tavolo", "Giochi da tavolo per famiglie, amici e appassionati, scelti per numero di giocatori, durata e facilità delle regole.", "giocatori:Giocatori|eta:Età|durata:Durata:min|tipo:Tipo"],
  ],
  animali: [
    ["tiragraffi", "Tiragraffi e alberi per gatti", "Alberi tiragraffi con cucce, piattaforme e corde in sisal per far giocare e arrampicare il gatto senza rovinare i mobili.", "altezza:Altezza:cm|sisal:Sisal naturale|cucce:Cucce|stabilita:Fissaggio a muro"],
  ],
};

/** Area di ogni categoria in attesa (per le proposte di dicembre la dà già PROPOSTE_DICEMBRE_2026). */
export const AREA_IN_ATTESA: Record<string, string> = {
  "lettiere-autopulenti": "animali",
  "gps-cani": "animali",
  "condizionatori-portatili": "casa",
  "robot-lavavetri": "casa",
  ...Object.fromEntries(Object.entries(PROPOSTE_DICEMBRE_2026).flatMap(([macro, rows]) => rows.map((r) => [r[0], macro]))),
};

/**
 * Categorie di IN_ATTESA già pubblicate: compaiono sul sito nell'area indicata da AREA_IN_ATTESA.
 * Per pubblicarne un'altra basta aggiungere qui il suo slug.
 */
export const PUBBLICATE_DA_ATTESA: string[] = [];

export const IN_ATTESA: Row[] = [
  ["lettiere-autopulenti", "Lettiere autopulenti", "Lettiere automatiche che separano e raccolgono i rifiuti da sole, per meno pulizie e meno odori.", "capacita:Capacità cassetto|peso-gatto:Peso gatto:kg|sensori:Sensori|app:App"],
  ["gps-cani", "Localizzatori GPS per cani", "Tracker GPS da collare per sapere sempre dove si trova il cane, con zone sicure e storico delle passeggiate.", "copertura:Copertura|autonomia:Autonomia:giorni|abbonamento:Abbonamento|impermeabile:Impermeabile"],
  ["condizionatori-portatili", "Condizionatori portatili", "Climatizzatori senza installazione per rinfrescare una stanza d'estate, confrontati su potenza, rumore e consumi.", "btu:Potenza:BTU|classe:Classe energetica|rumore:Rumore:dB|deumidificazione:Deumidificazione"],
  ["robot-lavavetri", "Robot lavavetri", "Robot che puliscono finestre e vetrate da soli, utili soprattutto per vetri grandi o difficili da raggiungere.", "aspirazione:Aspirazione|spruzzo:Spruzzo automatico|sicurezza:Cavo di sicurezza|batteria:Batteria tampone"],
  ...Object.values(PROPOSTE_DICEMBRE_2026).flat(),
];
