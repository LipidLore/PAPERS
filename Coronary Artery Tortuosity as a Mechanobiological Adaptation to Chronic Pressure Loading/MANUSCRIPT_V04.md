# Coronary Artery Tortuosity as a Mechanobiological Adaptation to Chronic Pressure Loading: A First-Principles Computational Investigation

**Working manuscript v0.4 — 6 December 2026**

Article type: theoretical biomechanics with exploratory computational experiments. Author and declarations to be confirmed before submission. This is a draft, not a validated patient-specific simulation or an independently peer-reviewed result.

## Abstract

**Background.** Coronary tortuosity is commonly interpreted through its hemodynamic consequences, although a nonstraight conduit can also accommodate changes in preferred length under anatomical constraint. We examined whether geometric compliance could explain a mechanical function of coronary tortuosity and whether pressure loading contributes to the underlying incompatibility.

**Methods.** We combined analytical incremental arch mechanics, a lumped pulsatile hydraulic network, passive three-layer human coronary constitutive parameters, and reduced constrained-growth and stability models. Straight and precurved segments were compared at matched endpoint separation and prescribed loads. Counterfactual experiments varied distal systolic compression, axial motion, wall dimensions, material properties and lateral support. We evaluated axial reaction, sampled cyclic hoop strain and stress, and a segment resistance proxy. Published inflation–extension data were used as an external consistency check, rather than as evidence of clinical validation.

**Results.** A precurved segment with a path-to-chord ratio of 1.05 reduced incremental endpoint stiffness by 43.3% in an illustrative structural comparison, although the combined local deformation proxy increased. In the hydraulic experiment, distal systolic compression increased upstream intraluminal pressure at the imposed pressure peak from 112.9 to 119.4 mmHg while reducing distal flow from 2.218 to 0.042 mL/s. External pressure could offset the increase in transmural loading. In a local-ring approximation using 13 human coronary material parameter sets, curvature decreased spatially sampled mean cyclic inner-layer hoop strain with imposed 3% endpoint shortening in 13/13 sets, but increased the sampled maximum in all 13. Without endpoint motion, mean hoop strain decreased in only 1/13. A nonlinear axial-force audit shifted the illustrative growth threshold for instability from 10.3% to 22.9%; independent cross-study force comparison revealed substantial constitutive disagreement at larger axial stretches.

**Conclusions.** Coronary tortuosity may provide geometric accommodation of a cyclic mismatch between preferred arterial length and anatomical constraints. The mechanical advantage is selective, not a general reduction in wall loading. Chronic pressure-induced growth, physiological effect size and protection against atherosclerosis remain unproven.

**Keywords:** coronary tortuosity; geometric compliance; transmural pressure; axial force; myocardial motion; arterial buckling; growth and remodeling.

## 1. Introduction

### A Tale of Two Engineers

Two engineers are asked to design a pipeline across a desert. The first draws a straight line. The second introduces a series of Ω-shaped loops. By every conventional measure of hydraulic efficiency, the first design is superior: it requires less material, follows a shorter path, and offers less resistance to flow.

The second engineer, however, has designed not for a single temperature, but for the full range of temperatures the pipeline will experience. As the steel expands during the day and contracts at night, the loops accommodate changes in length through bending, reducing the forces transmitted to the pipeline's restraints. These deliberately introduced deviations from the shortest path are known as **thermal expansion loops**.

An observer unaware of the daily temperature cycle could characterize the geometry of the second pipeline with extraordinary precision, quantify its pressure losses, and still fail to understand why it was built that way. What appears inefficient when the pipeline is considered solely as a hydraulic system becomes intelligible when it is considered as a mechanical structure.

The coronary arteries present a similar geometric paradox. Their tortuous configuration increases the length of the path between two points, yet occurs in conduits whose walls are subjected to recurrent pressure loading and whose axial displacement is anatomically constrained. Unlike steel, arterial tissue is anisotropic, nonlinear, viscoelastic, and capable of altering its reference configuration through growth and remodeling.

Could coronary tortuosity represent a solution to a mechanical problem that cannot be identified from the study of flow alone?

We investigate whether pressure-dependent axial deformation, combined with anatomical constraints and chronic remodeling, can generate the same class of mechanical incompatibility that expansion loops are designed to accommodate, and whether coronary curvature can provide a measurable compensatory benefit.

### The mechanical question

Coronary tortuosity is neither synonymous with ordinary curvature along the cardiac surface nor necessarily synonymous with disease. A longer path can increase hydraulic resistance, but the shortest path is not automatically the mechanically optimal one. The relevant comparison is between conduits subjected to the same pressure, endpoint motion and anatomical constraints, not between their centerlines in isolation.

The association of tortuosity with hypertension, female sex, cardiac dimensions and acquired collateral development has motivated several explanations. Cardiac motion and cardiac size have already been proposed as determinants of coronary geometry [1–5]. Experimental arterial unloading, growth and pressure-induced buckling establish that living vessels can change length and become unstable under constrained conditions [6–10]. These observations make a geometric accommodation mechanism plausible, but they do not establish that systemic pressure causes tortuosity, or that tortuosity protects the arterial wall.

