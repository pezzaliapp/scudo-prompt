# Scudo Prompt

**Copri i dati. Poi chiedi all'IA.**

App gratuita da usare prima di incollare un testo in Claude, ChatGPT, Gemini o un altro assistente.

**[Apri Scudo Prompt](https://www.alessandropezzali.it/scudo-prompt/)** · [English](#english)

![Scudo Prompt](icons/anteprima.png)

## Cosa fa

- **Nascondi**: sostituisce email, telefoni, IBAN, codici fiscali, partite IVA, carte, targhe, indirizzi, password e chiavi API con segnaposto come `[EMAIL_1]`. Poi rimette i dati veri nella risposta dell'IA.
- **Controlla**: cerca istruzioni nascoste per l'IA (*prompt injection*), caratteri invisibili e testo bianco su bianco.
- **Prompt**: aiuta a scrivere richieste chiare, con sei modelli pronti.
- **Il caso del prompt nascosto**: una mini-indagine in tre indizi, ispirata al commissario Luc Morel.

## Come funziona

Scudo Prompt **non è un'IA**: è un programma che gira nel browser.

1. Incolla il testo vero in Scudo Prompt. Resta sul tuo dispositivo.
2. Copia il testo protetto e incollalo tu in Claude, ChatGPT o Gemini.
3. Riporta la risposta dell'IA in Scudo Prompt.
4. Copia la risposta completa, con i dati veri al loro posto.

## Privacy

Il testo viene elaborato nel browser e non viene inviato. Non ci sono account, statistiche o librerie esterne. La regola `connect-src 'none'` in `index.html` impedisce alla pagina di aprire connessioni per trasmettere dati.

Il testo della sezione Nascondi resta nella memoria della scheda, per non perderlo se la pagina si ricarica. Solo con la spunta "Ricorda per 24 ore" viene salvato sul dispositivo, non cifrato. Alla prima apertura dopo la scadenza viene eliminato.

## Limiti

- Non riconosce ogni dato personale. I nomi vengono trovati solo dopo espressioni come "Sig." o "Mi chiamo": gli altri vanno aggiunti a mano.
- "Nessun segnale trovato" non significa "sicuro".
- È un aiuto, non una garanzia di anonimato o di conformità al GDPR. Rileggi sempre prima di inviare.

## Provarla in locale

```bash
git clone https://github.com/pezzaliapp/scudo-prompt.git
cd scudo-prompt
python3 -m http.server 8000   # poi apri http://localhost:8000
node --test test/engine.test.js
```

A ogni nuova versione cambia `VERSION` in `sw.js`, altrimenti chi ha già aperto l'app continuerà a vedere quella precedente.

Segnalazioni e miglioramenti sono benvenuti nelle Issues. **Non incollare dati personali veri negli esempi.**

## English

Scudo Prompt ("Prompt Shield") is a free, offline-ready web app to use before you paste text into an AI assistant. The interface is in Italian.

- **Hide** personal data behind placeholders, then restore it in the AI's answer.
- **Check** text for hidden instructions (prompt injection) and invisible characters.
- **Write** clearer prompts from ready-made templates.
- **Play** a three-clue detective case about prompt injection.

Text is processed in the browser and never sent. Detection is pattern-based and tuned for Italian data, so it will miss things: always review before sharing.

## Licenza

Codice: [MIT](LICENSE). Font Archivo e IBM Plex Mono: SIL Open Font License, testi in `fonts/`. Il personaggio di Luc Morel e i libri non rientrano nella licenza MIT.

Un regalo di [Alessandro Pezzali](https://www.alessandropezzali.it/). Progetto indipendente, non collegato ad Anthropic, OpenAI o Google.
