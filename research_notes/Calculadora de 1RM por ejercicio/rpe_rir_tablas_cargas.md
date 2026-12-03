# RPE/RIR refinement of 1RM estimates, %1RM-by-repetitions tables, and practical load rounding (for a PR / e1RM calculator)

Scope note: peer-reviewed sources are labelled **[PR]**. Practitioner / commercial / preprint sources are labelled **[non-PR]**. Several primary PDFs (Zourdos 2016 full text, Reynolds 2006, Hoeger 1987/1990, Shimano 2006 tables) could not be opened (HTTP 403 or binary-only PDF), so some numbers sit in Gaps rather than being guessed.

---

## Q1. The RIR-based RPE scale, the Tuchscherer/RTS chart, and how "reps performed + RIR" turns a submaximal set into a 1RM estimate; how accurate RIR prediction is

### Takeaway
The RIR-based RPE scale (RPE 10 = 0 reps in reserve, RPE 9 = 1 RIR, etc.) lets a set of *r* reps at RPE *x* be treated as an *(r + RIR)*-rep max: e.g. 5 reps @ RPE 8 is treated as a 7RM, which the Tuchscherer/RTS chart maps to 81.1% 1RM (so e1RM = load / 0.811). People are reasonably but not perfectly accurate at judging RIR: a meta-analysis found they underpredict reps left by ~1 rep on average (very heterogeneous), and errors grow sharply the further from failure the rating is made and the more reps the set contains.

### Cited Findings

