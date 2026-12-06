# Coronary Artery Tortuosity as a Mechanobiological Adaptation to Chronic Pressure Loading: A First-Principles Computational Investigation

**Working manuscript v0.3 — 6 December 2026.** Theoretical study with original reduced-order computational experiments. Author and declarations pending confirmation. Working title retained for continuity; a less causal alternative is *Coronary Artery Tortuosity and Cyclic Mechanical Incompatibility: A First-Principles Computational Investigation*.

## Abstract

**Background.** Coronary tortuosity lengthens the path of blood flow, yet a curved conduit may offer mechanical advantages when its preferred length changes while its endpoints remain constrained. We investigated whether coronary tortuosity can accommodate the mismatch between pressure-dependent arterial length and myocardial motion.

**Methods.** We combined analytical structural mechanics, lumped coronary hydraulics, a passive anisotropic three-layer wall model, and constrained reference-length growth. We compared straight and curved configurations under prescribed pressure and endpoint displacement, evaluated competing geometric and parietal remodeling strategies, and examined sensitivity to material parameters and support. Published human coronary material parameters and arterial dimensions informed the models; independent experimental force measurements provided a cross-study plausibility check.

**Results.** In an illustrative incremental structural comparison, a tortuosity index of 1.05 reduced longitudinal tangent stiffness by 43.3% relative to a straight segment. Distal compression increased the simulated epicardial luminal pressure excursion, without necessarily increasing transmural pressure. Curvature reduced the mean cyclic inner-wall circumferential strain by 6.2% in a coronary-like moving-anchor configuration, but increased it by 68.5% in an idealized mammary-like fixed-anchor configuration. Sampled local strain maxima could increase even when spatial means decreased. Constrained reference-length growth generated curved equilibria under some conditions; a nonlinear force formulation increased an illustrative critical growth threshold from 10.3% to 22.9%. Independent force comparisons revealed substantial constitutive disagreement at larger axial stretches, precluding quantitative physiological validation.

**Conclusions.** Coronary tortuosity can provide geometric compliance in reduced mechanical models and may accommodate cyclic incompatibility between arterial preferred length and anatomical constraints. Neither a pressure-induced biological growth law nor atheroprotection has been established. The proposed mechanism yields experimentally testable predictions concerning axial reaction, myocardial motion and the spatial distribution of strain.

**Keywords:** coronary artery tortuosity; geometric compliance; transmural pressure; myocardial motion; arterial buckling; growth and remodeling.

## 1. Introduction

### A Tale of Two Engineers

Why do coronary arteries become tortuous? In young individuals, their course is generally relatively direct. With advancing age, tortuosity becomes more prevalent, yet not all coronary arteries develop it [1]. From a purely hydraulic perspective, the acquisition of a longer, curved path appears paradoxical. Why would a living conduit depart from a geometry that was initially adequate for transporting blood?

An unexpected clue came from a documentary on oil pipeline engineering.

Imagine two engineers asked to design a pipeline across a desert. The first draws a straight line. The second introduces a series of Ω-shaped loops. Judged solely by the length of the route, the quantity of material required and the expected hydraulic losses, the first design appears superior.

The second engineer, however, has designed not for a single temperature, but for the full range of temperatures the pipeline will experience. As the steel expands during the day and contracts at night, the loops accommodate changes in length through bending, reducing the forces transmitted to the pipeline's restraints. These deliberately introduced deviations from the shortest path are known as thermal expansion loops.

An observer unaware of the daily temperature cycle could characterize the geometry of the second pipeline with extraordinary precision, quantify its pressure losses, and still fail to understand why it was built that way.

The resemblance to coronary tortuosity suggests a question: if temperature is the variable that changes the preferred length of a metal pipeline, what is its mechanical counterpart in an artery? Under ordinary physiological conditions, arterial temperature does not undergo the large recurrent excursions for which thermal expansion loops are designed. Pressure, however, varies with every heartbeat. In a deformable, anisotropic arterial wall, changes in transmural pressure can alter not only the diameter but also the preferred axial length.

The analogy then acquires a further dimension. An industrial pipeline is built with its expansion loops from the outset. A living artery can alter its reference configuration over time through growth and remodeling. Moreover, unlike a pipeline with stationary supports, a coronary artery is attached to a moving myocardium.