The coronary circulation presents an additional mechanical distinction. Its downstream resistance and extravascular loading vary markedly during myocardial contraction. An epicardial vessel may remain pressurized while flow into the distal myocardial bed is strongly reduced; lumen pressure, transmural pressure, and flow are therefore different quantities. Meanwhile, myocardial contraction changes the positions of anatomical attachments. The internal mammary artery offers a useful conceptual comparator because it is also connected to the systemic arterial circulation but supplies a different mechanical environment.

Our objective is to isolate the consequences of these coupled boundary conditions and determine whether curvature can accommodate the resulting length mismatch. We distinguish three questions: the existence of a mechanical mismatch, the ability of curvature to reduce a selected constraint load, and the biological formation or retention of that geometry. Only the first two can be directly addressed by the present reduced-order acute models.

## 2. Methods

### 2.1 Evidence and study design

A targeted collection of 26 original publications was assembled and preliminarily extracted for mechanical, anatomical and clinical context. This was not a registered systematic review. Human inflation–extension and layer-specific tensile studies informed material and geometry assumptions; animal unloading, flow remodeling and buckling studies provided mechanistic precedents. Clinical and anatomical studies were used to evaluate competing explanations, not as calibration targets or causal validation. Primary-source extraction notes and archived model inputs are maintained in the project repository.

Eight computational stages were developed. All were deterministic counterfactuals; counts of parameter sets or grid points are not independent patients, experimental replications or probabilities. No new patient or specimen data were collected.

### 2.2 Preferred length and constraint mismatch

Let L0 denote reference centerline length at a given remodeling state, L the loaded length, and D the endpoint distance. The modeled tortuosity index is TI=L/D. In anatomical applications, D may need replacement by a prespecified feasible surface path to distinguish excess tortuosity from ordinary curvature of the heart.

Let L* denote the preferred loaded length at specified external axial force, transmural pressure, tone and material state. A local measure of geometric mismatch is

$$
m=\frac{L^*-D}{D}.
$$

For a small perturbation at fixed external axial force and material state, define

$$
\beta_P=\left.\frac{\partial \ln L^*}{\partial P_{tm}}\right|_{F_{\mathrm{ext}}}.
$$

The mismatch strain increment can then be represented by d ln D − βP dPtm. Pressure-dependent free length change may reinforce or oppose the imposed motion. Its sign is not assumed positive. Acute elastic changes in L* must be distinguished from chronic changes in L0.

### 2.3 Incremental geometric compliance

We considered a planar sinusoidal centerline,

$$
x=Du,\qquad y=a\sin(n\pi u),\qquad 0\leq u\leq1,
$$

and calculated arc length and curvature from the exact centerline. The initially straight or curved reference configuration was treated as equilibrated, with any balancing loads or reference curvature not explicitly modeled. The incremental quadratic energy included axial extension, bending, geometric stiffness from baseline reduced axial force, and a lateral foundation contribution:

$$
\delta U=\frac{EA}{2L}(\delta L-L\beta_P\delta P_{tm})^2+
\frac{B}{2}\int(\delta\kappa)^2ds+
\frac{F_0}{2}\delta\mathbf{x}^{T}H_L\delta\mathbf{x}
+\frac{kL}{4}(\delta a)^2.
$$

Here δx=(δD,δa), H_L is the Hessian of arc length, EA the incremental axial rigidity, B an equivalent bending rigidity, F0 the baseline reduced axial tension, and k a lateral foundation coefficient. Minimization with respect to the amplitude increment gives the endpoint reaction and the effective stiffness

$$
K_{\mathrm{eff}}=K_{DD}-K_{Da}^2/K_{aa}
$$

when the tangent is stable. This result identifies the compliance made available by permitting a geometric degree of freedom. It does not imply that every curved vessel is more compliant than every straight vessel: geometry, prestress, support and constitutive properties also enter the stiffness.

The illustrative baseline used a 30-mm span, EA=13.56 N, F0=1.5 N, B=13.246 N mm², βP=−0.00041 mmHg⁻¹, and one sinusoidal mode. Pressure increments, endpoint shortening, shape locking, mode number, TI and support were varied (Model 001). The force-law parameters are illustrative estimates, not a jointly fitted human constitutive model.

### 2.4 Pulsatile distal compression

A two-compartment lumped network represented an epicardial node with lumen pressure Pe and a compressible distal node with lumen pressure Pm. The distal transmural pressure was Pt=Pm−Pext, where Pext is a prescribed external myocardial pressure. The equations were

$$
Q_{\mathrm{in}}=(P_a-P_e)/R_u,\quad
Q_d=(P_e-P_m)/R_i(t),\quad
Q_v=(P_m-P_v)/R_v,
$$

