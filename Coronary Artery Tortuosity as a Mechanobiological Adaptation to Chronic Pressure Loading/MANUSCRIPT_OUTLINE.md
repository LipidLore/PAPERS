# Coronary Artery Tortuosity as a Mechanobiological Adaptation to Chronic Pressure Loading: A First-Principles Computational Investigation

**Working outline v0.2 — 6 December 2026**

Article type: theoretical and computational biomechanics; classification as original computational research is conditional on completion and validation of the proposed analyses.

Status: study design, not completed research. No numerical results or causal conclusions are asserted. Author details and target journal to be confirmed.

## Central research question

What physical problem does coronary artery tortuosity solve?

The working hypothesis is that tortuosity provides geometric compliance to accommodate a mismatch between the preferred loaded length of a living, pressurized arterial conduit and the distance between its anatomical constraints. Pressure-induced axial deformation, cyclic myocardial motion, and chronic axial growth may contribute to this mismatch. The hypothesized reduction in mechanical loading must be quantified rather than presumed.

## Abstract — provisional

Coronary artery tortuosity is commonly characterized in terms of its anatomical associations and hemodynamic consequences. An engineering interpretation instead asks whether a nonstraight arterial configuration compensates for incompatible mechanical constraints. We propose that coronary tortuosity may arise when pressure-dependent axial deformation and growth of the arterial wall cannot be accommodated by displacement of anatomical anchor points. The resulting geometry may provide a reserve of length analogous to expansion loops in constrained industrial pipelines, despite substantial differences in constitutive behavior and loading. We outline a multiscale computational framework combining coronary network hydraulics, nonlinear anisotropic wall mechanics, structural stability, and constrained growth and remodeling. The framework will quantify pressure–axial coupling, identify the conditions under which curvature emerges, and compare the mechanical and hydraulic performance of straight and curved configurations under matched loading. Published biomechanical, experimental, anatomical, and clinical observations will provide independent calibration and validation targets. The proposed link between geometric adaptation and intimal remodeling will be evaluated as an exploratory, separately falsifiable hypothesis.

**Results and conclusion:** to be written after analysis; no findings are implied by this provisional abstract.

**Keywords:** coronary artery tortuosity; geometric compliance; transmural pressure; axial prestretch; arterial buckling; growth and remodeling; fluid–structure interaction; atherosclerosis.

## 1. Introduction

### 1.1. A Tale of Two Engineers: The Thermal Expansion Loop

Imagine two engineers tasked with transporting oil across a desert. The first designs a straight pipeline: the shortest route, requiring less steel and minimizing unnecessary hydraulic losses. The second introduces a series of omega-shaped bends at regular intervals. Judged solely by material consumption, construction time, and hydraulic efficiency, the second design appears inferior.

Yet the desert imposes a constraint absent from this comparison. As daytime temperatures rise and nighttime temperatures fall, the steel undergoes repeated thermal expansion and contraction. If its axial displacement is restrained, these changes generate mechanical loads. The bends, known in piping engineering as **thermal expansion loops**, provide geometric flexibility: they accommodate part of the thermally induced displacement through bending rather than requiring the same degree of axial material deformation or restraint reaction.

An observer unaware of the temperature cycle might correctly identify the longer route and its hydraulic disadvantages while entirely missing the mechanical reason for its geometry.

Now consider the epicardial coronary arteries. These conduits are subjected to pulsatile transmural pressure, cyclic cardiac motion, anatomical constraints, and chronic changes in their material properties and reference configuration. Could their tortuosity represent a comparable geometric response to an otherwise incompatible change in preferred axial length?

The analogy suggests a reversal of the conventional research question. Rather than asking only what adverse hemodynamic consequences coronary tortuosity produces, we ask: **what mechanical problem might coronary tortuosity solve?**

