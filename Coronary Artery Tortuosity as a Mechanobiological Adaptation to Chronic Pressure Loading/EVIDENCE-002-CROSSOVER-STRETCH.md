# Evidence 002 — Pressure–axial coupling changes sign with axial loading

6 December 2026. Primary full-text extraction from PDFs in PR #1 (head 15464449a6c7fa6e5546905c6147969776be8f49). Text-based results; no new figure digitization. This supplements EVIDENCE-001-VAN-ANDEL-2003.md.

## Carboni, Desch and Weizsäcker (2007)
DOI 10.1016/j.medengphy.2006.01.004; PMID 16497534; Med Eng Phys 29:8–16.

Six isolated porcine LCx segments, submerged in calcium-free solution with EDTA at 37°C; upper cannula and closed distal end bearing weights. Pressure and external axial force were controlled; diameter and length measured. This is the direct constant-force inflation experiment complementary to van Andel's fixed-length protocol.

Results pp. 12–14, Figures 2 and 3:
- Representative experiment #5 lengthened on inflation at small axial loads and shortened slightly at the highest load.
- Tested representative loads: 19, 27, 37, 45, 64, 89, 107, 133 mN.
- Crossover external axial force: 65 ± 24 mN (mean ± SD, six specimens).
- Corresponding crossover stretch: 1.41 ± 0.07.
- At crossover, axial Green strain is nearly pressure-independent by the selection of the load; circumferential strain increases and radial strain decreases with pressure.
- Under equibiaxial stress at relevant loads, axial strain is generally greater than circumferential strain; substantial specimen variability.

Interpretation: the pressure–length coefficient is positive at low external tension, approximately zero near crossover and negative at sufficiently high tension in the representative specimen. These observations support the physical possibility of pressure-induced reversible elongation but do not establish its magnitude or sign in living human hypertensive coronaries. Fig. 3 must be digitized for slopes; no numerical beta_P is assigned yet.

## van den Broek et al. (2011)
DOI 10.1007/s10237-010-0231-9; PMID 20556629; Biomech Model Mechanobiol 10:249–258.

Seven isolated porcine LADs; papaverine 10^-4 M; 38°C; flow stopped for cyclic inflation at 1 Hz up to 16 kPa (~120 mmHg). The authors selected the imposed axial stretch minimizing the amplitude of reduced axial force during a pressure cycle, calling it physiological stretch. Eq. 8 explicitly subtracts the pressure end load from the total axial wall force.

Table 1: selected stretch 1.39 ± 0.05 (mean ± SD), individual values 1.36, 1.49, 1.39, 1.41, 1.34, 1.38, 1.36. Loaded thickness/inner radius approximately 0.09 ± 0.02. Generic model mean deviations of 32 micrometers in radius and 6 mN in force change (29% of force range). This is an operational near-decoupling stretch, not an independent in-vivo measurement.

Independent agreement with Carboni's crossover stretch supports reproducibility across these porcine experimental protocols. It does not imply a universal human crossover value.

## Guo, Liu and Kassab (2012)
DOI 10.1152/japplphysiol.00857.2011; PMID 22162531; J Appl Physiol 112:982–989.

Ten young male Yorkshire pigs; silicone casting and morphometry with a constitutive analysis. For arterial orders 4–11 the fit to group data is lambda_z = 0.062 n + 0.75 (R²=0.99). Illustrative values n=4: 0.998 (approximately one); n=8: 1.246; n=11: 1.432. Do not extrapolate to smaller orders. Larger arteries are more axially prestretched.

Model-derived physiological circumferential stretch (not beat-to-beat strain): epicardial orders 9–11, 1.70 ± 0.04; intramyocardial orders 4–8, 1.39 ± 0.04. At the order-9 to order-8 transition, the authors report a drop from 1.67 to 1.39 despite similar axial prestretches. They attribute the difference to radial myocardial constraint. This is particularly relevant to the author's distinction between intramyocardial support, epicardial attachment, and cyclic distal compression. Cast/model estimates do not establish systolic loading or dynamic transmural pressure.

## Implication for the paper

At fixed reference state, define reduced external axial force F(P,lambda). For a stable branch with positive axial tangent stiffness,

$$
\beta_P=-\frac{F_P}{\lambda F_\lambda}.
$$

In the crossover region F_P is small; below/above it the sign can change. Replace a constant beta_P with a load-dependent response surface. The pressure-induced axial mismatch depends on both pressure and imposed length/force, with additional dependencies on tone, viscoelasticity and remodeling. The reference length evolves separately from reversible inflation-extension.

The next computational hypothesis is that tortuosity can provide geometric compliance when an artery moves away from its own pressure–axial decoupling state. The direction and magnitude of this shift cannot be inferred merely from hypertension or reduced prestretch; the human crossover is unknown. A near-zero coupling state weakens pressure-only explanations and requires testing independent myocardial anchor motion, cyclic distal compression and chronic growth. Reduced axial tension can promote buckling without proving a mechanical advantage.

Next: digitize Carboni Fig. 3 and examine Jackson (2002, 2005) and Weiss (2020) for the chronic remodeling mechanism; preserve counterevidence.