$$
C_e\dot P_e=Q_{\mathrm{in}}-Q_d,\qquad
C_m\dot P_t=Q_d-Q_v.
$$

A one-second period and a smooth 0.35-second systolic pulse were prescribed. The standard source pressure was 80–120 mmHg, the elevated source 100–160 mmHg, and venous pressure 5 mmHg. Upstream, basal connecting and outlet resistances were 3, 20 and 65 mmHg s/mL, respectively, and compliances 0.003 and 0.015 mL/mmHg. The distal compression counterfactual increased the connecting resistance up to ninefold and external distal pressure up to 65 mmHg during systole. These parameters were chosen for illustration rather than estimated from individual recordings. The equations permit reverse flow, do not explicitly model vessel collapse, and do not resolve waves or inertance.

The epicardial transmural pressure is Pe minus local epicardial external pressure, which was varied only in postprocessing in one sensitivity analysis. The pressure correction was not fed back into epicardial compliance. The network was integrated by fourth-order Runge–Kutta with a 0.5-ms step for 20 cycles, retaining the final periodic cycle (Model 002).

A steady limiting case clarifies the role of upstream impedance: for a pressure source Pa, upstream resistance Ru and distal resistance Rd terminating at Pv, the junction pressure is Pa−Ru(Pa−Pv)/(Ru+Rd). Increasing Rd raises this junction pressure if Ru>0. In the ideal pressure-clamped limit Ru=0, closure does not raise it. This is not a general assertion that local pressure exceeds aortic pressure or that wall loading increases when external pressure rises.

### 2.5 Passive layered wall mechanics

We used the strain-energy density and the mean and 13 individual sets of layer-specific material parameters reported by Holzapfel et al. [11]. For incompressible principal stretches, λrλθλz=1, with

$$
W=\mu(I_1-3)+\frac{k_1}{k_2}\left[
\exp\left(k_2\left[(1-\rho)(I_1-3)^2+
\rho\langle I_4-1\rangle_+^2\right]\right)-1\right],
$$

$$
I_1=\lambda_r^2+\lambda_\theta^2+\lambda_z^2,\quad
I_4=\lambda_\theta^2\cos^2\phi+\lambda_z^2\sin^2\phi.
$$

The angle φ is measured from the circumferential direction. The concentric reference radii were 1.35, 1.59, 1.91 and 2.25 mm, representing assumed mean geometry for all parameter sets; baseline axial stretch was 1.044. Residual stresses and active smooth muscle tone were omitted.

Incompressibility gives r(R)=√[a_i²+(R²−R_i²)/λz]. The lumen radius was solved by radial equilibrium,

$$
P_{tm}=\int_{a_i}^{b_o}(\sigma_\theta-\sigma_r)\frac{dr}{r}.
$$

With zero external pressure gauge, the pressure-end-load-corrected axial force was calculated as

$$
F=\pi\int_{a_i}^{b_o}
[2(\sigma_z-\sigma_r)-(\sigma_\theta-\sigma_r)]r\,dr.
$$

No pressure end load was subtracted a second time. Local tangent quantities EA=∂F/∂ln λz and βP=−(∂F/∂Ptm)/EA were derived numerically.

For cyclic screening, the centerline tangent response from Section 2.3 supplied axial stretch increments and signed bending increments at five centerline stations and four azimuths. An independent axisymmetric ring was then solved at each sampled location under the local prescribed stretch and common pressure. The use of independent local rings does not enforce a mechanically compatible three-dimensional displacement field. Consequently the calculated layer strains are surrogate predictions, not a solution of a curved coronary solid (Model 003).

### 2.6 Constrained growth and nonlinear stability audit

A straight span on an elastic foundation has a reduced static instability criterion

$$
F(P_{tm},D/L_0)+Bq_n^2+k/q_n^2<0,\qquad q_n=n\pi/D.
$$

The force F is already reduced by the pressure end load. We initially used a linear tangent law and prescribed longitudinal reference growth (Model 004), then repeated the analysis with the nonlinear passive inflation–extension force from Section 2.5 (Model 008). For fractional reference growth g, L0=(30/1.044)(1+g) mm. The exact sinusoidal arc length and curvature were integrated, and the following potential relative to the straight state was minimized over six single-mode shapes:

$$
U(a,n)=L_0\int_{D/L_0}^{L(a,n)/L_0} F(P_{tm},z)\,dz
+\frac{B}{2}\int\kappa^2ds+\frac{kDa^2}{4}.
$$

B remained an equivalent frozen bending rigidity, not a fully consistent curved-wall tangent. Force tables covered λz=0.75–1.13 in the nonlinear mode search. Static thresholds were searched up to 30% growth at 80 mmHg. Compression and large deformations are extrapolations from tensile-strip data. Quasi-static phase equilibria are not dynamic buckling simulations.

### 2.7 Secondary remodeling and boundary-condition comparisons

