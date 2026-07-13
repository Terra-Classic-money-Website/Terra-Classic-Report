---
title: "6.1. Token System Overview"
description: "This section summarizes the current, observable token system state of Terra Classic—what exists today at the L1 token layer (LUNC, USTC, staking, supply/burn mechanics, and the practical shape of the legacy multi..."
status: reviewed
reviewed: true
section: "6. Tokenomics, Monetary Reality, and Market Structure (LUNC/USTC)"
sectionOrder: 6
articleOrder: 1
sourceUrl: "https://terraclassic.featurebase.app/en/help/articles/2276212-61-token-system-overview"
featurebaseArticleId: "2276212"
sourceCreatedAt: "2026-01-26T19:21:54.987Z"
sourceUpdatedAt: "2026-02-28T17:51:03.346Z"
importedAt: "2026-07-13T14:07:31.207Z"
sourceBodySha256: "a247b03f8a694c99a7365b0aa843ce9bdbfea2f6de6b69e6dd01632ddc5d7b66"
contentSha256: "2e3fa87c6360c6321d7567ad5e1f3c45ccdd16cfaec80e9c4296f072dea78d79"
tocDepth: 2
---

:::video src="/assets/report/videos/chapter-06.mp4" poster="/assets/report/video-posters/chapter-06.jpg" title="6.1. Token System Overview" :::

## **6.1.1. What this section covers (and what it doesn’t)**

This section summarizes the **current, observable token-system state** of Terra Classic—what exists today at the **L1 token layer** (LUNC, USTC, staking, supply/burn mechanics, and the *practical* shape of the legacy multi-denom system). It is intentionally **not** a restatement of the public documentation, and it does not attempt to “teach” Terra Classic basics.

Out of scope here: deep burn economics and scenarios (covered in **6.2**), demand/fee drivers (covered in **6.3**), liquidity/exchange microstructure (covered in **6.4**), and USTC-specific constraints (covered in **6.5**).

* * *

## **6.1.2. Token surface today: what exists and what is economically “real”**

Terra Classic’s token layer is best understood as a **two-asset reality**:

-   **LUNC** as the chain’s primary asset: staking, fees, governance power, and most on-chain economic activity are ultimately denominated in or routed through LUNC.

-   **USTC** as a **persisting, depegged** legacy stablecoin: it remains a major reference point in narrative, holdings, and burn agendas, but **its economic function is not “stable money.”**

This “two-asset reality” matters because it sets the baseline for everything that follows in Chapter 6:

-   supply/burn discussions are mostly about **LUNC supply gravity vs burn rates**;

-   monetary credibility discussions are mostly about **USTC constraints** (6.5);

-   demand and fees (6.3) must be judged against **today’s observed usage**, not the historic Terra vision.

* * *

## **6.1.3. Supply and staking snapshot (what we can prove on-chain right now)**

From the StakeBin on-chain dashboard captures:

-   **LUNC total supply:** 6,468,483,490,998

-   **USTC total supply:** 6,083,677,385

-   **LUNC staked:** 978,367,293,513

-   **Staked ratio:** 15.13%

![Terra Classic supply dashboard with LUNC and USTC total and market supply charts plus a market-cap inset.](/assets/report/images/6-1-3-967ffdf2.png)