What the engineer introduces at the drawing board, a living artery might acquire through remodeling.

Could coronary tortuosity be the biological counterpart of an expansion loop, accommodating a recurrent mismatch between the pressure-dependent preferred length of the artery and the movement of its anatomical attachments?

### From arterial pressure to mechanical incompatibility

An artery has a pressure-dependent preferred length, defined here as the length it would adopt at a specified axial reaction rather than necessarily at zero force. The separation of its attachments need not follow that preferred length. This distinction is especially relevant to epicardial coronary arteries, for which myocardial contraction changes the geometry of the supporting tissue while intramyocardial vascular compression modifies distal impedance and the luminal pressure waveform. Flow, luminal pressure, transmural pressure and wall deformation are related but distinct quantities.

The observations motivating this study are not new individually. Cardiac enlargement and shrinkage have been associated with coronary geometry [1,2]; pressure-dependent axial force and extension have been measured in isolated arteries [3–6]; experimental axial unloading and growth can induce arterial tortuosity [7,8]; pressurized arteries can lose structural stability [9]; and constrained growth has been shown computationally to promote arterial tortuosity [10]. These findings motivate an integrated coronary-specific question rather than a claim that arterial buckling or geometric accommodation has not previously been recognized.

We distinguish three questions. First, can a curved artery accommodate a mismatch in preferred length with smaller longitudinal reaction forces? Second, can such curvature arise from an initially straight constrained configuration? Third, does the geometric change reduce biologically relevant wall loading? A positive answer to the first does not imply a positive answer to the other two. Our primary objective was to test the first two mechanically and formulate conditional predictions for the third.

## 2. Methods

### 2.1. Study design and evidence base

This theoretical study uses published experimental and observational literature to constrain reduced-order models. Twenty-six primary documents were reviewed in the project evidence inventory; this was a targeted, non-systematic review and not a meta-analysis. No new patient or specimen data were collected. The numerical experiments constitute counterfactuals under specified assumptions, not estimates of clinical prevalence or individual risk.

The eight computational stages were organized into four related questions: geometric accommodation (models 001–002), local wall loading and growth (003–004), alternative remodeling objectives (005–006), and comparison and nonlinear verification (007–008). The code, parameter provenance, complete outputs and negative results are preserved in the accompanying repository.

### 2.2. Kinematics and the preferred-length mismatch

Let D(t) denote the separation of two attachments, L(t) the arterial centerline length, Lr(t) a slowly evolving unloaded reference length, P(t) the local transmural pressure, and F the reduced axial reaction. The tortuosity index is TI=L/D. This definition differs from some angiographic segment-based indices and should not be equated numerically with them.

For a straight arterial segment, linearization about a specified loaded reference state gives

\[
dF = EA\,[d\ln L-d\ln L_r-\beta_P\,dP],
\quad
EA=\left.\frac{\partial F}{\partial\ln \lambda_z}\right|_P,
\quad
\beta_P=-\frac{\left.\partial F/\partial P\right|_{\lambda_z}}{EA}.
\]

Here lambda_z=L/Lr and EA denotes tangent axial stiffness in force units. At fixed axial reaction, beta_P is the pressure–length coupling. Its sign is not presumed positive: an increase in pressure can shorten or lengthen an arterial segment depending on its constitutive response and operating stretch [3,5,6]. At fixed reference length the mismatch imposed on a straight segment is dln D − beta_P dP.

### 2.3. Geometric accommodation

We represented the centerline as x=Du, y=a sin(n pi u), for 0≤u≤1, with amplitude a and mode number n. Arc length and curvature were integrated numerically. A quadratic incremental potential included axial deformation relative to the pressure-dependent preferred length, bending, geometric stiffness due to baseline axial reaction, and a lateral elastic foundation. The baseline curved configuration was treated as an incrementally equilibrated reference; its formation and balancing loads were not inferred.

Minimizing this potential with respect to the amplitude increment gives the effective endpoint stiffness

\[
K_{\mathrm{eff}}=K_{DD}-\frac{K_{Da}^2}{K_{aa}},
\]

