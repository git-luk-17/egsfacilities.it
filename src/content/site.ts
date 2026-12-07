// Tutti i testi del sito in un unico posto.
// BOZZA: i testi sono da rivedere insieme prima della pubblicazione.

export const azienda = {
  nome: "Eco Green Solutions",
  ragioneSociale: "Eco Green Solutions srl",
  payoff: "Servizi e forniture per impianti di energia rinnovabile",
  // Da completare: sede legale, P.IVA, email, PEC, telefono.
  email: "[email da definire]",
  pec: "[PEC da definire]",
  piva: "[P.IVA da definire]",
  sede: "[sede legale da definire]",
};

export const navigazione = [
  { href: "/", label: "Home" },
  { href: "/servizi", label: "Servizi" },
  { href: "/settore", label: "Il settore" },
  { href: "/chi-siamo", label: "Chi siamo" },
  { href: "/contatti", label: "Contatti" },
];

export type Servizio = {
  slug: string;
  titolo: string;
  breve: string;
  descrizione: string;
  // Foto in public/images/servizi (fonti e licenze in public/images/CREDITI.md).
  // La prima è quella mostrata nella home; nella pagina Servizi scorrono tutte.
  immagini: Immagine[];
};

export type Immagine = { src: string; alt: string };

// Immagine di sfondo della home
export const immagineHero = {
  src: "/images/hero.jpg",
  alt: "Impianto di biogas in campagna al tramonto",
};

export const servizi: Servizio[] = [
  {
    slug: "prodotti-chimici",
    titolo: "Prodotti chimici per digestori",
    breve: "Additivi e prodotti di processo per il corretto funzionamento degli impianti a biomasse.",
    descrizione:
      "Forniamo i prodotti chimici necessari al buon funzionamento degli impianti di biogas e biometano, selezionati presso produttori qualificati e consegnati dove servono.",
    immagini: [
      { src: "/images/servizi/prodotti-chimici-magazzino.jpg", alt: "Bancali ordinati di sacchi di prodotti chimici pronti per la consegna" },
      { src: "/images/servizi/prodotti-chimici-impianto.jpg", alt: "Stabilimento chimico con colonne e tubazioni sotto il cielo azzurro" },
      { src: "/images/servizi/prodotti-chimici-laboratorio.jpg", alt: "Tecnica di laboratorio che analizza campioni con una pipetta" },
    ],
  },
  {
    slug: "materie-prime",
    titolo: "Fornitura di materie prime",
    breve: "Letame, liquame, pollina, mais e altre biomasse per alimentare il digestore.",
    descrizione:
      "Organizziamo la fornitura continuativa delle biomasse che alimentano i digestori, mettendo in contatto produttori agricoli e impianti con contratti chiari e programmati.",
    immagini: [
      { src: "/images/servizi/materie-prime.jpg", alt: "Bovini in stalla, fonte di letame e liquame per il digestore" },
      { src: "/images/servizi/materie-prime-mais.jpg", alt: "Campo di mais in piena crescita" },
      { src: "/images/servizi/materie-prime-avicolo.jpg", alt: "Pulcini in un allevamento avicolo, fonte di pollina" },
    ],
  },
  {
    slug: "gestione-impianti",
    titolo: "Gestione e manutenzione impianti",
    breve: "Monitoraggio del funzionamento, manutenzione e gestione operativa.",
    descrizione:
      "Seguiamo l'impianto nella sua operatività: monitoraggio, manutenzione, approvvigionamenti e immissione del gas in rete, con partner tecnici qualificati.",
    immagini: [
      { src: "/images/servizi/gestione-impianti.jpg", alt: "Digestore di un impianto di biogas con cupola gasometrica" },
      { src: "/images/servizi/gestione-manutenzione.jpg", alt: "Tecnico al lavoro sulla manutenzione di un macchinario" },
      { src: "/images/servizi/gestione-sala-controllo.jpg", alt: "Operatrice in una sala di controllo che monitora l'impianto da remoto su più schermi" },
    ],
  },
  {
    slug: "digestato",
    titolo: "Smaltimento dei sottoprodotti",
    breve: "Gestione del digestato e degli scarti del processo produttivo.",
    descrizione:
      "Ci occupiamo della gestione dei prodotti di scarto della produzione di biogas e biometano, nel rispetto della normativa.",
    immagini: [
      { src: "/images/servizi/digestato.jpg", alt: "Trattore con botte per lo spandimento del digestato in campo" },
      { src: "/images/servizi/digestato-spandimento.jpg", alt: "Trattore con cisterna al lavoro su un prato verde" },
      { src: "/images/servizi/digestato-aereo.jpg", alt: "Vista dall'alto di una macchina per la distribuzione in campo" },
    ],
  },
  {
    slug: "sviluppo-impianti",
    titolo: "Sviluppo e consulenza",
    breve: "Mettiamo in contatto investitori, proprietari di terreni e titolari di autorizzazioni.",
    descrizione:
      "Affianchiamo le società che vogliono realizzare impianti di energia rinnovabile: dalla ricerca di terreni e autorizzazioni alla consulenza nella realizzazione, in particolare per gli impianti a biomasse.",
    immagini: [
      { src: "/images/servizi/sviluppo-accordo.jpg", alt: "Due persone si stringono la mano in un campo di grano" },
      { src: "/images/servizi/sviluppo-contratto.jpg", alt: "Firma di un contratto su un tavolo" },
      { src: "/images/servizi/sviluppo-progetto.jpg", alt: "Matita su una tavola di progetto" },
    ],
  },
  {
    slug: "realizzazione-impianti",
    titolo: "Gestione realizzazione impianti",
    breve: "Coordiniamo la costruzione dell'impianto, dal cantiere alla messa in esercizio.",
    descrizione:
      "Seguiamo la realizzazione dell'impianto per conto del committente: coordinamento delle imprese e dei fornitori, controllo di tempi e costi, verifiche in cantiere fino all'avviamento e alla messa in esercizio.",
    immagini: [
      { src: "/images/servizi/realizzazione-impianti.jpg", alt: "Vista aerea di un cantiere con un grande serbatoio circolare in costruzione" },
      { src: "/images/servizi/realizzazione-scavo.jpg", alt: "Escavatore che carica terra su un camion in cantiere" },
      { src: "/images/servizi/realizzazione-tecnici.jpg", alt: "Tecnici con casco che verificano i disegni in cantiere" },
    ],
  },
];

export const valori = [
  { titolo: "Professionalità", testo: "Ogni servizio è svolto con il massimo rigore, con partner selezionati." },
  { titolo: "Un unico interlocutore", testo: "Forniture, gestione e servizi coordinati da un solo referente." },
  { titolo: "Esperienza nel settore gas", testo: "Una lunga esperienza nel mondo del gas e delle reti di distribuzione." },
];
