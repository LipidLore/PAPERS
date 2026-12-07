# Response to Reviewer #1 — Round 1

**Date:** 7 December 2026  
**Manuscript:** Coronary Artery Tortuosity as a Mechanobiological Adaptation to Chronic Pressure Loading: A First-Principles Computational Investigation  
**Reviewed version:** v0.4 (MANUSCRIPT_V04.md, blob 3c346e01e695a236cdf707c5c9169f8603a17d38)  
**Review:** [REVIEWER-01.md](REVIEWER-01.md)  
**Status:** Author's response to the simulated scientific review. This document contains the scientific rebuttal and proposed revision commitments; manuscript edits, new simulations and experimental validation are not represented as completed.

## General response

I thank the reviewer for a careful and scientifically constructive assessment. I agree that the distinction between the mechanical function of an existing geometry and the biological mechanism responsible for its formation is fundamental. However, I would distinguish a failure to establish the original causal hypothesis from a failure of the investigation itself. The computational work was deliberately structured to test successive components of the hypothesis, and some of its most informative findings are precisely those that contradict the initial pressure-driven explanation.

The initial question arose from the observation that expansion loops in pipelines accommodate changes in preferred length under constraint. The analogy suggested that coronary tortuosity might have a mechanical function not apparent from hydraulic considerations alone. Pressure was initially considered a candidate for generating the length incompatibility. The models subsequently showed that this candidate cannot be assumed to have the expected sign and that myocardial motion is a particularly important boundary condition. The original hypothesis was therefore modified by the results rather than protected from them.

I accept the recommendation to present this as a theoretical investigation with exploratory computational experiments, not as a quantitatively validated model of human coronary remodeling. I propose the title:

**Coronary Artery Tortuosity as Geometric Accommodation of Cyclic Mechanical Constraints: A First-Principles Investigation**

The pressure-driven hypothesis will remain visible as the scientific starting point and as a falsifiable chronic-remodeling hypothesis, not as an established conclusion. Sections 4.1, 4.3 and 5 of v0.4 already articulate much of this distinction, but the title and hierarchy of results should make it unmistakable.

---

## Major comment 1 — Originality and prior work

**Response: Agree with the need for a sharper distinction; disagree with treating the entire contribution as already established.**

Hutchins and colleagues, Jackson and colleagues, Han and Liu, Oehler and colleagues, and Weiss and colleagues establish precedents for constrained growth, axial unloading, pressure-induced instability and the relationship between cardiac geometry and coronary tortuosity. I do not claim priority for any of these concepts.

The relevant distinction is between three related but nonidentical questions:

| Prior work or present investigation | Principal question |
|---|---|
| Oehler et al. (2017) | Is coronary tortuosity associated with longitudinal myocardial shortening, and could deformation-related wall shear stress promote expansive remodeling? |
| Han and Liu | Under which loading and geometric conditions does an artery become mechanically unstable? |
| Weiss et al. (2020) | How can altered wall properties and mechanically regulated growth, together with constraints, generate persistent tortuosity? |
| Present investigation | How does an existing curved epicardial conduit redistribute incremental axial reaction and circumferential deformation when pressure-dependent preferred length, anchor motion and distal hydraulic conditions act together? |

The difference is not that earlier work ignored mechanics, pressure or cardiac motion. Rather, the present work brings a particular set of these elements into an explicit coronary counterfactual and examines competing consequences of curvature. In particular, the reversal in the sign of the sampled mean hoop-strain effect when anchor motion is introduced, together with the rise in sampled local maximum, constitutes a concrete, testable output of this formulation. I do not claim that this prediction is unprecedented without a fuller literature search.

Oehler's proposed mechanism includes flow-related wall shear stress and expansive remodeling; this should not be conflated with the solid-wall circumferential strain and endpoint reactions calculated here. The exact wording "shear absorber" will not be attributed to Oehler without textual verification. Weiss et al. already provide strong precedent for pressure interacting with altered wall properties and growth; their findings are not simply evidence of instantaneous buckling.

