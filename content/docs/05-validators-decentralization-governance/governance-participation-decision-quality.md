---
title: "5.3. Governance Participation and Decision Quality"
description: "This section assesses Terra Classic’s on chain governance as a decision system : who participates, how consistently, and what the observed vote composition implies for decision quality and investor risk."
status: reviewed
reviewed: true
section: "5. Validators, Decentralization, and Governance Execution"
sectionOrder: 5
articleOrder: 3
sourceUrl: "https://terraclassic.featurebase.app/en/help/articles/6572410-53-governance-participation-and-decision-quality"
featurebaseArticleId: "6572410"
sourceCreatedAt: "2026-01-26T19:13:27.980Z"
sourceUpdatedAt: "2026-02-15T19:27:56.622Z"
importedAt: "2026-07-13T14:07:31.207Z"
sourceBodySha256: "afafec7b9242259d48c671d7afee903b1b504190c93da4ae0581de1b2e6cf995"
contentSha256: "eb6dab91eedac08f1185a247c1412044f6a5ca4bab2d304582e53ce923819c4e"
tocDepth: 2
---

## **5.3.1. What this section covers (and what it doesn’t)**

This section assesses **Terra Classic’s on-chain governance as a decision system**: who participates, how consistently, and what the observed vote composition implies for decision quality and investor risk.

It covers:

-   Participation rates and **non-participation** at validator level (as measured in governance dashboards).

-   Delegator participation as a share of “active on-chain wallets.”

-   High-level vote composition (Yes / No / Veto / Abstain) as an indicator of deliberation vs rubber-stamping.

It does **not**:

-   Re-litigate the substance of major proposals (covered elsewhere).

-   Score “good/bad” outcomes per proposal (handled later in diagnosis/risk sections).

* * *

## **5.3.2. Governance mechanics (minimum needed to read the data)**

Terra Classic uses **Cosmos-SDK-style on-chain governance**. Proposals enter voting; validators vote (optionally with “No with veto”); delegators can vote directly. In practice, governance outcomes are typically **validator-led** when delegator turnout is low.

* * *

## **5.3.3. Participation health — 50-proposal governance window (dashboard labeled “Last year”)**

Source:

**Table 5.3-A — Participation Health (50-proposal window)**

| **KPI** | **Value** |
| --- | --- |
| Proposals processed | **50** |
| Validators observed | **149** |
| % of all votes not voted | **39.99%** |
| Average non-participation per proposal | **59.6** |
| Validators with 100% non-participation (“never voters”) | **19** |
| Voting power controlled by never voters | **13.38%** |
| Voting power controlled by bottom 50% (who “skip voting”) | **33.24%** |

**Interpretation (objective):** Governance is functioning procedurally (votes occur), but **participation is structurally incomplete**: a large share of vote events are missing, and “never voters” control a material share of voting power in this window.

* * *

## **5.3.4. Non-participation distribution (validator discipline proxy) — 50-proposal window**

Source:

**Table 5.3-C — Non-participation distribution bins (50-proposal window)**

| **Non-participation share** | **Validator count** |
| --- | --- |
| 0–10% | **46** |
| 10–20% | **21** |
| 20–30% | **11** |
| 30–40% | **9** |
| 40–50% | **7** |
| 50–60% | **7** |
| 60–70% | **3** |
| 70–80% | **8** |
| 80–90% | **8** |
| 90–100% | **29** |

**Interpretation (objective):** The distribution is polarized: a meaningful cohort participates consistently, but a very large tail misses most votes (90–100% non-participation).

![Bar chart showing the distribution of validator non-participation rates across governance proposals.](/assets/report/images/5-3-4-56fcde04.png)