Equal reference tissue-volume increments of 5%, 10% or 15% were allocated to axial length (imposed precurvature), inward intimal growth, outward intimal growth or outward medial growth (Model 005). These are controlled geometry comparisons, not a growth law. Hydraulic cost was screened using the cycle mean of L/a_i⁴, proportional to segment Poiseuille resistance at constant viscosity but excluding curvature losses, wave effects and network feedback.

A multiobjective analysis varied the weights assigned to sampled mean hoop strain range, sampled maximum hoop strain range, hoop stress range, endpoint reaction range and the resistance proxy (Model 006). A separate analysis used deviations from a chosen normotensive reference, because homeostasis and minimization are not equivalent. No cellular objective function was presumed to be known.

For the mammary–coronary comparison, mean unloaded diameter and thickness from Van Andel et al. [12] were used: coronary 3.54 and 0.89 mm; internal mammary 3.28 and 0.71 mm. The same hypothetical LAD-derived layer constitutive law and relative layer fractions were applied to both to isolate dimensions and boundary conditions. Distal compression, imposed 3% shortening, lateral support, material scaling, pressure-driven endpoint relief and relative phase were varied (Model 007). This is not a native IMA constitutive calibration.

### 2.8 Outcomes and verification

Primary structural outcomes were incremental endpoint stiffness and cyclic reduced axial reaction. Secondary measures were temporal peak-to-peak log hoop strain and Cauchy hoop stress at sampled layer midpoints, their spatial arithmetic means, the largest sampled local strain range, and the hydraulic proxy. Neither the sampled maximum nor the unweighted mean represents the true global maximum or a volume-weighted strain burden.

We checked steady-flow limits, periodic mass balance, unloaded wall equilibrium, pressure residuals, temporal refinement, radial quadrature and selected nonlinear mode refinements. A cross-study comparison with Van Andel's representative human coronary inflation–extension data was used to test the credibility of the derived force law. No independent biaxial fit, 3D validation, or prospective growth calibration was completed.

## 3. Results

### 3.1 Curvature provides an additional compliance mechanism

At matched 30-mm span, baseline rigidity and material coupling, changing TI from 1 to 1.05 reduced incremental endpoint stiffness from 0.452 to 0.256 N/mm (43.3%). Under a 40-mmHg pressure increment, the axial reaction changed from 0.222 to 0.125 N. Under 0.9-mm imposed shortening alone, the magnitude changed from 0.407 to 0.231 N. With both loads imposed, the reaction magnitude decreased from 0.184 to 0.106 N.

The local deformation burden did not uniformly decrease. For the combined loading case, the residual axial-plus-bending strain proxy increased from approximately 1.36% to 1.56%. These values are incremental proxies, not absolute tissue strains. Across the 288-case deterministic grid, all 216 curved-versus-straight matched comparisons reduced effective stiffness; among 192 comparisons with nonzero straight reaction, all reduced its absolute magnitude. In 154 of those comparisons the local peak proxy increased, and in 38 it decreased. Shape locking reduced the available compliance. Thus the reduction in endpoint load and the distribution of local deformation are separate outcomes.

### 3.2 Distal compression alters pressure independently of forward flow

At the imposed aortic pressure peak of 120 mmHg, distal compression nearly arrested flow into the distal node while increasing upstream lumen pressure (Table 1). The pressure excursion increased from 35.56 to 44.54 mmHg. When a 10-mmHg peak epicardial external pressure was subtracted, however, the transmural excursion was 34.61 mmHg, slightly below the uncompressed comparator. The model therefore demonstrates pressure–flow dissociation but not a universal increase in transmural loading.

**Table 1. Hydraulic counterfactual at imposed pressure peak.**

| Distal condition | Lumen pressure (mmHg) | Distal flow (mL/s) |
|---|---:|---:|
| Uncompressed runoff | 112.862 | 2.21778 |
| Increased resistance only | 118.454 | 0.34865 |
| External distal compression only | 118.911 | 0.24127 |
| Both | 119.382 | 0.04211 |

These values are model outputs under identical source waveform, not paired physiological measurements of coronary and mammary vessels. The combined condition increased local pressure by 6.52 mmHg while reducing distal flow by 98.1%.

### 3.3 Hoop deformation depends on endpoint motion

The mean layered model gave βP=−0.000418 mmHg⁻¹ at 80 mmHg and baseline axial stretch 1.044; across 13 individual parameter sets, 12 had negative and one positive coupling at this chosen state. The coupling estimate is a local derivative, not a universal pressure–length relationship.

At fixed anchors, TI=1.05 increased the sampled mean cyclic hoop range in the mean model. Adding 3% systolic shortening reversed the effect (Table 2).

**Table 2. Sampled mean cyclic log hoop strain range (%), mean material set.**

| Motion | Layer | Straight | Curved |
|---|---|---:|---:|
| 0 | Intima | 2.071 | 2.604 |
| 0 | Media | 1.534 | 1.975 |
| 0 | Adventitia | 1.125 | 1.495 |
| 3% | Intima | 6.048 | 5.621 |
| 3% | Media | 4.890 | 4.521 |
| 3% | Adventitia | 3.998 | 3.674 |

