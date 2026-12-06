# MODEL-004 — Growth-induced instability under competing remodeling laws

6 December 2026. **Exploratory bifurcation screen, not a calibrated growth-and-remodeling or chronic tortuosity prediction.**

## Reproduction
From the project directory:
node -e "const m=require('./MODEL-004-GROWTH.js');const r=m.run(require('./MODEL-002-HYDRAULICS.js').hydro,require('./MODEL-003-LAYERED-WALL.js').tangent);process.stdout.write(m.csv(r.rows))" > reproduced.csv

324 scenarios, plus selected trajectories (634 records). Parameters: 3 pressure/impedance environments x 2 motion amplitudes x 3 support stiffnesses x 2 signs of pressure–axial coupling x 3 hoop-to-axial growth gains x 3 thickness growth gains. All initial geometries straight.

## Mechanical reduction
At each beat phase, D=30*(1-motion*g_systole), m=F0/EA0+ln(D/D0)-g-beta*(Ptm-P0). Here g=ln(Lref/Lref0) represents chronic change of axial reference length and h=thickness ratio. EA=EA0*h, B=B0*h are simplified tangent scalings at fixed radius, not re-solved layered constitutive response. P0=80 mmHg; EA0=5.7343 N; B0=10.4946 N mm²; F0=.266106 N; beta magnitude .00041807/mmHg from Model 003 mean passive parameters at lambda_z=1.044. Positive beta is an illustrative sign sensitivity, not a calibrated human value. F0 is reduced axial force with pressure end load already removed.

For trial modes y=a*sin(n*pi*x/D), q=n*pi/D, n=1..8, excess length fraction e~a²q²/4, the small-slope energy per unit chord is EA/2*(m+e)^2 + (B*q²+k/q²)*e. Select mode minimizing C=B*q²+k/q². Minimizer e=max(0,-m-C/EA), a=2 sqrt(e)/q. Straight stability margin EA*m+C. The reduced axial force is EA*(m+e). This yields an analytically selected nonzero amplitude upon crossing a static stability threshold; it does not resolve time-dependent buckling, mode competition, imperfections, 3D centerline, residual curvature or tissue deposition in a curved configuration. The modeled TI=1+e is a small-slope approximation, not an exact arc length. k=0 is unsupported; k=.005 and .02 N/mm² are illustrative supports. Positive definiteness in e follows from EA>0. No second subtraction of pressure end load.

## Remodeling laws
Define dimensionless time tau, normalized axial stimulus A=cycle mean(F/EA) minus the normal coronary setpoint at matched motion, support and beta. Hoop proxy H=mean(Ptm)/(Ptarget*h)-1, Ptarget=84.3335 mmHg from Model 002 normal coronary. This is a fixed-radius thin-wall load proxy, not a directly computed hoop strain, stress or layer-specific stimulus. g'=A+chi*H; (ln h)'=eta*H. chi=0,.25,1 and eta=0,.25,1 are unknown assumed gains. Axial homeostasis is motivated qualitatively by Jackson 2002; the hoop-to-axial growth term is a hypothesis, not a measured law. No calibration of kinetic timescales or gain magnitudes. tau cannot be converted to days or years. Model does not permit curvature itself to normalize the hoop proxy, so it cannot establish adaptive hoop stress reduction. Thickness variable describes whole wall, not DIT, media or plaque specifically.

Hydraulic environments: normal coronary source 80–120, hypertensive coronary 100–160, hypertensive runoff with same pressure but no compression. Mean local Ptm 84.3335,107.1756,106.9034 mmHg, respectively. All from illustrative Model 002, not new patient measurements. Quasi-static phase equilibria at 100 samples per beat, midpoint time integration dt=.01, tau up to 12. Stop outside screening domain when e>.10 or |g|>.40 or h outside [.5,2]. Stopped trajectories are not evidence of stable permanent tortuosity. No integration/phase resolution convergence study yet.

## Outcomes
| Environment | Cases | Ever buckled | Stopped outside domain | Buckled at final tau=12 among completed |
|---|---:|---:|---:|---:|
| Normal coronary |108|0|0|0|
| Hypertensive coronary |108|32|19|3|
| Hypertensive runoff |108|32|18|3|

All chi=0 cases remain straight. Normal coronary starts at its defined homeostatic equilibrium, so its zero-buckling finding is expected by construction, not independent validation. Hypertensive coronary: chi=.25, 6/36 ever buckled; chi=1, 26/36. Stratified by thickness gain, 16/36, 10/36, 6/36 ever buckled for eta=0,.25,1; none of completed eta>0 cases remains buckled at final tau. Three completed final buckling cases have k=0 and eta=0; two buckled all sampled phases. Loaded phase-zero buckling or persistence across a beat does NOT establish unloaded permanent tortuosity.

Representative hypertensive coronary case: beta negative, 3% anchor shortening, k=.005, chi=1. Without thickening first buckling tau=.73, phase-zero buckling .79, stops at tau=1.50 with e=.100108. With eta=.25 first buckling .88, phase-zero .99, peak sampled max TI approximately 1.052 at tau=2.5, straight again by tau=4.5; final h=1.2574 and g=.023935. With eta=1 never buckles, final h=1.27085 and g=.009566. With chi=0, g=.00955 and no buckling even without thickening. Under chi=.25, eta=0 and same support, g=.07726 with no buckling. All values conditional on chosen phenomenological rules. Trajectory sampled every .5 tau; peak timing approximate.

## Interpretation and limitations
This is a conditional existence demonstration for constrained growth crossing a reduced instability boundary, not a proof that hypertension causes coronary axial growth or that tortuosity is adaptive. Similar findings in hypertensive runoff indicate lack of coronary specificity for this mean-pressure-driven law. Mean pressures in the two hypertensive environments are nearly identical; neither phasic wall strain nor cyclic distal compression is directly represented in the growth stimulus. No explicit measurement of biological growth rate, residual stress, collagen/elastin turnover, unloaded permanent geometry, active tone or tissue compatibility. No antiatherogenic inference. The hypothesis requires a growth law independently calibrated against pressure/axial load experiments (including contrary Jackson 2005 findings), and a compatible cyclic layered wall model. Next compare stimulus candidates (mean hoop load vs cyclic hoop strain, local peak, energy, axial strain and shear), with a preregistered calibration/validation split. A curvature-dependent remodeling signal is a separate hypothesis; do not hard-code protective geometry. Include native IMA data and its different material/support/anchor conditions before claiming arterial-bed specificity.