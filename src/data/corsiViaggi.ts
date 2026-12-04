import imgGroup1 from '../assets/WhatsApp-Image-2023-08-30-at-13.02.51-600x387.jpeg';
import imgGoa from '../assets/goa.jpeg';
import imgMadurai from '../assets/madurai-temple-complex-600x387.jpeg';
import imgTourIndia from '../assets/Tour-india-2026-agosto.jpeg';
import imgHeadMassage from '../assets/1300094455_137677269_3-CORSO-RESIDENZIALE-DI-MASSAGGIO-AYURVEDICO-Altri-corsi-600x387.jpg';
import imgBamboo from '../assets/Bamboo-massage-600x387.jpeg';
import imgYoga from '../assets/mahakal-hatha-yoga.jpeg';
import imgMichelangelo from '../assets/image-27-01-22-18-28-e1645054300407.jpg';
import imgPanchakarma from '../assets/D94AD18B-8C1A-4947-B001-406B9FD9C691-600x387.jpg';
import imgCertificates from '../assets/IMG_1911.jpg';
import imgErboristeria from '../assets/erboristeria-laboratorio.jpeg';
import imgErboristeriaPreparati from '../assets/erboristeria-preparati.jpeg';
import imgErboristeriaCorso from '../assets/erboristeria-corso.jpeg';
import imgCucinaLezione from '../assets/cucina-ayurveda-lezione.jpeg';
import imgCucinaChapati from '../assets/cucina-ayurveda-chapati.jpeg';
import imgCucinaPiatto from '../assets/cucina-ayurveda-piatto.jpeg';
import pdfPanchakarma from '../assets/Panchakarma_Detox_Cascina San Carlo_Offerta.pdf';

export interface DettaglioDay {
  label: string;
  title: string;
  text?: string;
}

export interface DettaglioSection {
  title?: string;
  /** Smaller heading (h3) shown under / instead of title. */
  subtitle?: string;
  paragraphs?: string[];
  list?: string[];
  days?: DettaglioDay[];
  highlight?: string;
}

export interface DettaglioFact {
  label: string;
  value: string;
}

export interface Dettaglio {
  /** Optional heading shown on the detail page instead of the card title. */
  pageTitle?: string;
  subtitle: string;
  intro: string[];
  facts: DettaglioFact[];
  sections: DettaglioSection[];
  note?: string;
  contact: { phone: string; phoneLabel: string; whatsapp?: string; email?: string; extraPhone?: string; extraPhoneLabel?: string };
  pdf?: string;
  /** Extra photos shown at the bottom of the detail page. */
  gallery?: string[];
}

export interface Evento {
  id: number;
  slug: string;
  title: string;
  category: string;
  location: string;
  img: string;
  date: string;
  desc: string;
  /** Existing dedicated page; when set, the card links here instead of the generic detail page. */
  route?: string;
  detail?: Dettaglio;
}

const defaultContact = { phone: '+393405865469', phoneLabel: '340 586 5469', whatsapp: '393405865469' };

