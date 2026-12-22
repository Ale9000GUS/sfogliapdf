# SfogliaPDF — Lettore PDF stile libro

**SfogliaPDF** è una Web App / PWA (Progressive Web App) progettata per leggere file PDF come veri libri su **Android, iOS, tablet e computer**, completamente **offline**, senza pubblicità, senza account e senza inviare alcun file a server esterni.

## Link App Online (GitHub Pages)

Una volta attivato GitHub Pages, puoi aprire e installare l'app direttamente da:
**https://ale9000gus.github.io/sfogliapdf/**

---

## Funzionalità principali

- **Lettura PDF stile libro**:
  - **Modalità Auto**: pagina singola su smartphone verticale e doppia pagina affiancata con piega centrale su tablet/orizzontale o desktop.
  - **Modalità manuali**: *Pagina singola*, *Copertina + doppia pagina*, *Doppia pagina*.
  - **Rendering fluido**: double buffering su canvas offscreen (zero lampeggi durante resize o rotazione) e pre-rendering silenzioso della pagina successiva.
- **Home & Libreria personale**:
  - Importazione multipla tramite pulsante o Drag & Drop con generazione automatica della **copertina**.
  - **Barra di ricerca istantanea** per titolo o nome file.
  - Filtri rapidi (*Tutti*, *In lettura*, *Completati*, *Con segnalibri*) e ordinamento (*Recenti*, *Titolo A-Z*).
  - Rilevamento automatico di eventuali PDF duplicati.
- **Segnalibri & Ripresa automatica**:
  - Salvataggio automatico e istantaneo dell'ultima pagina letta.
  - Segnalibri con nota personalizzata (e scelta tra pagina sinistra o destra quando si legge a doppia pagina).
- **Indice dei capitoli & Ricerca testo nel PDF**:
  - Navigazione nell'indice nativo dei capitoli del PDF (*Outline / TOC*).
  - Ricerca full-text di parole e frasi all'interno del libro aperto con anteprima del contesto.
- **Comfort visivo & Temi**:
  - Tre temi editoriali: **Chiaro (Carta avorio)**, **Seppia**, **Scuro (Notte)**, con filtro ottico attivabile anche sulle pagine PDF.
- **Architettura IndexedDB v2 ottimizzata & PWA 100% Offline**:
  - Separazione tra metadati leggeri (`books`) e file binari (`book_files`) per consumare pochissima RAM anche con librerie grandi.
  - Service Worker (`sw.js`) e `manifest.webmanifest` per installare l'app sulla schermata Home e usarla anche in modalità aereo.

---

## Come installarla su Smartphone / Tablet

- **Android (Chrome / Edge)**: apri il link dell'app e tocca il pulsante **Installa App** in alto (oppure menu `⋮` → *Installa app* / *Aggiungi a schermata Home*).
- **iPhone / iPad (Safari)**: apri il link dell'app, tocca il pulsante **Condividi** e seleziona **Aggiungi alla schermata Home**.

## Scorciatoie da tastiera (Desktop)

| Tasto | Azione |
| --- | --- |
| `←` / `→` | Pagina precedente / successiva |
| `Home` / `End` | Prima / ultima pagina |
| `B` | Aggiungi o modifica segnalibro |
| `Ctrl + F` / `Cmd + F` | Cerca testo nel libro |
| `Ctrl + Rotellina` / `Doppio clic` | Zoom avanti / indietro sulla pagina |
| `Esc` | Chiudi pannelli/modal o torna alla libreria |

## Avvio in locale

Non richiede build o dipendenze Node.js. Basta servire la cartella con qualunque server statico, ad esempio con Python:

```bash
python -m http.server 8080
```

Poi apri `http://localhost:8080` nel browser.

## Licenza

Distribuito sotto licenza [MIT](./LICENSE).