With shortening, all 13 individual material parameter sets showed lower sampled mean intimal hoop range, whereas all showed higher sampled maximum range. Without shortening, only one of 13 showed lower mean range. The result is a conditional prediction of redistribution, not evidence of reduced total tissue damage.

### 3.4 Constrained growth and the nonlinear threshold

At 80 mmHg and a lateral foundation coefficient of 0.002 N/mm², the linear tangent model predicted loss of straight-state stability after 10.33% reference-length growth. The nonlinear force model shifted the threshold to 22.86%. At 0.02 N/mm², no nonlinear crossing was found within the searched 0–30% range. Among individual human-derived parameter sets, the weaker foundation permitted a crossing within that range in 11/13 (14.39–28.36% growth); the stronger foundation in 4/13 (19.41–29.56%).

With elevated source pressure and 3% anchor shortening, 15% prescribed growth produced maximum TI=1.004 in the nonlinear model, with curvature in 10% of sampled phases, versus 1.041 and curvature at all sampled phases in the linear model. At 20% growth, the corresponding values were 1.049 and 20% versus 1.086 and all phases. The sensitivity to force-law extrapolation precludes a physiological numerical threshold or a claim that a particular pressure or exposure duration induces tortuosity.

The preliminary growth-law experiment likewise showed no new reference growth with its chosen one-sided axial strain stimulus alone. Curvature arose when a hypothetical positive pressure-driven length deposition term was introduced. Because that term was not independently identified, this is a demonstration of conditional mechanical sufficiency, not evidence that pressure causes arterial length growth in humans.

### 3.5 Mammary-like versus coronary-like loading

In a sequential high-pressure comparison, changing a fixed-anchor mammary-like geometry with uncompressed runoff to cyclic distal compression increased the imposed local pressure range from 53.25 to 64.67 mmHg. The effect of TI=1.05 on sampled mean inner-layer hoop range remained positive (+68.5% and +69.4%, respectively). Introducing 3% systolic endpoint shortening changed the curvature effect to −7.0%. Substituting coronary dimensions and stronger illustrative support yielded −6.2%.

Across the 16 paired high-load factorial conditions, all eight fixed-anchor comparisons showed increased sampled mean hoop range with curvature, and all eight moving-anchor comparisons showed decreased range, irrespective of distal compression or the selected dimensions. This identifies endpoint motion as the discriminating factor within the chosen grid; it does not demonstrate that distal compression is irrelevant in vivo. In the final coronary-like configuration, the sampled maximum range increased by 1.6% despite a 6.2% reduction in the sampled mean.

### 3.6 Alternative parietal remodeling

At a matched 10% reference-volume increment, elevated pressure and 3% endpoint shortening, imposed axial curvature reduced the sampled mean intimal hoop range by 8.7% and the axial reaction range by 57.1%, but increased the sampled maximum hoop range by 4.8% and the resistance proxy by 10.6%. Inward intimal growth reduced cyclic hoop stress range by 47.2% while increasing the strain range by 5.4% and resistance proxy by 57.5%. Outward intimal growth reduced hoop stress range by 34.2% with a 4.0% resistance-proxy increase. These are imposed remodeling counterfactuals.

No strategy minimized all selected endpoints. In particular, changing the objective from minimizing mechanical quantities to restoring selected values toward an illustrative normal-pressure reference changed the preferred strategy. The ranking is conditional on the specified endpoints, normalization and arbitrary weights; it does not identify a biological homeostatic law.

### 3.7 Verification and external consistency

The hydraulic model achieved a periodic cycle and mean flow imbalance below 7×10⁻¹⁰ mL/s; halving the time step changed its pressure range by less than 10⁻⁷ mmHg. The unloaded wall recovered the assumed radius with negligible force. Selected nonlinear curved equilibria retained their mode and differed in TI by less than 4.7×10⁻⁵ after refinement. Refining the mammary-like and coronary-like comparisons from 50 to 200 temporal samples retained the respective mean-strain effects of approximately +68.5% and −6.18%.

Numerical verification did not establish experimental validity. At an axial stretch of 1.10 and 80 mmHg, the mean layered model predicted reduced force of 0.790 N, compared with approximately 0.34 N from a preliminary graphical reading of Van Andel's representative human coronary trace. At a stretch of 1.20, it predicted approximately 527 N versus 1.48 N. Different donors, reference states and protocols prevent a direct matched validation, but the magnitude of the discrepancy prohibits extrapolation of the layered law as a quantitatively credible human inflation–extension model across that domain. No inferred growth threshold or tissue-level effect size should be interpreted as a clinically calibrated prediction.

## 4. Discussion

### 4.1 Geometric accommodation rather than pressure alone

