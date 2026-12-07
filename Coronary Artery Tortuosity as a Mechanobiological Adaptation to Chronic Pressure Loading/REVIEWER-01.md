# Reviewer #1 — Scientific peer review

**Date:** 7 December 2026  
**Manuscript:** Coronary Artery Tortuosity as a Mechanobiological Adaptation to Chronic Pressure Loading: A First-Principles Computational Investigation  
**Version reviewed:** v0.4, 6 December 2026 (MANUSCRIPT_V04.md, blob 3c346e01e695a236cdf707c5c9169f8603a17d38)  
**Article type:** theoretical biomechanics with exploratory computational experiments  
**Recommendation:** MAJOR REVISION  
**Status:** simulated independent scientific review, not formal editorial peer review.

## 1. General assessment

Il manoscritto affronta una questione scientificamente interessante: se la tortuosità coronarica, generalmente studiata attraverso le sue conseguenze emodinamiche, possa invece rappresentare una configurazione geometricamente vantaggiosa in presenza di carichi ciclici e vincoli anatomici.

L'analogia con le anse di dilatazione termica degli oleodotti è intuitiva, efficace e pedagogicamente originale. Il lavoro distingue correttamente pressione intraluminale, pressione transmurale, deformazione assiale, tensione circonferenziale e rimodellamento strutturale.

Tuttavia, esiste una discrepanza fondamentale tra la domanda formulata nel titolo e quella effettivamente risolta dai modelli. L'autore dimostra che la tortuosità può avere una funzione meccanica, ma non dimostra che si sviluppi per esercitare quella funzione, né che il sovraccarico pressorio cronico ne sia il principale determinante. Questa distinzione costituisce il principale ostacolo alla pubblicazione nella forma attuale.

## 2. Valutazione complessiva

Valutazione qualitativa del reviewer, non scala bibliometrica validata.

| Dimensione | Voto /10 |
|---|---:|
| Interesse della domanda scientifica | 9 |
| Originalità dell'analogia ingegneristica | 9 |
| Originalità del meccanismo biologico | 5 |
| Coerenza meccanica del modello ridotto | 7 |
| Solidità quantitativa dei modelli | 4 |
| Evidenza della causalità biologica | 3 |
| Trasparenza delle limitazioni | 9 |
| Falsificabilità dell'ipotesi | 7 |
| Maturità per la pubblicazione | 5 |

## 3. Major comments

### Major comment 1 — L'originalità scientifica è inferiore a quella suggerita dall'introduzione

La relazione tra sovraccarico pressorio, tensione assiale, crescita longitudinale vincolata e tortuosità arteriosa ha importanti precedenti sperimentali e computazionali.

