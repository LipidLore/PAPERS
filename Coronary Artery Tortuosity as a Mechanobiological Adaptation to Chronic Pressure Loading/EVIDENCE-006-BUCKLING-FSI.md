# Evidence 006 — Pressure-dependent structural stability and coronary motion

6 December 2026. Text-based extraction of three primary PDFs in PR #1 (head 15464449a6c7fa6e5546905c6147969776be8f49). Values are from article text/tables; no figure digitization.

## Liu and Han, Mechanical buckling of artery under pulsatile pressure (2012)
J Biomech 45:1192–1198. PMID 22356844. Ten excised porcine carotids; first five tested under static, steady and pulsatile conditions at two axial stretches; second five compared steady and pulsatile at lambda=1.5. Free-end inflation showed simultaneous elongation and dilation. Fixed-end inflation produced lateral buckling; operational threshold ~0.5 mm deflection.

Table 3, first five specimens, means (mmHg):
| Axial stretch | Static | Steady flow | Pulsatile peak |
|---|---:|---:|---:|
| 1.3 | 54.9 | 53.4 | 52.3 |
| 1.5 | 86.4 | 94.2 | 92.8 |

Pulsatile threshold increased ~77% when stretch increased from 1.3 to 1.5. Second group steady 92.8 and pulsatile peak 91.0 mmHg; no significant difference. In low-frequency regime, peak pressure approximated the static threshold; high-frequency simulations (>5 Hz) deviated. With pulse pressure defined as peak-minus-trough and midpoint pressure as average of peak and trough, the peak equals midpoint plus half pulse pressure (not the clinical time-averaged MAP plus half PP). Use actual local transmural waveform. Model estimates differed substantially from experimental values (Table 4 differences 4–52.7%); no perivascular support included, no layered wall, no cardiac motion. These thresholds cannot be transferred directly to coronary arteries. Buckling is reversible in this experiment; no chronic growth or mechanical benefit demonstrated.

## Liu and Han, Mechanical buckling of arterioles in collateral development (online 2012, journal 2013)
J Theor Biol 316:42–48; DOI 10.1016/j.jtbi.2012.09.029; PMID 23034307. Nonlinear incompressible Fung cylinder on elastic matrix, fitted to prior cat mesenteric arteriole pressure–diameter data with assumed axial loading; axial properties not independently identified from biaxial data. Model predictions, not direct observations of coronary collaterals.

Eq. 1:
P_cr = [N + EI q² + k_s/q²]/(pi R_i²), q=n pi/l.
N denotes axial wall force including pressure end load in their convention. P_cr is implicit because force, radius and bending rigidity depend on pressure and stretch. Do not double-subtract pressure end load if using reduced measured axial force. Minimize over admissible integer modes with boundary conditions appropriate to the vessel.

Simulated vessel inner radius 50 micrometers, wall thickness 10 micrometers, length 10 mm, supporting matrix stiffness 5 kPa: 0 to 30% axial growth reduced critical pressure from 51.0 to 22.2 mmHg (−56.5%); mode number 23 to 33; reported length scale 435 to 303 micrometers (l/n, half-wavelength for sinusoidal q=n pi/l).
At 10% axial growth, support 0.5, 1, 5 kPa produced respective thresholds 15.3, 18.9, 38.2 mmHg and modes 18, 20, 26. Without support n=1.
At 10% axial growth, thickness 20 micrometers, radius growth 50 to 200 micrometers reduced threshold 52.8 to 29.3 mmHg and mode 23 to 7. Increasing thickness at fixed radius raised threshold.
Thus longitudinal growth and dilation favor loss of stability in this model, while thickness growth and external support resist it. Increased support can simultaneously shorten the spatial scale of permitted buckling. This is a geometric/mechanical trade-off, not proof that wall thickening is an alternative to tortuosity in vivo; both can coexist.

## Fogell et al. (2023), Considering the Influence of Coronary Motion on Artery-Specific Biomechanics Using Fluid-Structure Interaction Simulation
DOI 10.1007/s10439-023-03214-0; PMID 37436564. Three artery-specific models (LAD, LCx, RCA), measured geometry and inlet velocity/outlet pressure waveform; bending displacements derived from systolic vs diastolic 3D-QCA centerlines, prescribed on about 30% of outer wall circumference, synchronized to ECG. Without-bending axial/circumferential ends constrained, radial motion allowed. Elastic support modulus 10 kPa, Poisson 0.05, selected to allow distension. Verified proximal LAD distension 5.3% modeled vs IVUS 4.5 ± 1%; no equivalent regional dynamic strain validation.

Table 3, spatial median signed cyclic logarithmic strains (%) and min/max:
| Direction/vessel | Without bending median | With bending median | With bending min, max |
|---|---:|---:|---:|
| Axial LAD | 0.12 | −2.87 | −33.93, +24.66 |
| Axial LCx | 0.02 | 1.07 | −9.77, +5.98 |
| Axial RCA | 0.02 | −1.13 | −13.29, +15.79 |
| Circumferential LAD | 5.06 | 1.12 | −23.89, +12.97 |
| Circumferential LCx | 4.52 | 3.59 | −4.52, +5.94 |
| Circumferential RCA | 3.51 | 1.80 | −5.09, +7.85 |
| Radial LAD | −4.46 | 1.35 | −21.41, +31.70 |
| Radial LCx | −4.08 | −3.92 | −10.24, +9.24 |
| Radial RCA | −3.07 | −0.40 | −19.57, +16.06 |

Circumferential median reductions calculated from medians: LAD 77.9%, LCx 20.6%, RCA 48.7%. These are reductions of signed spatial medians, NOT mean absolute strain, energy, fatigue burden or peak strain. Heterogeneity and extreme strains increase. With bending, distal LAD systolic diameter locally decreased ~4%; not all locations dilate in systole. tSS medians +180%, +150%, +200%; OSI relative changes +208%, 0%, +2600% (RCA baseline 0.0002 to 0.0054); TAWSS +9.8%, +8.8%, −2.0% respectively. Do not use element-wise p-values as patient-level evidence; three vessels, not a population.

Crucial distinction: Fogell tests prescribed cyclic displacement/bending on existing geometry, NOT freely evolving tortuous vs straight geometry under matched anchor conditions. Lower signed hoop strain median plus higher localized extremes motivates a hypothesis but does not demonstrate protection by tortuosity. Our test must permit curvature to respond mechanically, not prescribe favorable displacement; measure spatial absolute strain, local peaks, strain energy, constituent stresses, and reaction force under matched hydraulic/anchor loads.

## Integration
Pressure pulse and moving anchor geometry can jointly cross a time-varying structural stability boundary. Define mode-specific stiffness S_n(t)=B(t) q_n²+N_wall(t)−P_tm(t) A_i(t)+k(t)/q_n², with sign conventions as above. S_n<0 indicates instantaneous loss of static stability in the reduced model, not necessarily dynamic buckling during a brief interval. The complete model needs time dynamics, distributed support and perturbations, active tone and pressure–axial coupling. Cyclic instability may seed remodeling, but persistent tortuosity and a favorable mechanical outcome remain independent tests. Use measured pressure and velocity phase and distal systolic compression in coronary-specific simulations. The prior studies already establish pressure buckling and constrained growth; our novelty must be the quantified functional counterfactual and its coronary-specific boundary conditions.

Next: Huo 2012 and Lu 2017 (active biaxial/triaxial mechanics), then six remaining histomorphometry and plaque/clinical papers. Total extracted 18/26.
