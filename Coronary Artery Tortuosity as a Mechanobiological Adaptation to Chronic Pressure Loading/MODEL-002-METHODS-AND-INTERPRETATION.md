# MODEL-002 — Periodic distal compression and coronary geometric compliance

6 December 2026. **Illustrative computational counterfactual, not a validated mammary/coronary physiological simulation.**

## Reproduction
From this directory:
node -e "const h=require('./MODEL-002-HYDRAULICS.js');const r=h.run(require('./MODEL-001-ARCH.js').model);process.stdout.write(h.csv(r.rows))" > reproduced-waveforms.csv
For mechanics replace r.rows with r.mech. No dependencies except Model 001.

## Equations and assumptions
Two compliant compartments: upstream epicardial node Pe; downstream compressible arteriolar compartment with lumen pressure Pm and transmural pressure Pt=Pm-Pext. Source Pa; venous outlet Pv.
Qin=(Pa-Pe)/Ru; Qdist=(Pe-Pm)/Ri(t); Qv=(Pm-Pv)/Rv.
Ce dPe/dt=Qin-Qdist; Cm dPt/dt=Qdist-Qv.
The microvascular compartment is an aggregate hydraulic compartment, not an anatomically identified capillary pressure. The resistors allow reverse flow and lack explicit collapsible-vessel/vascular waterfall behavior. Pa=80+40g(t) mmHg, g=sin²(pi*t/0.35) during first 0.35 s of each 1-s beat and zero otherwise. Pv=5. Ru=3, Ri0=20, Rv=65 mmHg s/mL. Ce=.003, Cm=.015 mL/mmHg. Five cases: runoff (Ri constant and Pext=0), impedance only (Ri=Ri0*(1+8g)), compression only (Pext=65g), combined coronary, and combined plus illustrative epicardial external pressure Pepi=10g. In the last case Pepi is applied only in postprocessing Ptm=Pe-Pepi; hydraulic compliance does NOT respond to epicardial external pressure in that case. No wave propagation or inertance, no fluid–structure feedback, no autoregulation, no branch network, no measured input. Source waveform, phase and all hydraulic parameters chosen for illustration, not fitted to patient/mammary data. The runoff comparator maintains positive distal flow; its proximal Qin can transiently reverse due to capacitance.

Explicit RK4, dt=.0005 s, 20 beats, final periodic beat analyzed. Checks: constant pressure flow matches analytical series resistance, periodic state error <1e-6 mmHg, cycle mean flow imbalance <1e-6 mL/s, dt halving changes Pe range <.01 mmHg. All passed.

## Hydraulic results
Peak of imposed systolic waveform (Pa=120):
| Case | Pe mmHg | Ptm mmHg | Qdist mL/s | Qin mL/s | Pe cycle range mmHg |
|---|---:|---:|---:|---:|---:|
| Runoff |112.862|112.862|2.21778|2.37933|35.5635|
| Impedance |118.454|118.454|0.34865|0.51518|42.0203|
| Compression |118.911|118.911|0.24127|0.36310|43.1095|
| Coronary |119.382|119.382|0.04211|0.20584|44.5376|
| Coronary + external pressure |119.382|109.382|0.04211|0.20584|44.5376|

Combined vs runoff: Pe at systolic peak +6.52045 mmHg; distal flow −98.1%; Pe range +25.2%. Ptm range with Pepi=10g is 34.6149 mmHg, slightly below runoff 35.5635. Cycle mean distal flow: runoff .931818 vs combined .888830 mL/s (55.9 vs 53.3 mL/min). These effects are conditional on specified finite upstream resistance and distal loading. They do not prove that actual native IMA pressure is lower than coronary pressure or that systolic wall load increases everywhere.

## One-way coupling to Model 001
For each waveform, use Ptm variation from phase-zero baseline and prescribed anchor shortening dD=-30*motion*g mm. Superpose Model 001 linear tangent solutions for unit pressure and unit displacement. F0=1.5 N, lateral foundation k=.02 N/mm²; geometry TI=1 and 1.05, n=1. 60 cases (5 hydraulic scenarios × 2 motion amplitudes × 2 TI × 3 beta values). beta=−.00041/mmHg is the preliminary Van Andel estimate; zero and positive sign are sensitivity cases. Compute peak-to-peak incremental anchor reaction and a residual strain+bending proxy (not measured material strain or fatigue).
| Case, beta negative | Motion | Straight reaction range N | Curved reaction range N | Straight peak proxy % | Curved peak proxy % |
|---|---:|---:|---:|---:|---:|
| Runoff |0|.197719|.144854|1.4581|1.4265|
| Coronary |0|.247611|.181406|1.7375|1.6998|
| Runoff |3%|.222311|.150938|1.5620|1.7709|
| Coronary |3%|.174003|.115516|1.2832|1.4977|
| Coronary + external pressure |3%|.229256|.155952|1.6907|1.8969|

With fixed anchors the increased pressure excursion raises reaction range by 25.2%; curvature reduces that range by 26.7%. With imposed shortening and negative beta, pressure-driven preferred shortening partly cancels imposed shortening. Combined coronary case can thus have smaller axial reaction range than runoff with the same motion. This counterexample is essential: higher pressure alone does not determine higher multiaxial load. Changing beta sign or phase changes interaction. Peak proxy can rise despite reduced reaction. No circumferential strain prediction, spontaneous tortuosity or chronic growth result.

## Next gate
Calibrate the hydraulic waveforms using published simultaneous phasic pressure/velocity measurements (e.g., Fogell 2023) and independently estimate local external pressure, segment-specific anchor motion and coronary vs native IMA material architecture. Add moving external support in hydraulic compliance (C_e d(Pe-Pepi)/dt), pressure-volume law, feedback from lumen geometry to flow resistance, and layer-specific anisotropic incompressible mechanics. Evaluate local hoop strain and energy, not just pressure or axial end reaction. Archive counterexamples, vary phase and compare length-matched controls. The present results demonstrate the hydraulic mechanism under stipulated conditions, not disease protection or clinical validity.
