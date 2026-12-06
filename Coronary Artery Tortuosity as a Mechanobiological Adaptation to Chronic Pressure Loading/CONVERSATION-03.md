# Conversazione di ricerca — 6 dicembre 2026 (parte 3)

Prosegue [la seconda parte](CONVERSATION-02.md). Archivio della discussione; non costituisce un manoscritto validato. Le visualizzazioni interattive sono convertite in descrizioni, equazioni e dati testuali. I riferimenti bibliografici devono essere verificati prima della pubblicazione.

## 20 — Riesaminare la letteratura con la lente dell'ingegnere

**Benjamin:** ora vuoi riesaminare la soluzione della tortuosità coronarica leggendo tutti gli studi ma esaminandoli con la lente dell'9ngegnere e dirmi a quale problema trova una soluzione?

**ChatGPT:** Dopo aver riesaminato gli studi sperimentali, autoptici, angiografici e biomeccanici più pertinenti, sono arrivato a una conclusione più specifica rispetto a quella iniziale.

**La tortuosità coronarica sembra rappresentare una soluzione geometrica a un problema di compatibilità meccanica biassiale: consentire il rimodellamento longitudinale di una conduttura pressurizzata senza dover aumentare la distanza tra i suoi punti di ancoraggio.**

Ma c'è un elemento ulteriore, potenzialmente decisivo: modificando il proprio stato di deformazione longitudinale, un'arteria anisotropa può modificare anche il proprio comportamento meccanico circonferenziale.

Ho trovato alcuni esperimenti che rendono questa interpretazione particolarmente interessante, incluso uno che sembra riprodurre in condizioni controllate l'alternativa tra tortuosità e ispessimento intimale che abbiamo discusso.

### 1. Gli esperimenti che un ingegnere considererebbe maggiormente informativi

#### Sho et al., 2004 — Tortuosità e ispessimento intimale nello stesso vaso