*Source: [https://truth.terra-classic.money/#/governance/participation](https://truth.terra-classic.money/#/governance/participation)*

* * *

## **5.3.5. Participation health — 116-proposal governance window (dashboard labeled “Last 2 years”)**

Source:

**Table 5.3-B — Participation Health (116-proposal window)**

| **KPI** | **Value** |
| --- | --- |
| Proposals processed | **116** |
| Validators observed | **181** |
| % of all votes not voted | **30.39%** |
| Average non-participation per proposal | **55** |
| Validators with 100% non-participation (“never voters”) | **3** |
| Voting power controlled by never voters | **3.08%** |
| Voting power controlled by bottom 50% (who “skip voting”) | **20.72%** |

**Interpretation (objective):** Expanding the window reduces the “never voter” footprint, but **non-participation remains material** even across 116 proposals.

* * *

## **5.3.6. High non-participation cohorts (threshold view) — both windows**

Sources:

**Table 5.3-D — High non-participation cohorts (thresholds)**

| **Threshold** | **50-proposal window** | **116-proposal window** |
| --- | --- | --- |
| Validators >60% non-participation | **47** | **42** |
| Validators >70% non-participation | **43** | **36** |
| Validators >80% non-participation | **36** | **29** |
| Validators >90% non-participation | **28** | **19** |
| Validators 100% non-participation | **19** | **3** |

**Interpretation:** The longer window is “less extreme,” but a large cohort still has >60–80% non-participation. This is incompatible with a model where validators are treated as reliable stewards of governance.

* * *

## **5.3.7. Delegator participation is extremely low relative to chain activity**

Sources:

**Table 5.3-E — Delegator governance turnout vs chain activity**

| **KPI** | **50-proposal window** | **116-proposal window** |
| --- | --- | --- |
| Active on-chain wallets (last year) | **119,367** | **118,436** |
| Avg delegators voting per proposal | **279** | **439** |
| Avg delegators voting as % of active wallets | **0.23%** | **0.37%** |

**Interpretation (objective):** Governance is **validator-led by default** because delegator turnout is a fraction of one percent of active wallets in both windows.

* * *

## **5.3.8. Vote composition (decision-quality proxy)**

Sources:

**Table 5.3-F — Vote composition**

| **KPI** | **50-proposal window** | **116-proposal window** |
| --- | --- | --- |
| Avg “Yes” votes | **28.4** | **29.9** |
| Avg “No” votes | **8.3** | **9.2** |
| Avg “No with veto” votes | **2.2** | **3.1** |
| “No with veto” share | **1.50%** | **1.71%** |

**How to read this:** The key risk signal in Terra Classic is not “lack of disagreement.” Some dissent exists. The bigger structural signal is **missing votes** (30–40% of expected vote events).

![Governance participation summary showing average validator votes, skipped proposals, wallet participation, and missed-vote shares.](/assets/report/images/5-3-8-9c1f4246.png)

*Source: [https://truth.terra-classic.money/#/governance/participation](https://truth.terra-classic.money/#/governance/participation)*

* * *

## **5.3.9. Window comparison summary (the “governance health” baseline)**

## Sources:

**Table 5.3-G — Window comparison summary**

| **Metric** | **50-proposal window** | **116-proposal window** | **Direction (indicative)** |
| --- | --- | --- | --- |
| % votes not voted | **39.99%** | **30.39%** | Worse in shorter window |
| Never-voter voting power | **13.38%** | **3.08%** | Worse in shorter window |
| Avg non-participation per proposal | **59.6** | **55** | Slightly worse in shorter window |
| Delegator turnout (% active wallets) | **0.23%** | **0.37%** | Still extremely low |

**Interpretation:** Across both windows, governance participation is weak enough to be a structural problem. The shorter window indicates worsening in practical engagement and discipline.

* * *

## **5.3.10. Decision-quality risks (investor-facing)**

From an investor standpoint, the governance KPIs imply four practical risks:

1.  **Accountability dilution\
    **If large shares of validators do not vote and delegator turnout is minimal, it becomes difficult to assign responsibility for governance outcomes.

2.  **Decision capture by a consistent minority\
    **When participation is thin, a small group of consistently active validators can dominate governance trajectories.

3.  **Execution risk and time-to-change\
    **High non-participation tends to correlate with weaker operational coordination and slower changes (even after a proposal passes).

4.  **Reputational risk\
    **Persistent high non-participation and ultra-low turnout contribute to external perceptions of stagnation, lowering partner confidence.