The central result is the existence of a mechanically accessible geometric compliance mechanism. An unconstrained amplitude change provides an additional degree of freedom through which a vessel can accommodate imposed displacement or pressure-dependent preferred-length changes. In the reduced stable tangent model the resulting endpoint stiffness is the Schur complement of the full stiffness matrix. This provides a direct mechanical explanation for load relief without requiring a reduction of lumen pressure.

An arterial expansion loop differs from a designed industrial loop in several essential respects. Pressure simultaneously changes radial and longitudinal loading; its effect on preferred length can change sign with the operating state; the constraints themselves move; and reference geometry can evolve. The analogy concerns incompatible lengths and geometric compliance, not identical constitutive behavior or an evolutionary intention.

Carboni et al. [13] identified a crossover axial stretch in passive porcine circumflex inflation–extension experiments, with pressure-induced elongation at lower axial force and shortening at higher force. Van den Broek et al. [14] likewise demonstrated the importance of axial operating state in coronary constitutive modeling. The pressure component of a mismatch therefore cannot be assumed to lengthen all coronary arteries. In a negatively coupled local state, a pressure increase can partly offset imposed systolic shortening and may stabilize the straight configuration in a tangent model. This makes a universal pressure-only hypothesis untenable.

### 4.2 Coronary-specific loading

The systolic rise in downstream impedance and external myocardial pressure creates a distinction between the pressure acting within an epicardial conduit and the volume flow delivered to its downstream bed. At a finite upstream impedance, suppression of runoff can raise local lumen pressure relative to an open-bed counterfactual. This observation does not require pressure exceeding the aortic source. Nor does an increased lumen pressure guarantee increased transmural pressure when surrounding pressure rises.

Myocardial motion supplies an independent source of mismatch. The same change in endpoint distance can be accommodated by a combination of material extension and geometric change. The present local-ring screen suggests that curvature may redistribute cyclic hoop deformation under simultaneous pressurization and motion. The sign of this redistribution changed when motion was removed, and sampled local maxima could rise when spatial means fell. Independent coronary FSI work by Fogell et al. [15] demonstrates that prescribed cardiac motion can alter predicted strain distributions substantially; it does not independently validate the present straight-versus-curved comparison.

The mammary comparison should be interpreted as a boundary-condition experiment. Van Andel et al. [12] reported similar human material elasticity despite different mean wall dimensions in a small sample. The native mammary artery is not a low-pressure conduit by virtue of its identity. Different downstream beds, local support, and patterns of attachment motion may make geometric accommodation more or less useful. Our common-law counterfactual isolates these factors but cannot establish their real relative magnitude.

### 4.3 Formation and mechanical function are distinct

The transformation of axial growth into curvature under constraint has important experimental and theoretical precedents. Jackson and colleagues [6,7] demonstrated arterial length adaptation following altered axial loading and tortuosity after axial unloading in animal arteries. Liu and Han [8,9] examined pressure-dependent buckling and collateral geometry, and constrained-growth modeling has shown that boundary conditions can determine whether excess length appears as straight elongation or tortuosity [10].

The present calculations add a coronary-specific counterfactual rather than the discovery of arterial buckling. They demonstrate that reduced force, bending resistance and external support determine whether prescribed length growth can produce a curved equilibrium. The nonlinear audit also shows how an attractive numerical threshold can disappear or shift when the constitutive law changes. This is why the mechanical instability mechanism must be separated from a biological growth law.

To identify chronic pressure as a cause, a prospective experiment must measure pressure, local external pressure, arterial reference-length remodeling and anchor trajectories independently. An assumed pressure-driven deposition term followed by a curved equilibrium is not such evidence.

### 4.4 Relationship to clinical and anatomical observations

Several observations are compatible with the general mismatch hypothesis, but none uniquely identifies it.

Hypertension is associated with tortuosity in several angiographic cohorts. In Jakob et al. [3], however, patients with aortic regurgitation had higher systolic and pulse pressures than the hypertensive group but lower tortuosity indices and much larger ventricular volumes. This argues against a single-variable peak-pressure explanation in that cohort. Cardiac dimensions, myocardial motion and the pressure-dependent force law must be considered together. Selection and confounding remain plausible.

Cardiac size and shortening have also been implicated directly. Hutchins et al. [1] found an inverse association between heart weight and tortuosity in selected autopsy angiograms. Oehler et al. [4] related tortuosity to smaller cardiac dimensions and greater relative annular displacement, whereas Khosravani-Rudpishi et al. [5] found no significant difference in global or regional myocardial longitudinal strain in their matched comparison. Neither myocardial strain nor annular displacement directly measures a coronary segment's three-dimensional anchor trajectory. The mismatch hypothesis therefore predicts regional geometry and boundary conditions, not necessarily greater global systolic shortening in every affected patient.

