// CAPANOGPT — QUI MODIFICHI DOMANDE, RISPOSTE E FUMETTI.
// I dati pratici restano in config.js. Esempio: {{data}} viene sostituito automaticamente.
// I testi tra backtick possono andare a capo. Evita il carattere backtick nei testi.
// scelte: elenca gli ID dei pulsanti successivi. Per aggiungere una domanda vedi GUIDA-RISPOSTE.md.
window.CAPANO_DIALOGHI = {
  impostazioni: {
    nomeBot: 'CapanoGPT',
    tempoRispostaMs: 300,
    titoloScelte: 'Cosa vuoi chiedermi?',
    testoAttesa: 'Capano sta rispondendo…',
    fumettoDefault: 'Chiedimi pure! Trovi tutte le domande nel dialogo.',
  },
  frasiStanza: {
    percorsoBloccato: 'Lì non riesco a passare. Tocca uno spazio libero sul pavimento.',
    dopoBirra: 'Ahhh. Ora possiamo discutere anche la tesi. 🍺',
    avatar: 'Torno a salutarti',
    pc: 'Vado al PC a programmare',
    dj: 'Vado alla console',
    fanta: 'Controllo la formazione',
    lautaro: 'Indosso la maglia Inter',
    beer: 'Vado a prendere la Peroni da Franco',
    vr: 'Accendo il visore',
  },
  domande: {
    start: {
      pulsante: '↺ Altre domande',
      risposta: `Ehi! Sono {{nomeBot}}. 🎓
Benvenuto nel mio mondo: un pò di tutto ma sta a te scoprire cosa nascondo.
Tocca il mio pupazzetto o esplora gli oggetti. Cosa vuoi sapere sulla laurea?`,
      fumetto: 'Ehi! Tocca me per parlare oppure scopri gli oggetti della stanza.',
      scelte: ['quando', 'festa', 'tesi', 'robot'],
    },
    quando: {
      pulsante: '📅 Quando e dove?',
      risposta: `🎓 La seduta
📅 {{data}}
🕒 {{ora}}
📍 {{luogo}}
{{indirizzo}}`,
      fumetto: 'Segna data e orario. La missione è festeggiare insieme!',
      scelte: ['festa', 'presenza', 'start'],
      link: [{ etichetta: '📍 Apri Maps per la seduta', url: '{{mapsSeduta}}' }],
    },
    festa: {
      pulsante: '🥂 E la festa?',
      risposta: `🥂 Dopo la seduta
{{festa}}
🕒 {{oraFesta}}
📍 {{indirizzoFesta}}

🎧 E dopo?
{{dopoFesta}}
{{oraDopoFesta}}

Porta la voglia di festeggiare!`,
      fumetto: 'Il modello converge verso il buffet.',
      scelte: ['presenza', 'cibo', 'dress', 'start'],
      link: [
        { etichetta: '📍 Maps: festa', url: '{{mapsFesta}}' },
        { etichetta: '📍 Maps: dopo festa', url: '{{mapsDopoFesta}}' },
      ],
    },
    tesi: {
      pulsante: '🧠 Spiegami la tesi',
      risposta: 'Scegli il livello di difficoltà. Prometto di non aprire le slide. Forse.',
      fumetto: 'Finalmente qualcuno me lo chiede!',
      scelte: ['semplice', 'tecnica', 'nonna', 'start'],
    },
    semplice: {
      pulsante: '💡 Versione semplice',
      risposta: `{{tesi}}

Studio Intelligenza Artificiale. E no, non posso sistemarti la stampante con una rete neurale.`,
      scelte: ['tecnica', 'nonna', 'festa', 'start'],
    },
    tecnica: {
      pulsante: '💻 Modalità informatico',
      risposta: `Argomento della tesi:
{{tesi}}

Per tutti i dettagli tecnici, intercettami alla festa!`,
      scelte: ['semplice', 'nonna', 'start'],
    },
    nonna: {
      pulsante: '👵 Spiegalo alla nonna',
      risposta: `«Nonna, insegno ai computer a riconoscere schemi e a svolgere compiti.»
«Bello amore. Ma vieni a mangiare?»
La nonna ha già risolto il problema di ottimizzazione. 🍝`,
      scelte: ['festa', 'quando', 'start'],
    },
    robot: {
      pulsante: '🤖 Ma sei un robot?',
      risposta: `Sono il gemello digitale con risposte precompilate e un guardaroba molto limitato.
Niente vera IA qui: solo bottoni, un po’ di codice e battute scelte con cura.`,
      fumetto: '100% codice. 200% voglia di festa.',
      scelte: ['quando', 'tesi', 'segreto', 'start'],
    },
    dress: {
      pulsante: '👟 Come mi vesto?',
      risposta: '{{dressCode}}',
      scelte: ['presenza', 'festa', 'start'],
    },
    cibo: {
      pulsante: '🍕 Si mangia?',
      risposta: `{{menu}}
Per allergie o esigenze alimentari avvisa il festeggiato.`,
      scelte: ['presenza', 'festa', 'start'],
    },
    presenza: {
      pulsante: '🙌 Voglio esserci!',
      risposta: `Questo sì che è un ottimo risultato! 🎉
{{indicazioniConferma}}`,
      fumetto: 'Achievement sbloccato: invitato del cuore!',
      scelte: ['quando', 'festa', 'start'],
      coriandoli: true,
      link: [{ etichetta: 'Conferma la presenza', url: '{{rsvpUrl}}' }],
    },
    segreto: {
      pulsante: '🎮 Sblocca un segreto',
      risposta: `ACHIEVEMENT SBLOCCATO 🏆
«Ho letto tutto l’invito»
Rarità: leggendaria.
Ricompensa: il diritto di chiedermi «e adesso cosa fai?» esattamente una volta.`,
      fumetto: 'Hai trovato l’easter egg. GG!',
      scelte: ['presenza', 'tesi', 'start'],
      coriandoli: true,
    },
    avatar: {
      pulsante: '👋 Ehi Capano!',
      risposta: `Eccomi! Occhiali al loro posto e ansia da discussione quasi sotto controllo.
Chiedimi della laurea oppure curiosa nella stanza. Ma non toccare la formazione…`,
      fumetto: 'Ciao! Pronto a festeggiare.',
      scelte: ['quando', 'festa', 'tesi', 'robot'],
      azione: 'avatar',
    },
    pc: {
      pulsante: '💻 Cosa gira su quel PC?',
      risposta: `Mi metto comodo e torno a programmare. 💻
La felpa è il mio ambiente di sviluppo preferito. Chiedimi della tesi mentre correggo questo ultimo bug…`,
      fumetto: 'Felpa, tastiera e via: sto programmando.',
      scelte: ['tesi', 'robot', 'start'],
      azione: 'pc',
    },
    vr: {
      pulsante: '🥽 Posso provare il visore?',
      risposta: `Benvenuto nella realtà virtuale: qui la tesi è già finita e tutti gli esperimenti funzionano al primo tentativo.
Sì, è chiaramente una simulazione.`,
      fumetto: 'Visore indossato. La festa è reale, promesso!',
      scelte: ['tesi', 'festa', 'start'],
      azione: 'vr',
    },
    lautaro: {
      pulsante: '⚽ Ma quello è Lautaro?',
      risposta: `Il Toro chiama, Capano risponde! ⚫🔵
Completo da laurea archiviato: si entra in campo con la maglia nerazzurra.`,
      fumetto: '⚫🔵 Cambio maglia. Forza Inter!',
      scelte: ['fanta', 'festa', 'start'],
      azione: 'lautaro',
      coriandoli: true,
    },
    fanta: {
      pulsante: '🏆 Apriamo il fantacalcio?',
      risposta: `📱 Sto perdendo 65.5, serve un miracolo.
Aspetta, controllo se hanno dato l’assist…
La tesi mi ha insegnato a gestire l’incertezza. Il fantacalcio me l’ha fatta conoscere.`,
      fumetto: '💬 Sto perdendo 65.5, serve un miracolo',
      cartellino: { titolo: '65.5', testo: 'SERVE UN MIRACOLO' },
      scelte: ['lautaro', 'pc', 'start'],
      azione: 'fanta',
      coriandoli: true,
    },
    dj: {
      pulsante: '🎧 Fammi sentire il DJ set',
      risposta: `Cuffie, outfit nero e mano alzata. 🎧
Dal dataset al DJ set. Attiva l’audio nelle Impostazioni per il piccolo loop originale.
Scegli un’altra attività per fermarlo.`,
      fumetto: '🎧 Adesso il codice può aspettare. Mani in alto!',
      scelte: ['festa', 'presenza', 'start'],
      azione: 'dj',
      coriandoli: true,
    },
    beer: {
      pulsante: '🍺 Pausa Peroni? Chiama Franco',
      risposta: 'Una pausa tecnica è parte del metodo scientifico. Arrivo, la prendo e facciamo un brindisi alla laurea! 🍺',
      fumetto: 'Aspetta: vado a prendere la Peroni.',
      scelte: ['festa', 'presenza', 'start'],
      azione: 'beer',
    },
  },
};