The hypothesis is not that arterial tissue behaves like steel, nor that geometrical resemblance establishes a common mechanism. It is that thermal expansion and pressure-dependent axial deformation may generate a mathematically analogous incompatibility between the preferred length of a conduit and its imposed spatial constraints. Whether coronary pressure–axial coupling is sufficiently large, and whether tortuosity actually reduces the resulting cyclic mechanical burden, are the questions this study is designed to test.

> Drafting/source note (remove or adapt for submission): the illustrative story was inspired by the video [Why He Bent A Pipeline Into 1,000 Loops](https://www.youtube.com/watch?v=njqfdJh7R5A), supplied by the author. It is presented as a thought experiment, not as a verified historical event. The final manuscript should cite a technical piping-engineering reference for expansion-loop mechanics rather than rely on the video as scientific evidence.

### 1.2. The geometric paradox

- Why would a conduit transporting fluid adopt a longer, curved route rather than the shortest hydraulically efficient path?
- Distinguish geometric formation, mechanical utility, and clinical consequences. They are separate questions.
- Introduce the pipeline expansion-loop analogy: a constrained conduit may trade hydraulic efficiency for geometric accommodation of a changing preferred length.
- Clarify that morphological similarity generates a hypothesis, not proof of a shared mechanism.

### 1.3. The coronary artery as an engineering system

- A branching, pulsatile, pressurized network with spatially variable external pressure.
- A nonlinear, anisotropic, viscoelastic, actively contracting wall.
- Axial prestretch, residual stress, finite bending stiffness, and distributed myocardial support.
- Moving attachment points and a reference configuration that evolves through biological remodeling.

### 1.4. Empirical constraints on a unified explanation

Introduce six observations to be audited against the primary literature:

1. Female predominance.
2. Association with systemic hypertension.
3. Development of tortuosity in coronary collaterals following myocardial infarction.
4. Association with smaller cardiac dimensions.
5. Experimentally induced tortuosity following axial unloading.
6. Inverse association with local coronary atherosclerosis in some studies, acknowledging discordant findings.

### 1.5. Research gap and objectives

Distinguish the existing arterial-buckling and growth-remodeling literature from the proposed contribution: testing whether acquired curvature provides a measurable advantage under realistic coronary loading, specifically pressure-dependent axial incompatibility.

Primary question: Does pressure-dependent preferred axial length, when constrained, lead to tortuosity and reduce the axial constraint load or cyclic mechanical burden?

Secondary question: Does this geometric adaptation change circumferential or constituent-level deformation sufficiently to alter the demand for wall thickening?

## 2. Methods

### 2.1. Literature identification and evidence extraction

Search PubMed, engineering databases, and citation networks for coronary tortuosity, arterial inflation–extension, axial force, prestretch, pressure-induced buckling, arterial growth, collateral remodeling, myocardial motion, and intimal morphometry.

Record search dates, queries, eligibility, exclusions, and source accessibility. Describe the search as targeted unless a systematic review protocol is actually completed.

Separate data into calibration, independent validation, and contextual evidence. Avoid treating overlapping cohorts as independent observations. Extract species, vascular bed, age, sex, preparation, pressure range, axial boundary conditions, smooth muscle activation, reference configuration, uncertainty, sample size, and measurement technique. Digitize published curves where required and record digitization uncertainty.

### 2.2. The common physical problem: incompatible lengths

Define L0 as the unloaded/reference centerline length at a given remodeling state, L as loaded centerline length, and D as the endpoint chord length. For curved epicardial surfaces, also define a baseline anatomically feasible path length Dg to distinguish ordinary cardiac curvature from excess tortuosity.

$$
\lambda_z=L/L_0,\qquad TI=L/D,\qquad TI_g=L/D_g.
$$

These scalar measures describe overall geometry; local material stretch requires a material-coordinate mapping. For an ideal free span, define the preferred loaded length L* at specified pressure, external axial force, tone, and material state, and the incompatibility

$$
m(t)=\frac{L^*(t)-D(t)}{D(t)}.
$$

Use Dg instead of D when appropriate. Positive mismatch represents excess preferred length relative to available space; it does not by itself establish instability. Compare the thermally induced free strain of a pipe,

$$
d\varepsilon_{z,\mathrm{free}}=\alpha\,dT,
$$

with the local pressure–axial coupling of an arterial segment,

$$
\beta_P=\left.\frac{\partial\ln L^*}{\partial P_{tm}}\right|_{F_{ext},a,\mathcal G}.
$$

Here a is active tone and G is the remodeling/reference state. Explicitly define the external/reduced axial force convention, including the pressure end load for closed ends. Do not equate constant wall tension with constant externally applied axial force. Measure the sign, magnitude, pressure dependence, and frequency dependence of beta rather than imposing positive elongation.

For cyclic loading, where data support linearization about a loaded state, estimate a complex frequency-dependent transfer coefficient beta_P(omega) with amplitude and phase. Separate rapid reversible deformation from chronic growth of L0.

### 2.3. Hydraulic model of the coronary network

Solve flow conservation at each junction and pressure losses along each segment. Begin with a steady resistance network and progress to a pulsatile one-dimensional compliant network, incorporating terminal impedance, myocardial compression, and autoregulation as warranted.

$$
\sum Q_{in}=\sum Q_{out},\qquad \Delta P=RQ,\qquad
P_{tm}=P_{lumen}-P_{external}.
$$

For the rigid, laminar limit, R=8 mu L/(pi r^4). In the compliant/pulsatile case, use an appropriate pressure-area constitutive relation and unsteady conservation equations. Curvature losses and nonlinear local losses will be calculated separately, not conflated with static wall loading.

Model LAD occlusion using a shared upstream resistance R0, two parallel daughter branches, and a collateral pathway connecting donor and recipient territories. In the ideal two-branch circuit with fixed inlet and outlet pressure and unchanged remaining branch resistance:

$$
P_j=P_v+(P_{in}-P_v)\frac{R_{\parallel}}{R_0+R_{\parallel}},
\quad R_{\parallel}=(R_D^{-1}+R_{LAD}^{-1})^{-1}.
$$

Increasing R_LAD raises P_j and remaining-branch flow if R0>0. This is a donor-branch result, not a proof of increased pressure everywhere in the collateral pathway. Map spatial and temporal pressure, flow, and transmural pressure before occlusion, immediately after occlusion, and after remodeling. Include opposite-sign pressure changes and test the sensitivity to autoregulation, external pressure, and collateral topology.

### 2.4. Constitutive mechanics of the arterial wall

Use finite-deformation inflation–extension mechanics with an incompressible or nearly incompressible anisotropic constitutive law, calibrated to human coronary data where possible. Consider a fiber-reinforced hyperelastic model with matrix and collagen terms; incorporate layer-specific properties, smooth muscle tone, and viscoelasticity when supported by data.

For a simplified fiber family oriented at angle alpha to the longitudinal axis (no shear):

$$
\lambda_f^2=\lambda_z^2\cos^2\alpha+\lambda_\theta^2\sin^2\alpha.
$$

Fit pressure–diameter and pressure–axial-force relations jointly across axial stretches. Include free-end or constant reduced-force inflation–extension tests when available. Derive beta_P and the pressure-induced constraint reaction at fixed axial displacement. Report identifiability of the constitutive parameters, especially axial–circumferential coupling, and do not infer axial coupling from diameter alone.

### 2.5. Geometric stability and post-buckling mechanics

Use a reduced beam/rod or shell model as an analytical first step. For a uniform pressurized tube on a linear elastic foundation under the chosen simplified effective-force convention:

$$
N_{eff}=T_{wall}-P_{tm}A_i,
$$

$$
Bq^4+N_{eff}q^2+k=0,
$$

$$
P_{cr}=\frac{T_{wall}+Bq^2+k/q^2}{A_i}.
$$

The threshold is implicit because geometry, wall tension, and bending stiffness depend on loading. These equations are illustrative, not a complete coronary stability law; derive end-load terms consistently from the selected boundary conditions and fluid work. For a long uniform foundation with freely selectable modes, q*=(k/B)^(1/4); finite spans and anatomical attachments restrict admissible modes.

Progress to a nonlinear post-buckling model with anatomical support, initial cardiac curvature, and pressure-dependent cross section. Identify stable equilibria, curvature amplitude, wavelength, local bending strain, and the possibility of dynamic instability. Verify convergence and compare with published experiments.

### 2.6. Chronic growth and remodeling

Separate elastic and remodeling deformations using an appropriate formulation (e.g., multiplicative growth decomposition or constrained mixture modeling).

Calibrate growth laws independently to axial unloading, sustained pressure loading, and arterial enlargement experiments, not to the desired tortuous endpoint. Allow axial growth, radial growth, wall thickening, matrix turnover, and reference-state changes. Do not encode a rule that directly selects tortuosity or suppresses intimal growth merely to obtain the proposed outcome.

### 2.7. Counterfactual computational experiments

Use matched initial wall properties, geometry, mass/reference length, and loading where feasible. Make comparisons at defined acute or remodeled states and disclose any differences caused by imposed constraints.

| Model | Curvature | Growth/remodeling | Purpose |
|---|---|---|---|
| A | Suppressed | Disabled | Straight mechanical reference |
| B | Allowed | Disabled | Acute geometric compliance and buckling |
| C | Suppressed | Enabled | Chronic constrained straight counterfactual |
| D | Allowed | Enabled | Chronic geometric adaptation |
| E | Allowed; pressure–axial coupling selectively removed in a mechanically admissible sensitivity model | Matched | Test necessity of proposed coupling |
| F | Allowed | Matched | Isolate moving myocardial anchors at fixed transmural pressure |

For each model compare pressure-driven and flow-driven conditions separately, with consistent external support and attachment motion. Use pressure-only, motion-only, combined loading, and axial-growth-only cases. Compare straight and tortuous segments of equal endpoint separation, and include length-matched controls where feasible to distinguish curvature from extra vessel length.

### 2.8. Outcomes and criterion for a mechanical solution

**Primary outcome:** reduction in cyclic axial constraint force amplitude, or a separately prespecified reduction in axial cyclic material strain, at matched loading and boundary displacement. Quantify both rather than assuming they are equivalent.

Secondary outcomes: spatial distributions of principal and constituent-level strain; circumferential strain amplitude and peak; wall stress; bending strain; elastic energy; viscoelastic energy dissipated per cycle; local strain concentrations; pressure loss; delivered flow and perfusion.

Distinguish elastic energy, dissipation, and fatigue proxies. Do not assume a universal scalar objective minimized by living tissue. Use a mechanical–hydraulic trade-off/Pareto analysis, reporting costs as well as benefits. If curvature reduces axial loads but increases circumferential strain, classify the result as axial compensation, not circumferential protection.

### 2.9. Calibration, verification, validation, and uncertainty

- Calibrate material properties from inflation–extension data; validate against independent loading paths and specimens where possible.
- Benchmark the stability model against arterial buckling and axial unloading experiments.
- Evaluate clinical observations separately as external consistency tests, not causal validation.
- Conduct parameter sensitivity, mesh/time-step convergence, uncertainty propagation, and model-form comparison.
- Predefine acceptable fit criteria based on measurement uncertainties after source extraction and before fitting final outcomes.
- Preserve all source provenance, extraction scripts, numerical configurations, and code. Release reproducible derived data and code where licensing permits.

## 3. Results — placeholders only

### 3.1. Pressure-dependent axial response of human coronary arteries

Report extracted inflation–extension curves, fitted constitutive models, reduced axial force at fixed length, beta_P at constant external force, and available dynamic data. Determine whether coupling is positive, negative, negligible, nonlinear, or state-dependent.

### 3.2. From constrained preferred-length changes to geometric instability

Report stability boundaries in pressure, axial prestretch, radius/thickness, support stiffness, and span length. Compare predicted critical pressure and mode shapes against independent experiments.

### 3.3. Mechanical performance of straight versus tortuous conduits

Report counterfactual comparisons of cyclic axial force, axial/circumferential strain, bending concentrations, energy, and hydraulic losses. Identify parameter regions in which tortuosity has a net mechanical benefit or a mechanical cost.

### 3.4. Hypertension and pulsatile loading

Separate increases in mean transmural pressure from increases in pulse amplitude and changes in external pressure. Quantify reversible geometric accommodation and chronic reference-length adaptation independently.

### 3.5. Coronary collateral development following occlusion

Report network pressure and flow redistribution; show which donor and connecting segments experience increased/decreased transmural pressure. Incorporate radial and axial collateral growth and compare with historical autopsy observations. Do not claim pressure was measured in historical cases if it was not.

### 3.6. Influence of coronary caliber, sex-related geometry and heart size

Test scaling at fixed span, geometrically similar scaling, and independently varied span and support. Compare with sex-specific and cardiac-dimension data only where available. Do not infer a sex effect from radius alone.

### 3.7. Tortuosity and wall thickening

Report whether curvature and axial remodeling reduce a separately defined mechanical stimulus for thickening, and whether such a result survives local peak-strain analysis. Compare with published histology, plaque imaging and contrary findings. This is exploratory unless independent quantitative validation is possible.

## 4. Discussion

### 4.1. Tortuosity as geometric compliance: what problem is solved?

Distinguish formation via instability from function via reduction of constraint loads. The pipeline analogy is valid at the level of incompatible preferred length and imposed geometry; thermal expansion is not asserted to be constitutively identical to arterial inflation.

### 4.2. One mechanical framework for six empirical observations

| Observation | Proposed mechanical connection | Competing explanation / required test |
|---|---|---|
| Female predominance | Caliber, span, wall thickness and support may alter bending-to-pressure force ratios | Sex-specific geometry and material properties; scaling alone is insufficient |
| Hypertension | Increased transmural load and potentially pressure–axial coupling and chronic reference-length changes | Changes in tone, wall thickening and stiffness; measure coupling and actual transmural pressure |
| Post-infarct collaterals | Network redistribution and growth change the loaded/reference length and stability threshold | Flow-driven arteriogenesis, local pressure decreases, infarct-related tissue changes |
| Smaller hearts | Shorter effective available path and altered cyclic anchor separation relative to vessel length | Proportional vessel scaling, myocardial contraction and imaging confounding |
| Axial unloading | Reduced stabilizing force and subsequent growth/remodeling | Passive buckling versus active remodeling; neither alone proves utility |
| Inverse local plaque association | Possible reduction in thickening stimulus through geometric adaptation | Reverse causation from stiff plaques; sex/age and referral confounding; angiography misses nonstenotic plaque |

### 4.3. Alternative hypotheses and discrimination

Compare the pressure–axial mismatch hypothesis with myocardial-motion-only accommodation, passive axial buckling, flow-induced growth, pressure-loss regulation, matrix failure/aging, and reverse causality from atherosclerotic stiffening. These mechanisms may coexist. Establish which outcomes distinguish them.

### 4.4. Implications for intimal remodeling and atherosclerosis

Explore whether geometric adaptation can substitute for some structural thickening. Separate adaptive medial hypertrophy, diffuse intimal thickening, focal intimal hyperplasia, lipid retention, and established plaque. Total wall stress reduction does not identify which layer remodels. Do not equate the absence of angiographic stenosis with absence of histological atherosclerosis.

### 4.5. Falsifiable predictions

- If pressure-driven axial accommodation is important, measurable pressure–length or pressure–constraint-force coupling must exist in the relevant coronary states. If negligible at physiological loading and across plausible tone/material states, the pressure-driven component is weakened.
- At matched pressure and endpoint motion, curvature should reduce the prespecified axial constraint burden over a reproducible range of physiological parameters. Failure to do so rejects the proposed benefit for that range.
- If the chronic component is correct, independently calibrated growth/remodeling should reproduce excess length and curvature without imposing them.
- Reducing axial prestretch or decreasing support should shift the stability boundary as predicted by the model.
- Regional changes after occlusion should predict segment-specific remodeling better than a blanket assumption that collateral pressure always increases.
- If the anti-atherogenic extension is correct, matched longitudinal or histological data should show reduced thickening or plaque initiation following geometric adaptation, not merely fewer stenoses in cross-sectional cohorts.

### 4.6. Limitations

Ex vivo tissue and animal-to-human transfer; uncertainty in active tone, local external pressure, and attachment stiffness; limited human biaxial data; identifiability of dynamic and growth parameters; historical cross-sectional observations; residual confounding; lack of direct causal proof of protection against atherosclerosis. No new experimental specimens are available.

## 5. Conclusion

To be written after results. The conclusion must state separately whether the physical mismatch exists, whether it produces curvature, whether curvature provides mechanical compensation, and whether any implications for intimal remodeling are supported. Negative findings remain reportable.

## Proposed figures and tables

| Item | Planned content |
|---|---|
| Figure 1 | Pipeline expansion loops versus a constrained pressurized coronary artery; equivalent and non-equivalent elements |
| Figure 2 | Pressure–length/pressure–axial-force curves from published coronary mechanical data |
| Figure 3 | Coronary network before and after occlusion: pressure, flow, and transmural loading maps |
| Figure 4 | Stability phase diagram and post-buckling configurations |
| Figure 5 | Counterfactual straight versus tortuous models: cyclic strain, axial reaction, and mechanical–hydraulic trade-off |
| Figure 6 | Growth-remodeling trajectories and comparison with independent experiments |
| Figure 7 (optional) | Proposed alternative remodeling responses and their discriminating predictions |
| Table 1 | Evidence inventory and extracted parameter provenance |
| Table 2 | Model parameters, boundary conditions and uncertainty |
| Table 3 | Independent validation and six clinical/anatomical observations |
| Supplement | Derivations, data extraction, digitization, code, convergence and sensitivity analyses |

## Primary literature to retrieve and audit

Provisional retrieval identifiers from the preceding research conversation; verify titles, authors, year, full text and suitability before citation. Do not treat this list as an audited bibliography.

- Human coronary mechanical measurements: PMIDs 1744148, 12842513, 16006541.
- Porcine coronary constitutive mechanics: PMIDs 20556629, 16497534; PMC3362114; PMC5655692.
- Axial unloading and remodeling: PMIDs 15746437, 11988494.
- Arterial buckling and growth: PMID 18653191; PMC3498525; PMC3327784; PMC7821897.
- Coronary autopsy and collateral observations: PMIDs 141878, 623014, 8842350, 7681291.
- Cardiac geometry and pressure/volume loading: PMIDs 8722854, 28781117, 29683198.
- Intimal thickening and altered flow: PMID 14981455.
- Coronary atherosclerosis associations: PMC3164184; PMC6300977; PMC8867736; PMID 26828751.
- Further papers identified in CONVERSATION-01.md through CONVERSATION-03.md, including contradictory studies.

## Declarations

Author name, affiliation/independent researcher designation, ORCID, funding, competing interests, ethics applicability, data/code availability, author contributions, and AI-use disclosure: to be completed and verified by the author. No original patient-level or specimen data are assumed.

## Manuscript development gates

1. Retrieve and audit full texts; build source-linked extraction table.
2. Establish pressure–axial coupling in coronary arteries and its uncertainty; if insufficient, explicitly downgrade to a theoretical hypothesis or report an identifiable bound.
3. Implement and verify the analytical/reduced hydraulic and mechanical models.
4. Implement the necessary nonlinear counterfactuals and validate against independent evidence.
5. Test the six observations and competing explanations; report negative results.
6. Write results, discussion, final abstract and conclusion only after analyses.

The strongest original claim, if supported, is not that arteries can buckle (already established), but that pressure-dependent axial incompatibility can be accommodated by coronary tortuosity with a quantifiable mechanical benefit under physiologically relevant constraints.
