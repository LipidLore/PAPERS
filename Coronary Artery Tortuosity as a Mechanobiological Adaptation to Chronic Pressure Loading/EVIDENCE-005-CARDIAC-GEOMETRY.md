# Evidence 005 — Cardiac size, myocardial motion and coronary geometric incompatibility

6 December 2026. Text-based extraction of three primary PDFs in PR #1 (head 15464449a6c7fa6e5546905c6147969776be8f49). No new image digitization.

## Hutchins, Bulkley, Miner and Boitnott (1977)
Am Heart J 94:196–202; PMID 141878. DOI 10.1016/S0002-8703(77)80280-9.

145 of 738 autopsy coronary angiograms selected for absence of angiographic abnormality and at most trivial atherosclerosis in gross serial sections at 2–3 mm intervals. This selection precludes inference about protection from atherosclerosis. Tortuosity grade 0–4 used in the regression, not the continuous path-length ratio.

| Group | n | Heart weight (g) | Tortuosity grade |
|---|---:|---:|---:|
| Normal | 33 | 322 ± 77 | 2.2 ± 0.7 |
| LVH | 25 | 619 ± 186 | 2.2 ± 0.8 |
| Cardiomyopathy | 57 | 691 ± 194 | 1.7 ± 0.7 |
| RVH | 30 | 403 ± 121 | 2.3 ± 0.7 |
| Total | 145 | 538 ± 216 | 2.1 ± 0.7 |

Table II: age vs tortuosity r=0.402; log heart weight vs tortuosity r=−0.237; log theoretical equivalent coronary diameter vs tortuosity r=0.086 unadjusted. Table IV pooled regression: grade = 4.320 + 0.015 age − 1.782 log heart weight + 3.178 log D_Th, multiple R=0.54, SEE 0.63. D_Th is theoretical single equivalent arterial diameter derived from branching cube law, not directly measured diameter of tortuous segments. Log convention appears base 10 given numerical ranges; verify against printed figure before final publication. Association with weight is not uniform across subgroups. The authors already explicitly propose that cardiac enlargement straightens vessels and cardiac shrinkage promotes tortuosity. Anatomical cross-sectional data do not establish growth sequence, pressure or functional benefit.

## Oehler, Minnier and Lindner (2017)
J Am Soc Echocardiogr; PMID 28781117.

Coronary angiography and echocardiography within three months. Abstract reports 32 with tortuosity and 42 without; Table 1 lists 33 and 43 respectively. Preserve discrepancy and verify complete cohort/exclusions before final manuscript. Tortuosity defined by number/severity of coronary bends; continuous TI analyzed in subset. MAPSE measured by 2D annular displacement and tissue Doppler velocity integral (TVI), normalized to end-diastolic LV long-axis length.

Mean LV diastolic long-axis length 8.3 ± 1.9 cm with tortuosity versus 9.1 ± 2.2 cm without (P<0.01 as reported). Lower LV mass index and greater normalized MAPSE in tortuosity, including preserved-EF subgroup. LASSO logistic model lateral TVI MAPSE index coefficient 26.282: exp(0.1*26.282)=13.85, authors report ~13-fold greater odds per 0.1 increment. Internal fivefold CV AUC 90.8%; not independently validated. Large between-group differences in diabetes (15.2% vs 62.8%), HF (15.2% vs 51.2%), BMI and smoking; selection, confounding and model instability matter. Preserved-EF analysis mitigates but does not eliminate confounding. Of four tortuosity-positive patients with anterior akinesis, three with known chronic akinesis had tortuous obtuse marginal branches but no LAD tortuosity; fourth with LAD tortuosity had akinesis of unknown duration. Exploratory observation, not causal proof. Authors suggest adaptive remodeling from systolic longitudinal distortion and hypothesize dynamic shear-related expansive remodeling, not a demonstration of pressure-induced axial compensation.

## Khosravani-Rudpishi, Akhavan-Khaleghi and Hosseinsabet (2018)
J Clin Ultrasound; DOI 10.1002/jcu.22597; PMID 29683198.

40 severe CAT and 40 controls without significant epicardial stenosis, matched for age, hypertension, diabetes; women 35/40 (88%) vs 24/40 (60%), P=0.005. Two excluded for poor tracking; exact effective sample by endpoint needs confirmation. Table 3 values as reported:
| Variable | No severe CAT | Severe CAT | P |
|---|---:|---:|---:|
| GLS, % | −16.7 ± 2.4 | −16.7 ± 2.0 | 0.942 |
| LVEDVi, mL/m² | 39 ± 7 | 38 ± 10 | 0.761 |
| LV mass index, g/m² | 69 ± 16 | 74 ± 14 | 0.116 |
| LVEF, % | 62 ± 7 | 60 ± 6 | 0.212 |

Table 4 LAD territory strain −17.3 ± 3.1 vs −17.0 ± 2.6%, P=0.753. Regional comparisons and adjusted analyses nonsignificant. No significant differences in global systolic or diastolic strain rates. Authors contrast Oehler's MAPSE and imbalanced case/control clinical characteristics with their matching and regional deformation assessment. A null result does not establish equivalence; global and regional myocardial longitudinal strain do not directly measure the epicardial 3D anchor trajectories, arterial material strain or pressure. Both studies are small cross-sectional cohorts.

## Engineering synthesis

Cardiac geometry and local cardiac motion are necessary inputs, but greater global longitudinal myocardial shortening is not a necessary observed feature of severe coronary tortuosity. Separate baseline available path D_g, dynamic anchor displacement, loaded arterial centerline length L, reference length L0, and pressure-dependent preferred loaded length L*.

For a fixed segment, TI=L/D (or L/D_g for a prespecified anatomical baseline path). The exact log differential is d ln TI = d ln L − d ln D. A rise in TI in systole does not imply positive or negative material strain: either the centerline or the endpoint distance may change. In a reduced small-amplitude axial model, free preferred strain increment is beta_P dP_tm at fixed external force, tone, remodeling; imposed axial distance increment d ln D yields a mismatch d ln D − beta_P dP_tm, with force/geometry and support affecting response. These terms may reinforce or cancel depending on phase and sign. At fixed geometry, pressure-only coupling can still create reaction forces; at fixed pressure, myocardial motion can create mismatch. Use a pulsatile network with systolic distal impedance and external pressure, then compare pressure-only, motion-only, combined, and chronic remodeling cases.

Novelty is a quantitative coronary-specific mechanical test, not the already proposed simple cardiac-motion accommodation hypothesis. A normal GLS in a tortuous patient cannot prove a pressure mechanism; it is a reason to consider additional hydraulic and wall-mechanical factors and to avoid a motion-only account.

Next: Han/Liu buckling and collateral stability papers, then Friedman histomorphometry and clinical atherosclerosis studies. Verify list before selecting next PDFs.
