# Accuracy of 1RM prediction equations for barbell bench press and back squat

Notation used throughout: `w` = load lifted (kg), `r` = repetitions completed to failure (RTF), `1RM` in kg. "Bias" = predicted − actual unless stated otherwise. Unless flagged, numbers were read directly from the full text of the primary paper. Items marked **[secondary]** come from a later paper's literature review or a search snippet. Items marked **[non-peer-reviewed]** are preprints, theses or calculator sites.

Key primary full texts read for these notes:
- Mayhew, Johnson, LaMonte, Lauber & Kemmler (2008), J Strength Cond Res 22(5):1570-1577: 103 untrained college women, bench press, 14 equations, before and after 12 weeks of training — [PDF](https://www.unm.edu/~rrobergs/478PredictionAccuracy.pdf)
- Reynolds, Gordon & Robergs (2006), J Strength Cond Res 20(3):584-592: 70 + 20 adults, free-weight bench press ("chest press", CP) and plate-loaded leg press (LP) — [PDF](https://www.unm.edu/~rrobergs/478RMStrengthPrediction.pdf)
- Ribeiro, Alencar da Silva, Nascimento, Martinho, Santos, de Salles, Mayhew & Cyrino (2024), Int J Strength Cond 4(1), doi 10.47206/ijsc.v4i1.327: 57 men and 62 women, bench press, squat and arm curl, 9 equations, before and after 16 weeks — [PDF](https://journal.iusca.org/index.php/Journal/article/download/327/417)
- Nuzzo, Pinto, Nosaka & Steele (2024), Sports Med 54:303-321: meta-regression of reps at %1RM — [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10933212/)
- Marzagao (2026) **[non-peer-reviewed preprint, Fitbod]**: 303,494 app sets — [arXiv](https://arxiv.org/pdf/2603.17495)

---

## 1. What are the exact formulas of the common equations?

### Takeaway
All classical equations map (w, r) to 1RM through a rep-dependent multiplier. They agree within about 6% at 3-6 reps and diverge sharply above 10 reps: the spread is 22% at 15 reps and 45% at 20 reps. The exact forms below come from peer-reviewed comparison papers. Most of the original sources are practitioner manuals or charts, not empirical studies.

### Cited Findings
**Formulas as tabulated in peer-reviewed comparison papers** (Mayhew et al. 2008, Table 2; Ribeiro et al. 2024, Table 1; Reynolds et al. 2006, Table 5):
- **Epley (1985)** / **Welday (1988)** (the same equation): `1RM = w × (1 + 0.0333 × r)`, often written `w × (1 + r/30)` — [Mayhew 2008](https://www.unm.edu/~rrobergs/478PredictionAccuracy.pdf); [Ribeiro 2024](https://journal.iusca.org/index.php/Journal/article/download/327/417); [Reynolds 2006](https://www.unm.edu/~rrobergs/478RMStrengthPrediction.pdf)
  - Epley comes from a poundage chart in a University of Nebraska training manual (Boyd Epley Workout, 1985), not from a documented empirical derivation — [Marzagao 2026 preprint, literature review](https://arxiv.org/pdf/2603.17495); reference confirmed in [Reynolds 2006](https://www.unm.edu/~rrobergs/478RMStrengthPrediction.pdf)
- **Brzycki (1993)**: `1RM = w / (1.0278 − 0.0278 × r)`, equivalently `w × 36 / (37 − r)`. Published in JOPERD as a practitioner article with no reported sample — [Mayhew 2008](https://www.unm.edu/~rrobergs/478PredictionAccuracy.pdf); [Marzagao 2026](https://arxiv.org/pdf/2603.17495). Reynolds 2006 states the authors' guideline as ≤10 reps — [Reynolds 2006 Table 5 footnote](https://www.unm.edu/~rrobergs/478RMStrengthPrediction.pdf)
- **Lander (1985)** (NSCA Journal 6:60-61): `1RM = w / (1.013 − 0.0267123 × r)`, equivalently `%1RM = 101.3 − 2.67123 × r`. The original guideline does not specify a rep range — [Mayhew 2008](https://www.unm.edu/~rrobergs/478PredictionAccuracy.pdf); [Reynolds 2006](https://www.unm.edu/~rrobergs/478RMStrengthPrediction.pdf)
- **Lombardi (1989)** (Beginning Weight Training textbook, no data given): `1RM = w × r^0.10`. Guideline ≤11 reps — [Ribeiro 2024](https://journal.iusca.org/index.php/Journal/article/download/327/417); [Reynolds 2006](https://www.unm.edu/~rrobergs/478RMStrengthPrediction.pdf). The text layer of Mayhew 2008 Table 2 shows the exponent as "0.13". This is likely an extraction or typesetting artifact: both other papers give 0.10.
- **Mayhew et al. (1992)**: `1RM = 100 × w / (52.2 + 41.9 × e^(−0.055 × r))`. It is an exponential fit to bench-press data from college men and women: N = 434-435 (Reynolds lists 185 men and 251 women; Marzagao lists 184 men and 251 women). Guideline ≤15 reps — [Reynolds 2006](https://www.unm.edu/~rrobergs/478RMStrengthPrediction.pdf); [Marzagao 2026](https://arxiv.org/pdf/2603.17495)
- **O'Conner et al. (1989)** (Weight Training Today textbook): `1RM = w × (1 + 0.025 × r)` — [Mayhew 2008](https://www.unm.edu/~rrobergs/478PredictionAccuracy.pdf); [Ribeiro 2024](https://journal.iusca.org/index.php/Journal/article/download/327/417)
- **Wathan / Wathen (1994)** (in Baechle (ed.), Essentials of Strength Training and Conditioning, pp. 435-439): `1RM = 100 × w / (48.8 + 53.8 × e^(−0.075 × r))`. Mayhew 2008 notes the equation was "calculated from chart provided" — [Mayhew 2008](https://www.unm.edu/~rrobergs/478PredictionAccuracy.pdf)

**Other equations in the peer-reviewed comparisons:**
- **Adams (1998)**: `1RM = w / (1 − 0.02 × r)` — [Mayhew 2008](https://www.unm.edu/~rrobergs/478PredictionAccuracy.pdf)
- **Berger (1970)**: `1RM = w / (1.0261 − 0.00262 × r)` — [Mayhew 2008](https://www.unm.edu/~rrobergs/478PredictionAccuracy.pdf)
- **Brown (1992)**: `1RM = (r × 0.0338 + 0.9849) × w` per [Mayhew 2008](https://www.unm.edu/~rrobergs/478PredictionAccuracy.pdf), but `(r × 0.0328 + 0.9849) × w` per [Ribeiro 2024](https://journal.iusca.org/index.php/Journal/article/download/327/417). The two sources conflict on the coefficient.
- **Kemmler et al. (2006)** (postmenopausal women): `1RM = w × (0.988 + 0.0104 r + 0.0019 r² − 0.0000584 r³)` — [Mayhew 2008](https://www.unm.edu/~rrobergs/478PredictionAccuracy.pdf)
- **Tucker et al. (2006)** (novice college women): `1RM = 1.139 × w + 0.352 × r + 0.243` — [Mayhew 2008](https://www.unm.edu/~rrobergs/478PredictionAccuracy.pdf)
- **Cummings & Finn (1998)** (untrained women): `1RM = 1.175 × w + 0.839 × r − 4.29787` — [Mayhew 2008](https://www.unm.edu/~rrobergs/478PredictionAccuracy.pdf)
- **Reynolds et al. exponential**, as listed by Mayhew 2008: `1RM = w / (0.5551 × e^(−0.0723 × r) + 0.4847)` — [Mayhew 2008](https://www.unm.edu/~rrobergs/478PredictionAccuracy.pdf)
- **Reynolds et al. (2006) RM-specific linear equations** (kg, free-weight bench press):
  - from a 5RM: `1RM = 1.1307 × 5RM + 0.6998` (R² 0.993, SEE 2.98 kg)
  - from a 10RM: `1RM = 1.2321 × 10RM + 0.1752 × FFM − 5.7443` (R² 0.976, SEE 5.38 kg; FFM = fat-free mass)
  - from a 20RM: `1RM = 1.5471 × 20RM + 3.834` (R² 0.955, SEE 7.36 kg)
  - The PDF text layer drops the +/− signs. The "+" signs on the 5RM equations were checked by me: plugging in the paper's mean data (CP 1RM 67.0 kg, 5RM = 87.45% of 1RM) reproduces the mean. The signs on the 10RM and 20RM CP equations were not checked.
  - Source: [Reynolds 2006](https://www.unm.edu/~rrobergs/478RMStrengthPrediction.pdf)
- **Abadie & Wentworth (2000)** (college women, 5-10RM): `1RM = 7.24 + 1.05 × w` — [Reynolds 2006 Table 5](https://www.unm.edu/~rrobergs/478RMStrengthPrediction.pdf)

**Newer equation [non-peer-reviewed]:**
- **Marzagao (2026, Fitbod preprint)**: `1RM = w × (1 + (r − 1)^0.85 / (−2.55 + 4.58 × ln(w)))`, with w in kg. The denominator k(w) rises with load: k(70 kg, a typical bench) ≈ 16.9 and k(80 kg, a typical squat) ≈ 17.5. Compare Epley k = 30, Brzycki ≈ 36, Wathen ≈ 29 and Mayhew ≈ 29.
  - It was fitted to 303,494 near-failure sets from 14,966 users across 388 exercises, with no measured 1RMs. It was optimised for internal consistency (different weight×rep sets from the same person and week should give the same 1RM), not for agreement with a tested 1RM.
  - Source: [Marzagao 2026](https://arxiv.org/pdf/2603.17495)

**Origins:** Lander, O'Conner, Lombardi and Wathen originated in practitioner manuals or textbook chapters. Most classical equations were derived from young, trained men doing the bench press — [Marzagao 2026, literature review](https://arxiv.org/pdf/2603.17495). Mayhew 2008 notes that "most of the prediction equations gave no evidence of the population used to develop the equations" and only 5 of 14 included women — [Mayhew 2008](https://www.unm.edu/~rrobergs/478PredictionAccuracy.pdf).

### Inferences
- **Multipliers (1RM / w) computed by me from the formulas above:**

  | r | Epley | Brzycki | Lander | Lombardi | Mayhew | O'Conner | Wathan | mean of 7 | spread (max−min)/mean |
  |---|---|---|---|---|---|---|---|---|---|
  | 1 | 1.033 | 1.000 | 1.014 | 1.000 | 1.089 | 1.025 | 1.013 | 1.025 | 8.6% |
  | 2 | 1.067 | 1.029 | 1.042 | 1.072 | 1.114 | 1.050 | 1.051 | 1.061 | 8.1% |
  | 3 | 1.100 | 1.059 | 1.072 | 1.116 | 1.140 | 1.075 | 1.090 | 1.093 | 7.4% |
  | 5 | 1.167 | 1.125 | 1.137 | 1.175 | 1.190 | 1.125 | 1.166 | 1.155 | 5.6% |
  | 6 | 1.200 | 1.161 | 1.173 | 1.196 | 1.215 | 1.150 | 1.203 | 1.185 | 5.5% |
  | 8 | 1.267 | 1.242 | 1.251 | 1.231 | 1.263 | 1.200 | 1.277 | 1.247 | 6.2% |
  | 10 | 1.333 | 1.334 | 1.341 | 1.259 | 1.309 | 1.250 | 1.347 | 1.310 | 7.4% |
  | 12 | 1.400 | 1.441 | 1.444 | 1.282 | 1.354 | 1.300 | 1.415 | 1.377 | 11.8% |
  | 15 | 1.500 | 1.637 | 1.633 | 1.311 | 1.417 | 1.375 | 1.509 | 1.483 | 22.0% |
  | 20 | 1.667 | 2.120 | 2.089 | 1.349 | 1.512 | 1.500 | 1.645 | 1.697 | 45.4% |

- **Implementation details for a calculator:**
  - Epley returns 1.033·w at r = 1 and Mayhew returns 1.089·w. Most calculators therefore hard-code `if r == 1: 1RM = w`.
  - Brzycki's denominator reaches zero at r ≈ 37, and Lander's at r ≈ 37.9. Both explode well before that: Brzycki at 20 reps gives 2.12·w.
  - Epley and Brzycki give the same value at exactly 10 reps (1.333 vs 1.334). Below 10 reps Brzycki is lower; above 10 reps it is higher.
  - Lombardi is the flattest equation at high reps (1.259 at 10 reps) but one of the highest at 2-5 reps.

### Gaps
- **"Baechle" formula:** I found no peer-reviewed source for a distinct "Baechle" equation in this session. Calculator sites commonly list it as `w × (1 + 0.033 × r)`, essentially Epley, but this is unverified and non-peer-reviewed. The NSCA Essentials textbook source in the literature is the Wathen (1994) chapter.
- **"McGlothin" equation:** not covered by the papers I read. It is often listed by calculators as `100·w / (101.3 − 2.67123·r)`, identical to Lander's %1RM form.
- **Other newer equations:** I found no other new rep-based equations for barbell bench or squat from 2015-2025 with validated formulas. Velocity-based methods are a separate paradigm and are covered only briefly below.

---

## 2. Which studies compare their accuracy for bench press and squat, and what errors do they report?

### Takeaway
- **Bench press:** most equations are within about ±1-4% mean bias when r ≤ 10. Individual-level error is roughly ±9-10% (1 SD of % error), or ±2-3 kg at a 30 kg 1RM in women.
- **Squat:** data are scarcer and less consistent. In one 2024 study of untrained young men (Smith-machine squat, ~10 reps at 80% 1RM), Epley overestimated by about 8% and Brzycki by about 12%, with limits of agreement wider than ±35 kg. Lombardi was nearly unbiased in that study.
- **High correlations mislead:** correlations are almost always above 0.90-0.95 and hide meaningful absolute errors.

### Cited Findings
**LeSuer, McCormick, Mayhew, Wasserstein & Arnold (1997), J Strength Cond Res 11(4):211-213** — bench, squat and deadlift; 7 equations (Brzycki, Epley, Lander, Lombardi, Mayhew, O'Conner, Wathan) — [citation](https://www.sciepub.com/reference/461198)
- Sample: 67 untrained college students (40 men, 27 women). Correlations between predicted and actual 1RM were r > 0.95, yet absolute accuracy differed by exercise. All equations significantly underestimated deadlift 1RM. **[secondary]** — [Marzagao 2026 literature review](https://arxiv.org/pdf/2603.17495)
- Snippet-level only, not verified against the original: deadlift underestimation averaged 22.2-33.7 lb (9-14%). Only the Mayhew and Wathan equations predicted bench press 1RM without significant difference, and only Wathan did so for squat. **[secondary, unverified]** — surfaced via search from a review hosted at [JSSM](https://jssm.org/jssm-08-567.xml-Fulltext) / [PMC3761544](https://pmc.ncbi.nlm.nih.gov/articles/PMC3761544); I did not open these pages.

**Reynolds, Gordon & Robergs (2006)**: 70 adults aged 18-69 (34 men, 36 women; 16 untrained, 37 circuit-trained, 17 volume-trained); free-weight bench press and Cybex plate-loaded leg press; 60 bpm metronome cadence; cross-validation group of n = 20 — [Reynolds 2006](https://www.unm.edu/~rrobergs/478RMStrengthPrediction.pdf)
- **Mean load at each RM:**
  - bench (CP): 5RM = 87.45% of 1RM, 10RM = 75.65%, 20RM = 61.61%
  - leg press (LP): 5RM = 85.91%, 10RM = 70.10%, 20RM = 51.58%
- **Fit of the mean load-vs-reps curve (linear vs nonlinear):** CP linear Sy.x 2.6 kg vs nonlinear 0.2 kg; LP linear 11.2 kg vs nonlinear 2.4 kg.
- **Cross-validation (n = 20) of the authors' own equations:**
  - CP: 5RM equation R² 0.998, Sy.x 1.80 kg; 10RM equation R² 0.991, Sy.x 3.64 kg; 20RM equation R² 0.984, Sy.x 4.82 kg
  - LP: Sy.x 13.51, 23.79 and 33.08 kg respectively
  - Mean error was 0.5% for both lifts.
- **Published equations on the cross-validation data:**
  - With 5RM data, all linear equations performed similarly.
  - For CP, the most accurate were the authors' own equation, Brzycki and O'Connor.
  - For LP, the most accurate were the authors' equation and Abadie. Epley had the smallest mean residuals with a slight trend to overestimate, while Brzycki, Lander and O'Connor underestimated.
  - All equations were less accurate from 10RM than from 5RM data.
  - The nonlinear Lombardi and Mayhew equations were less accurate than every linear equation.
- **Other predictors:** adding anthropometry, sex, age or training volume did not improve prediction beyond the 5RM load.

**Mayhew et al. (2008)**: 103 untrained college women (age 19.1 ± 1.2 y); free-weight bench press; reps to failure at a randomly assigned 60-90% of 1RM (mean 75.6 ± 10.3%); reps ranged 2-20 before and 1-30 after training; mean 1RM 28.7 ± 6.7 kg before and 36.4 ± 8.4 kg after 12 weeks — [Mayhew 2008](https://www.unm.edu/~rrobergs/478PredictionAccuracy.pdf)
- **Full rep range (2-30):**
  - 3 of 14 equations differed significantly from actual 1RM: Berger, Brzycki and Lander.
  - Brzycki was the extreme case: mean prediction before training 35.9 ± 24.6 kg vs actual 28.7 kg; % error 26.7 ± 101.7%; ICC 0.24. After training, ICC was 0.41.
  - Berger underestimated by about 24% (−7.1 ± 3.9 kg).
  - O'Conner was best before training: 67% of predictions within ±2.3 kg; 95% CI of the difference −5.9 to 4.3 kg. After training: 57% within ±2.3 kg; CI −4.9 to 5.3 kg.
  - Tucker (a load + reps equation) and the Mayhew exponential "performed best" overall.
- **Restricted to ≤10 reps (n = 46 before training)**, mean % error ± SD (predicted − actual)/actual, read from Table 4. I reconstructed the column alignment from the PDF text and cross-checked it against predicted-minus-actual means:
  - Epley/Welday +0.5 ± 10.2%
  - Wathen +0.7 ± 10.6%
  - Mayhew +1.6 ± 9.4%
  - Lombardi −0.9 ± 9.2%
  - Lander −1.1 ± 10.5%
  - Brzycki −2.0 ± 10.5%
  - O'Connor −3.7 ± 9.1%
  - Tucker +3.9 ± 8.6%
  - Berger −17.4 ± 7.2%
  - Mean constant errors were within about ±1.3 kg for all equations except Berger (−4.9 kg) and Kemmler (−1.9 kg). ICCs were about 0.91-0.93.
  - Nine equations did not differ significantly from actual 1RM before training, and five after.
  - Lombardi put 61% of predictions within ±2.3 kg (95% CI −5.4 to 4.8 kg).
- **After training (≤10 reps, n = 45; actual 35.7 kg):** mean bias computed by me from the table means: Mayhew −0.2, Wathen −0.6, Epley −0.6, Brzycki −1.5, Lombardi −1.3, O'Connor −2.0 kg.

**Ribeiro et al. (2024)**: young adults, inactive or moderately active with no training in the previous 6 months (57 men, 22.8 y; 62 women, 21.6 y); one set to failure at 80% of 1RM before and after 16 weeks of training; bench press with free weights; **squat on a Smith machine to 90° knee flexion**; 1RM was the best of 4 sessions — [Ribeiro 2024](https://journal.iusca.org/index.php/Journal/article/download/327/417)
- **Men, bench press** (actual 68.9 kg before, 79.9 kg after). Mean predicted − actual, computed by me from Table 4 means:

  | Equation | Before | After |
  |---|---|---|
  | Lombardi | −0.3 kg (−0.4%) | −0.1 kg |
  | O'Connor | −1.6 kg (−2.3%) | −1.2 kg (−1.5%) |
  | Brzycki | +1.5 kg (+2.2%) | +3.1 kg (+3.9%) |
  | Mayhew | +1.8 kg (+2.6%) | +2.7 kg (+3.4%) |
  | Lander | +2.2 kg (+3.2%) | +3.6 kg |
  | Epley/Welday | +2.4 kg (+3.5%) | +3.6 kg (+4.5%) |
  | Wathen | +3.1 kg (+4.5%) | +4.4 kg (+5.5%) |

  - Only Lombardi did not differ significantly at both time points.
  - 95% limits of agreement before training (Table 6): Lombardi +3.2 to −2.4 kg; Mayhew +2.9 to −6.5 kg; Brzycki +7.2 to −10.4 kg; Welday/Epley +4.2 to −8.9 kg.
- **Men, squat** (actual 116.7 kg before, 138.2 kg after). Mean predicted − actual, computed by me from Table 4 means:

  | Equation | Before | After |
  |---|---|---|
  | Lombardi | +0.4 kg (+0.3%) | −0.4 kg |
  | O'Connor | +1.3 kg (+1.1%) | −1.4 kg |
  | Adams | +3.2 kg | — |
  | Mayhew | +6.3 kg (+5.4%) | +5.1 kg (+3.7%) |
  | Brown | +7.5 kg | — |
  | Epley/Welday | +9.4 kg (+8.1%) | +7.2 kg (+5.2%) |
  | Wathen | +10.1 kg (+8.7%) | +8.4 kg (+6.1%) |
  | Lander | +11.3 kg (+9.7%) | +5.3 kg |
  | Brzycki | +14.4 kg (+12.3%) | +8.1 kg (+5.9%) |

  - Adams, Lombardi and O'Connor did not differ significantly at both time points.
  - 95% limits of agreement before training (Table 6; the paper reports bias as actual − predicted): Lombardi +9.3 to −10.7 kg; Mayhew +12.4 to −24.6 kg; Welday/Epley +18.6 to −37.0 kg; Brzycki +38.2 to −66.4 kg.
- **Women, bench press** (actual 29.4 kg before, 37.1 kg after). Before training: Brzycki 0.0, Lander +0.2, Mayhew +0.3, Epley +0.4 (+1.4%), Wathen +0.6, Lombardi −0.5, O'Connor −1.1 kg (−3.7%). Brown, Brzycki and Lander did not differ from actual. Limits of agreement before training: Brzycki ±3.5 kg; Mayhew +1.6 to −2.2 kg; Lombardi +1.9 to −0.9 kg.
- **Women, squat** (actual 75.5 kg before, 90.0 kg after). Before training: Brzycki +0.2, Mayhew +0.6, Epley +0.9 (+1.2%), Wathen +1.3, Lander −1.0, Lombardi −2.7 (−3.6%), O'Connor −3.1 kg (−4.1%). Six equations did not differ: Brown, Brzycki, Lander, Mayhew, Wathen, Welday. Limits of agreement before training: Brzycki +16.4 to −16.0 kg; Mayhew +7.6 to −8.3 kg; Epley +10.7 to −11.8 kg.
- **Authors' summary:** "bias is generally reduced in BP more so than in SQ". Women performed all tests in sets below 10 reps.
- **Data-quality flag:** the Wathen rows in Tables 6 and 7 (Bland-Altman) are numerically inconsistent with the Wathen means in Tables 4 and 5. They appear to duplicate the O'Connor or Adams values. The Lander squat bias in Table 6 (−14.4 kg) also does not match the means difference (−11.3 kg). I used the Table 4/5 means.

**DiStasio (2014)**: Epley and Brzycki validated for the back squat in Division I college football players **[non-peer-reviewed: Southern Illinois University graduate research paper]** — [OpenSIUC](https://opensiuc.lib.siu.edu/cgi/viewcontent.cgi?article=1744&context=gs_rp) (returned 403; not read)
- Snippet-level: Epley and Brzycki predicted back-squat 1RM within about 2.7 and 3.1 kg when estimated from 5RM and 3RM tests, with no significant difference from actual (p > 0.05). Submaximal tests with 3RM loads predicted 1RM more accurately than 5RM loads. **[secondary, unverified]** — via a citing velocity study, [PMC9465738](https://pmc.ncbi.nlm.nih.gov/articles/PMC9465738) (not opened; blocked)

**Brechue & Mayhew (2012), J Strength Cond Res 26(2):364-372** — [JSCR](https://journals.lww.com/nsca-jscr/fulltext/2012/02000/lower_body_work_capacity_and_one_repetition.7.aspx)
- 58 NCAA Division II football players, tested before and after off-season training, split into a low-strength group (1RM < 365 lb, n = 32) and a high-strength group (1RM ≥ 365 lb, n = 26).
- Squat repetitions to failure at relative loads allowed "favorable prediction of 1RM". Secondary sources say the Lombardi equation gave the best squat 1RM estimates from the 80% 1RM load. Exact errors were not retrieved. **[abstract via search + secondary]**

**Wood, Maddalozzo & Harter (2002), Meas Phys Educ Exerc Sci 6(2):67-94**: older sedentary adults; 7 equations; 10 machine exercises (not barbell bench or back squat) — [ResearchGate](https://www.researchgate.net/publication/243666838_Accuracy_of_Seven_Equations_for_Predicting_1RM_Performance_of_Apparently_Healthy_Sedentary_Older_Adults)
- Sample: 49 adults (26 men, 23 women, mean age ≈ 53.5 y). All equations correlated r > 0.95 with measured 1RM, accuracy varied by exercise, and equations were judged useful for "ball-park" estimates **[secondary]** — [Redalyc review](https://www.redalyc.org/pdf/3010/301023507004.pdf)
- Mayhew, Epley and Wathan were the most accurate in this population **[secondary]** — [CORE review](https://core.ac.uk/download/pdf/225897673.pdf)

**NFL-225 / college football bench press (Mayhew group)**
- 289 NCAA Division I players: reps with 225 lb were a reasonable predictor of 1RM bench — [PubMed 22797002](https://pubmed.ncbi.nlm.nih.gov/22797002/)
- An earlier study of 142 college players: "error in prediction increases when endurance performance exceeds 10 repetitions" **[search-snippet level]** — [SPONET record](https://www.sponet.de/sponet/Record/4004646/Versions?lng=en)

**Large-scale app data [non-peer-reviewed]** — [Marzagao 2026](https://arxiv.org/pdf/2603.17495)
- Within-person consistency, SD(log 1RM) across sets from the same person and week, over all 388 exercises: Brzycki 0.1028, Epley 0.1026, Wathen 0.1021, Mayhew 0.1084. The proposed weight-dependent formula scored 0.0847, a 17-22% improvement.
- For Barbell Bench Press (9,850 tuples, mean load 71.7 kg) the improvement was smallest: +7.9% vs Brzycki, +7.3% vs Wathen, +8.3% vs Epley, +15.9% vs Mayhew.
- "At a 100 kg bench press at 5 reps" the new formula and Brzycki agree within 2 kg.
- No measured 1RM ground truth exists in this dataset.

**Velocity-based methods**, for context only: an individual-participant meta-analysis (Greig et al. 2023; 434 participants, 20 studies) found individualized load-velocity profiles estimate 1RM with a pooled SEE of about 9.8% of 1RM **[secondary]** — [Marzagao 2026 literature review](https://arxiv.org/pdf/2603.17495)

### Inferences
- **Bench press:** with ≤10 reps, every mainstream equation (Epley, Brzycki, Lander, Mayhew, Wathan, Lombardi) lands within about ±4% mean bias across untrained women, untrained men and mixed adults. The choice of equation matters less than the rep count.
- **Individual-level error:** the error that would show in an app is about ±9-10% (1 SD) for any equation (Mayhew 2008 %error SDs of 9-10.6%). That is roughly ±7-10 kg on a 100 kg bench.
- **Squat:** the only full-text barbell-like data (Ribeiro 2024) used a Smith machine with untrained subjects. Results depended strongly on sex:
  - Women did <10 reps at 80% and all common equations were within about ±4%.
  - Men did about 10.5 reps at 80% (back-calculated by me from the Epley prediction), and Epley, Brzycki, Lander and Wathen overestimated by 8-12%.
  - Generalising to free-barbell back squats in trained lifters is uncertain.
- **Mayhew exponential:** results conflict. It was among the best in women (Mayhew 2008, Ribeiro women), worse than linear equations for bench at 5-10RM in Reynolds' mixed sample, and moderately biased (+5%) for men's squat in Ribeiro.

### Gaps
- **LeSuer 1997:** I could not obtain the full text or abstract to verify the exercise-specific errors for bench and squat. Its numbers above are secondary only.
- **DiStasio 2014, Brechue & Mayhew 2012, Ware et al. 1995:** full texts could not be accessed (403, paywall, or not found). Ware et al. 1995 is "Muscular endurance repetitions to predict bench press and squat strength in college football players", J Strength Cond Res 9:99-103, cited in [Mayhew 2008](https://www.unm.edu/~rrobergs/478PredictionAccuracy.pdf). Their squat-specific SEE and bias values remain unverified.
- **Trained lifters:** I found no peer-reviewed full text that tests rep-based equations on the free-weight barbell back squat in trained or competitive lifters with reported SEE or bias by equation.
- **Mayhew et al. 1995** (bench, men of different training levels, J Sports Med Phys Fitness 35:108-113): no numbers retrieved.

---

## 3. At what number of repetitions does accuracy drop, and do errors differ between bench (upper body) and squat (lower body)?

### Takeaway
- **Threshold:** the consistent peer-reviewed threshold is **≤10 reps**. Accuracy is best with loads that allow about **3-6 reps** (5RM best in Reynolds 2006; 3RM better than 5RM for squat per DiStasio).
- **Lower body:** lower-body lifts are less predictable. Both the reps achieved at a given %1RM and the direction of bias vary by exercise and protocol, so the same equation can over- or underestimate depending on the lift.

### Cited Findings
- **Reynolds 2006 conclusion:** "no more than 10 repetitions should be used in linear equations to estimate 1RM" for bench and leg press. The 5RM gave the best prediction (R² bench 0.993 / 0.976 / 0.955 and leg press 0.974 / 0.933 / 0.915 for 5 / 10 / 20RM). Bench SEE grew from 2.98 kg at 5RM to 5.38 kg at 10RM and 7.36 kg at 20RM. Leg press SEE grew from 16.16 to 26.13 to 29.41 kg. Prediction error rose with reps more for the leg press than the bench — [Reynolds 2006](https://www.unm.edu/~rrobergs/478RMStrengthPrediction.pdf)
- **Mayhew 2008:** "The accuracy of these predictions appears to be enhanced if fewer than 10 RTF are used". Many equations "significantly overestimate 1RM bench press when the repetition range is large", especially the linear ones. Previous recommendations converge on "no more than 10" — [Mayhew 2008](https://www.unm.edu/~rrobergs/478PredictionAccuracy.pdf)
- **Ribeiro 2024:**
  - The estimate is "more accurate when three to five maximum repetitions are performed, and less precise when the estimate is based on loads greater than ten repetitions maximum" (citing Chapman 1998, Mann 2012, Ware 1995).
  - Optimal testing loads are 60-90% of 1RM (Brechue & Mayhew 2012).
  - Because people underestimate how close they are to failure, "selecting lower rep ranges (e.g., < 6RM) for the repetition to failure tests is a better approach".
  - Source: [Ribeiro 2024](https://journal.iusca.org/index.php/Journal/article/download/327/417)
- **Author guidelines for the equations** (Reynolds 2006, Table 5 footnote): Brzycki and Epley ≤10 reps; Abadie 5-10 reps; Lombardi ≤11 reps; Mayhew et al. ≤15 reps; Lander and O'Conner not specified — [Reynolds 2006](https://www.unm.edu/~rrobergs/478RMStrengthPrediction.pdf)
- **Football bench (225 lb test):** prediction error increases when reps exceed 10 **[snippet-level]** — [SPONET](https://www.sponet.de/sponet/Record/4004646/Versions?lng=en)
- **Reps at %1RM by exercise** — Nuzzo et al. 2024 meta-regression (952 tests, 7,289 people, 269 studies) — [Nuzzo 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC10933212/)
  - Bench press: about 4 reps at 90%, **8.8 (95% CI 7.7-10.1) at 80%**, **14.1 (12.4-16.1) at 70%**.
  - Leg press: about 9 reps at 90%, **13.1 (9.8-17.5) at 80%**, **19.0 (14.2-25.5) at 70%**.
  - Exercise was the only clear moderator. Sex, age and training status had no clear effect.
  - Between-person SD of reps: 2.51 at 80% and 4.36 at 60% for the overall model, so it grows as load falls.
  - Squat (52 studies, 12%) was pooled with Smith-machine squat, and no squat-specific table was produced.
- **Textbook (NSCA-style) %1RM-reps table**, as reproduced by Nuzzo 2024: 100%→1, 95%→2, 90%→4, 85%→6, 80%→8, 75%→10, 70%→11, 67%→12, 65%→15 — [Nuzzo 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC10933212/)
- **Shimano et al. 2006** (trained and untrained men): at 60% of 1RM, participants did significantly more reps on the back squat than on the bench press or arm curl. Training status had minimal impact **[secondary]** — [Marzagao 2026 literature review](https://arxiv.org/pdf/2603.17495)
- **Direction of lower-body bias differs across studies:**
  - Deadlift 1RM was underestimated by all 7 equations (LeSuer 1997) **[secondary]** — [Marzagao 2026](https://arxiv.org/pdf/2603.17495)
  - In Reynolds' metronome-paced leg press, the load fell faster with reps than on bench (10RM = 70.1% vs 75.65%) — [Reynolds 2006](https://www.unm.edu/~rrobergs/478RMStrengthPrediction.pdf)
  - In Ribeiro's untrained men, Smith-machine squat 1RM was overestimated by most equations (≈ +5 to +12%) — [Ribeiro 2024](https://journal.iusca.org/index.php/Journal/article/download/327/417)
- **Reps in reserve:**
  - Trainees underpredict the reps they could still do (Steele et al. 2017, n = 141): by about 1-2 reps if experienced and 4-5 if less experienced. Logged sets that are not to true failure therefore make the equations underestimate 1RM **[secondary]** — [Marzagao 2026 literature review](https://arxiv.org/pdf/2603.17495)
  - Trained lifters predicted RIR on the bench press at 75% 1RM with a mean error of 0.65 ± 0.78 reps (Refalo et al. 2024) **[secondary]** — [same](https://arxiv.org/pdf/2603.17495)

### Inferences
- **Bench:** compared with Nuzzo's bench means, Brzycki (8.2 reps at 80%, 11.8 at 70%) and Lander (8.0 / 11.7) fit best around 80%. Epley (7.5 at 80%, 12.9 at 70%) is close. Mayhew (7.5 / 15.6) fits better at 70%. All formula values are my calculation. So for the bench, all are acceptable at ≤10 reps.
- **Lower body:** leg press and (in Shimano and Ribeiro) squat give more reps at a given %1RM than bench. Bench-derived equations will then **overestimate** squat 1RM when the user reports many reps (≥10).
  - Lombardi's flat curve (1.259× at 10 reps vs Epley 1.333×) explains why it was least biased in Ribeiro's men's squat and was used by Brechue & Mayhew.
  - Where lower-body reps fall off faster (Reynolds leg press, LeSuer deadlift), equations underestimate instead.
  - The practical consequence is uncertainty in both directions that grows quickly above about 6-8 reps.
- **Fewer reps for squat:** pick a lower rep cap for squat than for bench, because between-person variability in reps at a given %1RM is larger at lighter loads and larger for lower-body lifts. The multiplier table in section 1 shows all formulas agree within about 5.5-6% at 4-8 reps but differ by 12% at 12 reps and 22% at 15 reps.

### Gaps
- I found no peer-reviewed study that directly reports per-rep-count (e.g., 3 vs 5 vs 8 vs 12) error curves for the free-weight barbell back squat in trained lifters.
- The "3RM better than 5RM" squat finding (DiStasio) is unverified and non-peer-reviewed.

---

## 4. Is averaging several equations better than any single one? Does any equation systematically over- or underestimate for squat or bench?

### Takeaway
No study I found tests an "average of equations" estimator directly. Using the published data, the 7-equation mean has near-zero bias on the bench at ≤10 reps but inherits the overestimation on high-rep squats. Its main benefit is robustness rather than accuracy. The systematic biases observed are listed below.

### Cited Findings
- **Berger:** underestimates bench 1RM by about 17-24% (−4.9 to −8.9 kg in women) — [Mayhew 2008](https://www.unm.edu/~rrobergs/478PredictionAccuracy.pdf)
- **Brzycki and Lander:** blow up at high reps. In women's bench over 2-30 reps, Brzycki's % error was +26.7 ± 101.7% before training and +29.3 ± 60.0% after (ICC 0.24 and 0.41) — [Mayhew 2008](https://www.unm.edu/~rrobergs/478PredictionAccuracy.pdf). In men's squat at about 10 reps, Brzycki overestimated by +14.4 kg (+12.3%) with LoA +38 to −66 kg — [Ribeiro 2024](https://journal.iusca.org/index.php/Journal/article/download/327/417)
- **O'Conner:** tends to underestimate: −3.7% women's bench and −4.1% women's squat ([Ribeiro 2024](https://journal.iusca.org/index.php/Journal/article/download/327/417)); −3.7% women's bench at ≤10 reps ([Mayhew 2008](https://www.unm.edu/~rrobergs/478PredictionAccuracy.pdf)). It underestimated the leg press ([Reynolds 2006](https://www.unm.edu/~rrobergs/478RMStrengthPrediction.pdf)) but was among the most accurate for bench from 5RM in Reynolds.
- **Epley/Welday and Wathen:** overestimated men's bench (+3.5% / +4.5%) and men's squat (+8.1% / +8.7%) in untrained men doing about 9-10 reps at 80% — [Ribeiro 2024](https://journal.iusca.org/index.php/Journal/article/download/327/417). Epley had the smallest residuals with "a slight trend for overestimation" on the leg press from 5RM — [Reynolds 2006](https://www.unm.edu/~rrobergs/478RMStrengthPrediction.pdf)
- **Lombardi:** least biased for men's bench and squat at about 9-10 reps (−0.4% and +0.3%) — [Ribeiro 2024](https://journal.iusca.org/index.php/Journal/article/download/327/417). It was less accurate than linear equations for bench and leg press from 5-10RM in Reynolds' mixed sample — [Reynolds 2006](https://www.unm.edu/~rrobergs/478RMStrengthPrediction.pdf). It underestimated women's squat by −3.6% — [Ribeiro 2024](https://journal.iusca.org/index.php/Journal/article/download/327/417)
- **All classical equations (deadlift):** underestimated the deadlift in untrained students (LeSuer 1997) **[secondary]** — [Marzagao 2026](https://arxiv.org/pdf/2603.17495)
- **All classical equations (app data) [non-peer-reviewed]:** the classical equations "systematically underestimate" how much each extra rep adds, especially at light loads. On heavy barbell lifts the difference is small. Brzycki, Epley and Wathen are almost interchangeable in consistency (SDs within 0.0007), and Mayhew is slightly worse — [Marzagao 2026](https://arxiv.org/pdf/2603.17495)

### Inferences
- **Averaging, computed by me from the published means** (7 equations: Epley, Brzycki, Lander, Lombardi, Mayhew, O'Conner, Wathan):
  - Mayhew 2008 women's bench, ≤10 reps, before training: average of the constant errors ≈ −0.2 kg. Excellent, but no better than Epley (+0.1 kg) or Wathen (+0.2 kg) alone.
  - Ribeiro 2024 women's bench, before training: mean prediction 29.4 kg vs actual 29.4 kg, so bias ≈ 0.
  - Ribeiro 2024 men's squat, before training: mean prediction 124.3 kg vs actual 116.7 kg, so bias ≈ +7.6 kg (+6.5%). That is better than Brzycki (+12.3%) and Epley (+8.1%) but much worse than Lombardi (+0.3%).
- Averaging is therefore a hedge against picking the wrong equation, not a precision gain. Individual error (SD ~9-10%) is dominated by person-to-person differences in fatigue resistance, which no fixed equation captures.
- At ≤6 reps the formulas differ by ≤6% (section 1 table), so averaging changes almost nothing. At ≥12 reps averaging just mixes divergent, unreliable estimates.
- A sensible implementation choice is a single transparent formula, or the Epley+Brzycki mean, with an explicit error band, rather than a 7-way average.

### Gaps
- I found no peer-reviewed study that evaluates an ensemble or average of equations against measured 1RM for bench or squat.
- Direction and magnitude of bias for free-weight back squat in trained men and women remain unverified: the only full-text squat data are Smith-machine data in untrained young adults.

---

## 5. Concrete recommendation: which formula(s) for bench and squat, and what maximum reps to accept?

### Takeaway
- **Bench press:** use **Epley** (`w × (1 + r/30)`) or **Brzycki** (`w × 36/(37 − r)`), or their mean, for **1-10 reps**. Mark 2-6 reps as the most reliable band.
- **Squat:** use the same family but cap at **≤6-8 reps** (hard cap 10). Consider **Lombardi** (`w × r^0.10`) or a conservative tilt for higher-rep sets, because bench-derived linear equations overestimated squat 1RM at about 10 reps.
- **Error band:** always present the estimate as ±~10% for an individual.

### Cited Findings
- 5RM data gave the most accurate 1RM prediction, and "no more than 10 repetitions should be used in linear equations" — [Reynolds 2006](https://www.unm.edu/~rrobergs/478RMStrengthPrediction.pdf)
- Most accurate for the free-weight bench press: Reynolds' own 5RM equation (`1.1307 × 5RM + 0.6998`), Brzycki and O'Connor — [Reynolds 2006](https://www.unm.edu/~rrobergs/478RMStrengthPrediction.pdf)
- Accuracy is better with fewer than 10 reps to failure. With ≤10 reps, Epley +0.5%, Wathen +0.7%, Mayhew +1.6% and Brzycki −2.0% mean error on women's bench, each with an SD of about 9-10.5% — [Mayhew 2008](https://www.unm.edu/~rrobergs/478PredictionAccuracy.pdf)
- Lombardi was best for men's bench and squat; Brown, Brzycki and Lander were best for women's bench and squat. Lower rep ranges (<6RM) are recommended because people stop short of failure — [Ribeiro 2024](https://journal.iusca.org/index.php/Journal/article/download/327/417)
- For squat in college football players, Lombardi is the equation used by Brechue & Mayhew (2012) **[abstract/secondary]** — [JSCR](https://journals.lww.com/nsca-jscr/fulltext/2012/02000/lower_body_work_capacity_and_one_repetition.7.aspx)
- Epley/Brzycki from 3-5RM predicted Division I back-squat 1RM within about 3 kg **[non-peer-reviewed thesis, unverified]** — [DiStasio 2014](https://opensiuc.lib.siu.edu/cgi/viewcontent.cgi?article=1744&context=gs_rp)
- Exercise is the dominant moderator of reps at %1RM. Lower-body lifts allow more reps at a given %1RM than bench (leg press 13.1 vs bench 8.8 reps at 80%) — [Nuzzo 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC10933212/)
- Classical equations are practically interchangeable on heavy barbell lifts in large app data. A weight-dependent formula improved within-person consistency on barbell bench by only about 7-8% **[non-peer-reviewed]** — [Marzagao 2026](https://arxiv.org/pdf/2603.17495)

### Inferences
**Suggested calculator rules, synthesised by me from the evidence above:**
1. **r = 1:** return `w` (do not apply Epley's 1.033 factor).
2. **Bench press:**
   - Default `1RM = w × (1 + r/30)` (Epley) for r ≤ 10, or the Epley+Brzycki mean. They are identical at r = 10, and Brzycki is 2-4% lower at 3-6 reps.
   - For a dedicated 5RM test, Reynolds' `1.1307 × 5RM + 0.6998` (kg) is the best-validated option: cross-validated SEE 1.8 kg in a mixed sample.
   - Confidence: high for 2-6 reps, medium for 7-10 reps, low or refused above 10. Never use Brzycki or Lander above 12 reps.
3. **Back squat:**
   - Use the same Epley/Brzycki for r ≤ 6. These formulas are within about 6% of each other there, DiStasio found Epley/Brzycki within about 3 kg at 3-5RM, and Ribeiro's women (<10 reps) showed ≤1.2% bias.
   - For 7-10 reps, warn of possible overestimation. One option is to switch to Lombardi or the more conservative O'Conner. Ribeiro men at about 10 reps: Epley +8%, Brzycki +12%, Lombardi +0.3%, O'Conner +1.1%.
   - Reject or flag above 10 reps.
4. **Error band:** show an uncertainty band of about ±10% (≈1 SD of individual % error in Mayhew 2008). Widen it for squat and for reps above 6.
5. **Failure check:** require the set to be at or very near failure (RIR 0-1). Sets left 2-5 reps short of failure cause underestimation. Optionally ask for RIR and add it to r.
6. **Tracking:** track the trend of estimates from the same rep range rather than comparing estimates from different rep ranges. Mayhew 2008 showed change-score ICCs ranging from −0.09 to 0.95 across equations, with Tucker best at 0.87.

### Gaps
- No peer-reviewed validation of any formula exists for the free-weight back squat in trained or competitive lifters with reported SEE and bias by rep count. The squat recommendations rest on Smith-machine data (Ribeiro 2024), secondary or unverified football-player studies (Brechue & Mayhew 2012, DiStasio 2014, LeSuer 1997) and exercise-specificity evidence (Nuzzo 2024, Shimano 2006).
- No direct evidence exists on whether women and men need different squat equations. Ribeiro 2024 shows different best equations by sex, but this is confounded by men doing more reps (≈10) than women (<10) at 80% 1RM.
- The Marzagao (2026) weight-dependent formula is not validated against tested 1RMs and is not peer-reviewed. It should not be the default without independent validation.
