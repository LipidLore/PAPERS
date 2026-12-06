# Evidence 001 — van Andel et al. (2003): pressure–axial coupling

Date: 6 December 2026. Preliminary figure-based extraction, not final digitization.

Source: van Andel CJ, Pistecky PV, Borst C. Mechanical properties of porcine and human arteries: implications for coronary anastomotic connectors. Ann Thorac Surg. 2003;76:58–64, discussion 64–65. DOI 10.1016/S0003-4975(03)00263-7. PMID 12842513.

Provenance: original PDF in PR #1, commit 15464449a6c7fa6e5546905c6147969776be8f49, PAPERS/van Andel 2003 - Mechanical properties of porcine and human arteries, implications for coronary connectors (PMID 12842513).pdf. Figure 2 embedded monochrome CCITT image object 29 was decoded and inspected; figure 3 object 30 was also inspected. The following values are approximate visual readings from the plotted points, not author-supplied raw data. Figure 2 depicts one representative LAD from human subject B (male, 61 years), not a population average. The paper explicitly notes substantial interspecimen variability.

## Experimental setup

Cannulated artery immersed in Tyrode solution at 37°C. External diameter and axial tensile force f measured at several imposed axial lengths during inflation; human pressure range 0–200 mmHg. Human representative LAD axial engineering prestretches 10%, 20%, 25%. Porcine LAD 30%, 40%, 50%. The authors' stress calculation includes pressure end-load and measured force, consistent with treating f as reduced/external axial force rather than total wall force.

## Preliminary visual reading of Figure 2, human panel

| P (mmHg) | f at 10% stretch (N) | f at 20% (N) | f at 25% (N) |
|---:|---:|---:|---:|
| 80 | ~0.34 | ~1.48 | ~1.94 |
| 100 | ~0.38 | ~1.60 | ~2.07 |
| 120 | ~0.41 | ~1.70 | ~2.20 |

Approximate uncertainty for reading points: order 0.02–0.04 N (not a statistical confidence interval); no claim about precision of derivative or between-specimen variance. Values should be re-digitized with axis calibration before submission.

All three human curves rise over this pressure range. At 20% stretch, finite-difference pressure–force slope ~0.0055 N/mmHg. The secant force gradient between 10% and 25% at ~100 mmHg is (2.07-0.38)/0.15 ~11.3 N per unit engineering strain. With lambda_z ~1.2, illustrative beta_P ~-4.1e-4 per mmHg (local derivative approximated by finite differences across large prestretch intervals; not a measured population parameter).

An alternative interpolation: hold f at the 80 mmHg, 20% stretch value (~1.48 N). At 120 mmHg the force at 10% stretch is ~0.41 N and at 20% is ~1.70 N; linear interpolation gives engineering strain ~0.183, corresponding to lambda_z ~1.183. Relative loaded length change (1.183/1.2 -1) ~-1.4%. This assumes linear interpolation of force between two measured stretch curves; no direct constant-force elongation experiment was conducted.

## Interpretation

Let lambda=L/L0 at a fixed remodeling state. For positive incremental axial stiffness and constant reduced axial force,

$$
\beta_P=\left.\frac{\partial\ln L}{\partial P}\right|_f
=-\frac{(\partial f/\partial P)_\lambda}{\lambda(\partial f/\partial\lambda)_P}.
$$

The sign is negative for the representative human LAD at the three imposed lengths in the plotted physiological pressure region. Thus the original assumption of acute pressure-induced elongation is not supported by this figure. At constant force, this vessel tends to shorten as pressure rises. At fixed length the reduced axial tensile force rises with pressure; this does not support a simple claim that acute pressure loading necessarily reduces effective axial tension.

The pipeline analogy survives at the level of cyclic axial mismatch regardless of its phase/sign, but a chronic positive axial growth response must be demonstrated independently. Acute reversible shortening and chronic growth of reference length are separate mechanisms. The counterfactual simulations must quantify whether curvature reduces cyclic load and whether pressure-driven mismatch, myocardial motion or remodeling is dominant.

## Important internal comparison

The representative human IMA in Figure 3 also shows increasing measured axial force with pressure. Porcine IMA curves are different and several decrease. These data do not establish that pressure–axial coupling alone explains the distinct distribution of tortuosity between vessel types. Porcine LAD near 30% prestretch has relatively flat force response in Figure 2, whereas higher prestretches show positive slopes. Species, age, prestretch and arterial bed matter.

## Next steps

- Digitize figures 2 and 3 with reproducible pixel calibration and uncertainty.
- Analyze Carmines (1991), van den Broek (2011), Huo (2012), and Guo (2012) for independent pressure–axial coupling under defined force conventions and reference states.
- Do not extrapolate the representative older male specimen to hypertensive women.
- Separate active tone, pressure pulse, mean pressure, myocardial motion, and chronic axial growth.
- Retain negative findings in the manuscript; do not select evidence to force the originally anticipated direction.
