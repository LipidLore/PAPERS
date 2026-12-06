# Mandatory hydraulic boundary conditions — coronary vs internal mammary artery

Research note, 6 December 2026.

The author's methodological instruction: interpret coronary tortuosity using the combined hydraulic and solid-mechanical operating conditions of the vessel, not isolated constitutive curves. The native internal mammary artery (IMA) is not a hemodynamically equivalent control for an epicardial coronary artery.

## Distinguishing variables

- Wall architecture: the IMA has a variable elastic/elastomuscular architecture, unlike the typically muscular coronary artery. Quantify regional medial thickness, elastin, smooth muscle and collagen rather than assuming a universal difference in intrinsic elasticity. Van Andel et al. (2003) reported broadly similar overall elasticity for older human IMA and coronary samples, despite differences in structure. PMID 12842513.
- Mechanical environment: epicardial coronary branches are attached to a cyclically deforming substrate, with branching and distributed tissue support. The native IMA lies in the thoracic wall, has different attachments and motion; relative mechanical constraint is a hypothesis to measure, not a proven absence of IMA fixation.
- Hydraulic environment: systolic myocardial contraction compresses the distal intramyocardial circulation, impeding or sometimes reversing left coronary flow while upstream arterial pressure can remain high. The IMA in its native circulation has no equivalent cardiac contraction of its downstream vascular bed.
- Pressure: native IMA inlet pressure is systemic; lower absolute pressure than coronary pressure is not established. Model local pressure and external pressure separately. Flow cessation does not imply zero wall load, and can raise upstream pressure relative to an otherwise equivalent flowing circuit. Distal compression can launch a backward compression wave. Distinguish lumen pressure from transmural pressure; intramyocardial external pressure also increases during systole.
- Do not generalize left coronary phasic flow to the entire right coronary circulation, particularly RCA territories supplied to the RV.
- Treat native IMA, in-situ IMA graft, free IMA graft, left epicardial coronary and intramyocardial segments as distinct boundary-condition cases.

## Reduced hydraulic argument

For a fixed-pressure source Ps with shared proximal resistance Ru and time-dependent distal resistance Rd(t), under quasi-steady conditions and fixed outlet Pv:

$$
Q=(P_s-P_v)/(R_u+R_d), \qquad
P_j=P_s-R_uQ.
$$

As distal resistance increases, Q falls and Pj rises toward Ps, provided Ru>0. This is relative to the open-bed counterfactual at the same inlet pressure, not a proof of pressure exceeding inlet or of absolute transmural pressure increasing everywhere. A compliant pulsatile network with distal compression must additionally account for storage, external pressure, distal pressure generation and wave propagation. A backward compression wave can transiently increase local pressure while reducing velocity.

$$
P_{tm}(x,t)=P_{lumen}(x,t)-P_{external}(x,t).
$$

Compute hoop, axial and radial deformation fields with their phase relationships and material/geometry coupling. At matched constitutive parameters, compare continuous distal runoff vs cyclic distal compression; fixed vs moving endpoints; fixed vs time-varying external pressure. Separate mean pressure from pulsatility. The sign of acute axial deformation and chronic reference-length growth are independent empirical questions.

## Relevant sources

- Wave-intensity analysis: a new approach to coronary hemodynamics. DOI 10.1152/jappl.2000.89.4.1636. https://journals.physiology.org/doi/10.1152/jappl.2000.89.4.1636 — reports a backward compression wave and distal pressure exceeding aortic pressure during isovolumic contraction in its experimental setting.
- Effects of left ventricular contractility and coronary vascular resistance on coronary dynamics. DOI 10.1152/ajpheart.01100.2001. https://journals.physiology.org/doi/full/10.1152/ajpheart.01100.2001
- Regulation of Coronary Blood Flow. https://pmc.ncbi.nlm.nih.gov/articles/PMC5966026/
- Histological study of the internal mammary artery. https://pubmed.ncbi.nlm.nih.gov/8093335/
- Longitudinal histomechanical heterogeneity of the internal thoracic artery. https://pubmed.ncbi.nlm.nih.gov/33476887/
- van Andel et al. 2003. https://pubmed.ncbi.nlm.nih.gov/12842513/

These sources identify mechanisms and constraints; the magnitude of the coronary–IMA difference remains to be quantified. Do not equate acute hydraulic effects with proof of chronic adaptation or protection from atherosclerosis.
