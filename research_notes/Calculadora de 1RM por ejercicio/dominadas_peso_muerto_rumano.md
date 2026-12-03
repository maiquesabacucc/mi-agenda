# Estimating maximal strength for pull-ups/chin-ups and the Romanian deadlift (RDL) in a PR calculator

Scope note: peer-reviewed sources are marked [PR]. Non-peer-reviewed sources are marked [NOT PR] (preprint, practitioner article, dataset, conference abstract). Anything I calculated myself from published numbers is marked "derived" and placed under Inferences.

## Q1. Pull-ups: how should body mass be included (weighted, bodyweight, assisted)?

### Takeaway
Every pull-up study that measured a 1RM defined it as **system mass**: body mass + added load. Women who could not do a bodyweight pull-up were tested as body mass minus a counterweight. The app should therefore always compute on `system_load = body_mass + added_load`, with `added_load` negative for assisted reps.

### Cited Findings
- [PR] Sánchez-Moreno et al. 2017 (IJSPP 12(10):1378-84) studied 52 trained men, all firefighter candidates with 2-4 y of pull-up training. Age was 26.5 ± 3.9 y and body mass 74.3 ± 7.2 kg. 1RM was "calculated as the sum of the maximum weight lifted and the subject's BM", with the worked example "a subject weighing 90 kg was able to lift 20 kg … his 1RM was 110 kg". Load was added with a dip belt and chain, starting at 0 kg and rising in 5 kg steps, then 1 kg steps near the max. — [Sánchez-Moreno et al. 2017, open-access repository copy](https://rio.upo.es/entities/publication/aa878d47-664f-4a4d-9e4f-0f1bc4d8ecc1/full); DOI [10.1123/ijspp.2016-0791](https://doi.org/10.1123/ijspp.2016-0791)
- [PR] Same study, technique standard. Pronated grip at ~150% of biacromial width. Each rep started from a full-arm-extension dead hang and finished with the chin above the bar. The eccentric was controlled (~0.65-0.75 m/s) with a 1 s pause at the bottom before a maximal-intent concentric. A max-reps set ended when the chin no longer cleared the bar or the athlete rested more than 2-3 s at the bottom. — [Sánchez-Moreno et al. 2017](https://rio.upo.es/entities/publication/aa878d47-664f-4a4d-9e4f-0f1bc4d8ecc1/full)
- [PR] Johnson, Lynch, Nash, Cygan & Mayhew 2009 (JSCR 23:1022-28) tested 35 college men and 23 college women. "PUmax was determined by adding to or counter-weighting the body mass to achieve one repetition." Pull-up 1RM relative to body mass was **1.16 ± 0.15** in men (system mass above BM, so weighted) and **0.73 ± 0.09** in women (system mass below BM, so assisted/counterweighted). — [Johnson et al. 2009, Europe PMC abstract](https://europepmc.org/article/MED/19387371)
- [PR] Same study: relative 1RM was higher on the pull-up than on the lat-pull (men 0.93 ± 0.17, women 0.55 ± 0.11 BM). Lat-pull and pull-up 1RM correlated at r = 0.78 in men and r = 0.44 in women (n.s.). The two exercises are therefore not interchangeable. — [Johnson et al. 2009](https://europepmc.org/article/MED/19387371)
- [PR] Halet et al. 2009 (JSCR, 28 elite NCAA women swimmers): body mass correlated **negatively** with max bodyweight pull-ups (r = −0.48). The product "pull-ups × body mass" predicted 1RM lat-pull better (r = 0.86, SEE 4.4 kg) than reps or body mass alone. Rep count alone does not reflect strength unless it is scaled by the mass being moved. — [Halet et al. 2009, PubMed](https://pubmed.ncbi.nlm.nih.gov/19620915/)
- [NOT PR, preprint] A 2026 analysis of 303,494 sets from a commercial training app explicitly **excluded** bodyweight and assisted exercises (pull-ups, dips, assisted chin-ups). The reason given: "the recorded weight reflects only the added weight, not the total resistance", which made 1RM estimation ambiguous. Logging only added load is a known data-design trap. — [Marzagao 2026, arXiv:2603.17495](https://arxiv.org/abs/2603.17495)
- [NOT PR, dataset] A 2025 Universidad de Murcia dataset (84 participants) on pull-up relative strength defines "1RM (… pull-up exercise: added weight)" and MNR as "maximum number of repetitions with bodyweight - no extra load". Some studies therefore report 1RM as **added load only**, so the convention must be checked before reusing numbers. — [Bayonas, Mendeley Data 2025](https://data.mendeley.com/datasets/yf5xvycdn2/1)

### Inferences
- Store raw inputs per set: `body_mass_kg` (the most recent weigh-in on or before the session date), `added_kg` (≥ 0 for belt/vest, < 0 for assistance), `reps`, and `variant` (pull-up pronated / chin-up supinated / neutral). Compute `system_kg = body_mass_kg + added_kg`.
- In Sánchez-Moreno 2017, "RSR" (relative strength ratio) values range 0.32-0.65 with mean system 1RM 106.0 kg at BM 74.3 kg (added ≈ 31.7 kg, i.e., ≈ 0.43 BM). The paper calls RSR "1RM load value divided by body mass", but these numbers only fit **added load ÷ BM**, not system ÷ BM (derived). The app should name its two ratios unambiguously: `relative_system = e1RM_system / BM` (e.g., 1.43) and `relative_added = (e1RM_system − BM) / BM` (e.g., 0.43).
- Assisted machines and bands: subtract the assistance (`added_kg < 0`), as Johnson et al. did with counterweighting. Band assistance varies through the range of motion, so treat band-assisted e1RM as "low precision" or don't compute it (no source found, see Gaps).
- Keep pull-up (pronated) and chin-up (supinated) as separate exercises with separate PRs. No study found quantifies the difference, so they should not be pooled.

### Gaps
- I found no study that measured the true external assistance of selector-stack assisted pull-up machines, so the number on the stack may not equal kg of assistance. Likewise no study quantified how much a band assists across the range of motion.
- I found no study that corrects pull-up system mass for body segments that are not lifted (hands/forearms). All studies found use 100% of body mass.
- I found no study comparing 1RM or reps-%1RM between pronated pull-ups and supinated chin-ups.

## Q2. Are standard 1RM equations valid on system mass for pull-ups? Are there pull-up-specific data?

### Takeaway
No validated pull-up-specific 1RM prediction equation was found. The best direct data (Sánchez-Moreno 2017) show that bodyweight was **68.3 ± 7.0 % of system 1RM** and allowed **15.1 ± 4.2 reps**, close to generic reps-%1RM tables. Applying the published group means to the classical equations (derived) shows that **Epley on system mass** stays within about +1 to +6% of measured 1RM up to ~20 reps. Brzycki overestimates badly above ~12 reps (+20 to +27%).

### Cited Findings
- [PR] Sánchez-Moreno 2017: for subjects' own body mass "the relative load this represented was **68.3 ± 7.0%** (95% CI = 66.4-70.3% 1RM)". Maximum reps to failure with body mass (MNR) were **15.1 ± 4.2** at T1 and 17.0 ± 4.1 after 12 weeks. System 1RM rose from **106.0 ± 13.1 to 109.4 ± 12.5 kg**. — [Sánchez-Moreno et al. 2017](https://rio.upo.es/entities/publication/aa878d47-664f-4a4d-9e4f-0f1bc4d8ecc1/full)
- [PR] Same study, Table 2: groups by relative strength ratio (RSR) against MNR. G1 (n = 17): RSR 0.32 ± 0.06, **11.4 ± 2.6 reps**. G2 (n = 18): RSR 0.47 ± 0.05, **16.6 ± 2.4 reps**. G3 (n = 17): RSR 0.65 ± 0.10, **19.8 ± 3.5 reps**. RSR correlated with MNR at **r = 0.87** (P < .001). — [Sánchez-Moreno et al. 2017](https://rio.upo.es/entities/publication/aa878d47-664f-4a4d-9e4f-0f1bc4d8ecc1/full)
- [PR] Same study, velocity: mean propulsive velocity (MPV) against %1RM r = −0.96, with `%1RM = −53.472 × MPV + 110.68` (SEE = 3.15% 1RM). Velocity at 1RM (V1RM) was 0.20 ± 0.05 m/s (range 0.08-0.32). MPV by load: 65% 0.84, 70% 0.75, 75% 0.66, 80% 0.57, 85% 0.48, 90% 0.39, 95% 0.30 m/s. The relationship stayed stable after a 3.4% 1RM gain. — [Sánchez-Moreno et al. 2017](https://rio.upo.es/entities/publication/aa878d47-664f-4a4d-9e4f-0f1bc4d8ecc1/full)
- [PR] Same study, velocity loss against % of possible reps completed (bodyweight sets): 20% loss = 45.6%, 25% = 53.7%, 30% = 61.2%, 35% = 68.1% of max reps (R² = 0.88, stable after a 15% MNR gain). — [Sánchez-Moreno et al. 2017](https://rio.upo.es/entities/publication/aa878d47-664f-4a4d-9e4f-0f1bc4d8ecc1/full)
- [PR] Johnson et al. 2009: pull-up reps to fatigue at **80% of system 1RM** were **8.1 ± 1.9 (men)** and **10.5 ± 2.2 (women)**. Lat-pull reps at 80% were 9.9 ± 2.5 (men) and 10.0 ± 2.4 (women). "Maximal strength performance in each lift in each sex could be predicted using the analogous muscular endurance exercise or body composition components." The abstract does not give the equation. — [Johnson et al. 2009](https://europepmc.org/article/MED/19387371)
- [PR] Pérez-Castilla et al. 2019 (JSCR; 23 subjects, 12 men and 11 women; lat pull-down and seated cable row; set to failure at 80% 1RM): the Mayhew and Wathen reps-to-failure equations **significantly underestimated** 1RM by −6.65 to −2.14 kg. Velocity-based methods had no systematic bias (−1.75 to 1.65 kg), and all predictions correlated r ≥ 0.96 with actual 1RM. Pull-ups were not tested. — [Pérez-Castilla et al. 2019, QxMD abstract](https://read.qxmd.com/read/30741875/validity-of-different-velocity-based-methods-and-repetitions-to-failure-equations-for-predicting-the-1-repetition-maximum-during-2-upper-body-pulling-exercises)
- [PR] Equation forms (from Mayhew et al. 2008, JSCR, Table 2):
  - Brzycki: `1RM = w / (1.0278 − 0.0278 r)`
  - Lombardi: `1RM = w × r^0.10`
  - Mayhew: `1RM = w / (0.522 + 0.419 e^(−0.055 r))`
  - Wathen: `1RM = w / (0.488 + 0.538 e^(−0.075 r))`
  - O'Conner: `1RM = w (1 + 0.025 r)`
  - Welday: `1RM = w (1 + 0.0333 r)`, which is ≈ Epley.

  The same study found that the equations were more accurate when **fewer than 10 reps** to failure were used. — [Mayhew et al. 2008 PDF](https://www.unm.edu/~rrobergs/478PredictionAccuracy.pdf)
- [NOT PR, preprint] Epley `1RM = w × (1 + r/30)` "originated not from a peer-reviewed study but from a poundage chart" in a University of Nebraska training manual (1985). Brzycki (1993) came from a practitioner article. Both were derived mainly from young trained men on the bench press. — [Marzagao 2026](https://arxiv.org/abs/2603.17495)

### Inferences
- Derived check: I applied each equation to the published group means of Sánchez-Moreno 2017 (load = BM, reps = MNR, actual = 1 + RSR) and computed error against measured system 1RM.

  | Group (actual 1RM/BM, reps) | Epley | Brzycki | Lombardi | Mayhew | Wathen | O'Conner |
  |---|---|---|---|---|---|---|
  | All T1 (1.427, 15.1) | +5.4% | +15.3% | −8.0% | −0.5% | +6.0% | −3.4% |
  | G1 (1.32, 11.4) | +4.5% | +6.6% | −3.4% | +1.6% | +5.7% | −2.7% |
  | G2 (1.47, 16.6) | +5.7% | **+20.1%** | −9.9% | −1.4% | +5.8% | −3.7% |
  | G3 (1.65, 19.8) | +0.6% | **+27.0%** | **−18.3%** | −8.6% | −0.6% | −9.4% |

  These are group means, not individual errors. Individual error will be larger because the reps SD is ±2.4-4.2 within groups.
- Derived check: predicted reps at 80% 1RM are Epley 7.5, Brzycki 8.2, Mayhew 7.5, Wathen 7.3, O'Conner 10.0. Measured pull-up reps were 8.1 (men) and 10.5 (women). Measured reps at ~68% 1RM were 15.1, against Epley's prediction of 13.9 and Brzycki's 12.4 at 68.3%. Pull-ups on system mass follow generic curves roughly, with perhaps slightly more reps than Epley predicts at moderate loads. That is the source of Epley's small positive bias.
- Recommendation: use **Epley on system mass** for pull-ups/chin-ups. It is simple, unbiased to slightly optimistic (≈ +0-6% at group level) across 11-20 reps, and Wathen gives near-identical results. **Do not use Brzycki for > 10-12 reps** because its denominator approaches 0 at 37 reps and it inflates estimates at high reps.
- Special-case `reps == 1 → e1RM = system_load`. Epley returns 1.033 × w at r = 1.
- The studies used strict technique: dead hang, chin over bar, 1 s bottom pause. Kipping or partial reps would inflate rep counts and therefore e1RM. The app could show a one-line technique standard next to the input.

### Gaps
- No study found validates any 1RM equation against measured weighted pull-up 1RM at the **individual** level (SEE, limits of agreement). The comparison above uses group means only.
- The physiological-society abstract "Maximum number of repetitions and relative strength in the prone-grip pull-up exercise in men and women" (Bayonas-Ruiz et al. 2024, 69 men and 15 women) probably contains a regression of MNR against relative strength. The page returned HTTP 403 and the full text was not found. — [abstract page](https://www.physoc.org/abstracts/maximum-number-of-repetitions-and-relative-strength-in-the-prone-grip-pull-up-exercise-in-men-and-women/)
- The full text of Johnson et al. 2009, including its prediction equations, is paywalled (HTTP 402) and was not read.
- Sánchez-Moreno 2017 sampled trained men only. No equivalent load-reps data were found for women or for weighted-rep sets (e.g., 5 reps with +20 kg).

## Q3. How should the result be shown, and what if the user can do many bodyweight reps (15+)?

### Takeaway
Show the estimate as **added load at 1RM = e1RM_system − current body mass**, alongside relative strength (e1RM_system / BM). A negative value means "assistance needed". Rep-based estimates lose accuracy beyond ~10 reps. For 15+ bodyweight reps, compute the e1RM with a "low precision" flag up to ~20 reps. Above that, store a reps PR instead of an e1RM and nudge the user to add load so sets fall in the 3-10 rep range.

### Cited Findings
- [PR] Johnson et al. 2009 expressed pull-up 1RM as a multiple of body mass: 1.16 (men) and 0.73 (women). Values below 1.0 represent people who need assistance. — [Johnson et al. 2009](https://europepmc.org/article/MED/19387371)
- [PR] Nuzzo et al. 2024 meta-regression (Sports Med; 952 reps-to-failure tests, 7,289 people, 269 studies): the between-person SD of reps grows as load falls, from **2.51 reps at 80% 1RM** to **4.36 reps at 60% 1RM**. Single high-rep sets therefore carry more uncertainty. — [Nuzzo et al. 2024, PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10933212/)
- [PR] Mayhew et al. 2008 (103 college women, bench press): prediction equations were more accurate when **fewer than 10 reps** to failure were used. — [Mayhew et al. 2008](https://www.unm.edu/~rrobergs/478PredictionAccuracy.pdf)
- [NOT PR, preprint summary of PR studies] Reynolds et al. 2006 (70 participants aged 18-69; bench press and leg press) found the **5RM** gave the best prediction (R² = 0.993 bench, 0.974 leg press), with accuracy "degrading substantially at higher repetition ranges". Across validation studies, accuracy degrades "above approximately 10 repetitions". — [Marzagao 2026](https://arxiv.org/abs/2603.17495)
- [PR] Eston & Evans 2009 cite Dohoney et al. 2002: a "4-6 RM had a higher predictive accuracy compared to a more commonly used 7-10 RM testing range". — [Eston & Evans 2009, JSSM](https://pmc.ncbi.nlm.nih.gov/articles/PMC3761544/)
- [PR] In Sánchez-Moreno 2017 the strongest third of trained men (G3) averaged **19.8 ± 3.5** bodyweight reps. 15-20+ reps is therefore normal for trained users. — [Sánchez-Moreno et al. 2017](https://rio.upo.es/entities/publication/aa878d47-664f-4a4d-9e4f-0f1bc4d8ecc1/full)

### Inferences
Proposed display and tiering logic (derived from the sources above):

```
system   = BM + added                  // added < 0 if assisted
e1RM_sys = (reps == 1) ? system : system * (1 + reps/30)   // Epley
added1RM = e1RM_sys - BM_today         // headline: "+X kg" (or "needs X kg assistance" if < 0)
rel      = e1RM_sys / BM_today         // secondary: "1.43 × BW"
confidence: reps 1-10 → normal; 11-20 → "approximate"; > 20 → no e1RM, show "reps PR"
```

Worked examples (derived):

| Body mass | Set | System load | e1RM_sys | Added at 1RM | e1RM / BM | Note |
|---|---|---|---|---|---|---|
| 80 kg | BW × 12 | 80 kg | 112.0 kg | +32.0 kg | 1.40 | |
| 80 kg | +20 kg × 5 | 100 kg | 116.7 kg | +36.7 kg | 1.46 | normal confidence: prefer this set for the PR |
| 80 kg | BW × 20 | 80 kg | 133.3 kg | +53.3 kg | 1.67 | approximate |
| 80 kg | −20 kg assisted × 8 | 60 kg | 76.0 kg | −4.0 kg | 0.95 | "needs ~4 kg assistance" |

- Rank PRs by `e1RM_sys` (or by `rel` if the user's body mass changes a lot), not by added load alone. Losing body mass otherwise looks like a strength loss, and gaining body mass with the same added load is actually a strength gain. Display `added1RM` recomputed with **today's** body mass for intuition.
- When several sets exist, prefer the e1RM from the set with the fewest reps (≤ 10) for the "best" value, or weight confidence by rep tier. A 5-rep weighted set is more trustworthy than a 20-rep bodyweight set.
- Above 20 reps, the reps-only record (e.g., "25 strict reps") is the honest PR. Optionally show "≥ e1RM at 20 reps" as a floor.

### Gaps
- No pull-up-specific study defines a maximum rep count for valid prediction. The 10-rep and 20-rep cut-offs are extrapolated from bench/leg-press work and from the Sánchez-Moreno group means (max group mean 19.8 reps).

## Q4. Romanian deadlift: is a 1RM estimate meaningful? Evidence on deadlift prediction accuracy; XRM alternatives

### Takeaway
I found **no study of reps-to-%1RM or of prediction-equation validity for the RDL**. For the conventional deadlift, the only validation found (LeSuer 1997) showed that **all seven equations underestimated 1RM by 9-14%** despite r > 0.95. Deadlift-family lifts are listed among the exercises lacking validated equations. A rep-PR table (best load at fixed rep counts) is the most defensible primary metric for the RDL. An e1RM can be kept as a secondary "trend" number, computed only from sets of ≤ 10 reps and labelled as an estimate.

### Cited Findings
- [PR, via secondary citation] LeSuer et al. 1997 (JSCR; 67 untrained college students, 40 men and 27 women; bench press, squat, deadlift; one submaximal set to failure). As reported by Eston & Evans, for the deadlift "all equations significantly underestimated 1-RM values by an average of **22.2-33.7 lbs (9-14%)**" despite high correlations. Only Mayhew and Wathen predicted bench press accurately, and only Wathen predicted the squat. — [Eston & Evans 2009](https://pmc.ncbi.nlm.nih.gov/articles/PMC3761544/); also summarized in [Marzagao 2026](https://arxiv.org/abs/2603.17495)
- [NOT PR, preprint] "Dozens of commonly performed exercises -- including rows, overhead presses, deadlift variations, and isolation movements … lack validated exercise-specific equations." The bench press is 42% and the leg press 14% of tests in the Nuzzo meta-analysis. — [Marzagao 2026](https://arxiv.org/abs/2603.17495)
- [PR] Nuzzo et al. 2024 built separate reps-%1RM tables only for the bench press and the leg press. The general model gives ~5 reps at 90% and ~15 at 70%. Bench press gives 8.8 reps at 80% (95% CI 7.7-10.1) and 14.1 at 70%. Leg press gives 13.1 at 80% (9.8-17.5) and 19.0 at 70% (14.2-25.5). No deadlift or RDL table was produced. — [Nuzzo et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC10933212/)
- [PR] An RDL 1RM **can** be tested: a 21-man EMG/kinetics study determined an RDL 1RM by direct testing and then used 70% of it. No reps-to-failure data were reported. — [conventional vs Romanian deadlift EMG study, PubMed](https://pubmed.ncbi.nlm.nih.gov/30662500/)
- [PR] Deadlift load-velocity (J Sports Sci Med 2020; 19:452; n = 50 men): mean velocity can estimate %1RM. General equations gave R² ≈ 0.91-0.93 and individual regressions R² ≈ 0.97. The same paper notes that earlier deadlift work used small samples (n = 11-12), one of which concluded individualized load-velocity relationships should **not** be used to predict deadlift 1RM. — [JSSM deadlift load-velocity study](https://www.jssm.org/jssm-19-452.xml-Fulltext)
- [PR] Simonsen et al. (Sport Sci Health 21:343-353) tested 22 participants on 10 lower-limb exercises. Velocity-based 1RM predictions had **8.6-35.2% error** (ICC 0.35-0.87), and the authors judged the load-velocity relationship "inadequate" for single-joint lower-limb exercises. Eleven reps-to-failure equations were also assessed. RDL was not confirmed among the exercises. — [Simonsen et al., Aalborg Univ. record](https://vbn.aau.dk/da/publications/analyzing-one-repetition-max-predictions-load-velocity-relationsh/)
- [NOT PR, preprint] The weight-dependent formula fitted on 303,494 app-logged near-failure sets is `1RM = w × (1 + (r − 1)^0.85 / (−2.55 + 4.58 ln w))` (w in kg). It implies a "conversion factor" k ≈ 17.5 at 80 kg and ≈ 20.4 at 150 kg ("heavy deadlift"), against k = 30 for Epley and ≈ 36 for Brzycki. Classical formulas would then **underestimate** 1RM from multi-rep sets. That matches the LeSuer deadlift direction, but it was validated only by internal consistency, not against measured 1RMs. — [Marzagao 2026](https://arxiv.org/abs/2603.17495)

### Inferences
- **Direction of bias:** in the only deadlift validation, rep-based equations **under**-predicted 1RM (9-14%). If that carries over to the RDL, Epley-style e1RMs will be conservative, which is safer than optimistic for a PR display but still imprecise.
- **Why an RDL 1RM is a weak target (reasoning, not from the sources):** the RDL is usually trained as a hypertrophy/hamstring accessory at moderate reps. Its limiting factor at low reps can be grip or lumbar position rather than hip-extensor strength, and the range of motion is self-selected ("until hamstrings stretch"), so a "1RM" is poorly standardized.
- **Recommended primary metric: rep-PR table**, i.e., best load ever lifted for exactly N reps (N = 1, 3, 5, 6, 8, 10, 12, 15). A new PR is "more load at the same reps" or "more reps at the same load". This needs no equation and cannot be biased by one.
- **Secondary metric: e1RM** using the same equation as other lifts (e.g., Epley), computed only for sets of **≤ 10 reps** (preferably ≤ 8). Label it "estimated" and use it to compare sets across different rep counts. Do not prescribe or prompt an RDL 1RM test.
- **Avoid load × reps (set tonnage) as a "best set" ranking.** It favours high reps (60 kg × 20 = 1,200 kg beats 100 kg × 10 = 1,000 kg) and does not track maximal strength. Inside one rep tier it gives the same ranking as load, so it adds nothing there.
- Logging tip: add a "straps" toggle for RDL sets so grip-limited and strapped sets are not compared blindly (no source found).

### Gaps
- No peer-reviewed RDL-specific reps-%1RM data, RDL 1RM prediction validation, or RDL-to-deadlift 1RM ratio was found (Europe PMC search for "Romanian deadlift" with repetitions-to-failure/1RM prediction/load-velocity returned nothing relevant).
- The original LeSuer 1997 paper was not retrieved. Its numbers come from Eston & Evans 2009, so the rep range used and per-equation deadlift errors are unverified.
- No reputable coaching source with explicit recommendations on e1RM for accessory lifts was retrieved in this session. Calculator sites commonly advise 2-10-rep sets, but none was read in full.

## Q5. Does the reps-at-%1RM relationship differ for pulling or hinge movements versus bench/squat?

### Takeaway
Exercise type is the main moderator of reps-at-%1RM. Lower-body and large-muscle lifts (leg press, squat) allow **more** reps at a given %1RM than the bench press. Pulling exercises (pull-up, lat-pull) look **similar to the bench press** at 80% 1RM (~8-10 reps). The conventional deadlift behaved as if **fewer** reps than equations predict were possible, since its 1RM was underestimated. No hinge-specific (RDL) curve exists.

### Cited Findings
- [PR] Nuzzo et al. 2024: "exercise" was the moderator that mattered, while sex, age and training status had little influence. The leg press allowed more reps than the bench press across the loading range: at 80%, 13.1 vs 8.8 reps; at 70%, 19.0 vs 14.1 reps. Lat pulldown and seated row are among the exercises the authors say need more data. — [Nuzzo et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC10933212/)
- [PR] Izquierdo et al. 2006 (Int J Sports Med; 36 active men; 60-75% 1RM): "The number of repetitions performed for a given percentage of 1RM was significantly higher (p < 0.001) in half squat than in bench press". Velocity also declined more slowly in the squat. — [Izquierdo et al. 2006, PubMed](https://pubmed.ncbi.nlm.nih.gov/16944400/)
- [NOT PR, preprint summary of PR study] Shimano et al. 2006 (JSCR; 8 trained and 8 untrained men): back squat allowed more reps than bench press or arm curl at 60% 1RM. This suggests the muscle mass involved modulates rep capacity. Training status had minimal effect. — [Marzagao 2026](https://arxiv.org/abs/2603.17495)
- [PR] Pulling at 80% 1RM: pull-up 8.1 ± 1.9 (men) and 10.5 ± 2.2 (women); lat-pull 9.9 ± 2.5 (men) and 10.0 ± 2.4 (women). Bench press in the meta-analysis gives 8.8 reps at 80%. — [Johnson et al. 2009](https://europepmc.org/article/MED/19387371); [Nuzzo et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC10933212/)
- [PR] Pull-up at ~68% 1RM (bodyweight): 15.1 ± 4.2 reps. For comparison, bench press gives 14.1 reps at 70% and the general model ~15 reps at 70%. — [Sánchez-Moreno et al. 2017](https://rio.upo.es/entities/publication/aa878d47-664f-4a4d-9e4f-0f1bc4d8ecc1/full); [Nuzzo et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC10933212/)
- [PR] Conflicting pulling evidence: on lat pull-down and seated row, the Mayhew and Wathen equations underestimated 1RM by 2.14-6.65 kg from an 80% set. That implies subjects did fewer reps at 80% than those equations assume (~7.3-7.5). — [Pérez-Castilla et al. 2019](https://read.qxmd.com/read/30741875/validity-of-different-velocity-based-methods-and-repetitions-to-failure-equations-for-predicting-the-1-repetition-maximum-during-2-upper-body-pulling-exercises); contrasts with the 8-10 reps at 80% in [Johnson et al. 2009](https://europepmc.org/article/MED/19387371)
- [PR, via secondary citation] Deadlift: all 7 equations underestimated 1RM by 9-14% (LeSuer 1997). — [Eston & Evans 2009](https://pmc.ncbi.nlm.nih.gov/articles/PMC3761544/)

### Inferences
- For a single-equation app, one equation (Epley) is defensible for the pull-up on system mass, because pulling curves look bench-like. For the RDL/deadlift it is defensible only as a conservative trend metric, since deadlift estimates ran 9-14% low in LeSuer.
- If the app ever adds exercise-specific constants, the evidence supports at most three buckets: (a) bench-like upper-body push/pull including pull-ups, using Epley/Nuzzo-bench; (b) leg press/squat, with more reps per %1RM and so a lower 1RM per rep; (c) deadlift/hinge, with no validated curve, so prefer XRM PRs. These buckets are suggestions only and have not been validated.

### Gaps
- No study found directly compares reps-at-%1RM for pull-ups against bench press or squat in the same subjects.
- No hinge (RDL, stiff-leg, good-morning) reps-at-%1RM study was found.