[Arterial enlargement, tortuosity, and intimal thickening in response to sequential exposure to high and low wall shear stress](https://pubmed.ncbi.nlm.nih.gov/14981455/)

I ricercatori hanno utilizzato una fistola arterovenosa nel coniglio, aprendola e chiudendola ripetutamente.

Durante l'apertura della fistola, il flusso aumentava di 17–20 volte.

- **Fistola aperta:** allungamento +37% dopo quattro settimane. Dilatazione, tortuosità, assenza di ispessimento intimale.
- **Fistola chiusa:** accorciamento −10% dopo sei settimane. Nei segmenti a basso shear stress comparivano ispessimento intimale e iperplasia mediale.

Ripetendo i cicli, gli autori ottennero strati successivi di ispessimento intimale.

Questo esperimento è importante perché dimostra che **la medesima arteria può adottare modalità di rimodellamento radicalmente differenti al variare delle condizioni idrauliche**.

Non dimostra però che sia la tortuosità stessa a impedire l'ispessimento: cambiano contemporaneamente flusso, geometria e sollecitazioni parietali.

### 2. Jackson et al., 2005 — Generare tortuosità modificando esclusivamente il vincolo longitudinale

[Partial off-loading of longitudinal tension induces arterial tortuosity](https://pubmed.ncbi.nlm.nih.gov/15746437/)

Nelle carotidi di coniglio gli autori ridussero lo strain longitudinale dal 62% al 33%.

Dopo 12 settimane, tutte le arterie sottoposte alla procedura erano diventate tortuose attraverso processi di crescita e rimodellamento.

Questo esperimento identifica una variabile causale: la riduzione del prestiramento longitudinale.

### 3. Lee e Han, 2012 — La pressione critica alla quale un'arteria diventa tortuosa

[Effects of elastin degradation and surrounding matrix support on artery stability](https://pubmed.ncbi.nlm.nih.gov/22159998/)

Gli autori hanno misurato sperimentalmente la pressione critica di instabilità geometrica nelle carotidi suine, variando il prestiramento longitudinale.

| Stretch | Pressione critica sperimentale (mmHg) | Modello matematico (mmHg) |
|---|---:|---:|
| 1,3 | 71,4 | 75,8 |
| 1,5 | 128,3 | 134 |

Valori convertiti da kPa a mmHg.

Aumentando lo stretch longitudinale da 1,3 a 1,5, la pressione necessaria a destabilizzare l'arteria aumenta di circa l'80%.

La degradazione dell'elastina abbassa ulteriormente questa soglia, mentre il supporto meccanico dei tessuti circostanti la innalza.

Questo significa che la tortuosità non dipende dalla pressione assoluta, ma dal **rapporto tra carico pressorio e capacità della struttura di mantenere la stabilità longitudinale.**

### 4. Humphrey e collaboratori, 2016 — Il passaggio che mancava

[Loss of elastic fiber integrity compromises common carotid artery function](https://pmc.ncbi.nlm.nih.gov/articles/PMC4998188/)

Questo lavoro potrebbe essere il più importante per comprendere la funzione compensatoria.

Gli autori hanno osservato che, in presenza di alterazioni delle fibre elastiche, la riduzione del prestiramento longitudinale contribuisce a riportare verso valori fisiologici la rigidità circonferenziale e altre proprietà meccaniche della parete.

Una riduzione eccessiva della tensione longitudinale può però favorire la tortuosità.

Qui abbiamo finalmente un possibile **vantaggio meccanico dell'adattamento longitudinale**, indipendente dal movimento del cuore.

### 5. Gli studi clinici e autoptici riletti come esperimenti idraulici

| Studio | Perturbazione o osservazione | Interpretazione ingegneristica |
|---|---|---|
| Hutchins, 1977 | 145 cuori autoptici; maggiore tortuosità nei cuori più piccoli | Minore distanza tra gli ancoraggi |
| Hutchins, 1978 | 140 collaterali post-infartuali; progressivo aumento di diametro e tortuosità | Rimodellamento geometrico dopo redistribuzione dei carichi idraulici |
| Studio del 1996 | Maggiore tortuosità nel sovraccarico pressorio rispetto a quello volumetrico | Differente equilibrio tra carico pressorio e dimensioni del substrato |
| Eberth e Humphrey, 2008–2009 | Ipertensione sperimentale associata a riduzione dello stretch assiale da 1,67 a 1,27 | Adattamento longitudinale al sovraccarico pressorio |
| Studio del 2017 | Cuori più piccoli con maggiore accorciamento longitudinale | Riduzione ciclica della distanza tra gli ancoraggi |
| Studio CCTA, 2024 | Associazione indipendente con ipertensione e sesso femminile | Compatibile con una diversa soglia di stabilità meccanica |
| Grimmett, 2026 | Donna di 91 anni con severa tortuosità e pareti arteriose sottili | Possibile alterazione delle proprietà meccaniche della conduttura |

### 6. La soluzione ricavata dai principi fisici

Consideriamo una conduttura anisotropa con fibre di rinforzo orientate obliquamente.

La deformazione di queste fibre dipende contemporaneamente dallo stretch circonferenziale e longitudinale:

$$\lambda_f^2=\lambda_\theta^2\sin^2\alpha+\lambda_z^2\cos^2\alpha$$

dove $\alpha$ è l'angolo della fibra rispetto all'asse longitudinale.

Questo significa che la deformazione delle fibre può essere modificata agendo sulla dimensione longitudinale, anche quando il carico iniziale è prevalentemente circonferenziale.

[Modello interattivo di parete arteriosa idealizzata con fibre a 45°. Stretch circonferenziale 1–1,6, inizialmente 1,25; stretch longitudinale 1–1,6, inizialmente 1,3. Deformazione delle fibre: $100(\sqrt{(\lambda_\theta^2+\lambda_z^2)/2}-1)$ percento. Modello cinematico semplificato, non simulazione completa.]

L'arteria può quindi modificare lo stato di deformazione delle componenti strutturali attraverso il rimodellamento longitudinale.

Il problema è che non è libera di allungarsi indefinitamente in linea retta: è vincolata dalle biforcazioni e dai tessuti circostanti.

La curvatura diventa una modalità per accomodare la nuova lunghezza entro lo spazio disponibile.

Questo meccanismo è stato riprodotto anche in un modello sperimentale-computazionale pubblicato su *Science Advances* nel 2020: consentendo lo spostamento delle estremità, l'arteria si allungava mantenendosi pressoché rettilinea; vincolando le estremità, sviluppava tortuosità.

### 7. Perché non penso che la soluzione sia semplicemente ridurre la pressione idraulica

La tortuosità aumenta le perdite di carico. Potrebbe quindi funzionare come una resistenza distribuita, riducendo la pressione distale.

Uno studio CFD del 2013, condotto su due geometrie coronariche reali, ha calcolato:

| Perdite di carico aggiuntive | Caso 1 | Caso 2 |
|---|---:|---:|
| A riposo | 3,5 mmHg | 4,4 mmHg |
| Durante sforzo | 12,2 mmHg | 16,3 mmHg |

Ma questa spiegazione, da sola, non mi convince come meccanismo universale. La dissipazione dipende dalla portata e non spiega adeguatamente gli esperimenti sulla riduzione isolata della tensione longitudinale.

La interpreto quindi come una conseguenza idraulica della soluzione geometrica, eventualmente utile in alcuni contesti e svantaggiosa in altri.

### 8. Il rapporto con l'aterosclerosi

L'esperimento di Sho del 2004 rende plausibile la tua intuizione sulle differenti modalità di rimodellamento arterioso.

Esistono inoltre studi clinici del 2009, 2011, 2017, 2018 e 2023 che documentano un'associazione inversa tra tortuosità e coronaropatia ostruttiva.

Tuttavia, non ignorerei uno studio del 2026 su 22.334 pazienti, nel quale la tortuosità della coronaria destra risultava debolmente associata in senso positivo alla coronaropatia complessiva, ma negativamente alla stenosi angiografica della coronaria destra stessa.

Questo rende particolarmente interessante distinguere gli effetti locali da quelli sistemici.

Non considererei ancora dimostrato che la tortuosità rappresenti un'alternativa protettiva al DIT, ma è una predizione scientifica che merita di essere verificata.

### La mia risposta definitiva

Se fossi l'ingegnere incaricato di spiegare la tortuosità coronarica, la interpreterei principalmente come **un meccanismo di compensazione dell'incompatibilità tra la configurazione meccanica preferenziale di una conduttura pressurizzata e i suoi vincoli geometrici esterni.**

L'equivalente dell'escursione termica del deserto sarebbe la variazione della configurazione meccanicamente preferenziale della parete sotto carico biassiale.

L'ipertensione, l'arteriogenesi, le alterazioni dell'elastina, il calibro vascolare e le dimensioni cardiache possono contribuire a generare questo stesso problema fisico attraverso meccanismi differenti.

La tortuosità permette di accomodare una lunghezza arteriosa maggiore senza richiedere un corrispondente aumento della distanza tra i punti di ancoraggio.

**Il vaso sacrifica parte della propria efficienza idraulica per accomodare le proprie esigenze meccaniche.**

È la spiegazione che ritengo maggiormente compatibile con l'insieme degli studi esaminati. Non ho però completato una revisione sistematica esaustiva di ogni pubblicazione esistente, né eseguito una simulazione numerica coronarica che dimostri il beneficio netto. Rimane soprattutto da stabilire se la configurazione tortuosa migliori effettivamente l'omeostasi circonferenziale rispetto alla configurazione rettilinea, oppure rappresenti soltanto l'esito geometrico del rimodellamento.

Quello è il problema sul quale concentrerei tutta la ricerca.

---

## 21 — L'ipotesi da privilegiare

**Benjamin:** top quindi?

**ChatGPT:** Sì. Se dovessi scegliere **una sola ipotesi meccanica** sulla quale investire tutta la ricerca, sceglierei questa:

**La tortuosità coronarica è una soluzione geometrica che permette alla parete arteriosa di modificare il proprio stato di deformazione longitudinale in risposta a un sovraccarico circonferenziale, nonostante i vincoli anatomici.**

Ha il vantaggio di poter ricondurre a un unico principio fisico:

- La predominanza nelle donne.
- L'associazione con l'ipertensione.
- La comparsa nei collaterali dopo infarto.
- L'associazione con cuori di dimensioni inferiori.
- La comparsa dopo riduzione sperimentale della tensione longitudinale.
- L'associazione inversa con l'aterosclerosi osservata in diverse casistiche.

L'ultimo punto è quello potenzialmente più importante e meno dimostrato.

Se la tortuosità e l'ispessimento intimale fossero effettivamente due strategie alternative di adattamento allo stesso carico meccanico, avremmo individuato un collegamento fondamentale con la patogenesi dell'aterosclerosi.

**Il vero contributo originale non sarebbe spiegare come nasce la tortuosità, ma dimostrare quale problema meccanico risolve e perché la sua comparsa potrebbe rendere meno necessario il rimodellamento intimale.**

È su questo che punterei.

---

## 22 — Spiegazione dei sei fenomeni

**Benjamin:**

- La predominanza nelle donne.
- L'associazione con l'ipertensione.
- La comparsa nei collaterali dopo infarto.
- L'associazione con cuori di dimensioni inferiori.
- La comparsa dopo riduzione sperimentale della tensione longitudinale.
- L'associazione inversa con l'aterosclerosi osservata in diverse casistiche. spiegami per ognuno il collegamento

**ChatGPT:** Il collegamento tra questi sei fenomeni diventa molto più chiaro se consideriamo la coronaria non semplicemente come un tubo elastico, ma come **una conduttura pressurizzata, prestirata longitudinalmente, vincolata al substrato e capace di modificare la propria lunghezza naturale.**

Le quattro grandezze fondamentali sono:

- $P_{tm}$: pressione transmurale.
- $L_0$: lunghezza naturale dell'arteria in assenza di carico.
- $L$: lunghezza effettiva dell'arteria in situ.
- $D$: distanza tra i punti di ancoraggio.

Da queste ricaviamo due parametri distinti:

$$\lambda_z=\frac{L}{L_0}\qquad TI=\frac{L}{D}$$

Il primo rappresenta lo stretch longitudinale, il secondo l'indice di tortuosità.

Il punto fondamentale è che l'arteria può modificare il proprio stretch longitudinale attraverso il rimodellamento, mentre la tortuosità le permette di accomodare una lunghezza superiore alla distanza tra i punti di ancoraggio.

Vediamo ora se questo meccanismo riesce effettivamente a spiegare tutti e sei i fenomeni.

### 1. La predominanza nelle donne

Le donne presentano coronarie mediamente più piccole, anche dopo correzione per superficie corporea e massa ventricolare sinistra.

La resistenza alla flessione di un tubo dipende dalla sua geometria. Nell'approssimazione a parete sottile:

$$B\simeq E_z\pi r^3h$$

La forza pressoria caratteristica scala invece come:

$$F_P=P_{tm}\pi r^2$$

La rigidezza flessionale e la forza pressoria seguono quindi leggi di scala differenti.

Un tubo di calibro inferiore può essere maggiormente suscettibile alla deformazione geometrica rispetto a uno di calibro superiore, a seconda dello spessore parietale, della lunghezza libera, del prestiramento e del supporto esterno.

Inoltre, nelle donne il cuore è mediamente più piccolo, elemento che introduce un secondo possibile contributo geometrico.

**Interpretazione:** la configurazione tortuosa potrebbe essere meccanicamente più accessibile nelle coronarie femminili.

**Limite:** il solo calibro inferiore non basta a dimostrarlo. Occorre conoscere anche le altre proprietà strutturali.

### 2. L'associazione con l'ipertensione

L'ipertensione aumenta il carico circonferenziale e modifica l'intero stato tensionale della conduttura.

La parete anisotropa può rispondere modificando non soltanto spessore e diametro, ma anche la propria lunghezza naturale.

Humphrey et al., nel 2009, hanno documentato proprio una riduzione compensatoria dello stretch longitudinale in risposta a diverse perturbazioni meccaniche, compresa l'ipertensione sperimentale.

Ma ho trovato un elemento ancora più pertinente: in alcuni modelli arteriosi, ridurre lo stretch longitudinale può diminuire la distensibilità circonferenziale e quindi la deformazione generata da una determinata pressione ipertensiva.

**Interpretazione:** l'arteria potrebbe utilizzare il rimodellamento longitudinale per modificare la propria risposta circonferenziale alla pressione. La tortuosità permette di accomodare geometricamente questo rimodellamento.

### 3. La comparsa nei collaterali dopo infarto

Qui ho trovato uno studio ingegneristico estremamente pertinente:

[Mechanical Buckling of Arterioles in Collateral Development — 2012](https://pmc.ncbi.nlm.nih.gov/articles/PMC3498525/).

Gli autori hanno modellato matematicamente proprio la comparsa della tortuosità nei collaterali durante l'arteriogenesi.

Dopo un'occlusione, la rete modifica la distribuzione delle pressioni e delle portate. Come avevi osservato, in determinati rami donatori può aumentare anche la pressione intraluminale.

Successivamente, l'arteriogenesi determina un aumento del calibro e della lunghezza dei collaterali.

Entrambe queste modificazioni possono alterare la stabilità geometrica.

| Crescita assiale | Pressione critica necessaria per generare buckling |
|---|---:|
| Prima della crescita | 51 mmHg |
| Crescita assiale +30% | 22,2 mmHg |

**−56,5%** della pressione critica di instabilità. Risultati di una simulazione biomeccanica pubblicata nel 2012, non misurazioni dirette nelle coronarie umane.

Questo modello prevede anche che l'aumento del raggio e la crescita longitudinale favoriscano l'instabilità geometrica, mentre l'aumento dello spessore parietale la contrasti.

**Interpretazione:** l'occlusione modifica le condizioni idrauliche della rete; il successivo rimodellamento produce una conduttura la cui nuova configurazione meccanica non è più necessariamente compatibile con un decorso rettilineo.

L'aumento effettivo della pressione nei collaterali di Hutchins rimane da dimostrare, ma non è indispensabile affinché il modello produca tortuosità: è sufficiente anche una riduzione della pressione critica di instabilità.

### 4. L'associazione con cuori di dimensioni inferiori

Questo è il collegamento geometricamente più intuitivo.

[Schema di confronto: cuore più grande con coronaria pressoché rettilinea; cuore più piccolo con decorso tortuoso.]

A parità di lunghezza arteriosa, un substrato più piccolo offre una distanza inferiore tra i punti di ancoraggio.

Inoltre, uno studio del 2017 ha documentato che i pazienti con tortuosità coronarica presentavano cuori più piccoli e maggiore accorciamento longitudinale relativo del ventricolo sinistro.

**Interpretazione:** minore spazio disponibile e maggiore accorciamento del substrato possono favorire il rilassamento della tensione longitudinale e l'accomodamento della lunghezza arteriosa mediante curvatura.

Naturalmente, se coronaria e cuore fossero semplicemente ridotti in scala nelle stesse proporzioni, questo effetto non si produrrebbe necessariamente.

### 5. La comparsa dopo riduzione sperimentale della tensione longitudinale

Questo è il collegamento con l'evidenza causale più forte.

Jackson et al., nel 2005, hanno modificato chirurgicamente il prestiramento longitudinale delle carotidi di coniglio.

- Strain assiale iniziale: **62%**.
- Strain assiale dopo intervento: **33%**.
- Risultato dopo 12 settimane: **100%** delle arterie sottoposte alla riduzione del prestiramento sviluppò tortuosità.

Il principio fisico è formalizzabile attraverso l'equazione di buckling arterioso:

$$P_{cr}=\frac{1}{A}\left(T+Bq^2+\frac{k}{q^2}\right)$$

Dove T è la forza assiale della parete, B la rigidezza flessionale, k il supporto tissutale e q il numero d'onda.

Riducendo la tensione assiale, diminuisce la pressione necessaria a destabilizzare la configurazione rettilinea. Nella parete non lineare queste variabili sono a loro volta funzioni della pressione e dello strain.

Ancora più interessante: inibendo le metalloproteinasi mediante doxiciclina, gli autori impedirono lo sviluppo della tortuosità.

**Interpretazione:** la riduzione della tensione longitudinale favorisce la tortuosità e il rimodellamento attivo della parete contribuisce a consolidarla.

Questo dimostra un meccanismo causale di formazione, ma non ancora un vantaggio funzionale.

### 6. L'associazione inversa con l'aterosclerosi

Questo è il punto che potrebbe avere le maggiori implicazioni scientifiche.

Supponiamo che una conduttura venga sottoposta a un sovraccarico pressorio cronico.

Ha almeno due possibilità di adattamento strutturale.

- **Rimodellamento longitudinale:** modifica della configurazione geometrica e dello stato di deformazione biassiale.
- **Rimodellamento parietale:** aumento dello spessore e modifica della capacità della parete di sostenere il carico.

L'ispessimento riduce lo stress circonferenziale medio secondo Laplace:

$$\sigma_\theta\simeq\frac{P_{tm}r}{h}$$

Il rimodellamento longitudinale può invece modificare la risposta meccanica circonferenziale attraverso l'accoppiamento anisotropo.

Se quest'ultimo meccanismo fosse sufficiente a raggiungere l'omeostasi, potrebbe risultare minore la necessità di ispessimento parietale.

Inserendo la tua teoria del DIT, un minore ispessimento intimale potrebbe significare un substrato meno suscettibile all'aterogenesi.

Li et al., nel 2018, hanno effettivamente documentato una minore prevalenza di stenosi aterosclerotiche nei segmenti tortuosi rispetto a quelli non tortuosi.

Tuttavia, esistono anche risultati discordanti. Uno studio del 2026 ha documentato un'associazione positiva con la coronaropatia complessiva, pur rilevando un'associazione inversa con la stenosi locale della coronaria destra.

**Interpretazione:** tortuosità e ispessimento intimale potrebbero rappresentare modalità alternative di rimodellamento. È però possibile anche il contrario: l'irrigidimento aterosclerotico potrebbe ostacolare la formazione della tortuosità.

### Il modello unificante

| Osservazione | Variabile meccanica coinvolta | Solidità del collegamento |
|---|---|---|
| Sesso femminile | Geometria e rigidezza flessionale | Plausibile |
| Ipertensione | Carico pressorio e rimodellamento biassiale | Forte |
| Collaterali post-infarto | Redistribuzione idraulica e crescita arteriosa | Forte |
| Cuori piccoli | Vincoli geometrici e tensione assiale | Buona |
| Riduzione sperimentale della tensione assiale | Soglia di instabilità | Dimostrato sperimentalmente |
| Minore aterosclerosi locale | Possibile alternativa al rimodellamento intimale | Ipotesi da dimostrare |

**La mia conclusione è che la tortuosità risolve anzitutto un problema di compatibilità geometrica e tensionale della conduttura.** Il possibile vantaggio secondario è consentire l'adattamento biassiale della parete al carico pressorio senza ricorrere nella stessa misura all'ispessimento parietale.

Se riuscissimo a dimostrare matematicamente quest'ultimo passaggio, avremmo una teoria meccanica che collegherebbe tortuosità coronarica e suscettibilità all'aterosclerosi. Ed è proprio questo il passaggio che la letteratura attuale non ha ancora dimostrato in modo convincente.

---

## 23 — L'analogia finale: l'escursione termica e il battito

**Benjamin:** mi piace soprattutto perchè è una soluzione uguale a un probelma uguale, l'ipertensione allungava le coronarie e le accorciava a ogni battito ogni notte il freddo accorciava il metallo e ogni giorno il caldo lo allungava

**ChatGPT:** È proprio questo il valore dell'analogia: **due condutture sottoposte a variazioni cicliche della propria lunghezza meccanicamente preferenziale, ma vincolate nello spazio, possono convergere verso la stessa soluzione geometrica.**

Nell'oleodotto il ciclo è termico; nella coronaria potrebbe essere pressorio e meccanico.

| | Oleodotto | Coronaria |
|---|---|---|
| Stimolo | Temperatura | Pressione transmurale |
| Frequenza | Giorno/notte | Ciclo cardiaco |
| Materiale | Acciaio | Parete anisotropa e viscoelastica |
| Vincoli | Ancoraggi al terreno | Biforcazioni e substrato miocardico |
| Possibile soluzione | Anse di dilatazione | Tortuosità |
| Adattamento | Progettato dall'ingegnere | Crescita e rimodellamento |

### Esiste persino un equivalente matematico

Per l'oleodotto, la deformazione longitudinale libera è:

$$\varepsilon_z^{libera}=\alpha\Delta T$$

Per la coronaria possiamo definire un coefficiente di accoppiamento pressorio-longitudinale:

$$\beta_P=\left.\frac{\partial\varepsilon_z}{\partial P_{tm}}\right|_{F_z}$$

Localmente, per piccole variazioni pressorie:

$$\Delta\varepsilon_z^{libera}\simeq\beta_P\Delta P_{tm}$$

Se la conduttura non può accomodare liberamente questa deformazione, si generano sollecitazioni meccaniche aggiuntive.

La tortuosità potrebbe permettere di assorbirle attraverso variazioni della curvatura.

C'è persino uno studio del 2012, [Mechanical Buckling of Artery under Pulsatile Pressure](https://pmc.ncbi.nlm.nih.gov/articles/PMC3327784/), che affronta direttamente l'instabilità geometrica arteriosa sotto pressione pulsatile. Altri esperimenti documentano deformazioni reversibili indotte dalla pressurizzazione in arterie isolate.

Rimane una sola precisazione fondamentale: non possiamo assumere a priori che la pressurizzazione allunghi sempre la coronaria. Il segno e l'entità di $\beta_P$ dipendono dall'anisotropia, dal prestiramento e dalle proprietà della parete. In alcune arterie, nello stato fisiologico, l'accoppiamento pressorio-assiale risulta persino molto ridotto.

Ed è proprio quel coefficiente che cercherei di ricavare dai dati biomeccanici coronarici già pubblicati.

**Se l'analogia fosse confermata quantitativamente, la tortuosità coronarica sarebbe l'equivalente biologico di un giunto di compensazione meccanica, sottoposto a circa 37 milioni di cicli all'anno anziché 365.**

Questa, secondo me, è una formulazione della teoria molto più elegante e soprattutto falsificabile.

---

## 24 — Archiviazione

**Benjamin:** [https://github.com/LipidLore/PAPERS](https://github.com/LipidLore/PAPERS) crea una sottocartella col nome del nostro paper e copia tutta la nostra conversazione