| Studio | Contributo precedente |
|---|---|
| Hutchins et al., 1977 ([PMID 141878](https://pubmed.ncbi.nlm.nih.gov/141878/)) | Relazione tra dimensioni cardiache e tortuosità coronarica |
| Hutchins et al., 1978 ([PMID 623014](https://pubmed.ncbi.nlm.nih.gov/623014/)) | Allungamento e tortuosità acquisita dei circoli collaterali |
| Jackson et al., 2005 ([PMID 15746437](https://pubmed.ncbi.nlm.nih.gov/15746437/)) | Tortuosità dopo riduzione sperimentale della tensione assiale |
| Han; Liu e Han ([PMID 22356844](https://pubmed.ncbi.nlm.nih.gov/22356844/), [PMID 23034307](https://pubmed.ncbi.nlm.nih.gov/23034307/)) | Instabilità arteriosa dipendente dalla pressione e dalla tensione assiale |
| Oehler et al., 2017 ([PMID 28781117](https://pubmed.ncbi.nlm.nih.gov/28781117/)) | Interpretazione della tortuosità coronarica in relazione all'accorciamento sistolico |
| Weiss et al. ([PMC7821897](https://pmc.ncbi.nlm.nih.gov/articles/PMC7821897/)) | Origine della tortuosità attraverso crescita e rimodellamento meccanobiologico |
| Mechanobiological tortuosity of blood vessels, 2024 (riferimento da verificare) | Modellizzazione della tortuosità attraverso crescita e rimodellamento dipendenti dallo stress |

Il lavoro di Weiss et al. è particolarmente pertinente: gli autori hanno già investigato come il rimodellamento meccanobiologico, i vincoli cinematici e l'aumento della pressione possano concorrere alla comparsa di tortuosità persistente. Oehler et al. hanno discusso la tortuosità in relazione alle sollecitazioni associate all'accorciamento cardiaco, utilizzando il concetto di shear absorber (verificare la formulazione esatta nel testo originale).

**Revisione richiesta:** identificare con precisione il contributo originale rispetto a Oehler, Han e Weiss. L'elemento potenzialmente originale non è il concetto generale di adattamento geometrico, bensì l'interazione specificamente coronarica tra accoppiamento pressorio-assiale, movimento degli ancoraggi, geometria e deformazione circonferenziale.

### Major comment 2 — I risultati contraddicono parzialmente l'ipotesi pressoria iniziale

Il modello costitutivo restituisce un coefficiente di accoppiamento pressorio-assiale negativo in 12 dei 13 set di parametri umani. Per il set medio:

$$
\beta_P=-0.000418\ \mathrm{mmHg}^{-1}.
$$

Nelle condizioni di riferimento selezionate e a forza assiale esterna costante, l'aumento pressorio tende ad accorciare la lunghezza preferita dell'arteria anziché aumentarla.

Per un incremento pressorio di 40 mmHg, la variazione incrementale della lunghezza preferita è circa -1,67%. Assumendo contemporaneamente un accorciamento degli ancoraggi del 3%, il mismatch incrementale definito nella sezione 2.2 è:

$$
\Delta\varepsilon_{\mathrm{mismatch}}\approx-3\%+1.67\%=-1.33\%.
$$

| Contributo | Valore |
|---|---:|
| Accorciamento degli ancoraggi | -3,00% |
| Contributo pressorio al mismatch | +1,67% |
| Mismatch risultante | -1,33% |

In questo regime costitutivo, **la pressione attenua il mismatch provocato dalla contrazione cardiaca anziché amplificarlo**.

Ciò non esclude un ruolo della pressione cronica attraverso rimodellamento della matrice extracellulare, variazione della tensione assiale, alterazione delle proprietà elastiche o crescita longitudinale. Questi meccanismi devono tuttavia essere dimostrati separatamente.

**Revisione richiesta:** elevare questo risultato negativo a risultato centrale, distinguendo rigorosamente risposta elastica acuta e crescita cronica.

### Major comment 3 — Dimostrare un vantaggio meccanico non significa dimostrare un adattamento biologico

Il Model 001 mostra una riduzione illustrativa della rigidità assiale incrementale da 0,452 a 0,256 N/mm (-43,3%) introducendo una precurvatura con TI=1,05.

Il complemento di Schur:

$$
K_{\mathrm{eff}}=K_{DD}-\frac{K_{Da}^2}{K_{aa}}
$$

garantisce, per una configurazione stabile con Kaa positivo, una riduzione rispetto alla medesima configurazione con il grado di libertà bloccato. Questa parte del risultato è dunque una conseguenza matematica della formulazione.

Il confronto fra geometrie rettilinee e precurvate è più informativo, ma richiede di conoscere le configurazioni di riferimento, le forze che mantengono la geometria iniziale e il costo strutturale del tessuto aggiuntivo.

La catena causale richiesta è:

1. Sovraccarico pressorio cronico.
2. Segnale meccanobiologico di crescita longitudinale (non dimostrato).
3. Aumento della lunghezza di riferimento.
4. Crescita in presenza di vincoli anatomici.
5. Instabilità e tortuosità (plausibilità meccanica nei modelli).
6. Riduzione selettiva delle reazioni assiali (dimostrata nelle condizioni simulate).

L'anello mancante è il passaggio dalla pressione alla crescita longitudinale biologica. Nel Model 004 il termine positivo di deposizione longitudinale dipendente dalla pressione è introdotto come ipotesi. La successiva comparsa di tortuosità non costituisce conferma indipendente dell'ipotesi.

### Major comment 4 — Il modello costitutivo presenta un problema quantitativo sostanziale

L'audit finale mostra una discrepanza importante tra forza assiale calcolata e misurazioni preliminarmente estratte da Van Andel, a 80 mmHg:

| Stretch assiale | Van Andel | Modello | Rapporto |
|---|---:|---:|---:|
| 1,10 | 0,34 N | 0,79 N | 2,3× |
| 1,20 | 1,48 N | 526,80 N | 356× |

Una discrepanza di oltre due ordini di grandezza non può essere trattata come una normale incertezza parametrica. Richiede un'indagine sulla compatibilità tra configurazioni di riferimento, parametri costitutivi e geometria dei singoli campioni, applicabilità dei dati da strisce a un vaso integro, estrapolazione esponenziale, stress residui, accoppiamento tra strati e convenzioni di calcolo della forza assiale ridotta.

Inoltre, i 13 set di Holzapfel et al. ([PMID 16006541](https://pubmed.ncbi.nlm.nih.gov/16006541/)) derivano da coronarie di donatori anziani (età media riportata di 71,5 anni, da verificare nella fonte primaria), non da una popolazione giovane di riferimento. Non possono pertanto ricostruire direttamente la transizione da una coronaria giovane rettilinea a una coronaria anziana tortuosa.

**Revisione richiesta:** identificare il dominio di validità del modello costitutivo e dimostrare che i risultati principali ricadano al suo interno. Per un articolo quantitativo, è necessaria una calibrazione indipendente. Preservare il risultato negativo di calibrazione nel testo principale.

### Major comment 5 — Il risultato più interessante potrebbe dipendere dalla cinematica imposta

Il Model 003 mostra un'inversione dell'effetto della tortuosità sulla deformazione circonferenziale media introducendo un accorciamento degli ancoraggi del 3%.

| Cinematica | Rettilinea | Tortuosa | Variazione |
|---|---:|---:|---:|
| Ancoraggi fissi | 2,071% | 2,604% | +25,7% |
| Accorciamento 3% | 6,048% | 5,621% | -7,1% |

Questi valori rappresentano l'escursione ciclica media campionata dello strain logaritmico intimale nel set costitutivo medio. Il risultato è probabilmente quello con maggiore potenziale scientifico.

Tuttavia, nel codice MODEL-003-LOCAL-RINGS.js la parete curva viene rappresentata attraverso anelli assialsimmetrici indipendenti, ai quali viene prescritta una deformazione assiale locale derivata dalla curvatura. La procedura non garantisce compatibilità cinematica tridimensionale né equilibrio meccanico fra settori adiacenti. Inoltre, nella geometria inizialmente curva, la conversione della variazione di curvatura in strain locale è una semplificazione che trascura la dipendenza dalla curvatura di riferimento.

Il risultato deve essere presentato come **predizione di un modello surrogato**, non come dimostrazione di una riduzione dello strain intimale umano.

**Revisione richiesta:** produrre una mappa continua dell'effetto variando accorciamento, pressione, coefficiente di accoppiamento e fase relativa, anziché privilegiare il confronto 0% contro 3%. La relazione incrementale illustrativa è mismatch (%) = -accorciamento (%) - 100 betaP deltaP. Non confondere tale relazione con una simulazione del buckling o dello strain circonferenziale.

### Major comment 6 — Il confronto con la mammaria non conferma l'ipotesi iniziale

Nel Model 007:

| Controfattuale ad alto carico | Effetto della tortuosità sullo strain circonferenziale medio |
|---|---:|
| Mammaria-like | +68,5% |
| + Compressione distale | +69,4% |
| + Movimento degli ancoraggi | -7,0% |
| + Geometria coronarica e supporto | -6,2% |

La compressione distale da sola non produce un beneficio circonferenziale. Il cambio di segno avviene soltanto introducendo il movimento degli ancoraggi.

**I risultati suggeriscono che la caratteristica discriminante delle coronarie potrebbe essere l'adesione a un organo contrattile, più che il particolare regime pressorio determinato dal runoff sistolico.**

Il confronto utilizza inoltre la stessa legge costitutiva derivata dalla LAD e non una caratterizzazione indipendente dei due vasi.

**Revisione richiesta:** discutere esplicitamente la possibilità di un adattamento prevalentemente alla cinematica cardiaca, con la pressione come modulatore. Non presentare il controfattuale come validazione fisiologica del confronto coronaria-mammaria.

### Major comment 7 — Manca una spiegazione sufficiente della dipendenza dall'età

La tortuosità coronarica tende ad associarsi all'invecchiamento; le associazioni cliniche con età, ipertensione e sesso femminile meritano una verifica bibliografica aggiornata.

Le coronarie giovani sono già esposte a contrazione miocardica ciclica, pressione pulsatile, compressione distale e vincoli anatomici, ma generalmente non presentano il grado di tortuosità osservabile nelle coronarie anziane.

Quale parametro cambia nel corso della vita fino a rendere vantaggiosa o inevitabile la configurazione tortuosa? Possibili candidati sono perdita del prestretch assiale, degradazione dell'elastina, crescita longitudinale cumulativa, modificazione del supporto perivascolare e alterazione della risposta cellulare agli stimoli meccanici.

**Revisione richiesta:** costruire una spiegazione temporale coerente e formulare predizioni che distinguano questi meccanismi. Senza di essa, i modelli spiegano come una coronaria possa diventare tortuosa, ma non perché lo diventi dopo decenni di esposizione.

### Major comment 8 — Non è dimostrato che la tortuosità rappresenti un adattamento favorevole

Il Model 003 mostra, con accorciamento sistolico:

| Outcome | Risultato |
|---|---:|
| Riduzione dello strain intimale medio | 13/13 set |
| Aumento dello strain intimale massimo campionato | 13/13 set |

La tortuosità potrebbe ridurre una sollecitazione globale al prezzo di concentrazioni locali delle deformazioni. Sono compatibili almeno tre interpretazioni:

- Adattamento compensatorio: la geometria riduce uno stimolo meccanico biologicamente rilevante.
- Conseguenza geometrica passiva: il vaso diventa tortuoso perché la sua lunghezza eccede lo spazio disponibile, indipendentemente da eventuali benefici.
- Rimodellamento maladattativo: diminuiscono alcune forze ma aumentano sollecitazioni locali potenzialmente dannose.

I risultati non discriminano queste interpretazioni. Il termine adaptation non deve implicare automaticamente un beneficio biologico.

**Revisione richiesta:** distinguere questi scenari e approfondire le associazioni con displasia fibromuscolare e dissezione coronarica spontanea come fenotipi potenzialmente utili per testare la generalizzabilità, senza dedurne causalità.

### Major comment 9 — L'analogia degli oleodotti ha un limite fisico fondamentale

Nell'oleodotto il coefficiente di dilatazione termica permette di prevedere l'allungamento libero:

$$
\Delta L=\alpha L_0\Delta T.
$$

Nell'arteria, l'equivalente coefficiente pressorio-assiale non è costante e può cambiare segno in relazione allo stato di deformazione, alle proprietà della parete e al carico assiale. Inoltre, l'ansa dell'oleodotto è progettata intenzionalmente. La coronaria non possiede una funzione obiettivo nota che minimizzi le forze sugli ancoraggi.

**Revisione richiesta:** conservare l'analogia, ma intenderla come analogia cinematica e strutturale, non come prova del meccanismo eziologico.

## 4. Minor comments

1. **Definizione di tortuosità:** L/D non distingue adeguatamente tortuosità e normale curvatura epicardica; definire una traiettoria anatomica di riferimento sulla superficie cardiaca.
2. **Condizioni al contorno:** confrontare le estremità sinusoidali con vincoli rotazionali, ancoraggi elastici e supporto distribuito.
3. **Rigidità flessionale:** B=EA(ro²+ri²)/4 deriva da una rappresentazione equivalente omogenea; non riproduce necessariamente la risposta flessionale multistrato anisotropa.
4. **Pressione e crescita:** variare indipendentemente pressione media, pulsatoria, picco sistolico e numero di cicli.
5. **Modello idraulico:** eseguire sensibilità sistematica alla resistenza a monte e confrontare con forme d'onda coronariche misurate.
6. **Resistenza idraulica:** L/r⁴ non considera le perdite aggiuntive dovute alla curvatura e non rappresenta una valutazione completa del costo emodinamico.
7. **Metriche cellulari:** distinguere stress, strain, energia di deformazione e risposte meccanobiologiche specifiche; la media aritmetica campionata non coincide necessariamente con lo stimolo cellulare.
8. **Bibliografia:** integrare e verificare la letteratura 2024–2026 sul rimodellamento dipendente dallo stress e sulla quantificazione automatizzata della tortuosità.
9. **Riproducibilità:** predisporre un unico script eseguibile che rigeneri tabelle e figure, con versione immutabile e provenienza dei parametri documentata.
10. **Organizzazione:** trasferire i modelli 005 e 006 nel materiale supplementare.

## 5. Test discriminante richiesto all'autore

Un esperimento fattoriale con segmenti arteriosi vitali in condizioni controllate potrebbe separare gli effetti pressori da quelli cinematici.

| Gruppo | Pressione | Movimento degli ancoraggi |
|---|---|---|
| A | Normale | Assente |
| B | Elevata | Assente |
| C | Normale | Ciclico |
| D | Elevata | Ciclico |

Misurare longitudinalmente geometria di riferimento, carico assiale e curvatura, separando deformazione elastica acuta da crescita persistente. Controllare flusso, tono, vitalità, supporto e stato di riferimento.

| Risultato | Interpretazione |
|---|---|
| Crescita e tortuosità prevalentemente in B e D | Supporto al ruolo pressorio |
| Crescita e tortuosità prevalentemente in C e D | Supporto al ruolo cinematico |
| Tortuosità prevalentemente in D | Interazione possibile tra pressione e movimento, da verificare formalmente |
| Tortuosità reversibile alla rimozione dei carichi | Instabilità elastica, non necessariamente rimodellamento |
| Nessuna tortuosità persistente | Insufficienza degli stimoli considerati nelle condizioni sperimentali |

L'esperimento non è necessariamente indispensabile per pubblicare un articolo di ipotesi, ma deve essere formulato esplicitamente come test discriminante della teoria.

## 6. Confidential comments to the editor

Il manoscritto presenta una sintesi interessante di meccanica strutturale, emodinamica coronarica e rimodellamento vascolare. La disponibilità del codice e la dichiarazione trasparente dei risultati negativi rappresentano elementi positivi.

Tuttavia, la parte centrale della teoria possiede precedenti significativi nella letteratura e le simulazioni non permettono di attribuire causalmente la tortuosità al sovraccarico pressorio cronico.

Raccomando una revisione maggiore qualora il manoscritto venga considerato come contributo teorico e generatore di ipotesi. Non raccomando l'accettazione nella forma di studio computazionale quantitativamente validato.

## 7. Conclusione e proposta di titolo

Nel tentativo di dimostrare l'ipotesi iniziale, i modelli sembrano averne generata una seconda: la tortuosità coronarica potrebbe essere una soluzione geometrica alla necessità di conciliare la deformazione di un condotto pressurizzato con quella dell'organo contrattile al quale è ancorato.

La pressione non è necessariamente il motore primario: è una delle variabili che determinano l'incompatibilità meccanica.

Titolo suggerito:

**Coronary Artery Tortuosity as Geometric Accommodation of Cyclic Mechanical Constraints: A First-Principles Investigation**

Non ricominciare il lavoro da capo. Concentrare la revisione sul contributo originale rispetto a Weiss e Oehler, sull'interazione pressione-movimento e sulla validità costitutiva.

## 8. Scope and limitations of this review

La revisione si basa sul manoscritto v0.4, sull'audit MODEL-008-FINAL-AUDIT.md e sulla lettura del codice MODEL-001-ARCH.js, MODEL-002-HYDRAULICS.js, MODEL-003-LAYERED-WALL.js, MODEL-003-LOCAL-RINGS.js, MODEL-004-REFERENCE-GROWTH.js, MODEL-007-BOUNDARY-FACTORS.js e MODEL-008-NONLINEAR-AUDIT.js. Non è stata eseguita una riesecuzione indipendente di tutti gli otto modelli né una verifica integrale dei 26 PDF primari. I riferimenti bibliografici non verificati indipendentemente sono da controllare prima di usarli in una versione da sottomettere. I dati numerici riportati sono quelli del manoscritto e dell'audit, non nuove misurazioni. La revisione è simulata e non costituisce un parere editoriale reale.

Nota di archiviazione: trasposizione in Markdown della revisione in chat, con grafici interattivi sostituiti da tabelle e riferimenti bibliografici resi espliciti o contrassegnati come da verificare. Nessuna modifica al manoscritto o ai modelli.
