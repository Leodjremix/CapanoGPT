# CapanoGPT

Invito statico interattivo per GitHub Pages, senza LLM e senza backend. Three.js è incluso localmente. Nessuna foto privata viene pubblicata: la mascotte è costruita con geometrie 3D e ispirata alle reference, con capelli corti biondi, occhiali e barba chiara.

## Personalizza le informazioni

Modifica **config.js**. È l'unico file da cambiare per:

- Nome, data e ora della seduta.
- Università, sede/aula, indirizzo e link condiviso di Google Maps.
- Luogo, orario, indirizzo e Maps della festa.
- Eventuale seconda tappa con orario e Maps.
- Tesi, menu, dress code e link a un eventuale modulo RSVP esterno.

I campi vuoti sono indicati come da definire. Le informazioni compaiono nelle risposte Quando e dove? ed E la festa?. I link Maps diventano cliccabili. Nessuna conferma di presenza viene salvata dal sito.

## Esplora la stanza

- Trascina orizzontalmente per ruotare la vista.
- Tocca un punto libero sul pavimento per far camminare il personaggio. In alternativa usa WASD, frecce o pulsanti direzionali, anche su telefono.
- Avatar / Laureato: completo, tocco e ritorno alla posizione iniziale.
- Quadro di Lautaro Martínez: cambio in maglia nerazzurra.
- DJ: outfit nero, cuffie, percorso dietro la console e mano alzata. Attiva Suono per il loop musicale originale. Cambiare attività o camminare ferma la musica.
- Fantacalcio: telefono e fumetto «Sto perdendo 65.5, serve un miracolo».
- PC / sedia: felpa, percorso alla scrivania, posizione seduta e digitazione animata.
- Peroni: camminata al tavolino, presa della bottiglia e gesto di bere; poi viene rimessa al suo posto.

I percorsi evitano le zone occupate da scrivania, console e tavolino. Tutte le interazioni hanno anche un pulsante. Le preferenze di movimento ridotto disattivano le animazioni decorative; gli spostamenti restano funzionali. Con WebGL non disponibile si può continuare con chat e pulsanti.

La bacheca è stata rimossa: nessun database, servizio per messaggi o configurazione Supabase è richiesto. Il contatore dei segreti dura soltanto per la sessione. Reset ricomincia solo la conversazione.

## GitHub Pages

1. Crea un repository e carica il contenuto di questa cartella nella sua radice.
2. In Settings > Pages scegli Deploy from a branch.
3. Seleziona main e / (root), poi salva.
4. Apri il link indicato da GitHub dopo la pubblicazione.

Per provare in locale apri index.html, oppure avvia dalla cartella `python -m http.server 8080` e apri http://localhost:8080. Se il browser mostra la vecchia versione dopo un aggiornamento, ricarica ignorando la cache.

## File

- config.js: tutti i dati dell'invito.
- app.js: domande, risposte e suoni.
- room.js: mascotte, scena, outfit, percorsi e animazioni.
- style.css: layout desktop e mobile.
- CREDITI.html: fonte e licenza della foto di Lautaro Martínez.
- vendor/: Three.js e relativa licenza MIT.

La foto frontale di Lautaro Martínez è di Hossein Zohrevand / Tasnim News Agency, CC BY 4.0, ritagliata e adattata alla cornice. I marchi rappresentati nella stanza sono riferimenti personali; nessuna affiliazione commerciale.
