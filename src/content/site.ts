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
};

export const servizi: Servizio[] = [
  {
    slug: "prodotti-chimici",
    titolo: "Prodotti chimici per digestori",
    breve: "Additivi e prodotti di processo per il corretto funzionamento degli impianti a biomasse.",
    descrizione:
      "Forniamo i prodotti chimici necessari al buon funzionamento degli impianti di biogas e biometano, selezionati presso produttori qualificati e consegnati dove servono.",
  },
  {
    slug: "materie-prime",
    titolo: "Fornitura di materie prime",
    breve: "Letame, liquame, pollina, mais e altre biomasse per alimentare il digestore.",
    descrizione:
      "Organizziamo la fornitura continuativa delle biomasse che alimentano i digestori, mettendo in contatto produttori agricoli e impianti con contratti chiari e programmati.",
  },
  {
    slug: "gestione-impianti",
    titolo: "Gestione e manutenzione impianti",
    breve: "Monitoraggio del funzionamento, manutenzione e gestione operativa.",
    descrizione:
      "Seguiamo l'impianto nella sua operatività: monitoraggio, manutenzione, approvvigionamenti e immissione del gas in rete, con partner tecnici qualificati.",
  },
  {
    slug: "digestato",
    titolo: "Smaltimento dei sottoprodotti",
    breve: "Gestione del digestato e degli scarti del processo produttivo.",
    descrizione:
      "Ci occupiamo della gestione dei prodotti di scarto della produzione di biogas e biometano, nel rispetto della normativa.",
  },
  {
    slug: "sviluppo-impianti",
    titolo: "Sviluppo e consulenza",
    breve: "Mettiamo in contatto investitori, proprietari di terreni e titolari di autorizzazioni.",
    descrizione:
      "Affianchiamo le società che vogliono realizzare impianti di energia rinnovabile: dalla ricerca di terreni e autorizzazioni alla consulenza nella realizzazione, in particolare per gli impianti a biomasse.",
  },
];

export const valori = [
  { titolo: "Professionalità", testo: "Ogni servizio è svolto con il massimo rigore, con partner selezionati." },
  { titolo: "Un unico interlocutore", testo: "Forniture, gestione e servizi coordinati da un solo referente." },
  { titolo: "Esperienza nel settore gas", testo: "Una lunga esperienza nel mondo del gas e delle reti di distribuzione." },
];