Acquired collateral tortuosity after myocardial infarction is compatible with reference-length growth under constraint. Hutchins, Miner and Bulkley [2] related collateral turn frequency to diameter and infarct age in autopsy specimens, and explicitly discussed elongation of vessels with constrained ends. The observations did not establish local in-vivo pressure. In a branching network, occlusion may increase donor-junction pressure under finite upstream resistance while other segments experience different pressure changes. Flow-driven arteriogenesis and local tissue remodeling remain competing or complementary mechanisms.

Female predominance may reflect differences in vessel size, span, support, wall architecture or other biological factors. A sex effect cannot be deduced from radius alone: the bending-to-force ratio, reference state, and surrounding anatomy all scale differently. No sex-specific mechanical calibration was performed.

### 4.5 Implications for intimal remodeling

Geometric accommodation and wall thickening can alter different components of mechanical loading. Our equal-volume counterfactual suggests that geometric compliance may reduce axial reaction and, in selected moving-anchor conditions, average hoop strain, whereas redistribution of material into the intima may reduce hoop stress without reducing the strain excursion.

This distinction is relevant to mechanobiology because cells may regulate constituent-specific stress, strain, matrix organization, or a more complex homeostatic signal. The present study does not identify which of these variables controls vascular smooth muscle cell remodeling. It also does not establish that diffuse intimal thickening and tortuosity are mutually exclusive.

The clinical literature reports heterogeneous relationships between coronary tortuosity and atherosclerotic disease [16–19]. Associations between local curvature and intimal distribution, or between tortuous segments and fewer angiographic stenoses, may arise from mechanical effects, selection, altered flow, or reverse causation through plaque-related stiffening. Angiographic absence of stenosis is not evidence of absent intimal thickening or lipid retention. Moreover, our simulated local maxima can increase with tortuosity. It would therefore be premature to describe curvature as generally atheroprotective.

The hypothesis of geometric adaptation can be tested independently of any hypothesis concerning lipid retention or atherosclerosis. A longitudinal study would need to establish whether a change in geometry precedes a change in intimal structure under measured, comparable loading conditions.

### 4.6 Falsifiable predictions

First, at matched pressure, material state and attachment motion, permitting an additional stable shape degree of freedom should reduce the incremental constraint stiffness relative to locking that same degree of freedom. Direct force measurements in controlled inflation–extension experiments can test this result. A comparison of unrelated straight and tortuous specimens would not isolate geometry.

Second, the sign and amplitude of the response should depend on local pressure–length coupling and endpoint motion. Simultaneous pressure, intravascular diameter and three-dimensional centerline/attachment trajectories would test the phase-dependent mismatch prediction. A full-field mechanical model or direct tissue measurement is needed to distinguish concave and convex local deformation. Failure to reproduce the predicted conditional changes would weaken the local-ring extension of the hypothesis.

Third, if persistent acquired tortuosity results from constrained reference growth, longitudinal growth or a reduction in available path should precede persistent excess length. Free or mobile constraints should instead permit greater straight elongation. Serial geometry alone cannot uniquely distinguish material growth from changing stretch; paired reference-state measurements are required in an experimental preparation.

Fourth, if geometric accommodation reduces a stimulus for intimal remodeling, changes in layer-specific mechanical signals must precede and predict subsequent histological changes at matched pressure and flow. A null result, or increased local disease at strain concentrations, would challenge the proposed atherosclerosis extension without necessarily disproving axial geometric compliance.

### 4.7 Limitations

This investigation uses reduced-order models, passive strip-derived material parameters, imposed sinusoidal shapes, selected reference states and illustrative hydraulic waveforms. The initially curved geometry is treated as equilibrated without resolving its baseline curved-wall stress field. The independent-ring calculation is not mechanically compatible in three dimensions. Residual stresses, active contraction, viscoelasticity, perivascular contact, distributed cardiac deformation, branching, pulsatile wave propagation, and bidirectional fluid–structure coupling were not represented in a unified model.

The cross-study calibration check failed at larger stretches. Even the nonlinear growth audit retains uncertain compression behavior and a frozen equivalent bending rigidity. The arbitrary growth-law coefficients and preference weights have no validated human interpretation. The numerical comparisons establish behavior of the specified surrogate models, not quantitative predictions for individual human vessels. A directly calibrated inflation–extension constitutive law, independent validation of local deformation and a compatible curved-wall model are required for physiological prediction.

## 5. Conclusion

A nonstraight arterial geometry may accommodate incompatible preferred-length changes and anatomical constraints through geometric deformation. In the reduced models, this mechanism reduces incremental axial constraint loading, while its consequences for local circumferential deformation depend on motion, pressure coupling and support. Constrained length growth can generate curved equilibria, but the predicted threshold is strongly constitutive-model dependent.

Coronary tortuosity is therefore a plausible mechanical accommodation to combined cyclic loading and constraint, not an established biological adaptation to chronic pressure alone. Its formation mechanism, physiological effect size and relationship to intimal remodeling require independent testing.

## References and source identifiers

The following source identifiers link to the original studies used in this draft; journal-specific bibliographic formatting and all extracted figure values require final verification against the archived primary PDFs.

