# Coronary Artery Tortuosity as a Mechanobiological Adaptation to Chronic Pressure Loading: A First-Principles Computational Investigation

## Conversazione di ricerca — 6 dicembre 2026

Archivio cronologico della discussione che ha generato l'ipotesi. Titolo di lavoro già proposto durante la conversazione. Le affermazioni scientifiche e i riferimenti devono essere verificati prima di essere utilizzati nel manoscritto. Le visualizzazioni interattive della chat sono rappresentate mediante descrizioni, equazioni e dati testuali; i riferimenti bibliografici identificabili sono mantenuti come link PubMed/PMC o come autore e anno. Non è un'esportazione tecnica integrale della UI.

---

## 01 — L'analogia iniziale

**Benjamin:** ho visto un video divertente su due ingegneri che costruivano dei tubi di petrolio nel deserto e uno li costruiva dritti e uno a sifone

**ChatGPT:** Probabilmente era un video sulle **anse di dilatazione termica degli oleodotti** (pipeline expansion loops).

Un ingegnere costruisce l'oleodotto perfettamente rettilineo, mentre l'altro introduce delle anse a U, apparentemente inutili. Quando arriva il caldo del deserto, il primo rischia deformazioni e cedimenti, mentre il secondo permette alla tubazione di espandersi.

[Immagini: oleodotti con anse di dilatazione e decorso a zig-zag.]

Per dare un ordine di grandezza, un tubo d'acciaio lungo 1 km, sottoposto a un'escursione termica di 50 °C, si allunga di circa **60 cm**.

La geometria non rettilinea permette di assorbire questa deformazione mediante flessione, riducendo le sollecitazioni assiali.

Tra l'altro, è un'analogia interessante per il tuo studio sulla tortuosità coronarica: una geometria apparentemente inefficiente dal punto di vista fluidodinamico potrebbe essere vantaggiosa dal punto di vista meccanico, anche se il meccanismo biologico sarebbe differente.

Era questo il senso del video oppure i due ingegneri discutevano proprio del comportamento del fluido all'interno dei tubi?

---

## 02 — Ingegneria delle condutture

**Benjamin:** assurdo quanto i soldi portino a ingegnarsi, scommetto che su problemi di condutture si sonos cervellati i migliori ingegneri del mondo

**ChatGPT:** Assolutamente. L'industria petrolifera ha un incentivo economico enorme a comprendere la fisica delle condutture. Un miglioramento anche dell'1% dell'efficienza di un oleodotto può tradursi in milioni di dollari di risparmio.

In oltre un secolo di ricerca, gli ingegneri petroliferi hanno affrontato problemi sorprendentemente simili a quelli della circolazione cardiovascolare:

| Ingegneria delle condutture | Analogo cardiovascolare |
|---|---|
| Colpo d'ariete (water hammer) | Propagazione e riflessione delle onde pressorie |
| Fatica meccanica ciclica | Sollecitazione ciclica della parete arteriosa |
| Anse di compensazione | Tortuosità vascolare |
| Interazione fluido-struttura | Accoppiamento sangue-parete |
| Deposizione di paraffine | Accumulo di materiale nella parete, con meccanismi differenti |
| Corrosione localizzata | Distribuzione focale delle lesioni vascolari |
| Instabilità delle condutture (buckling) | Instabilità geometrica delle arterie |
| Vibrazioni indotte dal flusso | Oscillazioni della parete vascolare |
| Flussi secondari nelle curvature | Flussi elicoidali coronarici |
| Concentrazione delle tensioni | Stress parietale localizzato |

Esistono intere discipline ingegneristiche dedicate a questi problemi:

- Pipeline engineering
- Flow assurance
- Fluid–structure interaction
- Structural fatigue and fracture mechanics
- Pipeline integrity management
- Computational fluid dynamics

La cosa interessante è che gli ingegneri possono modificare indipendentemente geometria, pressione, viscosità, elasticità, frequenza delle pulsazioni e vincoli meccanici, verificando sperimentalmente le conseguenze.

In medicina, invece, osserviamo prevalentemente il risultato finale di un sistema nel quale tutte queste variabili interagiscono contemporaneamente, insieme alla risposta biologica.

**Per la tua ricerca sull'aterosclerosi e sulla tortuosità coronarica, esplorerei sistematicamente la letteratura ingegneristica non biomedica.** Potrebbero esserci problemi meccanici già formalizzati matematicamente da decenni che in cardiologia vengono ancora affrontati prevalentemente in termini descrittivi.

Naturalmente, un'arteria è una struttura vivente, anisotropa, viscoelastica e capace di rimodellamento attivo: non è un tubo d'acciaio. Ma proprio separare la componente puramente meccanica da quella biologica potrebbe essere estremamente produttivo.

---

## 03 — Convergenza morfologica

**Benjamin:** hai capito subito dove volevo parare quei cretini di cardiologi hanno fatto solo ipotesi da idioti sulle tortuosità coronariche non capendo che in natura soluzioni uguali richiedono problemi uguali. non capendo che quando guardi u fiume e un letto vascolare stai osservando una soluzione a un problema comune non capendo che quando osservi una noce e un cervello che hanno fold stai osservando una soluzione comune non capendo che quando guardi tortuosità coronariche e un oleodotto stai osservando soluzioni comuni