where K denotes the Hessian of the incremental potential and Kaa>0. Locking the amplitude removes the relaxation term. The expression establishes the reduction relative to the *same* constrained geometry with locked amplitude; comparisons against a straight segment require the additional numerical calculation. Local bending strain was estimated separately and not assumed to decrease with the endpoint reaction.

### 2.4. Hydraulic boundary conditions

A two-compartment lumped network represented an epicardial pressure node Pe and a compressible intramyocardial compartment with pressure Pm=Pt+Pext. With proximal resistance Ru, intramyocardial impedance Ri(t), venous resistance Rv and compliances Ce and Cm, mass balance gives

\[
C_e\dot P_e=(P_a-P_e)/R_u-(P_e-P_m)/R_i,
\]
\[
C_m\dot P_t=(P_e-P_m)/R_i-(P_m-P_v)/R_v.
\]

The prescribed systolic compression increased Ri and Pext. The reference coronary source pressure varied from 80 to 120 mmHg, or 100 to 160 mmHg in the higher-loading scenario, with a sinusoidal-squared systolic pulse over 35% of the cycle. Both compressed and uncompressed configurations shared the same inlet pressure. Epicardial transmural pressure was obtained as Pe minus local external pressure. External epicardial pressure was varied in postprocessing, not coupled back into compliance. Parameter values were illustrative, not fitted to patient waveforms. The model omits wave propagation, inertance, explicit vascular collapse and autoregulation.

### 2.5. Passive layered wall and local strain

The arterial cross-section was represented by three concentric incompressible layers with nonlinear anisotropic strain-energy functions, using published Holzapfel human LAD parameters [4]. The reference radii were 1.35, 1.59, 1.91 and 2.25 mm, and reference operating axial stretch was 1.044. These represent a common model geometry, not all individual specimens. Radial equilibrium and zero external gauge traction determined the luminal radius at each prescribed transmural pressure and axial stretch. The reduced axial force was calculated by subtracting the pressure end load from the total axial wall force; this load was not subtracted again in the structural model.

Pressure and centerline deformation supplied local axial stretches to independent axisymmetric rings at five centerline stations and four azimuths. Local bending increments were estimated from curvature change. We calculated temporal peak-to-peak logarithmic circumferential strain and Cauchy hoop stress, averaged over sampled sites or reported as the largest sampled local value. These are exploratory local-ring quantities, not a compatible three-dimensional stress or strain field. The model did not include active smooth-muscle tone, residual stress or static curved-wall stress distributions.

### 2.6. Structural instability and reference growth

For a straight segment with reduced axial reaction F, bending stiffness B and lateral support k, a small sinusoidal perturbation of wavenumber q=n pi/D becomes locally unstable when

\[
F+Bq^2+k/q^2<0.
\]

This criterion follows from the second variation of the reduced energy. It is not a universal critical pressure formula. Reference growth was introduced by increasing Lr at fixed attachments, reducing the axial stretch of the straight configuration. For the nonlinear audit, the axial energy was integrated directly from the pressure-dependent force law:

\[
U(a,n)=L_r\int_{D/L_r}^{L(a,n)/L_r}F(P,z)\,dz
+\frac{B}{2}\int \kappa^2\,ds+\frac{kDa^2}{4}.
\]

Six sinusoidal modes were searched; this is quasistatic restricted-mode energy minimization rather than dynamic instability simulation. B was held at an equivalent baseline tangent value. Material response under axial compression was extrapolated and is particularly uncertain. Prescribed growth was distinguished from a hypothetical pressure-driven growth law; no human growth rate or biological coupling was inferred.

### 2.7. Alternative remodeling and mammary–coronary counterfactual

Four alternative remodeled reference configurations received identical added reference wall volume: longitudinal elongation accommodated as curvature, inward intimal thickening, outward intimal thickening, and outward medial thickening. An unremodeled comparator had no added volume. We used the segmental hydraulic index mean(L/r_i^4), proportional to quasi-steady Poiseuille resistance for a specified viscosity, without curvature losses or whole-network feedback. Multiobjective analyses varied nonnegative weights on normalized reaction, strain, stress and resistance metrics. Separate analyses sought restoration of an illustrative normotensive reference rather than unconditional minimization.

