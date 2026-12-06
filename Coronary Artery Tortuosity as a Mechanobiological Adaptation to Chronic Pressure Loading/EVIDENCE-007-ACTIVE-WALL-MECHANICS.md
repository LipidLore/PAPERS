# Evidence 007 — Active biaxial and triaxial coronary wall mechanics

6 December 2026. Text-based extraction of two original PDFs from PR #1 (head 15464449a6c7fa6e5546905c6147969776be8f49). No new image digitization.

## Huo et al. (2012)
Biaxial vasoactivity of porcine coronary artery. Am J Physiol Heart Circ Physiol 302:H2058–H2063. DOI 10.1152/ajpheart.00758.2011; PMID 22427520.

Six porcine RCA segments, fixed axial stretches 1.3 and 1.5, pressure 20–200 mmHg in steps of 20, K+-induced constriction vs calcium-free relaxation. Measured pressure, outer diameter and reduced axial force. At 80 mmHg:
| Axial stretch | Passive outer diameter (mm) | Active outer diameter (mm) | P |
|---|---:|---:|---:|
| 1.3 | 4.01 ± 0.16 | 3.41 ± 0.17 | <0.05 |
| 1.5 | 3.75 ± 0.20 | 3.28 ± 0.24 | 0.16 |

At lambda_z=1.3: mean hoop stress 40.3 to 35.9 kPa (−10.9%), reported mean circumferential strain 0.80 to 0.58 (−27.5%) with active constriction, under constant transmural pressure. These are through-wall estimates, not cyclic strain amplitudes. Reference inner/outer no-load diameter 1.69 ± 0.04 / 2.25 ± 0.08 mm; zero-stress opening angle 126 ± 22 degrees (mean ± SE).

Passive Fung model W=C1/2*(exp(Q)−1), Q=a1 E_theta²+a2 E_z²+2 a4 E_theta E_z; Green strains. Pooled fit C1=1.33 kPa, a1=3.08, a2=2.48, a4=0.49; R² hoop 0.96, axial 0.90. Active Gaussian-error-function energy model fitted over 60–200 mmHg: pooled C2=4.18 kPa, b1=0.120, b2=0.182, b'=20.3; R² hoop 0.71, axial 0.78. See Eq. A11 for exact functional form, validate before implementation. Do not mix with Lu's differently parameterized 3D model. The active stress maximum corresponds to matched stretch states at passive pressure 80–100 and active pressure 140–160 mmHg; not an in-vivo pressure threshold for activation. Basal tone and diseased human vessels not characterized. Active stress is defined by comparing active/passive at matched stretch, distinct from total stress differences at matched pressure.

## Lu et al. (2017)
Passive and Active Triaxial Wall Mechanics in a Two-Layer Model of Porcine Coronary Artery. Sci Rep 7:13911. DOI 10.1038/s41598-017-14276-1; PMID 29066847.

Reanalysis of previously published experiments, 5 intact RCA and 6 isolated intima-media (IM) samples, 60 mM potassium and calcium-free relaxation. Fixed axial stretches 1.3 and 1.5; pressure 20–200 mmHg. Radial stresses and strains inferred from mechanical equilibrium and incompressibility using biaxial data, not independently measured in triaxial tests. Fung 3D passive energy plus active model fitted by genetic algorithm; shear deformations omitted. Table 1 whole-wall passive mean parameters C1=6.29, a1=3.05,a2=4.56,a3=4.75,a4=5.59,a5=5.25,a6=2.15; active C2=12.8,b1=0.45,b2=0.83,b3=1.89,b'=7.28. Table 2 IM passive C1=5.13,a1=4.96,a2=3.44,a3=4.28,a4=4.23,a5=4.33,a6=3.32; active C2=44.2,b1=0.51,b2=1.06,b3=4.29,b'=5.18. Use exact equations and specimen parameter sets rather than assuming averaged constants provide a stable constitutive fit. C values and units should be checked against original equations before numerical use.

Fig. 5: at P_tm=80 mmHg, lambda_z=1.3, modeled thickness 0.22 mm, hoop Cauchy stress ~80 kPa luminal side to ~160 kPa IM/adventitia interface, abrupt decrease to <5 kPa in adventitia, then slight rise. Radial Cauchy stress continuous, compressive at lumen ~−11 kPa, approaches zero at unloaded outside. K+-induced vasoconstriction reduces IM hoop Cauchy stress ~15% while having relatively negligible effect on radial stress, increasing magnitude of radial-to-hoop stress ratio. Tangential stress can be discontinuous across a material interface, unlike radial traction. These are model outputs, not direct microscopic stress measurements. Fig. 6 doubles pressure to 160 mmHg and thickness to 0.44 mm simultaneously: hoop stress relatively unchanged, radial stress substantially increased. Increasing IM/total thickness ratio alters stress distributions, reducing hoop stress and increasing radial stress magnitude in modeled conditions. Cannot isolate pressure from thickness effects in this comparison. Authors treat intima and media as one layer, explicitly neglecting separate intimal mechanical contribution; this is not appropriate for aged human coronaries with substantial DIT (Holzapfel 2005).

## Engineering integration

At a given remodeled state define reduced axial force F(P,lambda_z,a) with a representing activation. For stable positive axial tangent stiffness:
d ln L = −(F_P dP + F_a da)/(lambda_z F_lambda) at constant reduced axial force.
The pressure-length coefficient and the activation-length coefficient are distinct and potentially load dependent. Do not equate acute vasoconstriction with chronic growth, or apply K+-induced maximal activation directly to phasic physiological vasomotion. At constant P and imposed axial length, active contraction modifies radius, thickness, wall force and flexural rigidity; therefore the stability threshold may change but its sign must be computed. Compare relaxed, basal-tone sensitivity and activated states with matched hydraulic pressure/anchor waveforms.

Incompressibility gives det F_deformation≈1 and for principal stretches lambda_r lambda_theta lambda_z≈1. This is a local kinematic constraint, not a rule that bending must reduce hoop strain. Model layer-specific fields, including residual stress, external compression and shear for curved geometry. Thickening can normalize hoop stresses while radial compression persists or increases; local luminal radial traction equals negative lumen pressure relative to outside reference. For native mammary vs epicardial coronary comparison, preserve different wall architecture, support, branch anchoring and distal impedance; do not generalize pig RCA tone to human LAD or infer beat-synchronous active contraction.

Next: remaining 6 PDFs — Friedman 1993/1996 histomorphometry and El Tahlawi 2016, Li 2011/2018/2022 clinical associations. 20/26 extracted.