1. Hutchins GM, Bulkley BH, Miner MM, Boitnott JK. Coronary geometry and cardiac dimensions, 1977. [PMID 141878](https://pubmed.ncbi.nlm.nih.gov/141878/).
2. Hutchins GM, Miner MM, Bulkley BH. Coronary collateral morphology, 1978. [PMID 623014](https://pubmed.ncbi.nlm.nih.gov/623014/).
3. Jakob et al. Coronary tortuosity in hypertension and aortic regurgitation, 1996. [PMID 8722854](https://pubmed.ncbi.nlm.nih.gov/8722854/).
4. Oehler, Minnier and Lindner. Coronary tortuosity and longitudinal cardiac motion, 2017. [PMID 28781117](https://pubmed.ncbi.nlm.nih.gov/28781117/).
5. Khosravani-Rudpishi, Akhavan-Khaleghi and Hosseinsabet. Myocardial strain and coronary tortuosity, 2018. [PMID 29683198](https://pubmed.ncbi.nlm.nih.gov/29683198/).
6. Jackson et al. Arterial adaptation to increased axial stretch, 2002. [PMID 11988494](https://pubmed.ncbi.nlm.nih.gov/11988494/).
7. Jackson et al. Arterial adaptation to axial unloading, 2005. [PMID 15746437](https://pubmed.ncbi.nlm.nih.gov/15746437/).
8. Liu and Han. Mechanical buckling of artery under pulsatile pressure, 2012. [PMID 22356844](https://pubmed.ncbi.nlm.nih.gov/22356844/).
9. Liu and Han. Mechanical buckling of arterioles in collateral development, 2013. [PMID 23034307](https://pubmed.ncbi.nlm.nih.gov/23034307/).
10. Weiss et al. Constrained arterial growth and tortuosity, 2020. [PMC7821897](https://pmc.ncbi.nlm.nih.gov/articles/PMC7821897/).
11. Holzapfel GA, Sommer G, Gasser CT, Regitnig P. Determination of layer-specific mechanical properties of human coronary arteries with nonatherosclerotic intimal thickening and related constitutive modeling. 2005. [PMID 16006541](https://pubmed.ncbi.nlm.nih.gov/16006541/).
12. Van Andel CJ, Pistecky PV, Borst C. Mechanical properties of porcine and human arteries: implications for coronary anastomotic connectors. 2003. [PMID 12842513](https://pubmed.ncbi.nlm.nih.gov/12842513/).
13. Carboni et al. Passive mechanical properties of porcine left circumflex artery and its mathematical description. 2007. [PMID 16497534](https://pubmed.ncbi.nlm.nih.gov/16497534/).
14. Van den Broek et al. A generic constitutive model for the passive porcine coronary artery. [PMID 20556629](https://pubmed.ncbi.nlm.nih.gov/20556629/).
15. Fogell et al. Considering the influence of coronary motion on artery-specific biomechanics using fluid-structure interaction simulation. 2023. [PMID 37436564](https://pubmed.ncbi.nlm.nih.gov/37436564/).
16. Li et al. Coronary tortuosity and clinical associations, 2011. [PMC3164184](https://pmc.ncbi.nlm.nih.gov/articles/PMC3164184/).
17. Li et al. Coronary tortuosity and segmental atherosclerosis, 2018. [PMC6300977](https://pmc.ncbi.nlm.nih.gov/articles/PMC6300977/).
18. Li et al. Coronary tortuosity and coronary calcification/stenosis, 2022. [PMC8867736](https://pmc.ncbi.nlm.nih.gov/articles/PMC8867736/).
19. El Tahlawi et al. Coronary tortuosity and coronary calcium, 2016. [PMID 26828751](https://pubmed.ncbi.nlm.nih.gov/26828751/).

## Data and code availability

The eight model implementations, tabular results, evidence extraction notes and final numerical audit are archived in the [project repository](https://github.com/LipidLore/PAPERS/tree/main/Coronary%20Artery%20Tortuosity%20as%20a%20Mechanobiological%20Adaptation%20to%20Chronic%20Pressure%20Loading). A submission-specific immutable version and redistribution permissions for source articles remain to be established. No new human or animal experiments were conducted. Author information, funding, conflicts of interest, ethics statement and AI-use declaration require author confirmation before submission.

## Editorial notes — remove before submission

- The title preserves the working hypothesis; consider replacing “as a mechanobiological adaptation to chronic pressure loading” with “as geometric accommodation of cyclic mechanical constraints” if emphasizing demonstrated results rather than the unproven causal hypothesis.
- Figure assets and final reference metadata are not yet publication-ready. Main figure plan: (1) thermal expansion-loop analogy; (2) geometric compliance and local bending trade-off; (3) hydraulic counterfactual; (4) nonlinear instability and constitutive uncertainty; (5) motion-dependent mean/peak hoop comparison.
- Preserve the negative calibration result in the main manuscript. Do not frame numerical verification as independent validation.