Human internal mammary and coronary unloaded dimensions were taken from Van Andel et al. [3]. To isolate geometric effects, both surrogate walls used the same LAD-derived layered material law. Distal compression, endpoint shortening, foundation stiffness, material scaling and imposed longitudinal mobility were varied independently. This was not an experimentally calibrated model of native mammary arterial tissue.

### 2.8. Numerical verification and experimental plausibility

We checked the straight-segment analytical limit, periodic hydraulic mass balance, unloaded wall equilibrium, conservation of the equal-volume budget and selected temporal and quadrature refinements. The nonlinear threshold and selected curved equilibria were recalculated with increased stretch-table and quadrature resolution. As an independent cross-study plausibility check, predicted axial forces were compared with preliminary visual readings of representative human coronary inflation-extension curves from Van Andel et al. [3]. This comparison does not constitute donor-matched validation.

## 3. Results

### 3.1. Curvature creates geometric compliance at the expense of local bending

For a 30-mm endpoint separation, tangent axial stiffness EA=13.56 N and baseline reduced reaction 1.5 N, a TI of 1.05 reduced effective endpoint stiffness from 0.452 to 0.256 N/mm (43.3%) in the illustrative unsupported one-mode configuration. Under a pressure increase of 40 mmHg and endpoint shortening of 0.9 mm, the magnitude of the incremental reaction decreased from 0.184 to 0.106 N. The corresponding combined axial-plus-bending strain proxy increased from 1.36% to 1.56%. Across 216 curved configurations in the structural grid, endpoint stiffness was lower than in the matched straight calculation; of 192 comparisons with nonzero straight reaction, all reduced its magnitude, while 154 increased the local peak proxy. These counts describe the parameter grid, not observations in humans.

### 3.2. Distal compression changes pressure loading independently of flow

At the 120-mmHg source peak, the uncompressed distal bed yielded epicardial luminal pressure 112.86 mmHg and distal flow 2.218 mL/s. With imposed distal compression and impedance increase, corresponding values were 119.38 mmHg and 0.042 mL/s. Luminal pulse excursion increased from 35.56 to 44.54 mmHg. Adding a local epicardial external pressure of 10 mmHg at peak reduced the corresponding transmural pressure to 109.38 mmHg and its pulse excursion to approximately 34.61 mmHg. Thus diminished runoff can elevate local luminal pressure relative to the uncompressed counterfactual, but an increase in luminal pressure does not establish an increase in transmural loading. These are outputs of the specified lumped network, not measured coronary pressures.

### 3.3. Myocardial motion changes the sign of the circumferential strain effect

In the human LAD mean-parameter local-ring model, curvature increased the sampled mean intimal cyclic hoop strain from 2.07% to 2.60% at fixed endpoints, but decreased it from 6.05% to 5.62% with imposed 3% systolic shortening. With motion, the sampled maximum was 6.32% in the curved configuration. Across the 13 individual material parameter sets, mean hoop strain decreased with motion in every set, whereas the sampled maximum increased in every set. The absence of a general reduction in local strain is an important limitation of a simple protective interpretation.

In the mammary–coronary factorial experiment at high source pressure, a mammary-dimension, uncompressed-bed, fixed-endpoint surrogate showed an increase in mean inner-layer strain from 1.83% to 3.08% when TI increased from 1 to 1.05. Adding distal compression alone increased the mean strain in both geometries and did not reverse the adverse curvature effect. Adding 3% endpoint shortening reversed the effect. After substituting coronary dimensions and stronger assumed lateral support, the mean cyclic strain decreased from 6.23% to 5.84% (6.2%), while the sampled maximum increased by 1.6%. Curvature reduced axial reaction in all 16 high-load paired factorial comparisons; its effect on mean hoop strain changed sign with motion in all 16. The same sign reversal persisted at 200 temporal samples per cycle. The result is conditional on the adopted material law, geometry and loading.

### 3.4. Constrained growth can generate tortuosity, but its threshold is model dependent

At 80 mmHg and an illustrative lateral foundation of 0.002 N/mm², the tangent-force growth model predicted critical longitudinal reference growth of 10.33%. Replacing the tangent approximation with the nonlinear passive force law shifted the threshold to 22.86%. At a tenfold stronger foundation no threshold was found within the tested range of 0–30% growth in the mean-parameter nonlinear model. Among the 13 individual parameter sets, 11 crossed the threshold within this range at weaker support and four at stronger support.