*Source: [https://terraclassic.stakebin.io/terra/supply](https://terraclassic.stakebin.io/terra/supply)*

**Interpretation (evidence-led):**

-   A ~**15% staking ratio** is structurally meaningful: it is **not trivial**, but also **not high** by Cosmos standards. This has second-order effects on:

    -   governance power concentration (Chapter 5 already shows capture risk);

    -   sell-pressure dynamics (more liquid supply outside staking);

    -   the credibility of staking APR as an incentive lever (expanded in 6.3/6.6).

**What we can’t safely infer from this alone:** whether the staking ratio is “good” or “bad” without peer context and time-series (which belongs in 6.2/6.3), and without validating how much stake is “sticky” vs “mercenary.

* * *

## **6.1.4. The burn mechanism: simple rule, hard reality**

Terra Classic’s burn narrative is central—yet the system is governed by an uncomfortable constraint: **burn mechanics are simple, but burn outcomes depend on economic throughput.**

-   **Burn tax:** **0.25%** (confirmed)

-   Burns occur through a mix of on-chain mechanisms and external behaviors (e.g., CEX actions, user routing, protocol flows), but **the chain cannot “burn its way out” without sustained volume and fees** (expanded in 6.2 and 6.3).

A burn tracker snapshot illustrates the scale and cadence:

-   **Total LUNC burned since May 13, 2022:** 438.89B

-   **LUNC burned last 7 days:** 1.698B

-   **Circulating supply (displayed):** 5.48T (with total supply displayed around ~6.47T)

**Interpretation (evidence-led):**

-   Total burn sounds massive in isolation; however, it must always be read against **multi-trillion supply**. The practical conclusion is not “burn doesn’t matter,” but:\
    **burn is an output of economic activity, not a substitute for it**.

* * *

## **6.1.5. Market-layer reality: what the market says the system is worth**

Even when we focus on “token system overview,” we still need a minimal market snapshot because it affects the feasibility of every token policy discussion (burns, incentives, liquidity, treasury choices).

From CoinMarketCap capture panels:

-   **LUNC:** ~$198M market cap; ~$24M 24h volume

-   **USTC:** ~$27M market cap; ~$5.6M 24h volume

![CoinMarketCap summary cards comparing LUNC and USTC prices, market caps, volumes, and supplies.](/assets/report/images/6-1-5-18e1a8e2.png)

*Source: [https://coinmarketcap.com/currencies/terra-luna/ & https://coinmarketcap.com/currencies/terrausd/](https://coinmarketcap.com/currencies/terra-luna/ & https://coinmarketcap.com/currencies/terrausd/)*

**Interpretation (evidence-led):**

-   Market caps here imply a **mid-tier, highly narrative-driven asset pair**, where price sensitivity to “events” remains high.

-   USTC market reality reinforces the point: it trades as a **legacy distressed asset**, not a stable unit of account.

* * *

**6.1.6. Legacy multi-denom system: what still exists vs what is effectively inactive**

Terra Classic still exposes a **legacy set of fiat-denominated native assets/denoms** in UIs (e.g., AUT, EUT, GBT, JPT, etc.). This is a historical artifact of the original design vision—multi-currency money on-chain.

However, it is critical not to overstate what this means today:

-   The presence of multiple fiat-denominated denoms is **not equivalent** to a functioning stablecoin system.

-   For the purpose of this report, we treat these denoms as **legacy assets** whose historic “stable” intent no longer describes their current economic role.

![Grid of 21 Terra Classic fiat-denominated asset concepts, from Australian dollar and euro to Asian currencies and SDR.](/assets/report/images/6-1-6-b6fc4c7e.png)

*Old version of terra-classic.money*

**Interpretation (evidence-led):**

-   Terra Classic retains the *surface area* of a broad-denom system, but the economically real token layer remains dominated by **LUNC + USTC**.

-   This gap—between historic architecture and current economic reality—feeds both the “narrative overhang” and the governance complexity around USTC.

* * *

## **6.1.7. Legacy stable set beyond USTC (state reality, not a feature list)**

Beyond USTC, Terra Classic retains a **legacy set of fiat-denominated native assets** (e.g., EUR-, GBP-, JPY-, KRW-, AUD- and other fiat-labeled denoms) that originated in the pre-crash design goal of multi-currency money. In the current state, these assets should be treated as **depegged legacy remnants** unless evidence shows sustained peg behavior and meaningful liquidity.

This matters for “token system overview” for two reasons:

1.  **Narrative risk:** The visible existence of a large fiat-denom set can be misread by casual readers as evidence of a working stablecoin stack, which would be incorrect.

2.  **System complexity without utility:** A broader denom surface increases cognitive and operational complexity (fees, UX, routing, accounting) while not necessarily providing corresponding economic utility today.

* * *

## **6.1.8. Monetary levers that still matter vs those that are legacy-only**

This report treats the token system as a set of **live levers** and **legacy levers**.

**Live lever (matters today):**

-   **Tax module (x/tax)**: burn-tax and fee-handling surface that still matters for burn/fee outcomes.

**Legacy / effectively inactive lever (reference only):**

-   **Treasury module (x/treasury)**: described in documentation as no longer meaningfully used in the old manner; “stability” components are effectively set to zero and exist primarily as historical scaffolding.

**Interpretation (evidence-led):**

-   The current system is not “algorithmic stable money.” It is a PoS chain with a burn-tax mechanism and a legacy stablecoin (USTC) that remains economically and reputationally central.

* * *

## **6.1.9. System constraints that define the post-crash token reality**

A small number of post-crash constraints define what Terra Classic’s token system **can and cannot** do today:

-   **There are no “pegged” stablecoins in practice** (the “stable” label is legacy semantics).

-   **Swap-based mint/burn stability mechanics are not operating** in the way they did pre-crash (so the system is not an algorithmic peg machine).

-   **Inflation is disabled** (so supply growth via protocol inflation is not the primary lever).

-   **Burn tax is 0.25%** and supply reduction is therefore constrained by economic throughput.

These constraints are why the “token story” must be evaluated as **a throughput + liquidity problem**, not a mechanism-design problem.

* * *

## **6.1.10. Key takeaways for investors (Token System Overview)**

**What appears structurally clear (today):**

-   Terra Classic’s economically meaningful token reality is dominated by **LUNC + USTC**: LUNC as the primary staking/fee/governance asset; USTC as a legacy, depegged asset that still shapes narrative and decision pressure.

-   **Burn tax is 0.25%** and burns are real, but burn outcomes are mechanically limited by **economic throughput** and the **multi-trillion supply denominator**.

**What is structurally weak / constraint-driven:**

-   Terra Classic still exposes a wide surface of **legacy fiat-denominated “stable” denoms**, but their presence should not be misread as a functioning stablecoin stack. Absent liquidity/peg evidence, they are best treated as **depegged legacy remnants**.

-   The post-crash system constraints (no functional peg machine; inflation disabled; burns limited by activity) mean token-policy narratives can only become credible if paired with **sustained demand, fees, and liquidity depth**.

**So what?**

Terra Classic’s token system is mechanically operational, but investor outcomes depend on whether the chain can generate sustained **economic pull** (fees/usage) and **market depth** (liquidity)—not on whether token mechanisms exist on paper. The rest of Chapter 6 quantifies that gap.
