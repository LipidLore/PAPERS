# Model 001 — Incremental geometric compliance of a precurved coronary segment

6 December 2026. **Proof of mechanical principle, not a validated coronary FSI or growth model.**

## Reproduction
`node -e "process.stdout.write(require('./MODEL-001-ARCH.js').csv)" > reproduced.csv`
Source: MODEL-001-ARCH.js; complete sweep: MODEL-001-RESULTS.csv (288 deterministic parameter cases).

## Mechanical model
A planar sinusoidal centerline x=D u, y=a sin(n pi u), u in [0,1]. Reference configurations have common baseline chord D=30 mm and loaded arc length L determined by TI=L/D. Identical section and material parameters in each comparison; different arc length by construction. Baseline curve assumed in equilibrium (balancing reference loads or intrinsic curvature not independently reconstructed). Only incremental behavior around that equilibrium is solved.

Arc length and curvature integrated numerically; derivatives with respect to D and a evaluated exactly for assumed sinusoidal family. At baseline define g=(L_D,L_a), H=Hessian(L), K=EA/L. Quadratic incremental potential:
U = K/2 (g·dx − L beta dP)^2 + B/2 integral[(d kappa)^2 ds] + F0/2 dx^T H dx + k L/4 da^2.
dx=(dD,da); B=EI, F0 baseline reduced tensile force, k distributed transverse foundation stiffness (N/mm²). Free pressure-driven increment L beta dP represents the reduced axial force response; do NOT subtract P*A again. B and F0 tangent coefficients frozen at baseline. Baseline linear equilibrium terms omitted; the quadratic potential is incremental, not absolute tissue stored energy. The model uses an effective preferred length parameter, not true unloaded tissue length. Amplitude response follows minimization over da at imposed dD, dP. Reaction is derivative with respect to dD. Effective end stiffness is the Schur complement K_DD−K_Da²/K_aa. Stable tangent assumed; does not simulate spontaneous buckling or post-buckling of an initially straight segment.

Input parameters: EA=13.56 N from preliminary Van Andel visual extraction (slope 11.3 N per engineering axial strain times lambda=1.2); outer radius 1.77 mm and estimated inner radius 0.88 mm from group dimensions; B=EA*(ro²+ri²)/4=13.245747 N mm² using homogeneous section approximation. These mix representative force and group dimensions, not a calibrated individual vessel. Baseline F0 1.5 N is an approximate scenario; beta −0.00041/mmHg from Evidence 001. Opposite sign and zero are sensitivity scenarios, not measured human estimates. D, TI, myocardial displacement, foundation and wave count are illustrative. No active tone, anisotropic constituent law, fluid dynamics, pressure dependence of bending modulus, distributed moving myocardial contact or growth. Pressure is prescribed independently of flow; coronary distal compression must be modeled in the next stage.

## Baseline comparison
D=30 mm, n=1, F0=1.5 N, k=0, beta=−0.00041/mmHg; TI 1 vs 1.05.
| Scenario | Straight delta reaction N | Curved delta reaction N | Straight residual membrane strain % | Curved residual membrane strain % | Curved peak bending proxy % |
|---|---:|---:|---:|---:|---:|
| dP=40, dD=0 | +0.222384 | +0.124917 | +1.640 | +0.870 | 0.706 |
| dP=0, dD=−0.9 | −0.406800 | −0.230687 | −3.000 | −1.605 | 1.534 |
| dP=40, dD=−0.9 | −0.184416 | −0.105770 | −1.360 | −0.734 | 0.828 |

Effective end stiffness 0.452 vs 0.256319 N/mm (−43.3%). Combined absolute reaction reduction 42.6%; pressure-only 43.8%; motion-only 43.3%. Combined residual axial membrane-plus-bending proxy peak 1.36% straight vs 1.562% curved (+14.8%). This proxy subtracts preferred pressure strain before adding bending; it is NOT total measured material strain, constituent strain or strain fatigue metric. At positive beta and otherwise identical inputs, combined reaction −0.629184 vs −0.355605 N; proxy 4.64% vs 4.716%. Distinguish reduced reaction from local burden.

## Sweep audit
{
  "curvedCases": 216,
  "nonzero": 192,
  "lowerReaction": 192,
  "higherPeak": 154,
  "lowerPeak": 38,
  "lowerStiffness": 216
}
Counts describe chosen deterministic parameter grid, NOT prevalence or statistical confidence. Cases with zero reference reaction omitted from reaction/peak counts. A finite-curvature comparator may have nonzero peak proxy even when straight reaction vanishes, and linearization validity varies with amplitude increment. Grid uses 3 beta values × 2 F0 × 2 k × 2 n × 4 TI × 3 loading cases. End stiffness comparison is between paired baseline parameter sets. No inferential P-values.

Checks: exact straight pressure-only and displacement-only reaction, zero-load reaction, positive reduced tangent stiffness and finite outputs passed. The source provides locked-amplitude comparison as an optional control; the main sweep permits amplitude variation. Further numerical checks against finite displacement and beam FE needed. Parameter sensitivity is exploratory.

## Interpretation and next gate
An existing curved geometry can reduce incremental longitudinal end stiffness/reaction while local bending strains rise; the mechanical advantage is selective, not blanket wall protection. The result is expected from structural compliance and is a proof of principle only, not evidence that coronary tortuosity evolved adaptively. Need nonlinear multi-mode elastica/FE model with same initial tissue state where possible, length-matched controls and matched support/anchor motion, pressure-dependent axial force and stiffness, layered wall constitutive model, hydraulic network with systolic distal impedance and external pressure. Pre-specified outcomes: cyclic reaction amplitude, total axial/circumferential/radial strain fields and constituent loads, perfusion, and localized peaks. No antiatherogenic effect or hoop strain reduction inferred from this model.