Under the higher pressure waveform with 3% endpoint shortening, 15% prescribed growth and weaker support, the nonlinear model reached maximum TI=1.004 and curved equilibrium in 10% of sampled phases, whereas the linearized growth model predicted maximum TI=1.041 and curvature throughout the cycle. At 20% growth, nonlinear maximum TI was 1.049 with curvature in 20% of sampled phases. These results establish neither a physiological growth threshold nor chronic persistence in humans. They show that both instability and its timing depend on the constitutive response and constraints.

### 3.5. Alternative remodeling modes regulate different mechanical quantities

With equal 10% reference volume addition under higher pressure and 3% systolic shortening, the refined mean-parameter comparison gave the following results.

| Reference configuration | Mean cyclic intimal hoop strain (%) | Sampled maximum strain range (%) | Mean cyclic intimal hoop stress range (kPa) | Axial reaction range (N) | Relative segment resistance index |
|---|---:|---:|---:|---:|---:|
| Unremodeled | 5.94 | 5.94 | 54.52 | 0.0498 | 1.000 |
| Longitudinal/curved | 5.42 | 6.22 | 55.03 | 0.0213 | 1.106 |
| Inward intimal growth | 6.26 | 6.26 | 28.77 | 0.0677 | 1.575 |
| Outward intimal growth | 6.16 | 6.16 | 35.87 | 0.0633 | 1.040 |
| Outward medial growth | 5.93 | 5.93 | 54.05 | 0.0516 | 1.000 |

The geometric configuration reduced mean strain and longitudinal reaction but not mean cyclic hoop stress. Intimal growth reduced hoop stress without necessarily reducing strain. No strategy dominated every alternative across all five metrics. The preferred strategy changed with the chosen objective, and when restoration of the illustrative normotensive reference replaced unconditional minimization, longitudinal growth was dominated in the three-objective mean-model comparison. These analyses are supplementary mechanical counterfactuals, not an inferred cellular optimization law.

### 3.6. Numerical verification is not constitutive validation

Halving the hydraulic integration step changed the pressure excursion by less than 10^-6 mmHg; cycle-averaged flow imbalance was less than 10^-9 mL/s. In nine selected curved nonlinear equilibrium cases, increased stretch-table and quadrature resolution changed TI by less than 4.7×10^-5 and preserved the selected mode. Temporal refinement preserved the representative mammary–coronary strain-effect signs.

The independent force comparison nevertheless revealed a substantial discrepancy. At 80 mmHg and axial stretch 1.10, the mean wall model predicted approximately 0.79 N, compared with approximately 0.34 N in a representative Van Andel LAD curve. At stretch 1.20, predicted force was approximately 527 N versus approximately 1.48 N. Different donors, reference states, geometry and testing methods limit direct comparison; the large discrepancy is nonetheless a clear warning against treating this constitutive extrapolation as physiological. Independent quantitative validation was not achieved.

## 4. Discussion

### 4.1. What mechanical problem might tortuosity solve?

The expansion-loop analogy is a statement about compatibility, not about the identity of the driving load. Thermal expansion changes the preferred length of a metal pipeline. In the arterial case, pressure–length coupling, myocardial displacement and remodeling of the reference configuration may each change the mismatch between the available centerline length and attachment separation. A compliant curved geometry introduces a degree of freedom through which that mismatch can be accommodated. This explains why a configuration that is unfavorable from a flow-only perspective could be mechanically useful.

The central result is not that higher pressure must produce a longer artery. Experimental pressure–axial coupling can change sign with operating stretch [3,5,6]. Depending on the sign, pressure-dependent preferred length can oppose or reinforce systolic shortening. Thus a pressure-only explanation is insufficient even within the reduced models. The mechanical advantage also cannot be equated with lower local deformation: bending redistributes strain, and the mean and maximum may move in opposite directions.

### 4.2. Why the coronary boundary condition matters

