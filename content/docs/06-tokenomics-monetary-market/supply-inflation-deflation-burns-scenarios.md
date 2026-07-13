---
title: "6.2. Supply, Inflation/Deflation, Burns, and Scenarios"
description: "Terra Classic’s post collapse token reality is dominated by two hard constraints:"
status: reviewed
reviewed: true
section: "6. Tokenomics, Monetary Reality, and Market Structure (LUNC/USTC)"
sectionOrder: 6
articleOrder: 2
sourceUrl: "https://terraclassic.featurebase.app/en/help/articles/0716730-62-supply-inflationdeflation-burns-and-scenarios"
featurebaseArticleId: "0716730"
sourceCreatedAt: "2026-01-26T19:22:10.520Z"
sourceUpdatedAt: "2026-02-15T19:27:56.705Z"
importedAt: "2026-07-13T14:07:31.207Z"
sourceBodySha256: "0c371234aaedbd303ede61beb0844a89ca0a654aae36bfc23723ae3e78119677"
contentSha256: "ac317c58359d2b3da64e8c58cf24efbea633b3f829db5fab2d281cea0c8565f7"
tocDepth: 3
---

## **6.2.1. Executive snapshot (what matters for investors + operators)**

Terra Classic’s post-collapse token reality is dominated by two hard constraints:

1.  **LUNC supply is still in the multi-trillion range**, so “scarcity narratives” depend on *very large* and *sustained* net burns (or other strong sinks) to become price-material over any reasonable horizon.

2.  **USTC remains deeply depegged**, so any credible re-peg path is primarily a *balance-sheet and market-structure problem* (liquidity, trust, constraints), not a marketing problem. (USTC’s specific constraints are addressed in 6.5; here we focus on supply mechanics and reduction channels.)

**Practical implication:** In the current state, **burning is not a strategy by itself**. It is, at best, one policy instrument that must be evaluated against second-order damage (activity, liquidity, adoption) and against alternative supply-reduction designs.

* * *

## **6.2.2. Supply reality at the capture date (Feb 2026 snapshot)**

A defensible “state” view needs two numbers per asset: **total supply** and **net burned since the post-collapse baseline**.

**LUNC (Feb 7, 2026 snapshot)**

-   Total supply: ~**6.468T LUNC**.

-   Burned since May 13, 2022 baseline: ~**438.9B LUNC**, cited as ~**6.35% of total supply**.

-   Baseline (start-of-burn initiative): ~**6.907T LUNC** (May 13, 2022).

**Interpretation (evidence → inference):**

-   Even after years of burn discourse and measurable burns, **the order of magnitude has not changed**: LUNC remains “trillions-scale.”

-   The burn achieved to date is **non-trivial in absolute tokens**, but **not regime-changing** given the starting supply.

![Cumulative Total LUNC Classic Burned chart showing a large step increase in 2022 and subsequent growth.](/assets/report/images/6-2-2-29964380.png)