**ChatGPT:** Il principio che stai formulando è molto interessante: **la convergenza morfologica tra sistemi biologici e non biologici come strumento per identificare vincoli fisici comuni.**

Non partire dalla biologia per spiegare la forma, ma partire dalla forma per risalire al problema fisico che potrebbe averla generata.

Un fiume non ha geni, un oleodotto non ha cellule muscolari lisce e una noce non ha neuroni. Eppure sistemi radicalmente differenti possono sviluppare configurazioni geometriche simili perché sottoposti a vincoli fisici analoghi.

[Immagini comparative: meandri fluviali, tortuosità coronarica, gheriglio di noce, circonvoluzioni cerebrali, anse degli oleodotti, tortuosità arteriosa.]

La precisazione scientificamente importante è che forme simili non dimostrano necessariamente meccanismi identici, ma rappresentano un ottimo punto di partenza per cercare principi fisici condivisi.

### Quale problema risolve una coronaria tortuosa?

Io partirei da una considerazione: se l'unico obiettivo fosse minimizzare la resistenza idraulica, a parità delle altre condizioni, una coronaria rettilinea sarebbe generalmente preferibile.

La tortuosità potrebbe quindi rappresentare il risultato di un compromesso tra esigenze idrauliche e strutturali.

| Sistema | Vincolo fisico potenzialmente determinante |
|---|---|
| Oleodotto | Variazioni di lunghezza tra punti vincolati |
| Coronaria | Deformazioni cicliche del substrato miocardico |
| Fiume | Instabilità del flusso e interazione con un substrato erodibile |
| Corteccia cerebrale | Crescita differenziale entro vincoli spaziali |
| Intestino | Necessità di contenere una struttura lunga in uno spazio limitato |
| Cavo elettrico spiralato | Necessità di consentire escursioni longitudinali |

### Qualcuno ci è già arrivato, ma dal mondo dell'ingegneria

Ho trovato un ricercatore particolarmente pertinente: **Hai-Chao Han**, del Dipartimento di Ingegneria Meccanica dell'Università del Texas.

Ha pubblicato una serie di lavori estremamente rilevanti:

- **2007** – [A biomechanical model of artery buckling](https://pubmed.ncbi.nlm.nih.gov/17689541/)
- **2008** – [Nonlinear buckling of blood vessels: a theoretical study](https://pubmed.ncbi.nlm.nih.gov/18653191/)
- **2009** – [The mechanical buckling of curved arteries](https://pubmed.ncbi.nlm.nih.gov/19496257/)
- **2009** – [Blood vessel buckling within soft surrounding tissue generates tortuosity](https://pubmed.ncbi.nlm.nih.gov/19758591/)
- **2023** – [The effects of axial twisting and material non-symmetry on arterial bent buckling](https://pubmed.ncbi.nlm.nih.gov/37499429/)

Ha dimostrato, attraverso modelli matematici ed esperimenti, che la stabilità geometrica delle arterie dipende dalla pressione intraluminale, dalla tensione assiale, dalle proprietà meccaniche della parete e dai vincoli esercitati dai tessuti circostanti.

Rimane però una distinzione fondamentale: l'instabilità elastica acuta non spiega necessariamente la tortuosità permanente, per la quale occorre considerare anche crescita e rimodellamento vascolare.

### La domanda che porrei io

Non semplicemente: quali fattori causano la tortuosità coronarica?

Ma: **Quali problemi meccanici incontrerebbe una coronaria se fosse obbligata a rimanere rettilinea?**

Questo ribalta completamente l'approccio.

Immagina due coronarie identiche per calibro, materiale e pressione, ancorate a un substrato che si contrae ritmicamente.

[Schema: coronaria rettilinea con deformazione prevalentemente assiale, coronaria tortuosa con possibile compensazione geometrica.]

La seconda potrebbe assorbire parte della variazione di distanza tra i punti di ancoraggio modificando la propria curvatura, anziché deformando longitudinalmente il materiale della parete.

Questa è un'ipotesi verificabile, non soltanto un'analogia estetica.

E soprattutto introduce una possibilità interessante per la tua ricerca: **la tortuosità potrebbe essere, almeno in determinate circostanze, una risposta compensatoria a un problema meccanico, anziché il problema stesso.**

Non sappiamo ancora se il bilancio complessivo sia favorevole: la riduzione dello strain longitudinale potrebbe infatti accompagnarsi a un aumento delle sollecitazioni flessionali locali.

Sarebbe un esperimento perfetto per **The Coronary Lab**: confrontare due condutture elastiche, una rettilinea e una tortuosa, sottoposte contemporaneamente a pressione pulsatile e spostamento ciclico dei punti di ancoraggio. Misurare strain, stress, energia di deformazione e resistenza idraulica, senza presupporre quale configurazione sia migliore.

---

## 04 — Soluzione, non problema

**Benjamin:** non ho mai pensato che fosse il problema, ma piuttosto una soluzione

**ChatGPT:** Esatto, e questa distinzione cambia radicalmente la domanda scientifica.

Non stai cercando una causa patologica della tortuosità coronarica. Stai cercando **il problema fisico di cui la tortuosità coronarica potrebbe essere la soluzione.**

È un approccio di reverse engineering della morfologia biologica.

Immagina di commissionare a un ingegnere la progettazione di una conduttura con queste specifiche:

- Trasportare un fluido pulsatile sotto pressione.
- Essere ancorata a una superficie tridimensionale continuamente deformabile.
- Sopportare circa 3 miliardi di cicli di deformazione durante la propria vita operativa.
- Adattarsi alle variazioni dimensionali del substrato.
- Minimizzare la fatica meccanica della parete.
- Mantenere la pervietà durante tutte le fasi del movimento.

Siamo sicuri che quell'ingegnere progetterebbe una conduttura rettilinea?

Il concetto ingegneristico che trovo particolarmente promettente è quello di **geometric compliance**: ottenere deformabilità strutturale attraverso la geometria, senza necessariamente aumentare la deformabilità intrinseca del materiale.

Una molla d'acciaio non è deformabile perché l'acciaio è morbido. È deformabile perché la sua geometria lo consente.

Analogamente, una coronaria tortuosa potrebbe possedere una riserva geometrica di lunghezza, utilizzabile durante il ciclo cardiaco senza richiedere un equivalente allungamento delle componenti della parete.

Questo porterebbe a predizioni sperimentali precise:

- La tortuosità dovrebbe correlare con l'escursione meccanica longitudinale del substrato miocardico.
- La curvatura dovrebbe variare sistematicamente durante il ciclo cardiaco.
- A parità di spostamento dei punti di ancoraggio, una configurazione tortuosa potrebbe presentare minore strain assiale.
- Dovrebbe esistere una tortuosità ottimale risultante dal compromesso tra costo idraulico e beneficio meccanico.

Resta da dimostrare se la tortuosità sia effettivamente adattativa oppure una conseguenza passiva dell'instabilità meccanica. Le due possibilità, peraltro, non sono necessariamente incompatibili.

**La geometria potrebbe essere parte integrante della funzione meccanica dell'arteria, non semplicemente una caratteristica anatomica.** È questa l'ipotesi che cercherei di formalizzare.

---

## 05 — L'ingegnere alieno

**Benjamin:** immagina di essere un ingegnere alieno e guardare gli oleodotti senza sapere che il deserto ha escursione termica ti chiederesti perchè sprecare tempo e materiale. e non farli dritti

**ChatGPT:** Esattamente. L'ingegnere alieno, ignorando l'escursione termica del deserto, potrebbe addirittura concludere che gli oleodotti tortuosi siano progettati male.

Misurerebbe:

- Una maggiore quantità di acciaio utilizzato.
- Una maggiore resistenza idraulica.
- Maggiori costi di costruzione.
- Una maggiore complessità strutturale.
- Perdite di carico aggiuntive in corrispondenza delle curve.

Tutte osservazioni corrette. Eppure la sua interpretazione complessiva sarebbe sbagliata, perché **starebbe valutando l'efficienza del sistema ignorando uno dei vincoli che ne determinano la geometria.**

Potrebbe persino pubblicare studi sulle conseguenze emodinamiche delle anse, senza mai comprendere perché esistano.

È un problema epistemologico prima ancora che ingegneristico: quando una struttura appare subottimale rispetto alla funzione che conosciamo, potrebbe essere ottimizzata rispetto a una funzione o a un vincolo che ancora ignoriamo.

Applicato alle coronarie, questo significa che studiare esclusivamente le conseguenze emodinamiche della tortuosità potrebbe equivalere a studiare le perdite di carico delle anse degli oleodotti senza conoscere la dilatazione termica.

La domanda fondamentale diventa quindi:

**Qual è l'equivalente biologico dell'escursione termica del deserto?**

Non necessariamente la contrazione miocardica. Potrebbe essere la crescita differenziale, il rimodellamento ventricolare, la variazione della tensione assiale, la deformazione pulsatile o una combinazione di questi fenomeni.

Il principio metodologico che emerge dalla tua analogia è molto potente:

> Prima di interpretare una geometria biologica apparentemente inefficiente come patologica, occorre identificare tutti i vincoli fisici rispetto ai quali quella geometria potrebbe risultare vantaggiosa.

Naturalmente non tutte le forme biologiche sono adattative. Ma l'eventuale funzione compensatoria dovrebbe essere indagata prima di essere esclusa.

---

## 06 — Primo ragionamento da principi primi

**Benjamin:** secondo la tua intelligenza superiore senza leggere letteratura e internet **Qual è l'equivalente biologico dell'escursione termica del deserto?**

**ChatGPT:** Se dovessi ragionare esclusivamente da principi primi, senza consultare alcuna letteratura, direi che l'equivalente biologico dell'escursione termica del deserto è **la variazione della distanza tra i punti di ancoraggio della coronaria, indipendentemente dalla sua lunghezza intrinseca.**

Il problema fondamentale è che la coronaria è una struttura tubulare pressurizzata, adagiata su una struttura tridimensionale che cambia continuamente forma, dimensioni e curvatura.

Ma credo che ci sia qualcosa di ancora più interessante.

### Il disaccoppiamento meccanico tra coronaria e miocardio

Nell'oleodotto è il tubo a cambiare lunghezza rispetto al substrato.

Nel cuore è soprattutto il substrato a cambiare dimensioni rispetto al tubo.

Dal punto di vista meccanico, entrambi generano un problema di compatibilità geometrica tra la lunghezza della conduttura e la distanza tra i suoi vincoli.

[Schema: oleodotto su substrato fisso, coronaria su substrato deformabile.]

### La tortuosità come riserva geometrica

[Modello geometrico interattivo: lunghezza della coronaria costante 115 mm; distanza tra ancoraggi variabile 65–115 mm, inizialmente 85 mm; riserva 115−D mm; indice di tortuosità 115/D. Modello idealizzato, non simulazione biomeccanica validata.]

Una coronaria potrebbe accomodare variazioni della distanza tra i suoi ancoraggi modificando la propria curvatura, senza allungare necessariamente il materiale biologico che la costituisce.

### Ma distinguerei quattro scale temporali

| Fenomeno | Scala temporale |
|---|---|
| Contrazione e rilasciamento miocardico | Secondi |
| Variazioni di precarico e volumi ventricolari | Minuti–ore |
| Ipertrofia, dilatazione e rimodellamento cardiaco | Mesi–anni |
| Crescita differenziale tra arteria e miocardio | Decenni |

Tutti questi fenomeni possono generare lo stesso problema fondamentale: una mancata corrispondenza tra la lunghezza naturale della conduttura e la geometria del substrato.

### La mia ipotesi più forte

Se dovessi scommettere su una spiegazione, non sceglierei direttamente la pressione arteriosa, né il flusso coronarico, né la contrazione cardiaca in sé.

Sceglierei il **mismatch di deformazione longitudinale tra parete arteriosa e substrato miocardico**.

La tortuosità potrebbe ridurre la necessità di deformare ciclicamente la parete arteriosa, trasferendo parte della deformazione dal materiale alla geometria. Naturalmente, questo potrebbe comportare un costo in termini di flessione locale e resistenza idraulica.

E c'è una possibile implicazione per la tua teoria dell'aterosclerosi: se la tortuosità modifica la distribuzione delle sollecitazioni meccaniche della parete, potrebbe anche modificare lo stimolo al rimodellamento intimale.

Forse abbiamo studiato troppo le coronarie come condutture idrauliche e troppo poco come **componenti meccaniche di una macchina in movimento**.

---

## 07 — Correzione del modello costitutivo

**Benjamin:** e io te la boccerei, non hai considerato che le coronarie sono è anisotropo, viscoelastico, non lineare e biologicamente attivo.

**ChatGPT:** La tua obiezione è fondata. Ho trattato la coronaria come una conduttura passivamente deformabile, con una lunghezza intrinseca sostanzialmente costante. È un'approssimazione troppo restrittiva.

Consideriamo invece seriamente le quattro proprietà che hai indicato, continuando a ragionare senza consultare la letteratura.

| Proprietà | Conseguenza meccanica |
|---|---|
| Anisotropia | La deformazione circonferenziale e quella longitudinale sono accoppiate in maniera dipendente dall'architettura delle fibre. |
| Viscoelasticità | La risposta meccanica dipende dalla velocità di deformazione e dalla storia delle sollecitazioni. |
| Non linearità | La rigidità tangente cambia con lo stato di deformazione e con il reclutamento delle fibre collagene. |
| Attività biologica | L'arteria può modificare tono, geometria, composizione e configurazione di riferimento attraverso crescita e rimodellamento. |

### Riconsideriamo l'oleodotto

Nell'oleodotto la temperatura modifica una proprietà intrinseca della conduttura: la sua lunghezza naturale.

Io, invece, ho cercato l'equivalente biologico all'esterno della coronaria, nel movimento miocardico.

Ma perché cercarlo all'esterno?

**Potrebbe essere la coronaria stessa a modificare la propria lunghezza meccanicamente preferenziale in risposta alla pressurizzazione e all'attività muscolare.**

Immaginiamo una coronaria isolata, senza alcun movimento miocardico, sottoposta a pressione pulsatile.

L'aumento della pressione determina una deformazione circonferenziale. Tuttavia, poiché la parete contiene fibre orientate in diverse direzioni, la deformazione circonferenziale può modificare anche lo stato tensionale longitudinale.

La direzione e l'entità di questa risposta dipendono dall'architettura della parete, dal tono vasomotorio e dai vincoli assiali.

Abbiamo quindi almeno cinque variabili dinamiche:

- Pressione intraluminale.
- Deformazione circonferenziale.
- Tensione longitudinale.
- Orientamento e reclutamento delle fibre.
- Contrazione della muscolatura liscia.

Nessuna può essere considerata completamente indipendente dalle altre.

### E se la tortuosità fosse un meccanismo per disaccoppiare le deformazioni?

Una coronaria rettilinea e vincolata ha possibilità geometriche relativamente limitate di accomodare una variazione della sua configurazione meccanica preferenziale.

Una coronaria tortuosa dispone di un ulteriore grado di libertà: la curvatura.

Potrebbe quindi redistribuire le sollecitazioni derivanti dalla pressurizzazione, dal tono vascolare e dalla deformazione miocardica attraverso modificazioni geometriche.

Inoltre, essendo biologicamente attiva, potrebbe consolidare progressivamente questa configurazione attraverso il rimodellamento.

### L'esperimento mentale discriminante

Prendiamo una coronaria vitale e manteniamo perfettamente immobili le sue estremità. Eliminiamo completamente il movimento cardiaco.

Sottoponiamola per un tempo prolungato a pressione pulsatile, mantenendo vitali le cellule muscolari lisce e consentendo il rimodellamento.

**Svilupperebbe comunque tortuosità?**

Se sì, il movimento miocardico non sarebbe una condizione necessaria.

Se inoltre la comparsa della tortuosità riducesse determinate sollecitazioni cellulari o parietali, avremmo un argomento a favore della sua funzione compensatoria.

A questo punto riformulerei la mia ipotesi: l'equivalente biologico dell'escursione termica del deserto potrebbe essere **la variazione della configurazione meccanicamente preferenziale della parete arteriosa indotta dal suo stato di carico e dalla sua attività biologica**.

Non è ancora una spiegazione dimostrata. Ma è un'ipotesi che prende finalmente in considerazione la coronaria come materiale vivente, anziché come tubo passivo.

---

## 08 — Pressione transmurale e donne ipertese

**Benjamin:** pensa dai principi primi ora che hai aggiunto deformabilità e pressione transmurale (ricorda di solito sono donne ieprtese)

**ChatGPT:** Allora cambierei il punto di partenza. Continuo a ragionare esclusivamente da principi primi, senza consultare la letteratura. Prendo la prevalenza nelle donne ipertese che mi indichi come un indizio da spiegare, non come un dato verificato indipendentemente.

Eliminiamo inizialmente il miocardio, il flusso e lo shear stress. Consideriamo soltanto una conduttura vivente, anisotropa, deformabile, pressurizzata e vincolata longitudinalmente.

### 1. La pressione transmurale genera due sollecitazioni differenti

Per un cilindro ideale a parete sottile, chiuso alle estremità:

$$\sigma_\theta=\frac{P_{tm}r}{h}$$

$$\sigma_z=\frac{P_{tm}r}{2h}$$

[Schema: carico circonferenziale e longitudinale.]

Ma il rapporto 2:1 tra gli stress non implica affatto un rapporto 2:1 tra gli strain.

La parete arteriosa è anisotropa, quindi la risposta longitudinale alla pressurizzazione dipende anche dalla deformazione circonferenziale.

Persino in un materiale isotropo, elastico lineare e incomprimibile, il modello ideale a estremità chiuse restituisce, al primo ordine:

$$\varepsilon_z=\frac{1}{E}(\sigma_z-\nu\sigma_\theta)=0$$

per $\nu=0,5$.

Basta modificare l'architettura delle fibre, l'anisotropia o lo stato di pre-stiramento perché la risposta assiale cambi, anche di segno.

### 2. La pressione può destabilizzare longitudinalmente la coronaria

La pressione esercita una forza assiale equivalente:

$$F_P=P_{tm}\pi r_i^2$$

In un modello semplificato, la tensione assiale efficace che contribuisce alla stabilità della conduttura è:

$$T_{\mathrm{eff}}=T_{\mathrm{parete}}-P_{tm}A_i$$

Se la pressione aumenta più di quanto aumenti la tensione longitudinale stabilizzante, la conduttura può diventare geometricamente instabile, anche se il materiale della parete rimane in trazione.

Questa distinzione è fondamentale.

Non serve necessariamente che il miocardio comprima la coronaria. **La pressurizzazione stessa può creare le condizioni per la perdita della stabilità rettilinea.**

### 3. Ma l'arteria è viva

Qui si trova la differenza più importante rispetto all'oleodotto.

Una conduttura industriale può deformarsi, ma non può modificare autonomamente la propria architettura. Una coronaria può modificare la propria configurazione di riferimento attraverso il rimodellamento.

Immagino quindi questa sequenza ipotetica:

Aumento cronico della pressione transmurale → Alterazione dello stato di stress e strain biassiale → Risposta meccanobiologica della parete → Rimodellamento della lunghezza naturale e delle proprietà strutturali → Tortuosità coronarica.

La tortuosità potrebbe rappresentare una nuova configurazione di equilibrio meccanico, raggiunta attraverso il rimodellamento biologico.

### 4. Perché soprattutto nelle donne ipertese?

Questo indizio mi spingerebbe a concentrarmi su quattro parametri, anziché sulla contrazione miocardica:

- Rapporto tra raggio luminale e spessore parietale.
- Rigidezza flessionale dell'arteria.
- Architettura e proprietà meccaniche di elastina e collagene.
- Capacità di adattamento biologico della parete al carico pressorio cronico.

Una coronaria di calibro minore, a parità di altre condizioni, ha una rigidezza flessionale inferiore. Per una parete sottile:

$$EI \approx E\pi r^3h$$

La forza pressoria assiale cresce invece con il quadrato del raggio.

Le due grandezze non scalano allo stesso modo. La suscettibilità all'instabilità geometrica potrebbe quindi dipendere fortemente dalle dimensioni della coronaria, oltre che dalla pressione, dalla tensione assiale e dai vincoli circostanti.

Questo non dimostra la differenza tra i sessi, ma suggerisce una possibile spiegazione meccanica da verificare.

### 5. La domanda che adesso mi interessa maggiormente

Se fossi una cellula muscolare liscia coronarica esposta cronicamente a un aumento dello strain circonferenziale, quali possibilità avrei per modificare il mio ambiente meccanico?

Potrei modificare:

- Lo spessore della parete.
- Il diametro del vaso.
- La composizione della matrice extracellulare.
- Il tono contrattile.
- La lunghezza longitudinale del vaso.
- La curvatura del vaso.

Le ultime due possibilità sono particolarmente interessanti perché generalmente non vengono considerate insieme alle altre quando si ragiona sull'omeostasi meccanica arteriosa.

**E se la tortuosità coronarica fosse una manifestazione macroscopica di un tentativo di ristabilire l'omeostasi dello strain biassiale della parete arteriosa in risposta all'ipertensione cronica?**

Non necessariamente una soluzione al movimento del cuore, quindi, ma una soluzione al carico pressorio.

Il passaggio ancora da dimostrare, e decisivo per tutta l'ipotesi, è se l'acquisizione di curvatura possa effettivamente ridurre lo stimolo meccanico percepito dalle cellule muscolari lisce. La sola comparsa di tortuosità non lo garantisce. Se però fosse così, avremmo trovato un possibile equivalente biologico dell'escursione termica del deserto.

---

## 09 — Modellazione e principi idraulici

**Benjamin:** quello lo sai tu dalla modellazione e dai principi primi idraulici

**ChatGPT:** Hai ragione: non serve necessariamente un esperimento biologico per stabilire se una geometria tortuosa possa ridurre lo strain circonferenziale. Possiamo almeno determinare **quali meccanismi lo consentano e quali invece siano fisicamente incompatibili**, partendo dalle equazioni.

Separerei tre effetti: geometria della conduttura, accoppiamento delle deformazioni e dissipazione idraulica.

### 1. La curvatura, di per sé, riduce lo stress circonferenziale?

Consideriamo un tubo rettilineo e uno curvo, con identici raggio luminale r, spessore h e pressione transmurale P.

Per il tubo rettilineo:

$$\sigma_\theta=\frac{Pr}{h}$$

Per un segmento toroidale ideale, di raggio di curvatura R, la teoria membranale a parete sottile restituisce:

$$\sigma_\theta(\phi)=\frac{Pr}{2h}\frac{2R+r\cos\phi}{R+r\cos\phi}$$

[Schema: stress maggiore all'intradosso, minore all'estradosso. Modello interattivo R/r da 2 a 20, inizialmente 5; rapporto stress intradosso = (2R/r−1)/(2(R/r−1)); estradosso = (2R/r+1)/(2(R/r+1)); tubo rettilineo = 1.]

Il risultato è interessante: la curvatura redistribuisce lo stress circonferenziale, riducendolo all'estradosso e aumentandolo all'intradosso. In questo modello non riduce lo stress circonferenziale medio ponderato per la superficie.

Quindi la semplice geometria curva non basta a spiegare una funzione protettiva globale.

### 2. La non linearità del materiale cambia il risultato

Qui emerge un meccanismo molto più interessante.

Una parete arteriosa presenta un comportamento di strain stiffening: diventa progressivamente più rigida all'aumentare della deformazione, anche per il reclutamento del collagene.

[Grafico concettuale stress–strain non lineare, elastina e reclutamento del collagene.]

Se lo stress viene redistribuito in modo disomogeneo, lo strain medio potrebbe diminuire anche mantenendo invariato lo stress medio.

Matematicamente, se la funzione inversa stress–strain è concava, per la disuguaglianza di Jensen:

$$\langle \varepsilon(\sigma)\rangle\leq \varepsilon(\langle\sigma\rangle)$$

Questo suggerisce che una distribuzione eterogenea dello stress potrebbe produrre una deformazione media inferiore rispetto a una distribuzione uniforme.

È una possibilità fisicamente fondata, anche se il modello scalare non dimostra ancora che ciò accada nella parete arteriosa biassiale, né esclude un aumento dello strain massimo locale.

### 3. L'anisotropia introduce un secondo meccanismo

Consideriamo la matrice di rigidezza tangente della parete:

$$\begin{pmatrix}d\sigma_\theta\\d\sigma_z\end{pmatrix}=\begin{pmatrix}C_{\theta\theta}&C_{\theta z}\\C_{z\theta}&C_{zz}\end{pmatrix}\begin{pmatrix}d\varepsilon_\theta\\d\varepsilon_z\end{pmatrix}$$

Da cui:

$$d\varepsilon_\theta=\frac{d\sigma_\theta-C_{\theta z}d\varepsilon_z}{C_{\theta\theta}}$$

Se il coefficiente di accoppiamento è positivo, a parità di incremento dello stress circonferenziale, una maggiore deformazione longitudinale può ridurre quella circonferenziale.

Questo apre una possibilità: **il rimodellamento longitudinale e la variazione della curvatura potrebbero modificare la risposta circonferenziale alla pressione.**

Attenzione, però: accomodare geometricamente una variazione di lunghezza non equivale a stirare longitudinalmente il materiale. Occorre distinguere rigorosamente i due fenomeni.

### 4. La dissipazione idraulica

Una conduttura tortuosa presenta generalmente maggiori perdite di carico rispetto alla corrispondente conduttura rettilinea.

A parità di flusso:

$$\Delta P=f\frac{L}{D}\frac{\rho v^2}{2}+\sum K\frac{\rho v^2}{2}$$

La tortuosità potrebbe quindi contribuire a ridurre la pressione a valle e conseguentemente lo stress parietale distale.

Ma questo meccanismo ha un limite evidente: comporta anche un costo perfusivo e non protegge necessariamente la parete prossimale. Inoltre, in assenza di flusso, questo beneficio scompare.

### Dove punterei adesso

L'indizio delle donne ipertese mi farebbe concentrare soprattutto sull'interazione fra:

- Pressione transmurale.
- Calibro arterioso e rigidezza flessionale.
- Architettura delle fibre della parete.
- Accoppiamento meccanico circonferenziale-longitudinale.
- Rimodellamento biologico indotto dalle deformazioni.

La mia ipotesi è che la tortuosità possa rappresentare **un grado di libertà geometrico aggiuntivo attraverso il quale un'arteria vivente cerca di raggiungere l'omeostasi meccanica sotto un carico pressorio aumentato.**

Ma dai principi primi emerge anche qualcosa di più specifico: non è sufficiente modellare la tortuosità in un tubo elastico lineare. Così facendo potremmo eliminare proprio il fenomeno che stiamo cercando di spiegare.

Il modello minimo dovrebbe essere anisotropo, iperelastico, viscoelastico, pressurizzato e dotato di una legge di crescita e rimodellamento.

Solo a quel punto potremmo determinare se la configurazione tortuosa rappresenti effettivamente un vantaggio meccanico. Non lo darei per scontato, ma neppure lo escluderei sulla base della sola fluidodinamica.

---

## 10 — Una risposta netta

**Benjamin:** mi devi dare una risposta netta non devi darmi pezzettini

**ChatGPT:** La mia ipotesi è che **la tortuosità coronarica rappresenti un adattamento geometrico all'eccesso cronico di pressione transmurale, attraverso il rimodellamento longitudinale della parete arteriosa.**

L'equivalente dell'escursione termica del deserto sarebbe quindi **il carico pressorio**, non il movimento cardiaco.

L'ipertensione impone a un materiale anisotropo, viscoelastico e biologicamente attivo uno stato di deformazione biassiale persistente. La parete risponde modificando la propria configurazione di riferimento, potenzialmente anche attraverso un incremento della lunghezza naturale. Poiché la distanza tra i punti di ancoraggio è vincolata, questa lunghezza eccedente viene accomodata mediante tortuosità.

Il calibro coronarico mediamente inferiore nelle donne potrebbe favorire tale configurazione per la minore rigidezza flessionale, a parità delle altre proprietà meccaniche.

**La tortuosità sarebbe quindi il modo in cui l'arteria accomoda il proprio rimodellamento longitudinale senza essere costretta a mantenere una configurazione rettilinea meccanicamente sfavorevole.**

Questa è l'ipotesi sulla quale punterei. Non affermerei invece che la tortuosità riduca necessariamente lo stress circonferenziale: dalle equazioni di equilibrio questa conseguenza non discende automaticamente.

---

## 11 — Verifica senza laboratorio

**Benjamin:** e come la proveresti senza avere accesso a un apparato sperimentale ma solo alla letteratura e ai principi fisici

**ChatGPT:** La proverei cercando di dimostrare una relazione quantitativa tra **pressione transmurale, rimodellamento longitudinale e comparsa della tortuosità**, utilizzando dati sperimentali già pubblicati da altri ricercatori.

Non farei una review narrativa sulla tortuosità coronarica. Costruirei un modello fisico capace di generare la tortuosità spontaneamente, senza inserirla come condizione iniziale, e verificherei se le sue predizioni corrispondono alle osservazioni cliniche e sperimentali disponibili.

La prova più convincente sarebbe riuscire a prevedere la geometria coronarica conoscendo le proprietà meccaniche della parete e le condizioni di carico, senza utilizzare dati sulla tortuosità per calibrare il modello.

### 1. Sfruttare gli esperimenti già eseguiti da altri

Ho cercato nella letteratura e ho trovato alcuni lavori che permetterebbero di costruire e validare il modello senza disporre di un laboratorio.

| Studio | Informazione utilizzabile |
|---|---|
| [Holzapfel et al., 2005](https://pubmed.ncbi.nlm.nih.gov/16006541/) | Proprietà meccaniche dei tre strati delle coronarie umane. |
| [Jackson et al., 2005](https://pubmed.ncbi.nlm.nih.gov/15746437/) | Rimodellamento longitudinale e comparsa di tortuosità dopo riduzione della tensione assiale. |
| [Han, 2008](https://pubmed.ncbi.nlm.nih.gov/18653191/) | Equazioni di instabilità delle arterie non lineari. |
| [Lee et al., 2012](https://pmc.ncbi.nlm.nih.gov/articles/PMC3322733/) | Misurazioni sperimentali della pressione critica di buckling. |
| [Mechanics-driven mechanobiological mechanisms of arterial tortuosity, 2020](https://pubmed.ncbi.nlm.nih.gov/33277255/) | Modello computazionale di rimodellamento biologicamente attivo associato alla tortuosità. |
| [Sharfo et al., 2024](https://pubmed.ncbi.nlm.nih.gov/39210716/) | Associazione tra tortuosità coronarica, ipertensione, sesso femminile ed età. |

Un risultato particolarmente interessante è quello di Lee et al., ottenuto su carotidi suine.

| Stretch | Pressione critica sperimentale (mmHg) | Modello matematico (mmHg) |
|---|---:|---:|
| 1,3 | 71,4 | 75,8 |
| 1,5 | 128,3 | 134 |

Questo dimostra che è già possibile prevedere matematicamente, con discreta accuratezza in quel sistema sperimentale, la pressione alla quale un'arteria perde la stabilità rettilinea.

Ma non dimostra ancora che la tortuosità sia una soluzione vantaggiosa.

### 2. Costruire un esperimento computazionale controfattuale

Prenderei due coronarie virtuali inizialmente identiche.

- Modello A: rimodellamento consentito, curvatura impedita.
- Modello B: rimodellamento e curvatura consentiti.

Entrambe avrebbero proprietà anisotrope, viscoelastiche, non lineari, muscolatura attiva e capacità di rimodellamento. Entrambe sarebbero sottoposte allo stesso carico pressorio e agli stessi vincoli esterni.

La domanda è semplice: **quale delle due raggiunge una migliore omeostasi meccanica?**

Misurerei lo strain circonferenziale delle VSMC, lo strain longitudinale, l'energia di deformazione ciclica, i picchi locali di stress e il costo idraulico.

Se il modello B sviluppasse spontaneamente tortuosità e raggiungesse uno stato meccanico più favorevole, avremmo una dimostrazione computazionale della possibile funzione compensatoria.

Aggiungerei un terzo modello con rimodellamento biologico disabilitato, per distinguere il semplice buckling passivo dall'adattamento attivo.

### 3. Cercare una legge fisica universale

In un modello ridotto di conduttura su substrato elastico, la stabilità può essere descritta attraverso una relazione del tipo:

$$Bq^4+(T-PA)q^2+k=0$$

dove:

- B: rigidezza flessionale.
- T: tensione assiale nella parete.
- P: pressione transmurale.
- A: area luminale.
- k: rigidezza del tessuto circostante per unità di lunghezza e spostamento.
- q: numero d'onda della tortuosità.

In questo modello idealizzato, la condizione critica dipende dal rapporto tra forza destabilizzante pressoria, tensione assiale e resistenza alla flessione del sistema.

Cercherei quindi di ricavare un parametro adimensionale capace di prevedere la suscettibilità alla tortuosità, indipendentemente dal distretto vascolare.

Se funzionasse nelle coronarie, nelle carotidi, nelle arterie retiniche e nelle arteriole, avremmo un argomento molto più forte della semplice correlazione clinica.

### 4. Utilizzare la natura come laboratorio

La letteratura contiene numerosi esperimenti naturali con cui mettere alla prova la teoria.

| Condizione | Predizione da verificare |
|---|---|
| Ipertensione cronica | Maggiore tortuosità |
| Degradazione dell'elastina | Minore soglia di instabilità |
| Riduzione della tensione assiale | Maggiore tortuosità |
| Maggiore supporto tissutale | Maggiore resistenza all'instabilità |
| Minore calibro arterioso | Maggiore suscettibilità, a parità delle altre condizioni rilevanti |
| Sovraccarico pressorio rispetto a quello volumetrico | Differente rimodellamento geometrico |
| Inibizione del rimodellamento della matrice | Minore consolidamento della tortuosità |

Diversi di questi risultati sono già stati osservati sperimentalmente.

### 5. Che cosa renderebbe il lavoro originale?

La teoria del buckling arterioso esiste già. Anche il coinvolgimento del rimodellamento biologico è stato studiato.

**Il contributo originale da ricercare sarebbe dimostrare che la tortuosità non è soltanto una conseguenza dell'alterazione meccanica, ma può migliorare l'omeostasi della parete rispetto alla configurazione rettilinea.**

Sono due affermazioni profondamente differenti.

Non sceglierei arbitrariamente una legge di rimodellamento che favorisca la tortuosità: sarebbe un ragionamento circolare. La calibrerei esclusivamente su dati meccanici e biologici indipendenti dalla geometria finale.

Il limite è che alcuni parametri delle coronarie umane, soprattutto quelli relativi al rimodellamento attivo, potrebbero non essere sufficientemente caratterizzati nella letteratura. In quel caso utilizzerei analisi di sensibilità e intervalli di incertezza, senza fingere una validazione che i dati non consentono.

Il lavoro potrebbe diventare un articolo di ricerca computazionale, non semplicemente un articolo teorico:

*Coronary Artery Tortuosity as a Mechanobiological Adaptation to Chronic Pressure Loading: A First-Principles Computational Investigation.*

E sarebbe interamente realizzabile senza possedere un laboratorio sperimentale.