The native internal mammary artery and epicardial coronary artery share systemic arterial inflow, but supply different downstream beds. The myocardium imposes time-varying microvascular compression and moves the coronary attachments during contraction. The mammary artery is not a coronary conduit exposed to that same cardiac loading environment in its native state. Neither lower native mammary inlet pressure nor greater material elasticity was established by the human comparison in Van Andel [3]. The factorial counterfactual suggests that motion can be a decisive modifier of the mechanical utility of curvature, even with an otherwise identical distal hydraulic condition.

Our simulations do not identify a single anatomical determinant of the difference between the two native vessels. Their value is to isolate loading factors that may be measurable separately. The mammary surrogate is not intended to predict its in-vivo strain or atherosclerosis prevalence.

### 4.3. Formation is distinct from function

The emergence of curvature after constrained growth is consistent with the arterial unloading experiments of Jackson and colleagues [7,8], pressure-induced buckling experiments [9], and growth-remodeling models of arterial tortuosity [10]. In particular, arterial elongation need not be directed toward a prescribed curved shape: the straight configuration can become mechanically unfavorable as excess reference length accumulates. However, the existence of this mechanical route does not establish that chronic pressure induces the requisite growth in coronary arteries. A mechanically useful geometry might also arise through developmental processes, unloading, changes in cardiac dimensions or matrix degradation.

The nonlinear audit materially weakens numerical claims based on the tangent growth approximation. Future measurements of axial force in compression, constituent-specific reference states, and perivascular support are required before thresholds can be interpreted physiologically. We do not infer a rate of growth or a time to acquisition of tortuosity.

### 4.4. Clinical observations and competing explanations

Coronary tortuosity has been associated with age, hypertension, sex and cardiac dimensions, but the observational evidence does not establish a causal ordering. The age association supports studying acquired tortuosity rather than treating tortuosity as an obligatory property of coronary anatomy. The cross-sectional evidence does not establish within-vessel progression, and developmental or early-onset tortuosity is not excluded. In Jakob et al. [2], patients with aortic regurgitation had high systolic and pulse pressures but lower tortuosity and substantially larger ventricular volumes than the hypertensive group. This is inconsistent with a simple monotonic pressure-only account and compatible with a role for geometric constraints; the groups differed in other characteristics as well. Earlier autopsy work already proposed that changes in cardiac size may straighten or shorten the available coronary path [1]. The present formulation extends these observations by explicitly separating preferred length, attachment motion and pressure–axial coupling.

An association between tortuosity and lower local stenosis in some studies does not establish that curvature prevents atherosclerosis. Plaque may alter stiffness and straighten a segment; regional flow, anatomy and patient selection can confound associations. Other studies report conflicting associations with calcification or disease burden. The exploratory comparison of equal-volume remodeling modes suggests that geometric and parietal adaptations may regulate different mechanical quantities. It does not show that diffuse intimal thickening, neovascularization or atherogenesis is caused or prevented by the modeled deformation changes. Those hypotheses require separate tests.

### 4.5. Falsifiable predictions

1. At matched transmural pressure, axial reference state and endpoint displacement, a deformable curved segment should show a smaller incremental axial reaction than the same geometry with lateral deformation prevented. Matched straight-versus-curved tests should establish the domain of benefit.
2. The sign of the difference in mean cyclic hoop strain between straight and curved segments should depend on measured attachment movement and pressure–length coupling; concave and convex sectors need not share the same response. Failure of this dependence in compatible three-dimensional measurements would weaken the local-ring prediction.
3. If constrained longitudinal growth generates acquired persistent curvature, longitudinal reference-length changes should precede it, and releasing longitudinal constraints should favor elongation instead of lateral buckling.
4. If pressure is a primary biological driver, controlled chronic pressure changes at matched flow, endpoint constraints and tone should alter axial growth. The absence of this response would weaken the pressure-driven component while leaving the geometric accommodation mechanism possible.

Suitable experiments include biaxial inflation-extension of arterial specimens, controlled attachment displacement and lateral restraint, phase-resolved coronary imaging with local pressure measurements, and longitudinal growth experiments that separate pressure from flow and motion. These tests are not replaced by agreement among simulations that share assumptions.

### 4.6. Limitations