export const eventiData: Evento[] = [
  {
    id: 1,
    slug: 'percorsi-nazionali-ayurveda-massaggio',
    title: 'Percorsi Nazionali Ayurveda e Massaggio 2026/27 a moduli',
    category: 'Corsi',
    location: 'Milano, Italia',
    img: imgGroup1,
    date: 'Inizio Autunno 2026',
    desc: 'Formazione completa strutturata a moduli per apprendere le tecniche tradizionali ayurvediche.',
    route: '/corso-ayurveda-tradizionale'
  },
  {
    id: 2,
    slug: 'capodanno-mumbai-goa-yoga-ayurveda',
    title: 'Esperienza Ayurveda a GOA con yoga e trattamenti',
    category: 'Viaggi',
    location: 'Goa, India',
    img: imgGoa,
    date: '27 Dic 2027 - 07 Gen 2028',
    desc: 'Un viaggio trasformativo per iniziare il nuovo anno all\'insegna del benessere totale.',
    detail: {
      pageTitle: 'Capodanno a Mumbai & GOA, detox con Yoga e Ayurveda',
      subtitle: '” Le Meraviglie dell’India occidentale: cultura, costa e benessere ”',
      intro: [
        'RICHIEDI QUI IL PREVENTIVO DEL TUO VIAGGIO 2027 CON NOI!',
        'Per Qualsiasi info ed iscrizioni rivolgersi a: ARYA VEDA A.C., via teocrito 50, Milano. Tel. 02/25715109 oppure Cell: +39 340 586 5469 — mail: infoaryaveda8@gmail.com'
      ],
      facts: [
        { label: 'Capodanno in India con Aryaveda', value: '27 Dicembre 2027 – 07 Gennaio 2028' },
        { label: 'Vacanza detox e benessere a Mumbai & GOA', value: '12 GIORNI / 11 NOTTI' },
        { label: 'Aeroporto di arrivo', value: 'Mumbai, INDIA' },
        { label: 'Aeroporto di partenza', value: 'Mumbai, INDIA' }
      ],
      sections: [
        {
          title: 'Il percorso benessere a Goa',
          highlight: 'Dal 30 dicembre 2027 al 05 gennaio 2028 vi attendono 6 giorni di percorso spirituale: con trattamenti ayurvedici, yoga, meditazioni e insegnamenti direttamente nel resort che ci ospita, inclusi nell’esperienza immersiva di cui vogliamo che vi sentiate parte, per raggiungere quel benessere che meritate.',
          paragraphs: [
            'Giornate Yoga, meditazione e Trattamenti detox Ayurvedea a Goa, per iniziare il nuovo anno alla grande e nel pomeriggio: shopping e spiagge.'
          ]
        },
        {
          title: 'Itinerario',
          days: [
            {
              label: 'Lun 27 Dic 2027 · 1° Giorno',
              title: 'Viaggio e Arrivo a Mumbai',
              text: 'Benvenuti in India! Al vostro arrivo all’aeroporto di Mumbai, sarete accolti dal vostro autista e trasferiti in hotel. La capitale dello stato del Maharashtra, Mumbai (ex Bombay), è un vero e proprio melting pot ed è considerata ricca di opportunità per tutti coloro che la visitano, da qui il suo soprannome di “Città dei sogni”. Al suo interno, i visitatori troveranno un patrimonio storico ricco di edifici coloniali, antichi templi e una cultura variegata. Dopo esservi rinfrescati e riorganizzati, è il momento di iniziare a esplorare questa meravigliosa città!'
            },
            { label: 'Mar 28 Dic 2027 · 2° Giorno', title: 'Giro turistico locale di Mumbai con Guida.' },
            {
              label: 'Mer 29 Dic 2027 · 3° Giorno',
              title: 'Grotte di Elephanta',
              text: 'Oggi visitate le Grotte di Elephanta, un vasto sistema di templi rupestri dedicati al dio indù Shiva, patrimonio mondiale dell’UNESCO. Il tour inizia con un’ora di navigazione in catamarano attraverso il porto di Mumbai fino alla pittoresca isola di Elephanta. Passeggiate tra le grotte e i templi scavati nella roccia, risalenti al VII secolo, e ammirate i grandi pannelli che raffigurano episodi della vita del dio Shiva. I bambini più grandi apprezzeranno la storia e le storie che si celano dietro le grotte, mentre i più piccoli potranno osservare le curiose scimmie che vivono qui.'
            },
            {
              label: 'Gio 30 Dic 2027 · 4° Giorno',
              title: 'Volo per Goa, esplorazione',
              text: 'La tua prossima destinazione è la destinazione balneare di Goa. Si parte per le spiagge di Goa! Dopo la colazione, fai il check-out dall’hotel, prendi un trasferimento privato per l’aeroporto e prendi il volo per questo paradiso tropicale, a un’ora di volo da Goa. Lo stato occidentale di Goa si trova sulla costa del Mar Arabico e vanta una lunga storia come colonia portoghese. Nonostante sia lo stato più piccolo dell’India, è una destinazione popolare con spiagge adatte alle famiglie, chiese del XVII secolo e una splendida architettura.'
            },
            {
              label: 'Ven 31 Dic 2027 · 5° Giorno',
              title: 'i Grandi Festeggiamenti di Capodanno con cena di gala al resort!',
              text: 'Dirigetevi verso la spiaggia di Palolem, nel sud di Goa, per un po’ di surf e sole. Palolem è una delle spiagge più spettacolari di Goa, con le sue colline avvolte dalla foschia e le palme ombrose. Fate una crociera in barca lungo la costa per ammirare il litorale e la città, e provate alcuni degli sport acquatici offerti. Potete noleggiare moto d’acqua o kayak, fare un giro sfrenato su una banana boat o semplicemente prendere una bibita e oziare all’ombra mentre i bambini sguazzano e giocano lungo le acque calme e limpide della riva. Ci sono anche diversi ristoranti vicino alla spiaggia, il che la rende un ottimo posto per cenare stasera e ammirare il tramonto.'
            },
            {
              label: 'Sab 1 Gen 2028 · 6° Giorno',
              title: 'Escursione all’isola di Divar',
              text: 'Questa mattina, salite su un traghetto per attraversare l’estuario del fiume Mandovi fino all’isola di Divar. L’isola era un tempo un popolare luogo di pellegrinaggio indù e ospita grotte nascoste, risaie, rovine di templi e antiche ville portoghesi. La vostra guida vi accompagnerà in un tour a piedi dell’isola, che si estende per oltre 5 km, attraversando foreste lussureggianti, corsi d’acqua e villaggi pittoreschi. Assicuratevi di salire sulla collina fino alla Chiesa di Nostra Signora della Compassione per ammirare la campagna circostante e amerete osservare da vicino, ma non troppo, i coccodrilli marini che vivono tra le foreste di mangrovie dell’isola.'
            },
            { label: 'Dom 2 Gen 2028 · 7° Giorno', title: 'Giro Turistico a Goa Day 1' },
            { label: 'Lun 3 Gen 2028 · 8° Giorno', title: 'Giro Turistico Day 2' },
            { label: 'Mar 4 Gen 2028 · 9° Giorno', title: 'Gita sul Tragetto' },
            { label: 'Mer 5 Gen 2028 · 10° Giorno', title: 'Volo Da Goa a Mumbai, Giornata libera Di Relax e Shopping' },
            { label: 'Gio 6 Gen 2028 · 11° Giorno', title: 'Giornata libera Di Relax e Shopping' },
            {
              label: 'Ven 7 Gen 2028 · 12° Giorno',
              title: 'Partenza, addio alle meraviglie dell\'India',
              text: 'La tua avventura in India termina oggi con il trasferimento dal tuo hotel a Pune all’aeroporto internazionale di Mumbai per il volo di ritorno (fine del tour).'
            }
          ]
        },
        {
          title: 'Shopping e spiagge a Goa',
          paragraphs: [
            'A Goa c’è tanto da fare per lo shopping! Approfitta del tuo ultimo giorno intero in India esplorando alcuni dei mercati di Goa, dove troverai divertenti souvenir per adulti e bambini, abiti e tessuti insoliti e, naturalmente, il famoso cibo di strada di Goa. Visita la piazza del mercato di Calangute, situata sulla spiaggia di Calangute, con articoli in pelle e artigianato locale, oppure fai una sosta al mercato di Mapusa per ceramiche e oggetti d’antiquariato di Goa. Concludi la giornata all’Arpora Market, un evento serale con un vasto assortimento di articoli vari e numerose bancarelle di cibo.',
            'Godetevi le acque tranquille e le sabbie bianche di Goa. In serata, dirigetevi verso la famosa Baga, una lunga distesa di spiaggia sabbiosa fiancheggiata da baracche che vendono cibo, o verso Morjim, un noto luogo di nidificazione delle tartarughe marine con meno servizi e un’atmosfera più selvaggia e naturale. Rilassatevi a Sinquerim se desiderate un’atmosfera tranquilla e rilassata, oppure dirigetevi verso le affollate coste di Calangute per qualcosa di più vivace. Visitate i pub locali per assaporare l’atmosfera festaiola di Goa! Rientro al resort per il pernottamento.'
          ]
        },
        {
          list: ['AEROPORTO DI ARRIVO – MUMBAI, INDIA', 'AEROPORTO DI PARTENZA – MUMBAI, INDIA']
        }
      ],
      note: 'ATTENZIONE!!! Tutto dipende dalla disponibilità al momento della prenotazione. I prezzi e l\'itinerario sono variabili.',
      contact: { phone: '+393405865469', phoneLabel: '+39 340 586 5469', whatsapp: '393405865469', email: 'infoaryaveda8@gmail.com', extraPhone: '+390225715109', extraPhoneLabel: '02/25715109' }
    }
  },
  {
    id: 3,
    slug: 'tour-sud-india-tamil-nadu-kerala',
    title: 'Tour Sud India: Tamil Nadu e Kerala',
    category: 'Viaggi',
    location: 'Sud India',
    img: imgMadurai,
    date: '19 Gennaio - 2 Febbraio 2027',
    desc: 'Esplora i templi millenari e le terre d\'origine dell\'Ayurveda in un tour guidato esclusivo.',
    detail: {
      pageTitle: 'Kerala Immersivo',
      subtitle: 'Un viaggio nel cuore dell\'Ayurveda, dentro la vita vera dell\'India del Sud.',
      intro: [
        'Posti limitati · Adesioni entro il 20 novembre',
        'Quindici giorni per rigenerarti alla fonte. Un ciclo di terapie ayurvediche pensato su di te, la casetta rossa dove nascono gli oli Vedaelements, il Kerala vissuto da ospite e non da turista.',
        'Dal 19 gennaio al 2 febbraio 2027 · con la Dott.ssa Alessandra Franceschetto e la Vaidya Dott.ssa Sadbhawna Bhardwaj'
      ],
      facts: [
        { label: 'Date', value: '19 Gennaio 2027 – 2 Febbraio 2027' },
        { label: 'Destinazioni', value: 'Tamil Nadu e Kerala' }
      ],
      sections: [
        {
          title: 'Il viaggio in sintesi',
          subtitle: 'Tre luoghi. Un percorso pensato su di te. La vita vera del Kerala.',
          days: [
            { label: '8 giorni', title: 'Backwaters', text: 'Terapie, lezioni, yoga, il silenzio dell\'acqua.' },
            { label: '2 giorni', title: 'Pandalam e la Casetta Rossa', text: 'Dove nascono i nostri oli.' },
            { label: '3 giorni', title: 'Mar Arabico', text: 'Riposo al suono delle onde.' }
          ],
          paragraphs: [
            'Per te che lavori con l\'Ayurveda e senti di conoscerla ancora da lontano. Per te che la ami e sogni l\'India da anni. Puoi partire anche con chi ami: trattamenti e lezioni sono una scelta.'
          ],
          highlight: 'Non tre vacanze in fila, ma un cammino: prima la cura del corpo, poi l\'origine di ciò che usi, infine il riposo che integra tutto.'
        },
        {
          title: 'Tappa 1 — Backwaters di Kollam',
          subtitle: 'Otto giorni per lasciare che il corpo rallenti',
          paragraphs: ['Un resort lusso ayurvedico sul lago. Ogni mattina il medico ti visita e sceglie con te le terapie del giorno.'],
          days: [
            { label: 'La cura su di te', title: 'Terapie personalizzate', text: 'Terapie personalizzate affidate a medici ayurvedici certificati, dieta su misura, yoga e meditazione.' },
            { label: 'L\'Ayurveda che si impara', title: 'Lezioni e scuola di cucina', text: 'Lezioni, dimostrazioni e scuola di cucina ayurvedica. La Vaidya Sadbhawna traduce e spiega il perché di ogni gesto.' },
            { label: 'Le escursioni', title: 'Amritapuri, houseboat e Varkala', text: 'Una giornata in esclusiva all\'Amritapuri Ashram di Amma, l\'houseboat sulle backwaters, una giornata a Varkala e le prime uscite per acquisti locali.' }
          ],
          highlight: 'Ciò che resta: un corpo che ha ritrovato il suo ritmo e, se lavori nel benessere, tecniche da portare in cabina.'
        },
        {
          title: 'Tappa 2 — Pandalam e la casetta rossa',
          subtitle: 'Dove nascono i nostri oli. Dove il Kerala ti accoglie in casa.',
          paragraphs: ['Nell\'entroterra c\'è la casetta rossa, la realtà produttiva di Vedaelements. Qui sei ospite come in una famiglia.'],
          days: [
            { label: 'I segreti della produzione', title: 'Dalle piante all\'olio', text: 'Segui come le piante diventano olio, sapone, rimedio: proprio gli oli che usi o hai conosciuto con noi.' },
            { label: 'La vita vera', title: 'Templi, spezie e danze', text: 'Elefanti, pooje nei templi, spezie e tessuti in paese, il Kalaripayattu, gli specchi di Aranmula e un pranzo con danze locali.' },
            { label: 'La città di Ayyappa', title: 'Il tramonto sul fiume Achankovil', text: 'Qui, secondo la tradizione, visse il dio Ayyappa. Al tempio sul fiume Achankovil aspettiamo il tramonto rosa.' }
          ],
          highlight: 'Ciò che resta: lo sguardo di chi sa cosa c\'è dietro ogni goccia di olio ayurvedico autentico.'
        },
        {
          title: 'Tappa 3 — Mar Arabico',
          subtitle: 'Il riposo che integra tutto, al suono delle onde.',
          paragraphs: ['Un resort 5 stelle lusso sul Mar Arabico: piscine, giardini, spiaggia, tramonti sull\'acqua. Qui tutto si sedimenta.'],
          days: [
            { label: 'Le escursioni', title: 'Trivandrum e Kovalam', text: 'Le parti più vive di Trivandrum, i mercati, le spiagge e i villaggi dei pescatori, dove il mare è lavoro e non cartolina. E un\'ultima giornata a Kovalam e dintorni' }
          ],
          highlight: 'Ciò che resta: la sensazione, rara, di tornare più riposata di quando sei partita. Il Mar Arabico, dove si chiude il cerchio.'
        },
        {
          title: 'Chi ti accompagna',
          subtitle: 'Ascolto, competenza, intuizione. Insieme.',
          paragraphs: ['Due sguardi complementari, una presenza costante, un viaggio costruito intorno a te.'],
          days: [
            { label: 'Dott.ssa', title: 'Alessandra Franceschetto', text: 'Fondatrice di Vedaelements e Divine Ayurvedic Heritage, ricercatrice ayurvedica e formulatrice di cosmetici tra Kerala e Italia. Da oltre 25 anni crea trattamenti per l\'estetica professionale. Nel viaggio è la voce dell\'esperienza.' },
            { label: 'Vaidya Dott.ssa', title: 'Sadbhawna Bhardwaj', text: 'Medico ayurvedico e naturopata, laureata all\'Università di Delhi, docente nazionale di Medicina Tradizionale Ayurveda, in Italia da oltre vent\'anni. Nel viaggio è la voce della precisione: spiega, approfondisce, traduce.' },
            { label: 'Insieme', title: 'Al tuo fianco dal primo all\'ultimo giorno', text: 'Collaborano da oltre 15 anni e accompagnano gruppi in India da decenni, al tuo fianco dal primo all\'ultimo giorno.' }
          ]
        },
        {
          title: 'Perché partire con noi',
          paragraphs: ['L\'India vissuta con chi la conosce dall\'interno diventa un ritiro con te stessa e un apprendimento profondo. Impari l\'Ayurveda da portare nel lavoro o a casa, ti concedi un riposo vero e torni con le idee chiare per l\'anno che inizia.']
        },
        {
          title: 'Il tuo viaggio, giorno per giorno',
          paragraphs: ['A Kollam ogni giornata comincia con yoga e meditazione e prosegue con le tue terapie personalizzate.'],
          subtitle: 'Backwaters di Kollam',
          days: [
            { label: 'Mar 19 gen', title: 'Partenza: volo da Milano Malpensa in mattinata' },
            { label: 'Mer 20 gen', title: 'Arrivo a Trivandrum, trasferimento al resort sulle backwaters e prima visita medica' },
            { label: 'Gio 21 gen', title: 'Inizio delle terapie, relax e prime lezioni di Ayurveda' },
            { label: 'Ven 22 gen', title: 'Terapie, dimostrazione di trattamenti, lezione di cucina ayurvedica e relax sul lago' },
            { label: 'Sab 23 gen', title: 'Giornata in esclusiva all\'Amritapuri Ashram di Amma, pranzo in ashram, rientro per le terapie' },
            { label: 'Dom 24 gen', title: 'Terapie, houseboat sulle backwaters, dimostrazioni tecniche e lezione con il medico ayurvedico' },
            { label: 'Lun 25 gen', title: 'Terapie e uscita per acquisti e conoscenza dei dintorni' },
            { label: 'Mar 26 gen', title: 'Giornata intera a Varkala, rientro per le terapie' },
            { label: 'Mer 27 gen', title: 'Terapie, ultima dimostrazione, cena di saluto' }
          ]
        },
        {
          subtitle: 'Pandalam',
          days: [
            { label: 'Gio 28 gen', title: 'Trasferimento a Pandalam. Casetta rossa: pooja al tempio, Kalaripayattu, prime attività di produzione' },
            { label: 'Ven 29 gen', title: 'Elefanti, produzione degli oli, specchi di Aranmula, pranzo e danze locali, tramonto sul fiume' }
          ]
        },
        {
          subtitle: 'Mar Arabico',
          days: [
            { label: 'Sab 30 gen', title: 'Trasferimento al resort sul mar Arabico, pomeriggio di relax' },
            { label: 'Dom 31 gen', title: 'Trivandrum, mercati, tempio e villaggi dei pescatori' },
            { label: 'Lun 1 feb', title: 'Ultima giornata a Kovalam e dintorni, cena e trasferimento in aeroporto' },
            { label: 'Mar 2 feb', title: 'Rientro: volo al mattino presto, arrivo a Milano Malpensa nel pomeriggio' }
          ]
        },
        {
          paragraphs: ['Il programma può subire piccole variazioni per adattarsi al gruppo e alle condizioni locali. Lo spirito resta lo stesso.']
        },
        {
          title: 'La nostra proposta per te',
          subtitle: 'La quota include',
          list: [
            'Hotel e resort fino a 5 stelle lusso, camera doppia',
            'Pensione completa',
            'Visita medica, terapie personalizzate e dieta su misura',
            'Yoga e meditazione',
            'Lezioni con i medici e le docenti',
            'Dimostrazioni e scuola di cucina ayurvedica',
            'Attestato di partecipazione',
            'Escursioni da programma',
            'Trasferimenti privati climatizzati',
            'Guide locali',
            'Alessandra e Sadbhawna sempre con te',
            'Incontro online prima della partenza',
            'Tasse locali'
          ]
        },
        {
          subtitle: 'La quota non include',
          list: [
            'Volo (possiamo prenotarlo insieme)',
            'Tasse aeroportuali',
            'Visto e-visa (con la nostra assistenza)',
            'Assicurazione (consigliata)',
            'Supplemento singola, su preventivo',
            'Bevande extra',
            'Trattamenti e medicinali extra',
            'Mance e spese personali',
            'Escursioni non previste'
          ]
        },
        {
          highlight: 'Quota su richiesta — Scrivimi su WhatsApp: ti mando quota e condizioni',
          paragraphs: [
            'Quindici giorni nel cuore dell\'Ayurveda, tutto compreso. Chi ti accompagna sceglie liberamente se fare trattamenti e lezioni.',
            'Adesioni entro il 20 novembre 2026',
            'Posti limitati, assegnati in ordine di adesione: prima ti iscrivi, prima sei sicura di partire.'
          ]
        },
        {
          title: 'Come aderire',
          list: [
            '1. Contattaci il prima possibile, entro il 20 novembre 2026.',
            '2. Conferma con l\'acconto entro il 25 novembre.',
            '3. Se vuoi, prenotiamo insieme il volo da Milano Malpensa e lo saldi subito, per bloccare il prezzo.',
            '4. Saldo entro il 23 dicembre 2026.',
            '5. Prima della partenza, un incontro online per prepararci.'
          ]
        },
        {
          subtitle: 'Se preferisci viaggiare in autonomia',
          paragraphs: [
            'Puoi organizzare volo, visto e assicurazione per conto tuo, anche da un altro aeroporto. I trasferimenti da e per l\'aeroporto in India sono a tuo carico: una volta arrivata in hotel, ci saremo noi ad aspettarti.',
            'L\'acconto e il volo non sono rimborsabili in caso di cancellazione. Posti limitati, assegnati in ordine di adesione.'
          ]
        },
        {
          paragraphs: [
            'Puoi continuare a conoscere l\'Ayurveda dai libri, dalle lezioni, dai prodotti che usi ogni giorno. Oppure puoi andare alla fonte, una volta, nel modo giusto. Questo viaggio è il punto di partenza, non il punto di arrivo.'
          ],
          highlight: 'Scrivici. Ti raccontiamo tutto noi.'
        },
        {
          subtitle: 'Contatti',
          list: [
            'Alessandra Franceschetto — +39 335 815 9088 · +39 340 586 5469 · info@vedaelements.it · vedaelements.it · Instagram vedaelements.ita · Facebook vedaelements',
            'Vaidya Sadbhawna Bhardwaj — sadbhawnabhardwaj@gmail.com · corsimassaggiomilano.it · Instagram sadbhawna_bhardwaj'
          ]
        },
        {
          title: 'PERCORSO 1° ANNO 2027 – PRANA x Milano and Reggio Emilia',
          subtitle: 'Calendario e Programma degli Incontri',
          days: [
            { label: '6/7 Febbraio', title: 'Introduzione Ayurveda – Snehana 1' },
            { label: '20/21 Marzo', title: 'Dosha, Subdosha – Snehana 2' },
            { label: '10/11 Aprile', title: 'Agni, Ama – Snehana 3' },
            { label: '1/2 Maggio', title: 'Prakriti test – Snehana completo' },
            { label: '12/13 Giugno', title: 'Vata / Pitta / Kapha 1' },
            { label: '10/11 Luglio', title: 'VPK finish' },
            { label: '25/26 Settembre', title: 'Autunno – Panchakarma' },
            { label: '23/24 Ottobre', title: 'Riflessologia 1' },
            { label: '20/21 Novembre', title: 'Marma 1' },
            { label: '4/5 Dicembre', title: 'Marma 1 – Misure' }
          ]
        }
      ],
      contact: { phone: '+393358159088', phoneLabel: '+39 335 815 9088', extraPhone: '+393405865469', extraPhoneLabel: '+39 340 586 5469', whatsapp: '393358159088', email: 'info@vedaelements.it' },
      pdf: '/docs/Brochure-Viaggio-Kerala-2027.pdf'
    }
  },
  {
    id: 4,
    slug: 'ritiro-jaipur-ikaki-niwas',
    title: 'Ritiro Ayurveda a Jaipur – Ikaki Niwas',
    category: 'Viaggi',
    location: 'Jaipur, Ikaki Niwas',
    img: imgTourIndia,
    date: '24 Luglio - 5 Settembre 2027',
    desc: 'Un percorso di Ayurveda e benessere a Jaipur, nel cuore del Rajasthan.',
    detail: {
      subtitle: 'Un percorso di Ayurveda e benessere a Jaipur, nel cuore del Rajasthan.',
      intro: [
        'Il programma dettagliato è in fase di aggiornamento e sarà pubblicato a breve.',
        'Per informazioni, disponibilità e iscrizioni contattaci: saremo felici di rispondere a tutte le tue domande.'
      ],
      facts: [
        { label: 'Date', value: '24 Luglio 2027 – 5 Settembre 2027' },
        { label: 'Sede', value: 'Ikaki Niwas, Jaipur (Rajasthan, India)' }
      ],
      sections: [],
      contact: defaultContact
    }
  },
  {
    id: 5,
    slug: 'seminario-massaggio-ayurvedico-metodo-surya',
    title: 'Seminario Tecnica Massaggio Ayurvedico (Metodo Surya)',
    category: 'Corsi',
    location: 'Milano, Italia',
    img: imgHeadMassage,
    date: '07-09 Agosto 2027',
    desc: 'Intensivo pratico per operatori: approfondimento delle tecniche avanzate.',
    detail: {
      pageTitle: 'Training di Massaggio Ayurvedico Professionale e autotrattamento 9-10-11 agosto',
      subtitle: 'CORSO DI SNEHANA IL SACRO MASSAGGIO AYURVEDICO DEI VAIDYA, INTENSIVO DI 3 GIORNI: BASIC PERSONAL TRAINING IN AYURVEDA CON DOCENTE DI GRANDE ESPERIENZA',
      intro: [
        '9-10-11 AGOSTO 2025 a Milano presso la sede della scuola ARYAVEDA, una full immersion teorica e pratica di breve ed efficace durata.',
        'Crash course, dedicato a coloro che hanno a disposizione poco tempo, questo corso è rivolto a quelli che sentono in se stessi la predisposizione e la volonta´ di imparare il massaggio ayurvedico, ma anche a chi volesse approfondire seriamente questa antica disciplina e filosofia.',
        'Il corso è aperto a tutti coloro che desiderano aiutare se stessi e gli altri. Per coloro che invece possiedono già delle esperienze di massaggio rappresenta una eccellente occasione per ampliare e migliorare le proprie conoscenze ed abilità nella pratica. 3 giorni di studio e pratica'
      ],
      facts: [],
      sections: [
        {
          title: 'CORSO DI SNEHANA IL SACRO MASSAGGIO AYURVEDICO DEI VAIDYA, INTENSIVO DI 3 GIORNI: BASIC PERSONAL TRAINING IN AYURVEDA CON DOCENTE DI GRANDE ESPERIENZA'
        },
        {
          title: 'Programma corso massaggio ayurvedico intensivo, presso il centro AIMA a Milano'
        },
        {
          subtitle: 'I°giorno dalle ore 10,30 alle 17,30',
          list: [
            'Presentazione corso e docente/i',
            'Introduzione al corso e all’Ayurveda come filosofia di vita.',
            'I panchmahabhuta: i 5 elementi che compongono l’universo.',
            'Esercizi approfondimenti e domande.',
            'Il funzionamento dei DOSHA.',
            'Le tre costituzioni fisiche: VATA, PITTA, KAPHA.',
            'Valutazione dei tipi di pelle.',
            'Principali tecniche di manipolazione del massaggio Snehana.',
            'Esercizi approfondimenti e domande.'
          ]
        },
        {
          subtitle: 'II°giorno dalle ore 10,30 alle 17,30',
          list: [
            'Applicazione delle principali tecniche di manipolazione massaggio Snehana Padabhyangam, il massaggio dei piedi e degli arti inferiori: scioglimenti e drenaggi.',
            'Esercizi di massaggio, approfondimenti e domande.',
            'Vakshabhyangam, il massaggio della parte centrale del corpo, organi interni dell’addome, torace, braccia e mani mukhabhyangam, il massaggio del viso e gli scarichi attraverso la testa.',
            'Esercizi, approfondimenti e domande.'
          ]
        },
        {
          subtitle: 'III°giorno dalle ore 10,30 alle 17,30',
          list: [
            'Posizione prona: il massaggio di cosce e glutei. Thandabhyangam, il massaggio alla schiena. Metodo Snehana teorico e pratico: ripasso delle tecniche apprese per prepararsi al metodo full-body.',
            'Approfondimenti e domande.',
            'Metodo full-body. Indicazioni sui punti di scarico finali dell’energia negativa residua. Consigli pratici per l’organizzazione del terapista (la stanza, l’atteggiamento, l’approccio con chi riceve il massaggio).'
          ]
        },
        {
          highlight: 'CONSEGNA DI CERTIFICAZIONE DI FREQUENZA CON MONTEORE.',
          paragraphs: [
            'Il costo del corso di massaggio ayurvedico intensivo a Milano è di € 500,00, possibilità di ospitalità free sul luogo per chi viene da lontano.',
            'per l’eventuale integrazione ed il completamento del primo anno, si potrà collegarsi al programma di formazione professionale che inizia in autunno e si svolgerà con weekend mensili di formazione presso la nostra sede di Milano in via TEOCRITO 50, traversa di Viale Monza e 300 mt. MM1 Gorla.',
            'Per ogni info sul corso di massaggio ayurvedico intensivo contattate infoayurvedaima@gmail.com oppure chiamate il responsabile della formazione al 3471540526'
          ]
        }
      ],
      contact: { phone: '+393471540526', phoneLabel: '3471540526', email: 'infoayurvedaima@gmail.com' },
      pdf: '/docs/Training-Massaggio-Ayurvedico-Professionale.pdf'
    }
  },
  {
    id: 6,
    slug: 'corso-bamboo-massage',
    title: 'Corso Massaggio con Canne di Bambù (Bamboo Massage)',
    category: 'Corsi',
    location: 'Milano, Italia',
    img: imgBamboo,
    date: '08-09 Agosto 2027',
    desc: 'Apprendi l\'arte del massaggio decontratturante con l\'uso delle canne di bambù.',
    detail: {
      subtitle: 'Apprendi l\'arte del massaggio decontratturante con l\'uso delle canne di bambù.',
      intro: [
        'Un corso pratico per imparare il Bamboo Massage, una tecnica di massaggio decontratturante che utilizza canne di bambù di diverse dimensioni per sciogliere le tensioni muscolari. Contattaci per ricevere il programma completo, i costi e le modalità di iscrizione.'
      ],
      facts: [
        { label: 'Date', value: '08 – 09 Agosto 2027' },
        { label: 'Sede', value: 'Milano, Italia' }
      ],
      sections: [],
      contact: defaultContact
    }
  },
  {
    id: 7,
    slug: 'hatha-yoga-nidra',
    title: 'Hatha Yoga & Nidra',
    category: 'Yoga',
    location: 'Centro Arya Veda',
    img: imgYoga,
    date: 'Lunedì · Martedì · Venerdì',
    desc: 'Hatha Yoga tradizionale e Purna Yoga con l\'insegnante Mahakal. Lezioni mattina, pausa pranzo e sera, aperte a tutti i livelli.',
    route: '/hatha-yoga-nidra'
  },
  {
    id: 8,
    slug: 'corsi-qi-gong',
    title: 'Corsi di Qi-Gong 2026/2027',
    category: 'Corsi',
    location: 'Centro Arya Veda',
    img: imgMichelangelo,
    date: 'Lunedì · Venerdì',
    desc: 'Qigong con il docente Michelangelo Vicenti: movimento lento, respiro consapevole ed energia vitale. Adatto a tutti.',
    route: '/corsi-viaggi/corsi-qi-gong'
  },
  {
    id: 9,
    slug: 'ritiro-panchakarma-detox',
    title: 'Ritiro Panchakarma 2026: Pulizia e Riequilibrio',
    category: 'Ritiri',
    location: 'Italia / India',
    img: imgPanchakarma,
    date: 'Programmazione 2026',
    desc: 'Percorso intensivo di depurazione fisica e mentale secondo i principi antichi.',
    detail: {
      pageTitle: 'PANCHAKARMA – DETOX',
      subtitle: 'Settimana Depurativa Residenziale Presso lo Studio Medico San Carlo — 26 Oct – 2 Nov 2026',
      intro: [
        'APERTO A TUTTI COLORO CHE SI VOGLIANO BENE',
        'Programma Benessere, Prevenzione, Consapevolezza e Salute con il Metodo del Panchakarma Ayurvedico Indiano'
      ],
      facts: [],
      sections: [
        {
          title: 'Presentazione del Ritiro',
          paragraphs: [
            'ARYA VEDA e AUMSHANTI AYURVEDA e YOGA organizzano, Presso lo Studio Medico San Carlo, una settimana depurativa residenziale: un ritiro fisico, psichico e spirituale con l\'obiettivo di nutrire lo stato di salute generale, acquisendo conoscenze utili a modificare il proprio stile di vita per un nuovo stato di benessere.',
            'Mettiamo a disposizione dei nostri partecipanti più attenti al benessere interiore, alla voglia di vivere belli e sani, dimagrire e riprendere l\'entusiasmo dei giorni migliori un programma di depurazione e prevenzione fisica, sensoriale e spirituale basato sul metodo del Panchakarma indiano. Avrai modo di sperimentare in prima persona i benefici di tutto ciò in un ambiente sereno, a contatto con la natura, dove da molti anni si lavora per il riequilibrio dell\'essere umano in senso naturale.'
          ]
        },
        {
          title: 'Il Programma Include',
          list: [
            'Consulenza individuale personalizzata iniziale con vaidya, medico ayurvedico della tradizione.',
            'Colloqui durante la settimana con Medico Ayurveda Indiano e staff qualificato.',
            'Trattamenti e Massaggi quotidiani personalizzati.',
            'Lezioni di nutrizione e salute naturali.',
            'Ricette e Dieta detossinante, realizzate con precetti di Cucina Naturale Vegetariana.',
            'Valutazione finale personalizzata con Naturopata Ayurveda Indiano.'
          ],
          highlight: 'Al termine del programma sarà organizzato insieme ai terapisti ayurveda il progetto rieducativo olistico ayurvedico per proseguire il tuo cammino a casa e saranno pianificati incontri individuali futuri a seconda della necessità di ognuno.'
        },
        {
          title: 'Attività Integrative nei 8 Giorni di Depurazione',
          paragraphs: ['Arricchiremo la tua esperienza con diverse attività utili per il benessere su tutti i livelli:'],
          list: [
            'Incontri giornalieri di attività fisica e discipline orientali (Yoga)',
            'Passeggiate Detox',
            'Meditazioni guidate di gruppo',
            'Inoltre vivremo insieme profondi e lieti momenti conviviali durante il tempo libero'
          ]
        },
        {
          title: 'Cosa Portare con Te',
          subtitle: 'Per la tua quotidianità:',
          list: ['Costume da bagno', 'Due salviettoni', 'Due salviette medie']
        },
        {
          subtitle: 'Per le attività in sede:',
          list: ['Tappetino yoga', 'Quaderno per appunti', 'Abiti comodi']
        },
        {
          title: 'Contributo di Partecipazione e Offerta',
          paragraphs: [
            'Settimana Panchakarma con Alloggio in Stanze Doppie presso la Cascina San Carlo Loc. Santo Spirito, 27027 Gropello Cairoli PV',
            'TUTTO INCLUSO: Trattamenti detox, massaggi, tisane, valutazione e supervisione psico-fisica del Ns staff durante il soggiorno, yoga dolce, meditazioni, vitto e alloggio.'
          ],
          highlight: 'OFFERTA SPECIALE: € 1.800,00 → € 1.400,00 — PRENOTAZIONE OBBLIGATORIA!'
        },
        {
          paragraphs: ['Info e dettagli sul luogo: https://www.studiomedicosancarlo.com/operatore/docente-nazionale-di-medicina-tradizionale-ayurveda-%26-trattamenti-della-tradizione-ayurvedica-indiana']
        }
      ],
      contact: defaultContact,
      pdf: pdfPanchakarma
    }
  },
  {
    id: 10,
    slug: 'ayurveda-traditional-medicine-massage',
    title: 'Ayurveda Traditional Medicine & Massage',
    category: 'Corsi',
    location: 'Milano, Italia',
    img: imgCertificates,
    date: 'Iscrizioni Aperte',
    desc: 'Il nostro corso di punta per diventare operatori ayurvedici certificati.',
    detail: {
      pageTitle: 'Traditional Ayurveda Class in Milan, International courses high profile in english',
      subtitle: 'Traditional ayurveda course: Build your Ayurvedic massage therapist’s skills',
      intro: [
        'New courses in 5 simple levels of progressive training of 4 weekends, one per month, at the ARYAVEDA operative offices, scattered in Italy, or at the Via Teocrito 50 headquarters in Milan (Gorla / viale monza area): book an appointment without any obligation (appointment required).'
      ],
      facts: [],
      sections: [
        {
          title: 'Course presentation:',
          list: [
            'Study and practice of traditional Ayurveda with massages and Ayurvedic treatments taken from ancient Vedic texts',
            '5 levels, 4 certificates of attendance + with level 5 diploma for technical operator of well-being in Ayurveda recognized',
            'Travel Organization – Study in India every year at Ns ayurvedic clinic of trust in JAIPUR in the state of RAJASTHAN (optional).'
          ],
          paragraphs: [
            'The traditional ayurveda course is ideal for beginners, but also for those who are already professional and want to learn with an easy, fast and safe method and to be able to work with Ayurveda at a good level.'
          ]
        },
        {
          title: '1st level',
          paragraphs: [
            'CLASS A NUMBER CLOSED',
            'CERTIFICATE: “Traditional Ayurveda Course: Basic Massage”'
          ]
        },
        {
          subtitle: 'COMPLETE PROGRAMS: FIRST LEVEL of traditional Ayurveda course in MILAN',
          paragraphs: [
            'CERTIFICATE OF: TRADITIONAL AYURVEDA COURSE: BASIC MASSAGE',
            'The first level consists of 4 weekends, one or two per month after the first level, you are entitled to receive the certificate of: “basic Ayurvedic massage course” and to attend the second level The transition from the first to the second module it is mandatory, it is recommended to continue the path towards the final Diploma.'
          ]
        },
        {
          subtitle: 'FIRST LEVEL PROGRAM',
          days: [
            { label: 'FIRST WEEKEND', title: 'Introduction to Ayurveda', text: 'Introduction to Ayurveda. Meaning of Ayurveda and to whom it can be useful. Origin, Philosophy, Definition and History. Ayurveda as a science of life and its place in the Indian landscape and in Hindu mythology. Philosophy and Science. The sacred texts: Vedas, Upanishads and main Samhita. Manifestation of Life according to Sankhya Philosophy. Karma and Samskara aspects of Truth on the cycle of life: destiny or result of the actions accomplished in life. The 4 purposes of Existence, according to Ayurveda: Dharma, Artha, Kama, Moksha. The 5 great elements: PANCH-MAHA-BHUTA. Introduction and in-depth study of psycho-physiology through the 3 DOSHA: what is unbalanced, the 7 body tissues: DHATU, metabolic waste: MALA. Introduction to the manual skills and techniques of the best ayurvedic lubrication treatments par excellence: SNEHAN-ABHYANGAM theory and practice of the sacred vaidya massage (doctor of the Indian Ayurveda tradition) PART 1: PAD – ABHYANGAM, study of the techniques on feet, legs, thighs' },
            { label: 'SECOND WEEKEND', title: 'Theory of 3 DOSHA', text: 'Theory of 3 DOSHA: Vata, Pitta and Kapha, deepening of their respective sub-dosha. The qualities of the mind are Triguna: Satva, Rajas and Tamas. Study of subtle energies: Prana, Tejas and Ojas. The causes and variables of the imbalances of Tridosha and Triguna. The causes of all suffering and disease: Mithyahara Vihara, Pragyanapradh, and Kala. Introduction to Panchkarma: the purification and healing system, the pivotal hub of Ayurveda medicine. Manuals and techniques of ayurveda treatment SNEHAN-ABHYANGAM, theory and practice PART 2: VAKSH – ABHYANGAM AND HAST – ABHYAGAM, massage techniques on the abdomen, chest, arms and hands.' },
            { label: 'THIRD WEEKEND', title: 'Agni and Agni Function', text: 'Agni and Agni Function: the concept of metabolism and digestion according to Ayurveda. Ayurvedic anatomy of the metabolic system. Deontology, Ethics, Rules and counter-indications to the treatments for the Ayurveda Operator. Manuals and techniques of Ayurveda treatment SNEHAN-ABHYANGAM, theory and practice PART 3: THAND – ABHYANGAM, back massage techniques with back, neck, shoulders, dorsal, lumbar, buttocks and legs.' },
            { label: 'FOURTH WEEKEND', title: 'Ama', text: 'Ama: concept and role of toxins resulting from poor digestion. The origins of the bodily imbalance start from Ama: How it is formed in our body and what we can do to eliminate it. Analysis of the skins and development of the Prakriti / Vikruti test to recognize your dominant dosha. Importance of the use of oils in Ayurveda. Aromatherapy and Ayurveda: Advice on medicated oils used in Ayurvedic treatments. Manuals and techniques of ayurveda SNEHAN-ABHYANGAM treatment, finalization and details of the complete treatment: mukh – abhyangam and shiro – abhyangam, techniques on face and traditional head massage.' }
          ]
        },
        {
          title: 'SECOND LEVEL',
          paragraphs: [
            'CLASS A NUMBER CLOSED',
            'ATTESTATION OF: AYURVEDA MASSAGE OF SECOND LEVEL: EXPERT IN RECOGNITION AND TREATMENT OF DOSHA',
            'The second level consists of 4 weekends, one per month approximately After the second level, you are entitled to receive the certificate of “second-level Ayurvedic operator” and to attend the third level. The transition from the second to the third level is not mandatory, it is recommended to continue the path towards the final Certificate.'
          ]
        },
        {
          subtitle: 'SECOND LEVEL PROGRAM — FIRST AND SECOND MEETING',
          paragraphs: ['3 Techniques and practices of full-body massages suitable for the re-balancing of the various constitutions: the Dosha-Abhyangam'],
          list: [
            'Vatabhyangam: practice of the specific massage of the Vata constitution',
            'Kaphabhyangam: practice of the specific massage of the Kapha constitution',
            'Pittabhyangam: practice of the specific massage of the pitta constitution',
            'Deepening for the recognition of the dominant Dosha in daily observation and choice of specific medicated oils in the Ayurvedic tradition.'
          ]
        },
        {
          subtitle: 'THIRD MEETING',
          paragraphs: [
            'Srotas: theory of the body channels.',
            'Anatomy and physiology of the lymphatic and vascular system.',
            'NIR-ABHYANGAM Indian Ayurvedic manual lymphatic drainage massage. Usefulness of the lymph massage in the aesthetic and therapeutic field, for a very versatile and effective treatment, easy to make and very successful'
          ]
        },
        {
          subtitle: 'FOURTH MEETING',
          paragraphs: [
            'The correct daily and seasonal routine to experience and experience the benefits of Ayurveda: DINCHARYA AND RITUCHARYA, good habits create good health! Ayurvedic nutrition according to the doshas and basic physico-chemical-energetic concepts: RASA, GUNA, VIRYA, VIPAKA and PRABHAVA. “Ayurveda begins with oneself” practice of the massage to keep healthy and strong: ATMA-ABHYANGAM. Anti-Ama Diet, Ayurvedic Menu to re-harmonize every dominant DOSHA. Techniques and practices of massages adapted to the various constitutions and balancing of the same: the Dosha-Abhyangam Final group theoretical evaluation and practical evaluation of individual manual pressure (NO examination).',
            'ATTESTATION OF: AYURVEDA MASSAGE OF SECOND LEVEL: EXPERT IN RECOGNITION AND TREATMENT OF DOSHA'
          ]
        },
        {
          title: 'THIRD LEVEL',
          paragraphs: [
            'CERTIFICATE OF: THIRD LEVEL AYURVEDA MASSAGE: PANCHKARMA KERALYAN EXPERT',
            'The third level consists of 4 weekends, one per month approximately After the third level, you are entitled to receive the certificate of “third level Ayurvedic operator” and to attend the fourth level The transition from the third to the fourth level is not mandatory, it is recommended to finish the path to the final Diploma.'
          ]
        },
        {
          paragraphs: [
            'FOURTH LEVEL AYURVEDA MASSAGE CERTIFICATE: MASTER IN MASSAGE & TREATMENTS',
            'The fourth level consists of 4 weekends, one per month approximately. After the fourth level, the course has been automatically completed and you have the right to access the fifth and final level of preparation and the final diploma exam for: “Operator Certificate Wellness Technician in Ayurveda “'
          ]
        }
      ],
      contact: defaultContact,
      pdf: '/docs/Traditional-Ayurveda-Class-in-Milan.pdf'
    }
  },
  {
    id: 11,
    slug: 'corso-erboristeria-fitoterapia',
    title: 'Corso di Erboristeria e Fitoterapia',
    category: 'Corsi',
    location: 'Milano, Italia',
    img: imgErboristeria,
    date: '5-6 Dicembre 2026',
    desc: 'Corso base di erboristeria e fitoterapia con laboratorio di autoproduzione, utile e pratico.',
    detail: {
      pageTitle: 'Nuovo Corso di Erboristeria e Fitoterapia',
      subtitle: 'CORSO DI ERBORISTERIA E FITOTERAPIA DI BASE CON LABORATORIO DI AUTOPRODUZIONE A MILANO',
      intro: [
        'Si terrà nella nostra sede di Milano, sita in via Teocrito 50, zona MM1 Gorla, il corso base di erboristeria, utile e pratico.',
        'Tratteremo sia i principi base delle pratiche erboristiche come raccolta, essiccazione, conservazione, come fare infuso, tisana, decotto, cataplasmi, macerati… ma anche dei concetti che stanno alla base di questo sistema curativo antico quanto l’uomo.'
      ],
      facts: [
        { label: 'Date', value: 'Sabato 5 e domenica 6 dicembre 2026' },
        { label: 'Orari', value: 'Dalle 10 del sabato fino alle 17 della domenica' },
        { label: 'Sede', value: 'Via Teocrito 50, Milano (MM1 Gorla)' },
        { label: 'Quota', value: '180 € (+ 25 € tesseramento annuale per i non soci)' }
      ],
      sections: [
        {
          title: 'Programma del weekend 5-6 dicembre 2026',
          subtitle: 'Parte teorica',
          list: [
            'Carrellata delle tappe principali della storia dell’erboristeria, dalle origini ai giorni nostri.',
            'Segnature & simboli.',
            'Conoscenza analogica, conoscenza empirica, conoscenza energetica e conoscenza scientifica delle piante.',
            'Cosa sono i principi attivi e il fito complesso.',
            'Cosa differenzia una pianta da un farmaco di sintesi.',
            'Come e quando raccogliere le piante utili; come trattarle per mondarle ed essiccarle; come conservarle; come trasformarle.',
            'Trattazione dei principali rimedi per mantenere la salute e curare gli squilibri più comuni della vita di ogni giorno partendo dalle erbe che normalmente usiamo in cucina.'
          ]
        },
        {
          subtitle: 'Parte di laboratorio',
          paragraphs: ['Faremo semplici preparazioni che resteranno ai partecipanti:'],
          list: [
            'Le estrazioni in acqua come infuso, decotto, tisana e macerato',
            'Le estrazioni in vino e in aceto',
            'Le estrazioni in olio: gli oleoliti',
            'Le estrazioni in alcool: tinture e tinture madri, gli oli essenziali e le acque aromatiche'
          ]
        },
        {
          title: 'Info & dettagli',
          list: [
            'Questo incontro dura 2 giorni, dalle 10 del sabato fino alle 17 della domenica.',
            'Data programmata: sabato 5 dicembre e domenica 6 dicembre 2026.',
            'Quota di iscrizione: 180 € (+ 25 € tesseramento annuale per i non soci).',
            'Rilascio del certificato di Erboristeria e Autoproduzione di 1° livello, monte ore 14 ore.',
            'Rilascio di dispensa ed eventuale proiezione ppt.',
            'Creazione di gruppo di scambio WhatsApp per consigli ed eventi futuri.',
            'Si consiglia di presentarsi con abiti comodi (c’è spogliatoio), carta e penna.'
          ],
          highlight: 'CORSO APERTO A TUTTI / POSTI LIMITATI'
        },
        {
          title: 'La docente',
          paragraphs: [
            'Dott.ssa Sadbhawna Bhardwaj, conosciuta in Italia con l’affettuoso e storico nome di “Minù”, Vaidya, medico ayurvedico della tradizione indiana e Docente internazionale di medicina Ayurveda, Erboristeria, Naturopatia e Counseling Olistico.'
          ]
        }
      ],
      note: 'MODALITÀ: per prenotazioni ed iscrizioni contattate ARYA VEDA Ass. Cult. – 3405865469 (Bharat) / infoaryaveda8@gmail.com. È richiesta caparra di 70 € non restituibile in caso di rinuncia da parte del partecipante, il resto è possibile saldarlo al momento in sede tramite rimessa diretta o bonifico.',
      contact: { phone: '+393405865469', phoneLabel: '340 586 5469 (Bharat)', whatsapp: '393405865469', email: 'infoaryaveda8@gmail.com' },
      gallery: [imgErboristeriaPreparati, imgErboristeriaCorso]
    }
  },
  {
    id: 12,
    slug: 'atelier-cucina-ayurvedica',
    title: 'Cucina Ayurveda',
    category: 'Corsi',
    location: 'Milano, Italia',
    img: imgCucinaLezione,
    date: '24-25 Aprile 2027',
    desc: 'Atelier di cucina ayurvedica: spezie, ghee, i sei rasa e un menu completo preparato insieme.',
    detail: {
      pageTitle: 'Atelier Cucina Ayurvedica',
      subtitle: 'La cucina Ayurveda è a base di riso, legumi e verdure, ma la vera ricchezza sta nelle spezie.',
      intro: [],
      facts: [
        { label: 'Date', value: '24-25 Aprile 2027' },
        { label: 'Sede', value: 'Via Teocrito 50, Milano' }
      ],
      sections: [
        {
          title: 'Mantra prima dei pasti',
          paragraphs: [
            'OM ANNAM BRAHMA, RASO VISHNU, PAKTO DEVO MAHESHVARAH, EVAM JNATVA TU YO BHUNKTE, ANNA DOSHO NA LIPYATE. OM SHANTI SHANTI SHANTI OM'
          ],
          list: [
            'Annam Brahma: il cibo (la materia solida) è Brahma (il Creatore).',
            'Raso Vishnu: il gusto (il succo, l\'essenza vitale e i liquidi) è Vishnu (il Preservatore).',
            'Pakto Devo Maheshvarah: l\'energia della digestione (la trasformazione) è il Divino Maheshvara (Shiva, il Distruttore/Trasformatore).',
            'Evam Jnatva Tu Yo Bhunkte: colui che mangia conoscendo e realizzando questa verità (che l\'intero processo del cibo è divino),',
            'Anna Dosho Na Lipyate: non viene contaminato dalle impurità (dosha) o dagli effetti negativi del cibo.',
            'Om Shanti Shanti Shanti Om: pace nel corpo, pace nella mente, pace nello spirito (o pace per sé, per gli altri e per l\'universo).'
          ]
        },
        {
          title: 'Menu',
          list: [
            'Preparazione di ghee (burro chiarificato)',
            'Insalata con carote e uvetta',
            'Curry di spinaci e patate (40 min.)',
            'Zucca speziata e dal chana (45 min. + una notte di ammollo)',
            'Riso basmati all’indiana (15-20 min.)',
            'Chapati o roti',
            'Apple crumble',
            'Tisana / bevanda ayurvedica'
          ]
        },
        {
          title: 'La cucina Ayurveda',
          paragraphs: [
            'La cucina Ayurveda è a base di riso, legumi e verdure, ma la vera ricchezza sta nelle spezie. Gli aromi, infatti, non sono mai accostati a caso, ma secondo le loro proprietà particolari: digestive, tonificanti, disinfettanti, terapeutiche.',
            'L\'Ayurveda insegna che ogni individuo ha il potere di guarire se stesso. In questo modo offre a tutti la possibilità di recuperare la salute attraverso la comprensione del proprio corpo e delle sue esigenze.',
            'Secondo l\'Ayurveda, affinché l\'individuo sia in grado di mantenersi in buona salute, sono fondamentali l\'osservazione di una dieta equilibrata e di una stabile e salutare routine. È importante anche la pratica di discipline tradizionali come lo yoga e gli esercizi respiratori, ed una comprensione di quelle pratiche spirituali che possono creare armonia e felicità.',
            'L’alimentazione dovrebbe essere impostata in modo che sia adatta alla costituzione individuale. Se si comprende la costituzione e la sua relazione con le quantità dei vari cibi, allora è possibile selezionare una dieta adeguata. Si deve prendere in considerazione il gusto del cibo (dolce, aspro, salato, piccante, amaro o astringente) ed anche se è pesante o leggero, se produce caldo o freddo, se è oleoso o secco, liquido o solido. Nella scelta della dieta devono essere considerate anche le stagioni dell\'anno.',
            'È il cibo che nutre il corpo, la mente e la coscienza ed è perciò molto importante il modo in cui si mangia. Secondo la tradizione, quando si è a tavola, si dovrebbe sedere eretti ed evitare distrazioni come la televisione, la conversazione o la lettura. Focalizzate la vostra mente sul gusto del cibo e siatene consapevoli. Masticate con amore e compassione e sperimenterete chiaramente i sapori.',
            'Il sapore non è originato dal cibo, ma è originato dall\'esperienza di colui che mangia.',
            'Agni è il fuoco della digestione, sono gli enzimi digestivi. Se il vostro Agni è danneggiato, non gusterete il cibo adeguatamente perché il gusto del cibo dipende da Agni. Le spezie aiutano ad eccitare Agni, oltre che a purificare il corpo e ad arricchire il gusto dei cibi.',
            'Anche la quantità di cibo che s\'ingerisce in un solo pasto è importante. Un terzo dello stomaco dovrebbe essere riempito con cibo, un terzo con acqua e un terzo vuoto. Mangiare troppo provoca anche la formazione di ulteriori tossine nell\'apparato digerente ed il cibo diventa un veleno che il corpo deve eliminare con lo sforzo.',
            'Si dovrebbe mangiare e bere con disciplina e regolarità, poiché mangiare è meditazione. Mangiare in questo modo nutrirà il vostro corpo, la mente e la vostra coscienza aumentando anche la vostra longevità.',
            'L\'acqua riveste un ruolo importante nel mantenere l\'equilibrio dell\'organismo. L\'acqua può essere assunta sotto forma di succhi di frutta, sebbene non dovrebbero essere bevuti durante i pasti; l\'acqua è invece necessaria.',
            'Una dieta bilanciata, nella tradizione Ayurveda, non si esprime in termini di grassi, carboidrati, proteine, calorie, vitamine o minerali, bensì tessuti del corpo, livelli idrici e salini, Rasa o gusti e qualità dei cibi, Dosha o energia vitale, Guna o proprietà dei cibi e Sadhana (meditazione), ovvero l\'attitudine all\'assimilazione da parte del corpo.'
          ]
        },
        {
          title: 'I sei rasa',
          paragraphs: [
            'I sei rasa contengono tutti i 5 elementi, ma alcuni sono presenti in quantità superiore (gusto – elementi – qualità – equilibra – eccesso aggrava):'
          ],
          list: [
            'Madhura, dolce – acqua e terra – pesante, umido, fresco – equilibra Vata e Pitta – aggrava Kapha',
            'Amla, acido – terra e fuoco – caldo, umido, pesante – equilibra Vata – aggrava Pitta e Kapha',
            'Lavana, salato – acqua e fuoco – pesante, umido, caldo – equilibra Vata – aggrava Pitta e Kapha',
            'Katu, piccante – fuoco e aria – caldo, leggero, secco – equilibra Kapha – aggrava Pitta e Vata',
            'Tikta, amaro – aria e spazio – freddo, leggero, secco – equilibra Kapha e Pitta – aggrava Vata',
            'Kasaya, astringente – terra e aria – fresco, leggero, secco – equilibra Pitta e Kapha – aggrava Vata'
          ]
        },
        {
          title: 'Effetto sui dosha',
          paragraphs: [
            'L’aumento o lo squilibrio di un dosha può essere causato dall\'uso eccessivo di un sapore, ma se nella dieta si includono dei sapori che contrastano questa azione, esso non causerà l\'aggravamento del dosha. Per esempio, il sapore acido aumenta pitta, ma se si mescola il sapore amaro che invece allevia pitta, non ci sarà alcun aumento di pitta dosha, che rimarrà equilibrato. Da qui l\'importanza di una giusta mescolanza dei sapori.'
          ],
          list: [
            'Vata: aumentato o squilibrato dai sapori piccante, amaro e astringente; diminuito o equilibrato dai sapori dolce, acido e salato.',
            'Pitta: aumentato o squilibrato dai sapori piccante, acido e salato; diminuito o equilibrato dai sapori dolce, amaro e astringente.',
            'Kapha: aumentato o squilibrato dai sapori dolce, acido e salato; diminuito o equilibrato dai sapori piccante, amaro e astringente.'
          ]
        },
        {
          title: 'Ghee',
          paragraphs: [
            'Il ghee (burro chiarificato) è uno degli ingredienti essenziali della cucina indiana, più pratico e versatile del burro in quanto resiste a temperature più alte, si conserva anche a temperatura ambiente ed è più digeribile; anche gli yogi insistono sugli effetti benefici di questo alimento. Si ricorda comunque che si tratta di un alimento ricco di grassi saturi e in quanto tale va consumato con parsimonia.',
            'Nella mitologia Indù, Prajapati, signore di tutte le creature, ha prima creato il ghee sfregando le mani l\'una contro l\'altra, poi ha dato origine alla sua progenie gettandolo nel fuoco; nelle cerimonie vediche il ghee viene versato nel fuoco come atto simbolico per rivivere la creazione.',
            'Preparare il ghee è molto semplice: disporre una quantità a piacere di burro in una padella a fondo spesso; sciogliere a fuoco molto basso, cuocere per circa un\'ora (massimo un\'ora e mezza) portando lentamente ad ebollizione e schiumando finché non risulti chiaro e limpido. Lasciare raffreddare, indi filtrare il liquido attraverso una mussola od un colino dalle maglie finissime: conservare in un vasetto di vetro in luogo fresco (o in frigorifero) ed al riparo dalla luce. Il sapore è quasi dolce e decisamente diverso dal burro.'
          ]
        },
        {
          title: 'Curry e spezie',
          paragraphs: [
            'I curry sono delle combinazioni ben miscelate di spezie aggiunte ai cibi per aiutare la digestione e per tonificare il corpo. Essi possono essere costituiti da 3-4 spezie o pure da 12 e più.'
          ],
          list: [
            'Il seme di senape: è pungente, dolcemente diuretico, cosa che lo rende utile per Kapha. Il suo calore stimola agni e tutta la digestione nel suo complesso. Il seme di senape si rivela utile per espellere i gas intestinali. In Ayurveda si usa per curare la gotta, l’artrite e stati febbrili. Deve essere usato in dosi piccole per le persone tipo Pitta.',
            'I semi di cumino: sono un eccellente tonificatore dell’apparato digerente, aiutano anche ad eliminare le tossine. Il cumino può diminuire leggermente il mal di pancia, aiutare nei casi di nausea e diarrea. Va bene per tutti e tre i dosha.',
            'La curcuma: è pungente, leggermente amara e astringente. È un purificatore del sangue e un antinfiammatorio. La curcuma stimola la digestione delle proteine e previene la formazione di tossine. È indicata per alleviare flatulenze ed infiammazioni. È curativa per il fegato. Si usa nella preparazione del curry, al quale dona il suo brillante colore. Va bene per tutti e tre i dosha.',
            'Il coriandolo: è una delle spezie più antiche, utilizzata sin dal 5000 a.C. Dissipa i gas intestinali e tonifica il tratto digerente. Di gusto dolce, astringente, pungente eppure rinfrescante, è una tra le migliori spezie per calmare Pitta. Va bene anche per Vata e Kapha.',
            'Lo zenzero: è caldo, pungente e stimola sia la digestione che la circolazione. La radice fresca è meglio usarla per Vata, mentre la polvere secca per Kapha. Lo zenzero secco disperde i gas intestinali, specialmente quando viene usato con il peperoncino. Lo zenzero fresco è diuretico ed è utile per tosse e raffreddori. Lo zenzero stimola l’appetito e calma le indigestioni. Un eccessivo uso può aggravare Pitta. Non è consigliabile a persone con malattie cardiache croniche.',
            'Il finocchio: ha il gusto dolce e pungente, rinfrescante. I suoi oli essenziali stimolano la digestione e calmano tutti e tre i dosha. È diuretico. In cucina viene utilizzato con attenzione, poiché il suo sapore può predominare in un piatto. Viene spesso usato dopo i pasti per la digestione e come rinfrescante per la bocca.',
            'Il pepe nero: offre il suo calore ed il suo gusto pungente ai piatti, accendendo Agni (il fuoco digestivo), prezioso per stimolare l’appetito e ridurre i gas. Il pepe nero calma Vata e Kapha e aggrava Pitta (va usato in piccole dosi). Il pepe nero è ricco di cromo, sostanza utile per prevenire e per alleviare il diabete in età adulta.',
            'L’assafetida: è pungente e di forte odore; dovrebbe essere cucinata prima di essere consumata. L’assafetida facilita notevolmente la digestione calmando gas e gonfiore. In particolar modo è indicata per equilibrare Vata. Va bene anche per Pitta e Kapha.'
          ]
        },
        {
          title: 'Tabella psico-attitudinale per la determinazione della prakriti',
          list: [
            'Corporatura – Vata: Snella, statura alta o molto bassa · Pitta: Corporatura media e altezza normale · Kapha: Robusta, altezza variabile',
            'Peso – Vata: Facile a perderlo, difficile acquistarlo · Pitta: Facile a perderlo e facile ad acquistarlo · Kapha: Difficoltà a perderlo, facile ad acquistarlo',
            'Occhi – Vata: Piccoli, statici · Pitta: Acuti, penetranti · Kapha: Grandi e affascinanti',
            'Colore degli occhi – Vata: Grigio, azzurro oppure molto scuri ma uniformi · Pitta: Nocciola, verdi o viola · Kapha: Castano scuro o blu elettrico',
            'Sopracciglia – Vata: Sottili · Pitta: Medie · Kapha: Folte e grandi',
            'Capelli – Vata: Secchi, ruvidi con tendenza ai nodi, spesso biondi · Pitta: Radi, precocemente grigi, tendenza alla calvizie, spesso dritti · Kapha: Folti e tendenti ad essere grassi',
            'Pelle – Vata: Secca, ruvida, tendente a screpolarsi e ad abbronzarsi molto · Pitta: Un po’ grassa, morbida, presenza di nei, tendenza a scottarsi al sole · Kapha: Bianca, liscia, morbida, tendente ad abbronzarsi facilmente',
            'Carnagione – Vata: Scura · Pitta: Chiara · Kapha: Colore intermedio',
            'Denti – Vata: Storti, irregolari, tendenza alle carie · Pitta: Giallastri con problemi alle gengive · Kapha: Grandi e bianchi',
            'Naso – Vata: Piccolo e ricurvo · Pitta: Medio · Kapha: Largo e lungo',
            'Labbra – Vata: Sottili, un po’ scure · Pitta: Medie e rosee · Kapha: Carnose e lisce',
            'Unghie – Vata: Fragili con tendenza a spezzarsi · Pitta: Flessibili · Kapha: Molto dure e resistenti',
            'Mani – Vata: Piccole e fresche · Pitta: Medie e di solito calde · Kapha: Grandi e fredde',
            'Piedi – Vata: Piccoli e ruvidi · Pitta: Medi e morbidi · Kapha: Grandi e solidi',
            'Evacuazione – Vata: Tendente alla stitichezza · Pitta: Regolare, con tendenza alla diarrea · Kapha: Regolare, tendente al lento',
            'Urina – Vata: Chiara e scarsa · Pitta: Gialla e di quantità moderata · Kapha: Molto chiara e abbondante',
            'Sudorazione – Vata: Scarsa e inodore · Pitta: Abbondante e maleodorante · Kapha: Moderata senza particolare odore',
            'Appetito – Vata: Piccoli pasti, ma irregolare negli orari · Pitta: Vivace, assunzione abbondante di cibo · Kapha: Regolare con facilità a tollerare i digiuni',
            'Gusto – Vata: Dolce, salato e oleoso · Pitta: Dolce, caldo e leggero · Kapha: Secco, dolce, speziato',
            'Sonno – Vata: Leggero, molto irregolare · Pitta: Tranquillo · Kapha: Pesante e duraturo',
            'Memoria – Vata: Molto scarsa · Pitta: Normale · Kapha: Buona',
            'Loquela – Vata: Chiacchierone · Pitta: Parla con cognizione di causa · Kapha: Cauto',
            'Parlando… – Vata: Buon ascoltatore, vuole sapere per convincersi · Pitta: Molto diretto in discorsi e domande · Kapha: Già informato e di poche parole, vuole toccare con mano',
            'Reazione allo stress – Vata: Paura, ansia e agitazione; irrequieti, spesso soffrono di onicofagia · Pitta: Collera, invidia, irritabile ed aggressivo, geloso · Kapha: Pertinacia, calma e accondiscendenza, tendente alla pigrizia',
            'Sogni – Vata: Sogna spesso, ma raramente ricorda · Pitta: Sogna spesso e ricorda bene i sogni · Kapha: Ricorda i sogni solo se particolari, sogna poco',
            'Psicologia del cliente – Vata: Elemento uditivo · Pitta: Elemento visivo · Kapha: Elemento di tatto',
            'Rapporto col denaro – Vata: Non attaccamento ai beni materiali, il denaro è fatto per essere speso · Pitta: Spende con moderazione · Kapha: Parsimonioso e tendente quindi al risparmio',
            'Clima – Vata: Odia i climi ventosi e freddi · Pitta: Odia i climi caldi e soleggiati · Kapha: Odia i climi freddi e umidi',
            'Tendenza mentale – Vata: Insicurezza, si pone domande su ogni cosa · Pitta: Tendenza al giudizio · Kapha: Tendenza alla razionalità e alla logica',
            'Voce – Vata: Voce bassa, rotta o vibrante, non profonda e non risonante · Pitta: Chiara, ferma, decisa, cattura attenzione · Kapha: Armoniosa, profonda, forte, melodiosa',
            'Colori preferiti – Vata: Verde e colori tenui (che ricordano la natura) · Pitta: Blu per pacificare questo fuoco · Kapha: Rosso / arancio',
            'Temperatura dell’olio – Vata: Caldo · Pitta: Ambiente · Kapha: Tiepido',
            'Temperatura sala – Vata: Caldo · Pitta: Normale · Kapha: Tiepido',
            'Gestione sala massaggio – Vata: Musica · Pitta: Ordinata · Kapha: Comoda: non deve mai sentirsi abbandonato',
            'Cosa si aspetta – Vata: Pace, serenità ed amicizia · Pitta: Pulizia e ordine · Kapha: Ordine e coccole',
            'Impostazione massaggio – Vata: Lento e leggero · Pitta: Pressione media, mani non calde, rilassante · Kapha: Mano decisa, massaggio ritmato',
            'Musicoterapia prediletta – Vata: New age, rumori della natura · Pitta: Musica altamente e completamente relax · Kapha: Gradisce anche qualcosa di più orecchiabile e ritmato'
          ]
        },
        {
          title: 'Le ricette',
          subtitle: 'Insalata con carote e uvetta',
          paragraphs: [
            'Dose per 4-5 persone · Tempo di preparazione: 20 min.'
          ],
          list: [
            '5-6 carote grandi',
            '½ tazza di uvetta',
            '½ tazza d’acqua bollente',
            '2 cucchiai di aceto di mele',
            '1 cucchiaio di aneto secco',
            '¼ cucchiaio di sale',
            '¼ di olio di oliva'
          ]
        },
        {
          subtitle: 'Curry di spinaci e patate',
          paragraphs: [
            'Dose per 4-6 persone · Tempo di preparazione: 30 min.'
          ],
          list: [
            '3 patate medie',
            'Spinaci freschi 750 g',
            '1 ½ cucchiaio di ghee / olio di girasole',
            '½ cucchiaino di semi di senape',
            '1/8 di cucchiaino di assafetida',
            '½ cucchiaino di curcuma',
            '2 tazze d’acqua',
            '1 cucchiaino di sale',
            '2 cucchiaini di coriandolo in polvere',
            '2 cucchiai di succo di limone',
            '2 spicchi d’aglio fresco tritato (facoltativo)'
          ]
        },
        {
          subtitle: 'Zucca speziata e dal chana',
          paragraphs: [
            'Dose per 4-6 persone · Tempo di preparazione: 45 min o meno, + una notte di ammollo'
          ],
          list: [
            '1 zucca grande',
            '½ tazza di dal chana (lasciati a bagno 1 notte)',
            '3 tazze d’acqua',
            '1-2 cucchiai di ghee / olio di girasole',
            '1 cucchiaino di semi di senape',
            '1/8 di cucchiaino di assafetida',
            '½ cucchiaino di curcuma',
            '2-3 foglie di curry',
            '¾ di cucchiaino di curry in polvere',
            '1 cucchiaio di sale',
            '1 cucchiaio di coriandolo in polvere',
            '1 cucchiaio di zenzero fresco grattugiato',
            '¼ di peperoncino verde piccante tritato (facoltativo)',
            '1 spicchio di aglio tritato (facoltativo)'
          ]
        },
        {
          subtitle: 'Riso basmati all’indiana',
          paragraphs: [
            'Dose per 3-4 persone · Tempo di preparazione: 20 min.'
          ],
          list: [
            '1 tazza di riso basmati',
            '1 cucchiaio di ghee',
            '½ cucchiaino di semi di senape',
            '½ cucchiaino di semi di cumino',
            '3 tazze d’acqua',
            '1 cucchiaio di sale',
            'Pepe nero macinato a piacere'
          ]
        },
        {
          subtitle: 'Torta di mele al forno',
          list: [
            'Mele',
            'Uvetta',
            'Cannella',
            'Farina integrale / farro / kamut',
            'Zucchero di canna'
          ]
        },
        {
          subtitle: 'Bevanda a scelta: succo di mele caldo',
          paragraphs: [
            'Dose per 4 persone · Tempo di preparazione: 20 min.'
          ],
          list: [
            '1 litro di succo di mele',
            '1 piccola arancia',
            '1 bastoncino di cannella',
            '1 chiodo di garofano',
            '2 tazze d’acqua'
          ]
        },
        {
          subtitle: 'Tisana digestiva',
          paragraphs: [
            'Dose per 4 persone · Tempo di preparazione: 5 min.'
          ],
          list: [
            '4 tazze d’acqua',
            '2 cucchiaini di semi di coriandolo',
            '2 cucchiaini di semi di finocchio',
            '2 cucchiaini di semi di cumino'
          ]
        }
      ],
      contact: defaultContact,
      gallery: [imgCucinaChapati, imgCucinaPiatto]
    }
  }
];

export const getEventoBySlug = (slug: string | undefined) =>
  eventiData.find((e) => e.slug === slug && e.detail);