*Source: [https://www.luncmetrics.com](https://www.luncmetrics.com)*

**Data limitation:** Public dashboards often show totals but not a clean, copyable month-by-month numeric series without direct indexing / queries; this constrains precision when attributing burns to specific policy windows.

* * *

## **6.2.3. What “deflation” means on Terra Classic (it’s not just burns)**

In practice, “deflation” for Terra Classic decomposes into:

-   **Direct supply reduction:** burns that permanently remove tokens.

-   **Effective circulating reduction:** staking / lockups (do not reduce total supply, but reduce liquid float).

-   **Demand-side “price pressure”:** can only occur if the asset is actually demanded for utility and liquidity is healthy (burns alone do not create demand).

This article focuses on the first mechanism (burns/tax) because it is the main policy lever repeatedly used post-2022.

* * *

## **6.2.4. Burn mechanisms on Terra Classic (the actual pipes)**

There are *two* high-level burn channels consistently referenced in the ecosystem research corpus:

##### **A) On-chain, protocol-level burn taxation (x/tax)**

Terra Classic uses a **tax module** that “intercepts” fee payment / taxable transfers, **deducts a configured burn rate**, and then **routes proceeds** across (i) burn, (ii) oracle/rewards, and (iii) community pools under governance control.

**Key mechanical detail:** the burn tax is computed by multiplying taxable amounts by **BurnTaxRate**, truncating to integers; zero results skip deduction.

##### **B) Off-chain initiated burns (donations / exchange programs)**

These are *not* a protocol policy instrument. They are discretionary actions by external actors (e.g., exchanges) who decide to send tokens to burn addresses. Your corpus treats these as important historically, but they are exogenous and therefore unreliable as a long-run plan.

**Interpretation:** Protocol design can create *optionality* for off-chain burns (public burn address, dashboards, narratives), but it cannot guarantee them.

* * *

## **6.2.5. Burn tax history (post-crash governance path)**

Current evidence pack captures the burn-tax governance arc in discrete phases:

-   **Sep 2022:** burn tax introduced at **1.2%**.

-   **Oct 2022:** reduced to **0.2%** (rationale: restore usage / activity).

-   **Jan 2023:** rate unchanged (0.2%), but distribution modified in code to split proceeds **50/50** between Community Pool and burn wallet (per L1 Task Force update).

-   **May 2023:** increased to **0.5%**.

-   **Mid-2023:** widely reported distribution becomes **80% burn / 10% community / 10% oracle**, but exact enactment timing is not verified in the pack.

-   **Dec 2024 (claimed in pack):** fixed tax replaced by a **dynamic framework (0%–1.5%)** recalibrated periodically; allocation described as still 80/10/10, but this item should be treated carefully because “actual rate at any moment must be read from on-chain parameters.”

**Important consistency note (current parameter reality):**

The Terra Classic documentation (module spec) shows **Classic default BurnTaxRate = 0.0025 (0.25%)** and explicitly states governance can update it via proposals.

So: for “state of the chain,” the report should treat **0.25% as the documented current/default configuration** unless a dated on-chain parameter snapshot is included elsewhere in the Truth Dashboard.

* * *

## **6.2.6. Burn tax mechanics that change the real impact (Tax2Gas + exemptions)**

The burn tax is not a single scalar; the *real bite* depends on:

##### **A) Reverse-charge / Tax2Gas behavior**

Documentation pack describes reverse-charge (Tax2Gas) rules as affecting whether tax is deducted from the transfer amount or fees depending on transaction path, and warns to confirm current governance behavior for specifics.

**Why it matters:** Two systems with the same nominal tax rate can have materially different user impact depending on where the tax is charged and how wallets surface it.

##### **B) Tax exemption registry (“zones”)**

Terra Classic governance can define address zones exempt from burn tax; transactions are taxable unless participants satisfy zone rules stored in the module.

**Interpretation (risk lens):** Exemptions can be economically rational (avoid taxing system accounts / key infrastructure), but they also create an attack surface for *policy capture* (“who gets exempted”) and reduce expected burn throughput.

* * *

## **6.2.7. Burn tax reality (what it achieves vs what it breaks)**

### **6.2.7.1. The core tradeoff: “scarcity” vs “activity”**

A burn tax reduces supply *only if* there is enough taxable economic throughput. If it suppresses throughput, it can become self-defeating.

Classic Chaos Podcast corpus (S1E38 “The Burn Study”) frames the claim bluntly: after reviewing many studies, “taxing your way to glory doesn’t work” and the burn tax is characterized as burning “activity, investors, and growth.”

Separately, the same corpus contains a structured “research-style” summary: burn taxes can theoretically create scarcity, but they can also reduce liquidity and discourage participation if transaction costs rise beyond thresholds, weakening adoption.

**Interpretation (decision-grade):**

-   If burn tax reduces L1 economic activity, it reduces the very base needed to generate burns.

-   That creates a policy trap: communities raise tax to “burn more,” then watch activity fall, then reduce tax again.

* * *

### **6.2.7.2. The empirical red flag: burns did not “prove” price recovery**

The report should be explicit about what *cannot* be claimed:

-   **It is not evidentially sound** to claim that burning has restored price or investor outcomes.

-   Over the observed window, LUNC remains at extremely depressed price levels relative to pre-crash history (price charts and the broader chapter narrative support this).

**Causality discipline (what we can and cannot infer):**

-   We *can* say: burns happened and supply decreased by a measurable amount.

-   We *cannot* say: burns caused price recovery, because (i) no recovery occurred on the relevant horizon, and (ii) confounders dominate (liquidity, listings, macro, reputation, product utility).

* * *

### **6.2.7.3. Effectiveness & limits (math before narrative)**

A “burn thesis” must pass a scaling test:

-   With LUNC supply still ~**6.468T**, removing even **1%** of supply is ~**64.7B LUNC**.

-   Total burned since May 2022 is ~**438.9B LUNC**, which is large in absolute terms but **still not a supply regime change**.

Data pack also notes an example estimate in a later proposal context: burns around **~1.3B LUNC/month (~0.02% of supply)** at a cited point in mid-2025.

**Interpretation:** Even optimistic burn pacing tends to be small relative to the denominator unless throughput is massive, tax is high, or there is a new sink mechanism.

* * *

### **6.2.7.4. Second-order damage (why investors should care)**

Burn taxes behave like transaction taxes in markets:

-   They can reduce liquidity and participation, making markets less efficient and ecosystems less competitive (summarized in Classic Chaos Podcast research compilation).

-   If the chain’s growth engine is already weak, a persistent tax can become a *structural headwind*.

**Investor interpretation:** A burn-heavy policy posture can look pro-investor on paper (“we reduce supply”), while being anti-investor in practice (reducing adoption and utility). The report should call this out as a governance-economics mismatch, not as a “community debate.”

* * *

## **6.2.8. Burn Tax Reality & Effectiveness Limits (Appendix)**

### **6.2.8.1. What “burn” means on Terra Classic in practice**

**Claim (evidence):** Terra Classic’s cumulative LUNC burns since May 2022 are dominated by *off-chain discretionary burns* (mainly CEX-led donations to the burn wallet), not by the on-chain burn tax.

-   Current supply snapshot (UTC capture shown in the data pack): **Total LUNC supply 6,468,468,000,745**; **circulating 6,460,917,882,936**.

-   Cumulative burn snapshot: **Total LUNC burned 438.89B** since May 13, 2022. Of that, **353.88B (80.6%)** is “donated to burn wallet” and **84.91B (19.4%)** is “burned on-chain.”

**Implication (analysis):**

-   Even if the burn tax worked exactly as designed, it currently accounts for a *minority* of cumulative LUNC burns (**~19% of burned LUNC** in the cited snapshot).

-   This creates a structural messaging gap: most of what the community perceives as “the burn” is **not** the burn tax; it’s external actors deciding to burn.

* * *

### **6.2.8.2. Burn tax regime: parameter volatility + “Tax2Gas” routing**

**Claim (evidence):** Terra Classic’s burn tax has not been a stable, single-parameter policy. It has been changed multiple times and is now described as a *dynamic* mechanism.

The 6.2 data pack describes a burn-tax history:

-   Initially **1.2%**, then reduced to **0.2%**, later increased to **0.5%**, and “now dynamic tax (0%–1.5%), recalibrated weekly.”

**Claim (evidence):** Under Tax2Gas-style routing, burn tax is not “100% burned.”

-   The Classic Chaos material and/or 6.2 pack context describes the now-common understanding of tax routing (burn + other sinks/pools) and emphasizes that the mechanism is effectively a tax+allocation policy, not pure burning.

**Implication (analysis):**

-   A burn tax can’t be evaluated purely as “supply goes down.” It must be evaluated as a **transaction-cost policy**(affects behavior) + **distribution policy** (who receives what share of tax).

* * *

### **6.2.8.3. Why “burn tax = price up” is not a valid model**

**Claim (evidence):** Despite multi-year burns, LUNC’s market price did not recover; the long-run chart remains a persistent downtrend into the 2025–2026 period (ATL region in the provided capture).

-   Price evidence is included in CMC screenshot (May 2022 → Jan 2026).

-   The report data pack’s contemporaneous market context shows LUNC priced in the **$0.0000x** range (snapshot context).

**Claim (evidence):** On-chain burn tax magnitude (relative to the supply overhang) is small.

From the same snapshot:

-   Total supply ≈ **6.468T** LUNC; total burned ≈ **438.89B** LUNC.

-   On-chain burned ≈ **84.91B** LUNC.

**Implication (analysis):**

-   Cumulative burned LUNC vs current supply is ~single-digit percent scale; on-chain burned is ~low-single-digit percent of supply. In a market where *demand and liquidity* are weak, this is not mechanically sufficient to “force” repricing upward.

-   Price is a **clearing outcome**: if demand collapses faster than supply shrinks, price falls anyway.

![CoinMarketCap LUNC price chart from 2022 to early 2026.](/assets/report/images/6-2-8-3-953bbb7a.png)

*Source: [https://coinmarketcap.com/currencies/terra-luna/](https://coinmarketcap.com/currencies/terra-luna/)*

Source: CMC chart capture + burn tax timeline.

* * *

### **6.2.8.4. The core constraint: burn tax is a transaction tax**

This is the “physics” of the mechanism.

**Claim (general economics):** A tax on transactions increases the effective cost of transacting. When demand for transactions is elastic (users can leave, pause, or shift activity), volume falls.

**External evidence (high-level):** IMF research surveying securities transaction taxes documents that such taxes can shift or reduce trading activity; the Swedish case is widely cited as showing volume migration after tax increases (e.g., Umlauf-type findings are discussed in IMF literature).

**Terra Classic-specific framing (analysis):**

-   Terra Classic L1’s “transaction demand” is not captive. Users can:

    -   transact less,

    -   move activity to CEX rails (off-chain),

    -   move to other chains,

    -   or stop altogether.

-   So a burn tax is not just “deflation.” It is also **friction** applied to the very thing that creates the burn (on-chain volume).

* * *

### **6.2.8.5. Terra Classic evidence: shrinking activity reduces burn capacity**

**Claim (evidence):** Monthly active wallets show a dramatic multi-year contraction.

Truth Dashboard defines monthly active wallets as **participants per month based on transaction senders and recipients on Terra Classic L1**, and shows:

-   **Peak 498,729 (Aug 2022)**

-   **Current 17,009 (Jan 2026)**

-   **Drawdown -96.59%** (as presented on the dashboard).

**Implication (analysis):**

-   Burn tax revenue is a function of *tax rateivity*. If active participation collapses by ~97% on this metric, burn tax “capacity” collapses unless average transfer value/volume per remaining wallet rises massively (which would have to be proven).

-   This creates a **negative feedback loop**:

    1.  burn tax raises friction →

    2.  activity declines or migrates →

    3.  taxable base shrinks →

    4.  burn achieved via tax shrinks →

    5.  community raises tax / rebrands burn narrative →

    6.  repeat.

![Active wallets per month line chart showing a sharp 2022 peak and a long decline through January 2026.](/assets/report/images/6-2-8-5-89a71732.png)

*Source: [https://truth.terra-classic.money/#/active-wallets](https://truth.terra-classic.money/#/active-wallets)*

* * *

### **6.2.8.6. “Burn tax reality”: what the Classic Chaos burn study is rely heavily on the Classic Chaos work; here is the disciplined way to use it.**

**Claim (evidence of what the study argues):** Classic Chaos positions burn tax as economically counterproductive, explicitly treating it as a transaction tax that suppresses usage and fails to create sustainable price support, and frames this as consistent with broader economic literature on taxation and market activity.

**What is directly supportable from the combined corpus (evidence):**

-   P ple rate changes; dynamic regime).

-   Most burns are off-chain donations; on-chain tax burns are the minority tivity (monthly active wallets) is structurally down since 20es not show a burn-driven recovery across the period shown\*What must be labeled as interpretation (analysis):\*\*

-   “Burn tax caused the decline” is not provable with the evidence here alone; it is plausible but would require a causal design (event studies around parameter changes; controls for market regime; CEX listing/delisting events; app launches; etc.).

-   The stronger, decision-grade statement is: **the burn tax has not prevented collapse in activity or price, and it introduces friction that is directionally consistent with reduced on-chain usage.**

* * *

### **6.2.8.7. Effectiveness limits: where burn tax can’t win even in the best case**

This section is written deliberately as “hard constraints,” not opinions.

1.  **If most volume is off-chain, the burn tax doesn’t touch it.\
    **CEX internal matching is not taxed by the chain. Burn tax only applies when tokens move on-chain. (Burn decomposition strongly suggests this reality: discretionary burns dominate.)

2.  **If activity is shrinking, burn tax becomes self-defeating.\
    **Thpsing on the dashboard’s participant metric.

3.  \*\*If burns are too small vs supply overhang, price impact is overwhelmen large-sounding burns (hundreds of billions) are small against trillions of supply—and demand-side weakness dominates clearing price.

4.  \*\*If tax routing is not “100% burn,” the mechanism is no longer a simp\
    It becomes a combined lever: *friction + redistribution*. That can be rational (funding security/public goods), but it weakens the “burn narrative.”

5.  **Dynamic rates introduce credibility risk.\
    **A weekly-recalibrated rate regime (0–1.5%) increases policy uncertainty for builders and market makers.

* * *

### 6.2.8.8. What an investor / acquirer should conclude (M&A diligeence standpoint, burn tax is not a “strategy”; it is a symptom: it is being asked to compensate for missing fundamentals.

**Red-flag pattern (interpretation, supported by evidence of outcomes):**

-   When the primary token value narrative is “we burn,” but:

    -   price trend remains depressed

    -   active participation collapses (-96.59% on MAW),

    -   and the majority of burns come from off-chain discretionary actions,

then burn tax is not an engine of recovery. It is a **marketing-compatible lever** that risks further suppressing the core KPI it needs: on-chain usage.

**What you watch instead (actionable):**

-   MAW/trog on tax narratives.

-   Share of “organic” burns (tax-driven) vs “donation” burns. how often parameters change, and whether rate uncertai).

* * *

## **6.2.9. USTC supply reduction realities (only what we can evidence here)**

Dataset notes that beyond on-chain tax and exchange donations, **there is no widely adopted, USTC-specific burn mechanism** during the 2022–2026 period; other mechanisms were debated but not implemented, making USTC reduction reliant on manual burns and proposed designs.

**Interpretation:** USTC supply reduction is a governance problem (agreeing on a credible mechanism) and a market-structure problem (liquidity + trust), not just a “burn more” problem.

* * *

## **6.2.10. Scenario frame (not forecasts): what paths are mechanically plausible**

This report should explicitly avoid price forecasting. Instead, 6.2 should define **mechanical scenarios**:

##### **Scenario 1 — “Tax-only deflation” (status quo bias)**

-   Keeps burn tax as the main lever (rate tweaks, allocation tweaks, exemptions).

-   Likely outcome: marginal supply reduction, persistent activity drag, governance churn.

**Confidence:** high (because it matches observed pattern).

##### **Scenario 2 — “Throughput-first: tax minimal, utility maximal”**

-   Burn tax minimized to reduce friction; prioritize fees/throughput, apps, liquidity, and attention → on-chain activity growth.

-   Burns may fall short initially, but the system aims to grow the taxable base.

**Risk:** requires credible execution capability and product delivery (covered in other chapters).

##### **Scenario 3 — “New sink mechanism (non-minting swap / module design)”**

Data pack references a Market Module 2.0 “no-mint” proposal conceptually aiming to create additional burn flows without minting new tokens (and to reintroduce swap-like functionality under constraints).

**Interpretation:** This is the class of approach that can outperform tax-only deflation *if* implemented securely and if it creates real demand.

* * *

## **6.2.11. Key takeaways for investors (token supply & burn policy layer)**

-   **Burning is not equivalent to value creation.** Without demand and liquidity, burn policies are cosmetic.

-   **Nominal burn tax rate is a misleading KPI.** The meaningful KPI is *net burn per month as % of supply* versus *activity and liquidity impact*.

-   **The burn tax has behaved like a political object**, oscillating as activity responds—this is a governance signal (policy instability) as much as a tokenomics signal.

-   **If the chain wants to market “deflation” credibly,** it must publish transparent, time-series accounting linking policy windows → activity metrics → net burn outcomes.