The 2024 paper mentioned by the reviewer has been identified as [Mechanobiological tortuosity of blood vessels with stress-modulated growth and remodeling](https://www.sciencedirect.com/science/article/pii/S0022509624000711). It must be discussed alongside [Weiss et al.](https://doi.org/10.1126/sciadv.abd3574) and [Oehler et al.](https://pubmed.ncbi.nlm.nih.gov/28781117/). The 2024 paper is identified here, but its complete technical comparison with the present model remains to be performed.

**Revision commitment:** Reorganize the Introduction and Discussion around the precise question addressed by each predecessor; delimit the original contribution to the integrated coronary-specific counterfactual and its conditional predictions. Retain the engineering analogy as the motivation, not the novelty claim.

## Major comment 2 — Negative pressure–axial coupling

**Response: Agree; this is a central negative result, but its scope must be defined carefully.**

The reported mean derivative at 80 mmHg and axial stretch 1.044 is beta_P = −0.000418 mmHg^-1, with negative values in 12 of 13 parameter sets. At a fixed external reduced axial force, and within a local linearization, a 40-mmHg rise predicts a preferred-length log increment of −0.01672.

Using the manuscript's incremental sign convention, define

$$
\delta e=\delta\ln D-\delta\ln L^*\simeq -s-\beta_P\Delta P_{tm},
$$

where s is positive fractional anchor shortening in the small-strain approximation. Negative values denote relative excess preferred length (a shortening demand relative to the pressure-shifted preferred configuration). This is distinct from the manuscript's geometric mismatch m = (L*−D)/D, for which the first-order sign is opposite near m = 0. I will clarify this notation.

For s = 0.03 and Delta P_tm = 40 mmHg, delta e ≈ −0.01328, rather than −0.03 for shortening alone. I agree that pressure therefore attenuates the incremental shortening mismatch in this example. The exact anchor log change is ln(0.97) = −0.030459; the corresponding estimate is −0.013739 when retaining the local pressure derivative. Neither calculation establishes the absolute force or absolute mismatch because the baseline state may already be tensile or compressed.

The sign result rejects the simple claim that a rise in pressure must acutely elongate every coronary artery under fixed reduced force. It does not reject all pressure-mediated mechanisms of tortuosity: pressure contributes to equilibrium and geometric stiffness, its effect depends on operating state and constraints, and chronic remodeling may change material properties, reference length or axial prestretch. These are separate possibilities, not findings of the current model.

It would also be incorrect to infer dynamic buckling directly from the sign of delta e. Instability depends on the total reduced axial force, bending resistance, support and admissible modes, as well as pressure and boundary conditions.

**Revision commitment:** Move the negative derivative and the explicit combined-load example into the Abstract, Results and primary interpretation. Distinguish reference growth, pressure-dependent preferred length, actual loaded length and anchor distance. Remove any suggestion that acute pressure elongation is universal.

## Major comment 3 — Mechanical function versus biological adaptation

**Response: Agree with the causal distinction and the Schur-complement observation.**

For a stable tangent with K_aa > 0, allowing amplitude relaxation gives

$$
K_{eff}=K_{DD}-K_{Da}^2/K_{aa}\le K_{DD}.
$$

This is a variational consequence for the same equilibrium, not empirical proof of a biological advantage. The useful contribution of Model 001 is to make the mechanism explicit, to compare distinct straight and curved reference geometries under specified assumptions, and to reveal a trade-off between endpoint load and local deformation. The illustrative 43.3% decrease is not a universal biological effect size.

Comparing different reference geometries requires specifying baseline equilibrium, residual curvature or balancing loads, prestress and tissue allocation. Model 001 assumes equilibrium rather than deriving the curved reference state. Model 005 already supplies an equal-reference-volume counterfactual, but does not remove all reference-configuration or material-distribution ambiguities.

I accept that the Model 004 positive pressure-dependent reference-length deposition term is an assumption. Its consequences demonstrate conditional sufficiency within that formulation, not independent identification of a biological pressure-growth response. The absence of new growth under the chosen alternative one-sided stimulus is likewise a property of that assumed law, not evidence that real tissue cannot grow under axial loading.

I propose separating the evidentiary chain into:

1. Established mechanical identity: geometric relaxation reduces the locked-coordinate tangent stiffness.
2. Model-dependent prediction: a given curved reference geometry changes reaction forces and local wall deformation.
3. Conditional instability: specified excess reference length under specified constraint can generate a curved equilibrium.
4. Unidentified biological driver: the stimulus, kinetics and direction of reference-length remodeling.
5. Unidentified biological consequence: whether the altered loading improves or worsens tissue function.

The paper can establish or illustrate the first three without asserting the fourth or fifth.

**Revision commitment:** Make these levels explicit in the main manuscript. Keep the pressure-growth experiment as an assumption-labeled counterfactual and identify baseline equilibrium and tissue allocation as comparison requirements.

## Major comment 4 — Constitutive calibration

**Response: Agree. The calibration gate is not passed, and cannot be passed by rhetorical qualification alone.**

The approximately 2.3-fold and 356-fold discrepancies at numerical stretches 1.10 and 1.20, respectively, require investigation. They do not constitute a matched validation because the source specimens, reference geometries and experimental protocols differ. Nonetheless, their magnitude excludes quantitative confidence in the extrapolated force law.

I also confirm from the primary [Holzapfel et al. publication](https://doi.org/10.1152/ajpheart.00934.2004) that the 13 LAD specimens were obtained from donors aged 71.5 ± 7.3 years (range 54–80). The data describe nonstenotic older coronary specimens with nonatherosclerotic intimal thickening, not a young healthy population. The 13 sets are not an age series and do not establish population-level robustness.

The following audit is required before claiming a calibrated model:

- Recheck source parameter values, units, constitutive formula, fiber conventions and numerical derivatives against the original formulation; inspect the large-stretch exponential evaluation and radius root solver for clipping, overflow or branch-selection artifacts.
- Reconcile unloaded, stress-free and in-situ reference states, geometry, axial stretch and reduced versus total axial force. Confirm that pressure end load is subtracted exactly once.
- Digitize the original Van Andel pressure–diameter and force curves with extraction uncertainty, and seek independent inflation–extension data.
- Fit pressure–diameter and axial-force observations jointly, with sensitivity to reference state, residual stress, material anisotropy and sample variability. Evaluate on held-out data or conditions; avoid fitting only beta_P.
- Identify the actual operating domain visited by each model in P_tm, local axial stretch and other relevant stretches. Report where this domain is experimentally supported, interpolated, or extrapolated. A numerical tabulation domain is not a validated material domain.
- Propagate constitutive uncertainty through the local-ring and instability calculations. Treat extrapolation into compression as unvalidated.

The shift from 10.33% to 22.86% growth in the weak-support threshold is a demonstration of constitutive sensitivity, not a refined physiological estimate. The absence of a threshold for stronger support within the searched range is not evidence that buckling is impossible.

I defend retaining the exploratory results because the analytical geometric compliance mechanism does not depend on the success of the human force calibration. I do not defend the reported layer-strain magnitudes or growth thresholds as physiological predictions.

**Revision commitment:** Retain the failed calibration prominently in the Results, restrict all quantitative claims to the specified surrogate, and add an operating-domain and provenance audit. Independent calibration remains an open scientific gate, not a completed revision. No replacement calibrated parameter set is supplied in this response.

## Major comment 5 — Dependence on imposed cardiac kinematics

**Response: Agree, with an additional analytical clarification.**

Model 003 predicts a conditional reversal in sampled mean intimal hoop-strain range, from +25.7% at fixed anchors to −7.1% under the imposed 3% shortening. This is worth testing precisely because it is not guaranteed by the Schur complement. However, independent axisymmetric rings cannot establish compatibility or equilibrium of a three-dimensional curved wall.

In a simple planar fiber representation with signed radial coordinate y, a reference curvature kappa_0 and current curvature kappa, a geometric approximation to the local fiber stretch is

$$
\lambda_f \simeq \lambda_c\frac{1-y\kappa}{1-y_0\kappa_0},
$$

where lambda_c is the centerline stretch and the signed coordinate convention must be consistent. This expression assumes sections remain normal to the centerline and must be modified for warping, radial deformation and nonplanar geometry. It illustrates why an increment in curvature alone is insufficient to identify finite local strain. It is not a compatible curved-wall solution.

A useful first-stage analytical map is available without pretending to have rerun Model 003. For synchronous peak changes, the small-strain zero-mismatch-increment condition is s = −beta_P Delta P_tm. For the mean beta_P, it gives the following values:

| Transmural pressure increment (mmHg) | Shortening at zero incremental mismatch (%) | delta e at 3% shortening (%) |
|---:|---:|---:|
| 0 | 0.000 | −3.000 |
| 20 | 0.836 | −2.164 |
| 40 | 1.672 | −1.328 |
| 60 | 2.508 | −0.492 |
| 80 | 3.344 | +0.344 |

The last rows are mathematical extrapolations of the derivative, not verified arterial responses. At beta_P > 0, pressure and shortening reinforce the negative increment for simultaneous positive amplitudes.

For sinusoidal zero-mean perturbations, let delta ln D = −A cos(omega t) and delta P_tm = B cos(omega t + phi), where A ≥ 0 and B ≥ 0 are amplitudes, not peak-to-peak excursions. At constant beta_P the mismatch-increment amplitude is

$$
E=\sqrt{A^2+(\beta_P B)^2+2 A\beta_P B\cos\phi}.
$$

This makes cancellation or reinforcement by relative phase explicit. It is an analytic mismatch map, not a hoop-strain map, stability criterion or substitute for nonlinear time-resolved wall mechanics.

For the requested numerical study, vary anchor shortening continuously, pressure mean and pulse amplitude separately, beta_P over both signs in a mechanically consistent manner, phase over a full cycle, and reference geometry/support. Report the signed curved-minus-straight differences in mean and peak hoop range and axial reaction; record failed equilibria and out-of-domain states rather than interpolating across them. Where beta_P is derived from a constitutive model, independently varying it while fixing every other tangent quantity should be clearly labeled an abstract sensitivity analysis. The primary numerical map must be followed by a compatible curved-wall benchmark with spatial convergence.

**Revision commitment:** Add the analytic map and phase relationship; develop the numerical parameter map as a separate task, label local-ring results as surrogate predictions, and avoid identifying the 3% comparison as a validated in-vivo threshold. The numerical map and 3D benchmark are not completed here.

## Major comment 6 — The mammary comparison

**Response: Agree. The negative counterfactual is informative and should not be minimized.**

The transition from +68.5% to +69.4% on introducing distal compression, followed by −7.0% on introducing anchor motion, supports the interpretation that anchor motion is the discriminating variable for this particular endpoint in the sampled factorial grid. Section 3.5 already reports that all eight fixed-anchor comparisons have one sign and all eight moving-anchor comparisons have the other under the tested high-load conditions.

I would not generalize this to the assertion that coronary motion alone determines tortuosity in vivo. Distal compression and systemic pressure may still affect baseline stress, the axial-force law and chronic remodeling. Also, the internal mammary artery is exposed to systemic arterial pressure; its identity is not evidence of lower transmural pressure. Its native loading, tissue structure and attachments require independent characterization.

The identical LAD-derived law was used deliberately to isolate boundary conditions; this is a strength of a controlled counterfactual and a limitation of a physiological comparison. Assigning different uncalibrated laws would introduce further confounding rather than improve causal identification.

A falsifiable comparative program would measure native coronary and IMA pressure, external pressure, axial prestretch, anchor motion and support, and compare native and experimentally altered boundary conditions. Coronary bypass conduits could provide additional observational contrasts, with surgical routing and graft remodeling treated as confounders rather than natural randomized experiments.

**Revision commitment:** Rename the section "Boundary-condition counterfactual: fixed versus moving anchors"; present the negative compression-only result explicitly and refrain from claims that native IMA mechanics validate the hypothesis.

## Major comment 7 — Age dependence and delayed onset

**Response: Agree that a time-dependent mechanism is needed; no age-specific mechanism is established.**

The reviewer correctly identifies a difficulty with any theory based solely on a load present from youth. However, a cyclic forcing mechanism can be present for decades without producing tortuosity if the reference configuration, prestretch and support keep the artery on a stable straight or normally curved branch. Age-related changes could move the system across a mechanical or mechanobiological stability boundary.

The simplest qualitative formulation is

$$
L_0(t)=L_0(0)\exp\left[\int_0^t g_z(\tau)d\tau\right],
$$

where g_z is a net longitudinal reference-growth rate, not identified by the current work. A static illustrative stability margin for a given mode is

$$
S_n(t)=F(P_{tm},D/L_0,t)+B(t)q_n(t)^2+k(t)/q_n(t)^2.
$$

A transition could occur through changing reference length, axial prestretch, material properties, available path or support. This representation does not prescribe that aging monotonically decreases S_n; pressure changes, stiffening and support changes may act in different directions. No timescale can be inferred without longitudinal remodeling data.

| Candidate mechanism | Distinguishing observation |
|---|---|
| Cumulative longitudinal reference growth | Persistent increase in unloaded centerline length precedes excess curvature; free-ended controls preferentially elongate. |
| Loss of axial prestretch | Reduced axial recoil or retraction force precedes increasing curvature; acute re-tensioning changes the geometry. |
| Elastin/collagen remodeling | Changes in constituent structure and biaxial tangent response precede geometry changes even at comparable pressure exposure. |
| Changed support or anchor geometry | Regional changes in myocardial attachment trajectories or external restraint predict where curvature appears without requiring the same degree of tissue growth. |
| Chronic pressure-dependent remodeling | At matched motion and support, persistent reference-length change increases with independently controlled pressure exposure. |

These mechanisms can coexist. An age association alone cannot discriminate them, and apparent age effects may reflect cohort composition, sex, hypertension duration and ascertainment. Young coronary arteries must not be described as universally straight, nor older arteries as universally tortuous.

**Revision commitment:** Add a time-dependent conceptual framework and explicit competing predictions to Discussion 4.3–4.6. Verify clinical age associations in appropriately adjusted studies. Do not assign arbitrary growth constants to decades of human exposure.

## Major comment 8 — Adaptive, passive or maladaptive geometry

**Response: Agree. Mechanical accommodation is not equivalent to biological benefit.**

The reduction in sampled mean strain and increase in sampled peak strain in all 13 sets is a central trade-off. The fact that both effects arise in the same model prevents the inference that tortuosity is uniformly protective. Further, the sets share geometry and model assumptions and do not constitute independent experimental confirmations.

I distinguish:

- **Compensatory remodeling:** an identified biologically relevant stimulus is reduced by the geometry, and the change contributes to subsequent restoration of function or homeostasis.
- **Passive geometric consequence:** excess length or loss of restraint produces curvature without requiring a feedback mechanism that selects a beneficial geometry.
- **Maladaptive remodeling:** local concentration of loading, altered flow or matrix damage dominates any reduction in global reaction.

These explanations are not necessarily mutually exclusive at different scales or stages. Mechanical compliance is a property of a configuration; adaptation in the biological sense requires evidence about how that configuration emerges and its consequences. The model's arbitrary objective weights cannot establish such a selection mechanism.

Fibromuscular dysplasia and spontaneous coronary artery dissection are potentially useful comparison phenotypes because wall structure and vascular tortuosity may differ from typical age-associated epicardial tortuosity. Their association with tortuosity, where documented, is not evidence of a shared causal pathway. Differences in vascular beds, sex distribution, ascertainment and tissue vulnerability must be accounted for. A focused literature review is required before making specific epidemiological claims.

**Revision commitment:** Use geometric accommodation for the mechanical claim, reserve compensatory adaptation for the hypothesis, report mean and sampled maximum side by side, and separate the atherosclerosis extension from the core investigation. No clinical protection, risk prediction or treatment implications will be claimed.

## Major comment 9 — Limits of the pipeline analogy

**Response: Agree; the analogy survives the constitutive objection because its essential content is geometric.**

For a homogeneous pipeline under the appropriate thermal and mechanical conditions, a thermal expansion coefficient supplies a free-length change. The artery has no equivalent universal coefficient: beta_P is a local derivative at specified reduced force, tone, geometry and material state, and may change sign. Moreover, arterial attachments move and its reference configuration can evolve.

The analogy is therefore between incompatible length changes and a geometric degree of freedom, not between temperature and pressure as interchangeable physical stimuli. Neither a designed objective function nor an evolutionary purpose is implied by finding mechanically compliant curvature. Pressure may even counteract the motion-induced mismatch in the illustrative acute operating state.

**Revision commitment:** Preserve "A Tale of Two Engineers" as the origin of the question and explicitly state the analogy's limits immediately thereafter. Present the initial pressure hypothesis as one candidate tested by the models.

---

## Minor comments

### 1. Definition of tortuosity

Agree. L/D is an appropriate internal metric for the planar model, not an adequate stand-alone anatomical definition. A clinical protocol should prespecify segment landmarks, cardiac phase and a feasible epicardial reference trajectory, report excess path length relative to that trajectory, and supplement it with curvature, inflection and scale-dependent measures. A surface geodesic alone may still be inappropriate where branch routing or anatomical obstacles constrain the path.

**Action:** Clarify model TI versus anatomical tortuosity in Methods 2.2.

### 2. Boundary conditions

Agree. The sinusoidal basis admits a simplified family of shapes and does not resolve realistic attachment rotations or distributed support.

**Action:** Compare pinned, clamped and elastically restrained boundaries; test asymmetric/distributed displacement and support. Report dependence on the admissible mode family. These calculations are pending.

### 3. Bending rigidity

Agree. B = EA(r_o²+r_i²)/4 is a homogeneous equivalent-section approximation, not the independently determined bending tangent of a prestressed anisotropic layered tube.

**Action:** State its derivation and assumptions, vary it independently as a surrogate uncertainty, and require a compatible sectional or 3D tangent for quantitative predictions.

### 4. Pressure and growth

Agree. Mean pressure, pulse amplitude, peak pressure, cycle count and exposure duration are not interchangeable mechanobiological inputs. Peak pressure is also not independent of mean and amplitude for a fixed waveform family.

**Action:** Use independently defined waveform contrasts and separate chronic exposure duration from acute mechanics. A biological growth law must be fitted to time-resolved observations, not inferred from arbitrary cycle counts.

### 5. Hydraulic model

Agree. The pressure-clamped limit already reported in Methods 2.4 explains why finite upstream impedance is essential for the particular pressure–runoff effect. It does not establish its magnitude in vivo.

**Action:** Perform a systematic upstream-impedance sensitivity, distinguish external from lumen pressure, and validate waveforms against suitable measured coronary pressure/flow recordings. This work remains pending.

### 6. Hydraulic resistance

Agree. The L/r^4 expression is a straight, fully developed laminar-flow scaling proxy. It omits curvature, pulsatility, entrance effects, branching and flow–wall feedback. For a varying radius, a more informative straight-segment approximation integrates ds/r(s)^4, but still does not resolve curved-flow losses.

**Action:** Retain only as an explicitly labeled proxy; do not describe the reported percentage as total physiological resistance or pressure loss.

### 7. Cellular metrics

Agree. Stress, strain, strain-energy density, fluid wall shear stress and matrix/cell-specific signals cannot be substituted for one another. The sampled arithmetic mean is not necessarily a meaningful tissue-volume average, and the sampled maximum is not the true maximum.

**Action:** Define every quantity and its sampling/weighting in Methods; report local heterogeneity and consider constituent-specific measures only where supported by an appropriate model.

### 8. Bibliography

Agree. The targeted corpus was not a registered systematic review. The Weiss, Oehler and Holzapfel references and the identity of the 2024 stress-modulated remodeling paper have been checked for this response, but this is not a comprehensive search or a primary-PDF audit.

**Action:** Search and document literature through 2026, including mechanobiological stability, age-related axial remodeling and automated coronary centerline measurement; reconcile every PMID/DOI and verify quantitative claims against original figures and tables before submission.

### 9. Reproducibility

Agree. The repository provides model scripts and outputs, but their presence alone does not ensure one-command reproduction.

**Action:** Add a single deterministic runner, runtime/version manifest, model inputs with source provenance and units, tests, and figure/table generation. Record the immutable reviewed and revised commit identifiers, distinguish analytical checks from external validation, and compare regenerated outputs against archived results. No independent rerun or unified runner has been completed in this response.

### 10. Organization

Agree. Models 005 and 006 address secondary exploratory questions and are not necessary for the primary argument.

**Action:** Move detailed methods, rankings and tables to supplementary material, retaining a concise description of the competing endpoints and the absence of an identified biological objective in the main Discussion.

---

## Proposed discriminating experiment

I accept the factorial pressure-by-motion experiment and would refine it to distinguish elastic instability, persistent structural remodeling and beneficial adaptation. The proposed experiment is not a prerequisite for presenting the limited theoretical claim, but is necessary to establish the stronger etiological claim.

### Design

Use viable arterial segments in a controlled culture/mechanical preparation with randomized assignment, independent biological donors, and paired allocation where feasible. A coronary preparation is preferred for the primary question; other vessels provide complementary mechanical tests, not automatic coronary substitutes.

| Arm | Transmural pressure exposure | Anchor displacement |
|---|---|---|
| A | Reference | Fixed |
| B | Elevated | Fixed |
| C | Reference | Cyclic |
| D | Elevated | Cyclic |

Control or independently measure flow/shear exposure, tone, oxygenation, tissue viability, axial prestretch, temperature, external pressure, support and baseline geometry. Specify pressure waveform, anchor amplitude and phase. Changes in lumen radius can change shear even at fixed flow; measure or account for that consequence rather than treating nominal flow as equivalent shear. Include additional freely translating or weakly constrained controls to distinguish reference growth from constrained curvature. Where practicable, include a standardized acute load/unload protocol at baseline and follow-up.

### Outcomes and interpretation

The primary formation outcome should be longitudinal change in reference centerline length measured under a standardized unloaded or otherwise explicitly defined reference condition, accompanied by residual curvature and axial recoil. Unloaded is not necessarily stress-free. Secondary outcomes include pressure-dependent loaded centerline, axial force, biaxial tangent mechanics, local strain fields, matrix architecture and tissue viability.

Measure geometric changes during loading and after removal of the experimental loads. Reversible curvature alone supports an elastic mechanism, whereas persistent changes accompanied by altered reference length or material structure support remodeling. Neither establishes benefit without subsequent tissue/function outcomes.

Estimate pressure and motion main effects and their interaction on prespecified longitudinal outcomes. For a change Y, the interaction contrast is (Y_D−Y_C)−(Y_B−Y_A). Report uncertainty and donor-level clustering. A D-only pattern is not in itself proof of a statistical interaction; a null result without adequate precision does not establish absence of effect.

- A pressure main effect on persistent reference growth at matched motion supports a pressure-mediated growth pathway.
- A motion main effect supports a kinematic remodeling pathway.
- A pressure–motion interaction supports a conditional combined mechanism.
- Reference growth in free controls without curvature, together with excess curvature in constrained controls, supports conversion of growth into geometry by constraint.
- Geometry-dependent relief of axial reaction with worsened local damage would argue against a uniformly beneficial interpretation.

The study should be powered at the biological-donor level after pilot estimates of variability, and should prespecify exclusions for loss of viability or failed mechanical control. No animal/human experiment, pilot variance, sample size or outcome is claimed to exist.

## Overall disposition and revision ledger

| Item | Disposition | Status at this response |
|---|---|---|
| Title and causal scope | Accepted | Proposed wording supplied; manuscript edit pending |
| Prior work and novelty | Accepted with qualification | Key sources checked; full comparison pending |
| Acute negative coupling | Accepted | Explicit analytical example and notation clarification supplied |
| Geometry versus adaptation | Accepted | Logical separation supplied |
| Constitutive validity | Accepted | Failed gate acknowledged; independent calibration pending |
| Continuous sensitivity analysis | Accepted | Analytical mismatch/phase map supplied; numerical hoop-strain map pending |
| Mammary counterfactual | Accepted | Revised interpretation supplied |
| Age and competing mechanisms | Accepted | Time-dependent hypotheses and discriminating predictions supplied |
| Adaptive versus maladaptive outcomes | Accepted | Operational distinctions supplied |
| Pipeline analogy | Retained with qualification | Revised interpretation supplied |
| Minor comments 1–10 | Accepted | Individual actions specified; implementation pending |
| Factorial experiment | Accepted and refined | Proposed design supplied; no experiment performed |

## Closing statement

The original hypothesis was that chronic pressure loading might drive a geometry analogous to a pipeline expansion loop. The investigation has not established that hypothesis. It has instead exposed a more general and experimentally tractable problem: a pressurized vessel attached to a moving organ must accommodate a changing relationship between its preferred length and its anatomical constraints.

I believe the mechanical analysis, the negative pressure-coupling result, the motion-dependent surrogate prediction and the mean-versus-local-peak trade-off together justify a theoretical investigation with explicitly bounded conclusions. They do not establish a new universal mechanism of arterial tortuosity, a validated numerical predictor of human coronary deformation, or a protective biological adaptation.

I therefore accept major revision. I will preserve the negative results rather than alter the assumptions to recover the initial hypothesis. The revised manuscript should stand or fall on its specific mechanical predictions and their eventual independent tests.

**Author-side scope note:** This is the response letter for Round 1, not a claim that the proposed revised manuscript, parameter sweep, calibration, full bibliography audit, reproducibility runner or prospective experiment has already been completed. The original v0.4 manuscript, reviewer report and model files remain unchanged by this response.