**The scale (peer-reviewed origin)**
- [PR] Zourdos et al. 2016, *J Strength Cond Res* 30(1):267–275, "Novel Resistance Training–Specific RPE Scale Measuring Repetitions in Reserve": subjects reported an RPE that corresponded to an RIR value — RPE 10 = 0 RIR, RPE 9 = 1 RIR, "and so forth". In experienced squatters there was a strong inverse relationship between average concentric velocity and RPE at all intensities (r = −0.88, p < 0.001). Authors conclude the RIR-based scale is a practical way to regulate daily load and to give feedback during a 1RM test. — [AUT repository record](https://openrepository.aut.ac.nz/items/efef3b25-6701-4fb5-bb82-55fcd2a26027/full)
- [PR, practitioner journal] Helms, Cronin, Storey & Zourdos 2016, "Application of the Repetitions in Reserve-Based Rating of Perceived Exertion Scale for Resistance Training", *Strength and Conditioning Journal* — companion article explaining how to program with the scale. — [AUT repository](https://openrepository.aut.ac.nz/items/92cefeac-7c32-44f1-bfbc-f48f4a5dd8cf/full); [ECU repository](https://ro.ecu.edu.au/ecuworkspost2013/2114)

**The chart (non-peer-reviewed origin: Mike Tuchscherer / Reactive Training Systems)**
- [non-PR] The chart was developed by Mike Tuchscherer himself; the article reproducing it is Chapter 2 of *The Reactive Training Manual* (originally published Dec 2009 on EliteFTS). His original scale is whole-number (10 = maximal/no reps left; 9 = one rep left; 8 = 2–4 reps left in his original wording; 7 = "speed weight"; down to 4). He says the chart "roughly correlates" RPE + reps with %1RM, "should only be used as a guide, not to attempt to derive a max", and is more accurate toward the upper-right of the chart (low reps / high RPE). — [EliteFTS, Tuchscherer](https://www.elitefts.com/education/rate-of-perceived-exertion-rpe)
  - Note: Tuchscherer's original RPE 8 = "2–4 reps left" differs from Zourdos' RIR-anchored RPE 8 = 2 RIR. Modern charts (half-point steps) use the RIR anchoring.
- [non-PR] Full chart, reps 1–10 × RPE 6.5–10 (% of 1RM), as reproduced by FitnessVolt and attributed to Tuchscherer; method: e1RM = load ÷ chart%. Worked example: 315 lb × 3 @ RPE 9 → 89.2% → e1RM ≈ 353 lb. — [FitnessVolt, "Understanding the Tuchscherer RPE Chart"](https://fitnessvolt.com/rpe-training/guides/tuchscherer-chart-explained)

| Reps | RPE 10 | 9.5 | 9 | 8.5 | 8 | 7.5 | 7 | 6.5 |
|---|---|---|---|---|---|---|---|---|
| 1 | 100.0 | 97.8 | 95.5 | 93.9 | 92.2 | 90.7 | 89.2 | 87.8 |
| 2 | 95.5 | 93.9 | 92.2 | 90.7 | 89.2 | 87.8 | 86.3 | 85.0 |
| 3 | 92.2 | 90.7 | 89.2 | 87.8 | 86.3 | 85.0 | 83.7 | 82.4 |
| 4 | 89.2 | 87.8 | 86.3 | 85.0 | 83.7 | 82.4 | 81.1 | 79.9 |
| 5 | 86.3 | 85.0 | 83.7 | 82.4 | 81.1 | 79.9 | 78.6 | 77.4 |
| 6 | 83.7 | 82.4 | 81.1 | 79.9 | 78.6 | 77.4 | 76.2 | 75.1 |
| 7 | 81.1 | 79.9 | 78.6 | 77.4 | 76.2 | 75.1 | 73.9 | 72.3 |
| 8 | 78.6 | 77.4 | 76.2 | 75.1 | 73.9 | 72.3 | 70.7 | 69.4 |
| 9 | 76.2 | 75.1 | 73.9 | 72.3 | 70.7 | 69.4 | 68.0 | 66.7 |
| 10 | 73.9 | 72.3 | 70.7 | 69.4 | 68.0 | 66.7 | 65.3 | 64.0 |

- Rows 11–12 (conflicting secondary sources): one FitnessVolt page lists RPE 10 at 11 reps = 70.7% and 12 reps = 68.0% (RPE 9.5 at 12 = 66.7%), consistent with the diagonal rule below; FitnessVolt's own rep-max page rounds these to 72% (11) and 70% (12); its calculator gives 71.7% (11) and 69.6% (12). — [FitnessVolt rep-max chart](https://fitnessvolt.com/rpe-training/rep-max-chart/); [FitnessVolt RPE calculator](https://fitnessvolt.com/rpe-calculator/) (via search summaries; treat 70.7/68.0 as the values matching the chart's internal structure)
- [non-PR] FitnessVolt caveats (secondary, unsourced claims): chart reflects averages; 0.5 RPE ≈ ~2% of max; less reliable above 10 reps; developed mainly from powerlifting data; not designed for isolation exercises; beginners often misjudge RPE by 1–2 points. — [FitnessVolt](https://fitnessvolt.com/rpe-training/guides/tuchscherer-chart-explained)
- [non-PR] FitnessVolt's rep-max page extends beyond 12 reps with the Epley inverse, %1RM = 100 / (1 + reps/30), for 13–30 reps. — [FitnessVolt rep-max chart](https://fitnessvolt.com/rpe-training/rep-max-chart/)

**Validity of RPE vs %1RM in experienced lifters**
- [PR] Helms et al. 2017, *JSCR* 31(2):292–297: 15 powerlifters (3 women, 12 men; 28.4 ± 8.5 y) worked up to 1RM on squat, bench, deadlift. RPE vs %1RM correlations were very strong (r = 0.88–0.91 per lift). RPE recorded at the true 1RM averaged only ~9.6–9.7 (i.e., not 10). Average concentric velocity at 1RM: squat 0.23 ± 0.05, bench 0.10 ± 0.04, deadlift 0.14 ± 0.05 m/s. Authors: RPE can complement %1RM prescription; velocity needs individual load-velocity profiles. — [PubMed 27243918](https://pubmed.ncbi.nlm.nih.gov/27243918/)
- [PR] Helms et al. 2017, *JSCR* 31(10):2938–2943 ("Self-rated accuracy of RPE-based load prescription in powerlifters"): powerlifters can accurately select loads to hit a prescribed RPE; accuracy for 8-rep sets @ RPE 8 may be better on bench than squat; bench accuracy better closer to failure. — [AUT repository](https://openrepository.aut.ac.nz/items/9d066ef2-8ebc-490b-af31-31b0fa9aca61/full)

**Accuracy of RIR prediction**
- [PR] Halperin et al., "Accuracy in Predicting Repetitions to Task Failure in Resistance Exercise: A Scoping Review and Exploratory Meta-analysis", *Sports Med* 2022;52:377–390 (online 2021): 16 eligible publications; meta-analysis of 13 publications / 12 studies / 414 participants. Pooled **underprediction of 0.95 reps (95% CI 0.17–1.73)**, heterogeneity extreme (I² = 97.9%). Accuracy improved when predictions were made **closer to failure** and in **sets with fewer total reps**; **training status did not appear to moderate** accuracy. Authors: people are "imperfect" at predicting proximity to failure; whether this error is acceptable is unclear. — [PubMed 34542869](https://pubmed.ncbi.nlm.nih.gov/34542869/); [SportRxiv preprint](https://sportrxiv.org/index.php/server/preprint/view/67)
- [PR] Zourdos et al. 2021, *JSCR* 35(Suppl 1):S158–S165: 25 trained men did a 1RM squat, then one set to failure at 70% 1RM, calling out when they believed they were at RPE 5, 7 and 9. Difference between predicted and actual RIR (RIRDIFF): **~2.05 reps at RPE 9, ~3.65 at RPE 7, ~5.15 at RPE 5**. Total reps in the set correlated with RIRDIFF at RPE 5 (r = 0.65) and RPE 7 (r = 0.56) but not at RPE 9 (r = 0.01). — [PubMed 30747900](https://pubmed.ncbi.nlm.nih.gov/30747900/) (numbers from abstract via search summary)
- [PR] Steele et al. 2017, *PeerJ* 5:e4105, "Ability to predict repetitions to momentary failure is not perfectly accurate, though improves with resistance training experience": predictions made before the set; only a tendency toward better accuracy with experience. — [PeerJ](https://peerj.com/articles/4105)
- [PR] Hackett et al. 2017, *JSCR* 31(8), "Accuracy in Estimating Repetitions to Failure During Resistance Exercise": participants estimated reps to failure after each set then continued to failure; resistance-training experience did **not** affect accuracy. — [British Library record](https://eld.bl.uk/catalog/100052757032_0x000001) (abstract via search summary)
- Secondary summary: RIR has been reported to be less accurate in untrained subjects (Steele 2017) and in high-rep sets (Hackett 2017; Zourdos 2019/2021). — [secondary review surfaced by search, PMC5877330 (authorship not verified)](https://pmc.ncbi.nlm.nih.gov/articles/PMC5877330)
- [PR] Lovegrove et al. 2022 (JSCR), "Repetitions in Reserve Is a Reliable Tool for Prescribing Resistance Training Load" (title only retrieved). — [PubMed 36135029](https://pubmed.ncbi.nlm.nih.gov/36135029/)

### Inferences
- **Diagonal rule (verified in the 1–10 table):** chart%(reps r, RPE x) = chart%(reps r + (10 − x), RPE 10). E.g. 3 @ RPE 8 = 86.3% = 5 @ RPE 10; 1 @ RPE 9.5 = 97.8% = "1.5 reps to failure". So the entire chart collapses to **one curve of %1RM vs effective reps-to-failure (n = reps + RIR)**, sampled in half-rep steps. The verified 1–10 table defines that curve for n = 1 … 13.5:
  - n: 1→100, 1.5→97.8, 2→95.5, 2.5→93.9, 3→92.2, 3.5→90.7, 4→89.2, 4.5→87.8, 5→86.3, 5.5→85.0, 6→83.7, 6.5→82.4, 7→81.1, 7.5→79.9, 8→78.6, 8.5→77.4, 9→76.2, 9.5→75.1, 10→73.9, 10.5→72.3, 11→70.7, 11.5→69.4, 12→68.0, 12.5→66.7, 13→65.3, 13.5→64.0.
  - Hence rows 11–12 are determined for RPE ≥ 7.5 (row 11) and RPE ≥ 8.5 (row 12): row 11 = 70.7 / 69.4 / 68.0 / 66.7 / 65.3 / 64.0 for RPE 10…7.5; row 12 = 68.0 / 66.7 / 65.3 / 64.0 for RPE 10…8.5. The remaining cells (row 11 @ RPE 7 and 6.5; row 12 @ RPE 8 → 6.5) need n = 14–15.5, which the verified data do not cover; the widely circulated chart shows ≈62.6 / 61.3 / 59.9 / 58.6 (continuing ~−1.3 points per half step) but I could **not** verify these against a primary copy — encode as extrapolated or fall back to Epley inverse.
- **Worked example for the app:** 100 kg × 5 @ RPE 8 → n = 7 → 81.1% → e1RM = 100 / 0.811 = 123.3 kg. (Epley on 7 reps gives 100 × (1 + 7/30) = 123.3 kg; Brzycki gives 100 × 36/30 = 120.0 kg.)
- **Sensitivity:** one rep of effective-reps error moves the chart% by ~3.3–4.5 points at n = 1–3 and ~2.3–2.6 points at n = 6–10 (from the curve above), i.e. a 1-rep RIR misjudgement ≈ 2.5–4.5% error in e1RM. With the meta-analytic mean underprediction (~1 rep), lifters who report RIR tend to *underestimate* reps left → app's e1RM would be slightly *low* (conservative); far-from-failure ratings (RPE ≤ 7) carry errors of 3–5 reps (Zourdos 2021) ≈ 8–13% e1RM error, which is too large to use for PR estimates.
- Helms 2017's finding that a true 1RM is rated ~9.6–9.7 on average suggests that "1 @ RPE 9.5" logged by experienced lifters is often actually a max; capping the RPE input at 10 and treating RPE ≥ 9.5 singles as near-max is reasonable.

### Gaps
- Could not open the Zourdos 2016 full text (HTTP 403): exact group sizes (experienced vs novice), mean RPE at 1RM per group, and the verbatim half-point descriptors (e.g., 9.5 = "no further reps but could increase load", 8.5 = "1–2 RIR") were not verified this session — check Table 1 of the paper before encoding descriptor text.
- No original RTS/Tuchscherer primary copy of the half-point chart with 11–12 reps was retrieved; secondary sources conflict for rows 11–12 (70.7/68.0 vs 72/70 vs 71.7/69.6).
- I found no peer-reviewed study that validates *the chart's percentages themselves* against measured 1RMs, nor a study directly comparing "reps + RIR"-based e1RM against a tested 1RM with error statistics.
- A search summary mentioned a 2024 bench-press study at 75% 1RM reporting mean RIR error 0.65 ± 0.78 reps in trained lifters (no effect of sex, experience or relative strength), and a 2025 Casanova et al. paper on RIR prediction accuracy, but neither could be opened to confirm authors/numbers.

---

## Q2. Classic %1RM–repetition tables and how variable the relationship is across individuals and exercises

### Takeaway
The classic NSCA textbook table (100% = 1, 95 = 2, 93 = 3, 90 = 4, 87 = 5, 85 = 6, 83 = 7, 80 = 8, 77 = 9, 75 = 10, 70 = 11, 67 = 12, 65 = 15) is close to the RTS RPE-10 row and to Epley/Brzycki up to ~10 reps, but the 2024 Nuzzo et al. meta-regression (952 tests, 7,289 people, 269 studies) shows people do more reps than the old table at moderate loads (≈5 reps at 90%, ≈15 at 70%), that the **exercise** matters a lot (leg press ≈13 reps at 80% vs bench ≈9), and that between-person spread is large and grows at lighter loads (SD ≈2.5 reps at 80%, ≈4.4 reps at 60%). Sex, age and training status matter little.

### Cited Findings
- [PR] Nuzzo, Pinto, Nosaka & Steele, "Maximal Number of Repetitions at Percentages of the One Repetition Maximum: A Meta-Regression and Moderator Analysis of Sex, Age, Training Status, and Exercise", *Sports Med* 2024;54(2):303–321, doi:10.1007/s40279-023-01937-7. — [PMC10933212](https://pmc.ncbi.nlm.nih.gov/articles/PMC10933212/)
  - Data: 952 repetitions-to-failure tests, 7,289 individuals, 452 groups, 269 studies.
  - Traditional NSCA table reproduced in the paper (Sheppard & Triplett 2016): **100%→1, 95→2, 93→3, 90→4, 87→5, 85→6, 83→7, 80→8, 77→9, 75→10, 70→11, 67→12, 65→15 reps**.
  - Main model (all exercises): ~**5 reps at 90%** and ~**15 reps at 70%** (vs 4 and 11 in the NSCA table). Between-individual SD ≈ **2.51 reps at 80%** and ≈ **4.36 reps at 60%**; SDs increase as %1RM decreases. Mean estimates "tight" (~±1 rep) down to ~65% 1RM, less precise below.
  - Bench press: ~4 / 9 / 14 reps at 90 / 80 / 70%; at 80% **8.8 reps [95% CI 7.7–10.1]**, at 70% **14.1 [12.4–16.1]**.
  - Leg press: ~9 / 13 / 19 reps at 90 / 80 / 70%; at 80% **13.1 [9.8–17.5]**, at 70% **19.0 [14.2–25.5]**.
  - Bench yields fewer mean reps than other exercises up to ~50% 1RM and smaller between-person SDs up to ~35%.
  - Moderators: sex, age, training status and repetition duration effects "uncertain" (most contrast-ratio intervals included 1); relationship "largely similar" for men vs women and younger vs older adults. Authors: the general table applies to all exercises **except bench press and leg press**, which got separate tables.
  - Full tables are only in figures (Figs 2–4) and OSF spreadsheets (not extracted).
- [PR] Nuzzo et al. trace the topic to studies from the 1950s–60s followed by two influential studies by **Hoeger et al. 1987 and 1990**. — [PMC10933212](https://pmc.ncbi.nlm.nih.gov/articles/PMC10933212/)
- [PR] Shimano et al. 2006, *JSCR* 20(4):819–823: 8 trained and 8 untrained men, one set to failure at 60, 80 and 90% 1RM in back squat, bench press and arm curl. No differences between trained and untrained except bench at 90% (untrained did more reps). More reps possible in the squat than in bench or curl → reps at a given %1RM depend on the muscle mass involved. — [PubMed 16944400](https://pubmed.ncbi.nlm.nih.gov/16944400/)
- [PR] Richens & Cleather 2014 (*Biology of Sport*): 8 weightlifters vs 8 endurance runners, leg-press reps to fatigue at 90, 80, 70% 1RM; runners did more reps at 70% and 80% but not at 90% → training background/fibre-type profile shifts the curve at moderate loads. — [PMC4042664](https://pmc.ncbi.nlm.nih.gov/articles/PMC4042664)
- [PR] LeSuer et al. 1997, *JSCR*, "The Accuracy of Prediction Equations for Estimating 1-RM Performance in the Bench Press, Squat, and Deadlift": 67 untrained college students (40 M, 27 F); 7 equations including Brzycki (1993), Epley (1985), Wathan (1994), Mayhew (1992); predicted vs actual correlations high but absolute accuracy poor, with all equations underestimating the **deadlift** 1RM (reported average underestimation 22.2–33.7 lb, 9–14%). — reported by [Marzagao 2026 arXiv preprint](https://arxiv.org/pdf/2603.17495) and search-summarised secondary sources [non-PR summary of a PR study]
- [non-PR] Marzagao 2026 (arXiv preprint, not peer-reviewed): notes the Epley equation originated from a poundage chart, not a peer-reviewed study, and Brzycki's was not accompanied by a formal empirical study. Fitted a weight-dependent equation, 1RM = w × (1 + (r − 1)^0.85 / (−2.55 + 4.58·ln w)), on **303,494 near-failure sets from 14,966 users across 388 exercises** (consumer app). Validation used internal consistency (no measured 1RMs): inconsistency fell 17–22% vs four classical equations, improvement positive in all 183 exercises with enough data; 91% of the gain came from the weight-dependent factor. Discrepancy vs classical equations was largest for lighter, more varied (e.g. isolation) exercises. — [arXiv 2603.17495](https://arxiv.org/abs/2603.17495)
- A secondary source summarised that classical-equation accuracy degrades above ~10 repetitions. — (search summary; see [PMC9465738](https://pmc.ncbi.nlm.nih.gov/articles/PMC9465738) — attribution not verified)

### Inferences
- Side-by-side (%1RM by reps to failure; NSCA from Nuzzo Table 1; RTS from Q1; Epley inverse = 30/(30 + r); Brzycki inverse = (37 − r)/36 — formulas as used by FitnessVolt / standard; values computed by me):

| Reps | NSCA | RTS RPE 10 | Epley⁻¹ | Brzycki⁻¹ |
|---|---|---|---|---|
| 1 | 100 | 100 | 96.8 (100 by convention) | 100 |
| 2 | 95 | 95.5 | 93.8 | 97.2 |
| 3 | 93 | 92.2 | 90.9 | 94.4 |
| 4 | 90 | 89.2 | 88.2 | 91.7 |
| 5 | 87 | 86.3 | 85.7 | 88.9 |
| 6 | 85 | 83.7 | 83.3 | 86.1 |
| 7 | 83 | 81.1 | 81.1 | 83.3 |
| 8 | 80 | 78.6 | 78.9 | 80.6 |
| 9 | 77 | 76.2 | 76.9 | 77.8 |
| 10 | 75 | 73.9 | 75.0 | 75.0 |
| 12 | 67 | 68.0* | 71.4 | 69.4 |
| 15 | 65 | — | 66.7 | 61.1 |

  (*RTS 12-rep value from the diagonal structure; see Q1.) The RTS row ≈ Epley for 5–10 reps and sits between Epley and Brzycki at 1–4 reps; Brzycki gives the highest %1RM (i.e., lowest e1RM) at low reps. All three cluster within ~3 points up to 10 reps; they diverge beyond 10–12.
- Nuzzo's newer means imply people do *more* reps than all these tables at 70–80% (e.g. 15 vs 11 at 70%), so any of these tables/equations will tend to **underestimate** e1RM from higher-rep sets for many lifters, most of all for lower-body/machine lifts such as the leg press; the bench press sits closest to the classic tables (≈9 reps at 80% vs NSCA 8). Practical consequence: restrict e1RM computation to effective reps ≤ ~10–12 and flag higher-rep sets as "low confidence".
- Converting Nuzzo's between-person SD into %1RM: at ~80% (≈8–9 reps) an SD of ~2.5 reps ≈ ±6% 1RM on the RTS curve (≈2.4 points per rep); at 60% (SD ≈ 4.4 reps) the same error exceeds ±10%. This individual variability is larger than the difference between Epley/Brzycki/RTS.
- Exercise-specific adjustment (leg press ≈ 13 reps at 80% vs ≈ 9 for bench) means one generic curve for "leg press" or machine/isolation work will overestimate %1RM → **underestimate** 1RM; the app could either keep separate curves (bench vs leg press vs general, per Nuzzo) or personalise the curve from the user's own history.

### Gaps
- Hoeger et al. 1987/1990 exact numbers (e.g., reps at 40/60/80% for leg press, bench, curl etc. in trained vs untrained men/women) were not retrieved; only their existence/influence is sourced.
- Shimano 2006 per-exercise rep counts (means ± SD at 60/80/90%) not retrieved.
- "Richens & Buckner 2017" could not be found; the closest match is Richens & Cleather 2014 (above). The citation in the brief may be erroneous.
- Reynolds, Gordon & Robergs 2006 (*JSCR* 20(3):584–592, prediction of 1RM from 5/10/20RM) PDF was binary-only and could not be read; its RM-specific error figures are missing.
- Nuzzo's full numeric tables (every 5% step, plus the bench and leg-press tables and prediction intervals) are on OSF/figures only and were not extracted.

---

## Q3. Practical load rounding: plate increments and rounding rules

### Takeaway
Competition-standard kit: 20 kg men's bar (15 kg women's weightlifting bar), 2.5 kg collars, discs 25/20/15/10/5/2.5 kg plus change plates down to 2/1.5/1/0.5 kg (weightlifting) or 1.25 kg (powerlifting, with 0.5/0.25 kg record discs in IPF sets). With a smallest pair of 1.25 kg plates the smallest barbell jump is 2.5 kg; with 0.5 kg or 0.25 kg fractional plates it is 1 kg or 0.5 kg. No peer-reviewed guidance on rounding direction was found; rounding to the nearest achievable load (and down for heavy/max-effort targets) is a practical convention.

### Cited Findings
- [Governing body] IWF equipment rules: discs 25 (red), 20 (blue), 15 (yellow), 10 (green), 5 (white), 2.5 (red), 2 (blue), 1.5 (yellow), 1 (green), 0.5 kg (white); largest disc diameter 450 mm (±1 mm); two collars of 2.5 kg each for men and women; men's bar 20 kg, women's bar 15 kg; men's competition set 190 kg, women's 185 kg. A 30 kg disc appears in one version of the technical rules document (inconsistency noted). — [IWF equipment page](https://iwf.sport/weightlifting_/equipment/); [IWF TCR PDF](https://iwf.sport/wp-content/plugins/download-monitor/download.php?id=315) (via search summary)
- [Rules document, secondary to IPF] Special Olympics Powerlifting Rules 2024: permitted discs 25 kg down to 1.25 kg; discs within 0.25% of face value; colours 25 red, 20 blue, 15 yellow, 10 kg and under any non-reserved colour; bar 20 kg, bar + collars 25 kg (i.e., 2.5 kg collars). — [Special Olympics Powerlifting Rules 2024](https://media.specialolympics.org/resources/sports-essentials/sport-rules/Sports-Essentials-Powerlifting-Rules-2024.pdf)
- [Manufacturer] Eleiko IPF powerlifting competition sets include 1.25, 0.5 and 0.25 kg change plates (product listing, not rules). — [Eleiko IPF competition set 185 kg sheet](https://cdn.shopify.com/s/files/1/0262/8157/4456/files/3085758_product-sheet-eleiko-ipf-powerlifting-competition-set-185-kg.pdf)
- Official IPF Technical Rules Book (Jan 2024) exists but its disc/collar section was not retrieved. — [IPF Technical Rules Book 2024 (mirror)](https://www.fpio.org.ru/data/04-docs/IPF_Technical_Rules_Book_2024_24_Jan.pdf)

### Inferences
- **Achievable barbell totals** = bar (+ collars if used) + 2 × (sum of plates per side). Smallest increment = 2 × smallest plate available:
  - 1.25 kg plates → 2.5 kg steps (typical commercial gym); 0.5 kg → 1 kg; 0.25 kg → 0.5 kg; 2.5 kg as smallest → 5 kg.
  - Typical gym training rarely uses competition collars (spring clips ≈ negligible), so the app should let the user set bar weight (20/15/10 kg, or custom) and whether collars count (0 or 2 × 2.5 kg).
- **Rounding rules for the app (no peer-reviewed source; practical recommendation):**
  1. Default barbell increment 2.5 kg (round to nearest 2.5 kg); allow 1.25 kg / 1 kg / 0.5 kg if the user owns fractional plates; dumbbells/machines get user-defined increments (typically 1–2.5 kg dumbbell steps and machine stack steps vary).
  2. For *prescribed working loads* derived from e1RM × %: round to the **nearest** achievable load for ≤ 85% 1RM; round **down** for targets ≥ ~90% 1RM, singles, PR attempts, or when the user's RPE history suggests they overestimate (safety/conservatism).
  3. For *displaying e1RM* (a PR estimate), do not round to plates — show 0.5 kg (or 1 lb) precision plus a range (see Q4); plate rounding applies only to loads the user will actually lift.
  4. Plate-loading helper: per-side = (target − bar − collars) / 2, greedy fill from the largest available plate; if a remainder < smallest plate exists, report the nearest lower and higher achievable totals.
- Rounding error magnitude: with 2.5 kg steps, max rounding error is ±1.25 kg — ≈ ±1.25% at 100 kg and ±2.5% at 50 kg; for light lifts (e.g. 30–40 kg overhead press) a 2.5 kg jump is a 6–8% change, so fractional plates (0.5–1.25 kg) matter much more for upper-body/light lifts. Since 0.5 RPE ≈ 1.2–2.2% of 1RM on the chart, a 2.5 kg jump on a 50 kg lift is roughly a full RPE point.
- Imperial (not sourced this session): 45 lb bar with 45/35/25/10/5/2.5 lb plates gives 5 lb steps; the app should support lb with a 5 lb default increment.

### Gaps
- No peer-reviewed or governing-body guidance was found on *rounding direction* (nearest vs down) for training prescriptions; the "round down for safety" rule is a practitioner convention/inference only.
- Current official IPF disc list (whether 0.5/0.25 kg record discs are part of the technical rules) not verified from the IPF rulebook itself; sources conflict.
- No source retrieved for standard dumbbell/machine increments.

---

## Q4. How the calculator should combine reps + RPE/RIR + load into an estimate, and how to present uncertainty

### Takeaway
Use the RIR-anchored "effective reps" model: e1RM = load / pct(reps + RIR), with pct() taken from the RTS RPE-10 curve (interpolated in half-rep steps) or an equivalent equation (Epley ≈ RTS for 5–10 reps), only for sets with effective reps ≤ ~10–12 and RPE ≥ ~7–7.5. Present e1RM as a point estimate plus a range that widens with distance from failure and rep count, because RIR misjudgement (~1 rep mean, 2–5 reps far from failure) and individual/exercise variability (SD ≈ 2.5 reps at 80% 1RM) each translate into several % of 1RM.

### Cited Findings
- Effective-reps logic is built into the RIR-based scale (RPE 10 = 0 RIR, RPE 9 = 1 RIR…) — [Zourdos 2016](https://openrepository.aut.ac.nz/items/efef3b25-6701-4fb5-bb82-55fcd2a26027/full) — and into the RTS chart (load ÷ chart% = e1RM) — [FitnessVolt](https://fitnessvolt.com/rpe-training/guides/tuchscherer-chart-explained) [non-PR].
- Tuchscherer himself: use the chart as a guide, "not to attempt to derive a max"; more accurate at low reps/high RPE. — [EliteFTS](https://www.elitefts.com/education/rate-of-perceived-exertion-rpe) [non-PR]
- RIR errors: mean underprediction 0.95 reps (CI 0.17–1.73), I² 97.9%; better near failure and with fewer reps — [Halperin 2022](https://pubmed.ncbi.nlm.nih.gov/34542869/); 2.05 / 3.65 / 5.15 rep errors at RPE 9 / 7 / 5 in 70% 1RM squat sets — [Zourdos 2021](https://pubmed.ncbi.nlm.nih.gov/30747900/).
- Between-person spread: SD 2.51 reps at 80%, 4.36 at 60%; leg press vs bench differ by ~4 reps at 80% — [Nuzzo 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC10933212/).
- Experienced lifters rate true 1RMs ~9.6–9.7 on average; RPE–%1RM r = 0.88–0.91 — [Helms 2017](https://pubmed.ncbi.nlm.nih.gov/27243918/).
- Rep-based equations assume sets to/near failure; applying them to logged sets stopped well short of failure systematically underestimates 1RM (argument from a non-peer-reviewed preprint) — [Marzagao 2026, arXiv](https://arxiv.org/pdf/2603.17495).

### Inferences (recommended algorithm — design proposal, not a validated method)
1. **Inputs:** load (kg/lb), reps r (1–12 accepted; warn above 10), optional RPE (6.5–10 in 0.5 steps) or RIR (0–4 in 0.5 steps; RIR = 10 − RPE). If no RPE/RIR given, assume RIR = 0 only if the user marks "to failure"; otherwise ask, or assume RIR ≈ 1–2 and flag low confidence (consistent with the preprint's warning that logged sets are often not to failure).
2. **Effective reps** n = r + RIR. Reject/flag n > 13.5 (outside the verified RTS curve) or RPE < 7 (RIR errors ≥ 3–5 reps).
3. **pct(n):** linear interpolation on the RTS RPE-10 curve (n = 1 → 100 … 13.5 → 64.0, listed in Q1). Optional alternative: Epley inverse pct(n) = 30/(30 + n) (gives 96.8% at n = 1, so force pct(1) = 100; nearly identical to RTS for n = 5–10, slightly lower %1RM — i.e., higher e1RM — at n = 2–4). Keep exercise-family offsets optional: for leg press/machine lower-body, Nuzzo's data suggest more reps at a given % (≈ +4 reps at 80% vs bench), so a generic curve underestimates their 1RM.
4. **e1RM = load / pct(n).** Store per set; the exercise's "estimated PR" = max over recent sets (or a trimmed/high-percentile value), and the "tested PR" = heaviest actual single (r = 1, RPE ≥ 9.5 or RIR 0) kept separately.
5. **Uncertainty band** (proposal derived from the numbers above):
   - Base RIR error σ_RIR ≈ 1 rep when RPE ≥ 9; ≈ 1.5–2 reps at RPE 8–8.5; ≈ 3+ reps at RPE ≤ 7 (scaled from Halperin's ~1-rep mean and Zourdos 2021's 2.05/3.65/5.15 rep errors, which were measured in long 70% sets and are therefore upper-end).
   - Individual curve error σ_ind ≈ 1 rep at n ≤ 5, ≈ 2–2.5 reps at n ≈ 8–10 (Nuzzo SD 2.51 reps at 80%).
   - Convert reps → %: multiply combined rep error by the local slope of the curve (~3–4.5 points/rep for n ≤ 3, ~2.5 points/rep for n = 5–13).
   - Resulting typical display bands: **≈ ±3% for 1–3 reps @ RPE 9–10; ≈ ±5% for 4–6 effective reps @ RPE ≥ 8; ≈ ±8–10% for 8–12 effective reps or RPE ≤ 7.5.** Show as "e1RM 123 kg (≈117–129)" plus a confidence label (alta/media/baja).
6. **Personalisation:** once the user logs a tested 1RM (or several sets to failure), fit a per-exercise correction factor (ratio of actual reps-to-failure to chart-predicted) — this addresses Nuzzo's between-person and between-exercise variability better than switching formulas; FitnessVolt also recommends calibrating with one's own logged data [non-PR].
7. **Rounding outputs** (Q3): e1RM shown to 0.5 kg; training loads (%e1RM targets, next-set suggestions, "load for X reps @ RPE Y" = e1RM × pct(X + RIR)) rounded to the user's achievable plate increment, rounding down for ≥ 90% targets.

### Gaps
- No peer-reviewed validation of the combined "reps + RIR → chart% → e1RM" pipeline against measured 1RMs (with error statistics) was found; the uncertainty bands above are derived inferences, not empirically validated intervals.
- No source quantifying how much RIR accuracy improves with repeated practice/feedback inside an app was found (Halperin found no training-status effect; Steele found only a tendency toward improvement; Hackett found no experience effect — evidence is mixed).
- Velocity-based alternatives (Helms 2017 notes individual load–velocity profiles are needed) were out of scope and not researched further.