The structural geometry is planar and restricted to sinusoidal modes. Precurved reference equilibria are assumed rather than derived for all incremental comparisons. The wall model uses passive material parameters from ex-vivo uniaxial experiments, common reference dimensions, and no active tone or residual stresses. Local rings do not enforce three-dimensional compatibility, and the finite site sampling does not establish true local maxima. Hydraulic and wall calculations are one-way coupled with illustrative resistances, compliances and loading; no patient-specific flow, external pressure or myocardial motion is calibrated. The growth law and support coefficients are hypothetical. The independent cross-study force comparison did not support quantitative validation over the full stretch range. The numerical results therefore demonstrate conditional mechanical principles and generate hypotheses, not clinical or biological efficacy. The study is a targeted theoretical investigation, not a systematic review.

## 5. Conclusions

Coronary tortuosity may provide geometric compliance that accommodates a cyclic mismatch between the preferred loaded length of an arterial segment and the movement of its anatomical constraints. A reduced model demonstrates how curvature can decrease longitudinal reaction while redistributing wall strain, and how constrained reference-length growth can favor curved equilibria. Pressure, myocardial motion and material properties jointly determine the response. The biological link from chronic pressure loading to acquired tortuosity remains to be demonstrated, as does any protective effect against atherosclerosis.

## References — working source-linked list

References below identify primary studies by author or topic and persistent PubMed/PMC links. Full journal formatting, bibliographic cross-check, and final figure digitization are pending. Additional sources are maintained in EVIDENCE-001 through EVIDENCE-008.

1. Hutchins GM, Bulkley BH, Miner MM, Boitnott JK (1977). Coronary geometry and heart dimensions. Am Heart J 94:196–202. https://pubmed.ncbi.nlm.nih.gov/141878/
2. Jakob M et al. (1996). Coronary tortuosity in hypertension and aortic regurgitation. Cathet Cardiovasc Diagn 38:25–31. https://pubmed.ncbi.nlm.nih.gov/8722854/
3. van Andel CJ, Pistecky PV, Borst C (2003). Mechanical properties of porcine and human arteries: implications for coronary anastomotic connectors. Ann Thorac Surg 76:58–65. doi:10.1016/S0003-4975(03)00263-7. https://pubmed.ncbi.nlm.nih.gov/12842513/
4. Holzapfel GA et al. (2005). Human coronary arterial layer-specific mechanical properties. https://pubmed.ncbi.nlm.nih.gov/16006541/
5. Carboni M et al. (2007). Passive mechanical properties of porcine left circumflex artery and its mathematical description. https://pubmed.ncbi.nlm.nih.gov/16497534/
6. van den Broek CN et al. (2011). A generic constitutive model for the passive porcine coronary artery. https://pubmed.ncbi.nlm.nih.gov/20556629/
7. Jackson ZS, Gotlieb AI, Langille BL (2002). Axial arterial remodeling after increased axial strain. Circ Res 90:918–925. https://pubmed.ncbi.nlm.nih.gov/11988494/
8. Jackson ZS et al. (2005). Arterial remodeling and tortuosity following axial unloading. https://pubmed.ncbi.nlm.nih.gov/15746437/
9. Liu Q, Han HC (2012). Mechanical buckling of artery under pulsatile pressure. J Biomech 45:1192–1198. https://pubmed.ncbi.nlm.nih.gov/22356844/
10. Weiss et al. (2020). Constrained growth and arterial tortuosity. https://pmc.ncbi.nlm.nih.gov/articles/PMC7821897/

## Figure plan and supplementary material

Figure 1: the expansion-loop analogy and preferred-length mismatch; Figure 2: geometric stiffness and bending trade-off; Figure 3: distal compression, flow and luminal versus transmural pressure; Figure 4: linear versus nonlinear growth instability; Figure 5: motion-dependent hoop strain response and sampled peak. Supplement: parameter and source inventory, full factorial outputs, remodeling comparison, objective-weight analysis, negative calibration comparison and reproducibility instructions.

## Declarations

Author identity, affiliation, ORCID, funding, competing interests, ethics applicability, contributions and disclosure of AI assistance: author confirmation required. No original clinical or specimen data were obtained. Code and numerical outputs: https://github.com/LipidLore/PAPERS (manuscript directory). This draft is not represented as a submission-ready validated computational paper.
