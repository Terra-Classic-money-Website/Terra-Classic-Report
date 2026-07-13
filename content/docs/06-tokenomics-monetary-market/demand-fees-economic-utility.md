---
title: "6.3. Demand, Fees, and Economic Utility"
description: "This section treats “demand” as observable utilization of Terra Classic L1 (not narrative, not promises): activity on chain, value moved via IBC, trading/liquidity behavior in the ecosystem, and off chain market..."
status: reviewed
reviewed: true
section: "6. Tokenomics, Monetary Reality, and Market Structure (LUNC/USTC)"
sectionOrder: 6
articleOrder: 3
sourceUrl: "https://terraclassic.featurebase.app/en/help/articles/6210764-63-demand-fees-and-economic-utility"
featurebaseArticleId: "6210764"
sourceCreatedAt: "2026-01-26T19:22:22.239Z"
sourceUpdatedAt: "2026-02-27T15:44:47.511Z"
importedAt: "2026-07-13T14:07:31.207Z"
sourceBodySha256: "c19b4a0d67f767993243f7d8637db792bf78f7e47d10c8bfa502db4920c35c79"
contentSha256: "68fe48d23e72d494040c21965bd7555952e1e3324cab6dc0d36e6a193c68e03a"
tocDepth: 3
---

This section treats “demand” as *observable utilization* of Terra Classic L1 (not narrative, not promises): activity on-chain, value moved via IBC, trading/liquidity behavior in the ecosystem, and off-chain market participation. The goal is to quantify whether Terra Classic still functions as an economically used base layer—or primarily as an asset community with shrinking real usage.

## **6.3.1 What “demand” means in this report**

For an L1, “demand” is not a slogan—it shows up in:

1.  **On-chain usage**

    -   Unique active wallets (senders + recipients)

    -   Transactions and sustained activity (not one-off spikes)

2.  **Interchain demand (IBC)**

    -   IBC transfers count and IBC volume in/out (USD)

3.  **Economic throughput**

    -   Trading volume and liquidity where it matters (DEX + major off-chain trading volume)

    -   *Fees and fee-paying willingness* (partially covered later; see Data Gaps)

**Important**: Burns and burn tax *interact with demand as a friction/cost*, but the *burn deep dive belongs in 6.2 Appendix* (“Burn Tax Reality & Effectiveness Limits”).

* * *

## **6.3.2. External triangulation: DeFiLlama’s “Fees Paid” and DeFi footprint are near-zero**

**What this subchapter covers:** An independent, widely-used aggregator view that triangulates Terra Classic’s demand through (a) DeFi TVL, (b) fees paid, (c) inflows, and (d) stablecoin footprint.

#### **Evidence (verifiable)**

**From a DeFiLlama Terra Classic snapshot:**

-   Total Value Locked (TVL): $511,438

-   Fees Paid (24h): $5 *(note: DefiLlama appears to be misreporting Terra Classic fee flow — see correction below)*

-   Inflows (24h): $13,889

-   Stablecoins market cap: $524,025\
    \[GFX — DeFiLlama: Terra Classic chain overview snapshot (TVL, Fees Paid, Inflows, Stablecoins Mcap)\]

**Correction / cross-check (chain-native): StakeBin “Total Fees Accrued” (includes burn tax)**

A chain-native observability surface (StakeBin → Transactions → Total Fees Accrued) shows materially higher fee accrual than DefiLlama reports. In the latest daily bar captured in the evidence pack:

-   LUNC: **190,533,088**

-   USTC: **3,193.82**

This corresponds to roughly **~$3.8k/day** at current spot prices (upper-bound, because this “Total Fees Accrued” includes burn tax).

![DeFiLlama Terra Classic chain dashboard showing TVL, stablecoin market cap, fees, volume, and protocols.](/assets/report/images/6-3-2-1-fd0ee4d5.png)

*Source: [https://defillama.com/chain/terra-classic](https://defillama.com/chain/terra-classic)*

#### **Analysis (what it implies)**

1.  **TVL at ~$0.5M is not a “small chain,” it’s a “non-DeFi chain.”\
    **At this scale, DeFi is functionally irrelevant as an economic engine: it cannot generate meaningful fee revenue, incentives flywheel, or sticky liquidity loops.

2.  Even using the **chain-native upper bound** (StakeBin “Total Fees Accrued”, including burn tax), Terra Classic’s fee economy is still **micro-scale**: on the order of **low-thousands USD/day**, not a self-sustaining fee engine. DefiLlama currently shows **$5 (24h)** for “Fees Paid,” which appears **incorrect/stale for Terra Classic** (likely mapping/coverage lag), so the report treats DefiLlama’s fee figure as **non-authoritative for Terra Classic**, while retaining it as a **signal that major aggregators do not currently register Terra Classic as a meaningful fee-producing chain**.

3.  **Stablecoin footprint being ~$0.5M is strategically fatal for “payments / commerce” narratives.\
    **Terra Classic historically was a stablecoin-centered economy. If stablecoin market cap is ~**$524k**, then there is no credible on-chain stable settlement layer left at ecosystem scale (whatever stablecoin activity exists is de minimis).

4.  **Inflows are small and episodic, not structural.\
    $13,889 (24h)** inflows is “some money moved in” — but not remotely a sign of sustained capital attraction. At this magnitude, inflows can be explained by a handful of wallets.

#### **Key takeaway**

**Independent DeFi aggregation sees Terra Classic as economically near-inactive.** Under DeFiLlama’s cross-chain methodology, Terra Classic’s DeFi footprint, fee generation, and stablecoin base are all at “near-zero” levels.

* * *

## **6.3.3 On-chain demand is structurally down (2022 peak → 2026 lows)**

### **6.3.3.1 What we measure (decision-grade proxy, not a “vanity chart”)**

For the purposes of “demand,” this report uses **Monthly Active Wallets (MAW)** as the primary, decision-grade proxy for Terra Classic L1 usage—defined as **unique addresses participating in on-chain transactions (senders + recipients) in a given month**.

Why MAW matters in an L1 due diligence / ecosystem health context:

-   It approximates the size of the **address-level participation set** (users, bots, contracts, operational wallets) actually touching L1 state.

-   It is a leading indicator for **fee generation capacity**, and (with burn tax enabled) **burn throughput capacity**.

-   It is hard to “fake” sustainably without real economic activity because it requires repeated transaction participation over time.

![Active wallets per month line chart from March 2023 to January 2026, with recurring spikes and a declining trend.](/assets/report/images/6-3-3-1-1-cf76861b.png)

* * *

### **6.3.3.2. IBC activity confirms low real throughput**

**What this subchapter covers:** A hard, external cross-check that *real* (interchain) economic throughput is low, even if raw tx counts can look “non-zero” in isolation.

#### **Evidence (verifiable)**

-   **Map of Zones (30D activity):**

    -   IBC Volume: **$482,994** (In **$154,053**, Out **$328,941**)

    -   IBC Transfers: **6,593**

    -   Transactions: **9,124,618**

    -   Active Addresses: **12,322**

    -   Active IBC Addresses: **711**

-   The same Map of Zones export includes the aggregation window: **“Aggregated value from 31 Dec to 30 Jan (UTC)”** (important for “what period are we actually looking at?”).

![Map of Zones Terra Classic dashboard with activity, token supply, staking, infrastructure, and IBC volume panels.](/assets/report/images/6-3-4-1-21e9672e.png)

*Source: [https://mapofzones.com/zones/columbus-5/overview](https://mapofzones.com/zones/columbus-5/overview)*

#### **Analysis (what it implies)**

1.  **IBC is the “utility filter,” not a vanity metric.\
    **IBC activity is among the cleanest demand signals in Cosmos: if users/apps are doing meaningful things, value and transfers tend to appear interchain (bridging stablecoins, routing liquidity, arbitrage, collateral flows, etc.). Here, 30D IBC volume below **$0.5M** is *economically tiny* relative to any chain that is meaningfully used.

2.  **IBC participants are thin.\
    711 active IBC addresses** in 30D suggests the interchain “surface area” of engaged users is extremely small. That typically correlates with:

    -   small interchain liquidity depth,

    -   weak cross-chain arbitrage,

    -   minimal use of Terra Classic as a routing zone for capital.

3.  **Transactions can be “busy” while economic throughput is low.\
    **In the same 30D window, Map of Zones shows **9.1M transactions** alongside sub-**$0.5M** IBC volume.\
    That mismatch is a red flag: it strongly suggests a meaningful share of tx count is not “value-moving” (e.g., micro-value churn, internal dApp mechanics, spam/automation, or activity concentrated in low-value actions).**Interpretation discipline:** this does *not* prove spam; it proves *economic thinness* at the interchain boundary.

4.  **Interchain connectivity exists, but it isn’t translating into demand.\
    **Map of Zones lists **Peers: 30** and **Channels: 114**.\
    Connectivity is a necessary condition; it is not sufficient. The demand problem is not “no IBC pipes”—it’s “nothing big flowing through them.”

#### **Key takeaway**

**Interchain throughput is economically negligible.** Whatever Terra Classic’s on-chain tx count represents, Map of Zones shows that *capital movement* and *IBC user participation* are far too low to claim meaningful ecosystem utility.

* * *

### **6.3.3.3 The headline: demand drawdown is extreme and persistent**

**Current month (Jan 2026): 17,009 MAW** versus an **all-time peak (Aug 2022): 498,729 MAW**, representing a **\-96.59% drawdown from peak**.

Supporting trend diagnostics:

-   **12M rolling average:** 24,502.17 MAW (i.e., even smoothed demand sits ~25k).

-   **12M trend slope (smoothed): -138.85 wallets/month**, indicating a continuing decline rather than stabilization.

-   **Most recent month MoM change:** -33.0%.

-   **YoY change (Jan 26 vs Jan 25): -46.7%**, i.e., demand nearly halved year-over-year.

**Interpretation (evidence-based):** Terra Classic L1 is not in a “low-but-stable” demand regime. Even after smoothing, the system is trending downward, and the latest month shows a sharp MoM contraction.

* * *

### **6.3.3.4 Phase analysis: the downtrend is structural, not a single-event shock**

Using the dashboard’s **year and quarter summaries**, demand contraction shows multiple sequential “steps down,” not one-off volatility.

**Year-level step-down (average MAW):**

-   **2022:** 263,903 avg MAW

-   **2023:** 57,669 avg MAW

-   **2024:** 45,533 avg MAW

-   **2025:** 25,746 avg MAW

-   **2026 (YTD, Jan only):** 17,009 MAW

This is effectively a **multi-year compression of the active address base**: 2023 collapses versus 2022, then a second degradation through 2024 → 2025 → 2026.

**Quarter-level step-down (average MAW, with QoQ change):**

-   2024 Q1: 63,776.67

-   2024 Q2: 41,215 (**\-35.38% QoQ**)

-   2024 Q3: 37,079.33 (**\-10.03% QoQ**)

-   2024 Q4: 40,062 (**+8.04% QoQ**)

-   2025 Q1: 28,465.33 (**\-28.95% QoQ**)

-   2025 Q2: 21,496.33 (**\-24.48% QoQ**)

-   2025 Q3: 23,645.33 (**+10% QoQ**)

-   2025 Q4: 29,376.33 (**+24.24% QoQ**)

-   2026 Q1 (Jan): 17,009 (**\-42.1% QoQ**)

**Interpretation (evidence-based):**

-   There are short rebounds (late-2024, late-2025), but they fail to reset the baseline.

-   The baseline continues stepping down, culminating in **sub-25k MAW** becoming the dominant regime by 2025–2026.

![Quarterly summary table of average active wallets, quarter-over-quarter change, and best and worst months from 2022 Q2 to 2026 Q1.](/assets/report/images/6-3-3-4-1-ebeacdf0.png)

*Source: [https://truth.terra-classic.money/#/active-wallets](https://truth.terra-classic.money/#/active-wallets)*

* * *

### **6.3.3.5 Threshold behavior: “usage floor” keeps breaking downward**

The dashboard explicitly tracks **first month below thresholds** and how long the chain remains below them:

-   **First month below 50,000 MAW:** May 2023

    -   **Months below 50,000:** 26

    -   **Most recent below:** Jan 2026

-   **First month below 25,000 MAW:** Mar 2025

    -   **Months below 25,000:** 8

    -   **Most recent below:** Jan 2026

**Interpretation (evidence-based):** What used to be a “temporary drawdown” has turned into a prolonged, multi-year condition: **the chain has lived under 50k MAW for >2 years**, and has now spent most of 2025 and Jan 2026 under 25k MAW.

![Threshold and Milestone Tracker table showing when monthly active wallets fell below 50,000 and 25,000.](/assets/report/images/6-3-3-5-1-4488ef50.png)

*Source: [https://truth.terra-classic.money/#/active-wallets](https://truth.terra-classic.money/#/active-wallets)*

* * *

### **6.3.2.6 Extremes: peaks are historical; lows are current**

**Top months (MAW):**

-   Aug 2022: 498,729

-   Jul 2022: 406,085

-   Sep 2022: 348,416

-   Jun 2022: 212,151

-   Oct 2022: 150,304

**Bottom months (MAW):**

-   Jan 2026: 17,009

-   Nov 2025: 18,414

-   Jun 2025: 18,710

-   May 2025: 22,633

-   Aug 2025: 22,651

**Interpretation (evidence-based):** The network’s “bottom 5 months” are all in **2025–2026**, i.e., the weakest demand regime is not “right after the crash”—it is **now**.

* * *

### **6.3.3.7 Volatility compression: demand is not only lower, it is “stuck” low**

Volatility and stability stats suggest the ecosystem shifted from high-variance (2022) to lower variance at a depressed baseline (2024–2025):

-   **2022 coefficient of variation:** 54.36%

-   **2023 coefficient of variation:** 23.64%

-   **2024 coefficient of variation:** 25.65%

-   **2025 coefficient of variation:** 26.08%

And for the latest period:

-   **12M stability (stdev/mean): 27.9%**

**Interpretation (evidence-based):** Demand is not “wildly swinging,” it is oscillating within a constrained range around a much smaller base. That is consistent with an ecosystem that has **lost broad participation** and is now dominated by a narrower set of recurring actors.

* * *

### **6.3.3.8 Why this matters: MAW collapse constrains every downstream economic lever**

This section is intentionally “demand-first” because MAW is upstream of:

-   **Fee base** → validator rewards sustainability

-   **Tax base** (when burn tax exists) → maximum achievable burn throughput

-   **DEX depth + app traction** → developer incentives and retention

-   **Narrative credibility** → partners and exchanges look for organic usage, not only “supply reduction campaigns”

**Interpretation (inference, flagged):**

-   With MAW at ~17k and a 12M mean around ~24.5k, Terra Classic’s L1 appears to be operating in a **low-throughput demand environment**, which mechanically limits fee/tax revenue even if token price spikes occur temporarily. This is consistent with the threshold tracker showing extended time below 50k and now below 25k.

* * *

### **6.3.3.9 Key takeaways (for decision-makers)**

1.  **Demand is down ~97% from peak and still declining.** Jan 2026 MAW (17,009) is -96.59% below Aug 2022 peak (498,729), with a negative 12M slope.

2.  **The weakest demand regime is recent, not “right after the crash.”** The bottom 5 MAW months are all 2025–2026.

3.  **The chain is living below critical participation thresholds.** First below 50k in May 2023 (26 months below); first below 25k in Mar 2025 (8 months below).

4.  **Short rebounds do not reset the baseline.** Quarterly data shows intermittent upticks, followed by sharper step-downs (notably 2026 Q1).

5.  **Any “token mechanics” lever is capped by demand reality.** Regardless of supply-side narratives, the address-level participation base is currently too small to support meaningful L1-led growth without rebuilding real usage.

* * *

## **6.3.4 Current activity snapshot: transactions, active addresses, and IBC (30D window)**

A separate “current-state” snapshot is provided by Map of Zones for Terra Classic (Columbus-5).

**30D activity snapshot (Map of Zones):**

-   **Transactions (30D): 9,124,618**

-   **Active addresses (30D): 12,322**

-   **IBC transfers (30D): 6,593**

-   **IBC volume (30D): $482,994** (In: $154,053; Out: $328,941)

-   **Active IBC addresses (30D): 711**

**Interpretation:**

-   The ratio of **9.1M transactions / 12.3k active addresses** strongly suggests that “transaction count” is being driven by concentrated activity (automation, a small set of heavy users, or repetitive contract patterns), *not broad adoption*.

-   **IBC volume under $0.5M over 30 days** positions Terra Classic as a *low-weight interchain participant* in 2026 terms (even if some IBC routes still exist).

![Map of Zones Terra Classic dashboard with activity, token supply, staking, infrastructure, and IBC volume panels.](/assets/report/images/6-3-4-1-21e9672e.png)

*Source: [https://mapofzones.com/zones/columbus-5/overview](https://mapofzones.com/zones/columbus-5/overview)*

* * *

### **6.3.4.1 What counts as “L1 fee revenue” on Terra Classic (state framing, not definitions)**

Terra Classic’s **L1 economic throughput** is best treated as a *three-layer stack*:

1.  **Gas fees (base L1 fees)\
    **These are the fees paid to get transactions included. They are the closest analogue to “protocol revenue” on Terra Classic, because they accrue continuously with usage and are routed through core distribution mechanics. The Terra Classic docs confirm the routing at a high level: gas fees “flow into the distribution module… paid out to validators and delegators as staking rewards, and fill the Community Pool.”

2.  **Burn tax (a usage tax, not revenue)\
    **Burn tax is *not* revenue in the normal sense; it is a transfer that destroys supply (and/or routes part of tax flows to other buckets depending on the policy), funded by users’ activity. The docs explicitly separate **gas** vs **burn tax**and treat burn tax as a separate levy applied by the tax module; it also highlights that behavior can vary due to “Reverse-charge (Tax2Gas)” path rules and governance decisions.

3.  **Application-level protocol fees (DEX fees, etc.)\
    **These are *not* Terra Classic L1 revenue; they are app revenue and may not flow to validators/delegators/community pool at all. The docs explicitly note: “DApps such as DEXes can charge additional protocol fees on top of network fees.”

**Why this matters:** if we want to measure whether Terra Classic is economically “alive” at L1, we should **track (1) gas fees** as the primary signal, **treat (2) burn tax as a friction signal**, and **treat (3) dApp protocol fees as ecosystem-level value capture** (not protocol self-funding).

* * *

### **6.3.4.2 Current burn tax parameter and fee environment (hard state)**

**Burn tax parameter (current):** public LCD capture showing tax\_rate = 0.005 (0.5%) and burn\_tax\_rate = 0.005000000000000000 in params, which is consistent with the “0.5% era” described in evidence pack (and the earlier burn-tax history).

**Status:** *Observed current chain setting* (LCD snapshot; not a narrative claim).

**Fee applicability (state constraint):** the Terra Classic docs’ fee matrix confirms that today the fee surface area is basically:

-   **Gas applies** to all transactions.

-   **Burn tax applies** to wallet transfers and certain legacy swap types.

-   **Tobin / spread taxes are currently disabled** because Classic market swaps were disabled.

That means, structurally, **Terra Classic can’t “fee its way” back via legacy stable swap taxes**, because those mechanisms are not active.

* * *

### **6.3.4.3 What the fee data is really telling you (analysis)**

**A) Terra Classic is operating on a thin fee base**

Given 6.3.2’s observed collapse in **Monthly Active Wallets** (e.g., top months like **Aug ’22: 498,729** vs bottom months like **Jan ’26: 17,009**, a **\-96.59%** max drawdown across the window), the mechanical result is a **thin fee base**: fewer participants → fewer transactions → lower total fees.

Even if individual transactions are more expensive (burn tax), total fee production can still fall because **demand is the multiplicative driver** (users × transactions per user).

**B) Burn tax increases unit cost, but cannot compensate for collapsing volume**

A burn tax is a *per-transaction / per-transfer* cost. That design has two unavoidable consequences:

-   If demand is already fragile, burn tax **functions like a toll** that reduces the number of marginal transactions that would have happened.

-   If on-chain activity continues trending down, burn tax **cannot “scale” revenue** because its base (transactions) is shrinking.

This is why “higher burn tax %” is not a reliable lever for self-funding or for reversing declines in economic throughput: it taxes the thing you need more of (usage). (The deeper “Burn Tax Reality & Effectiveness Limits” logic belongs in 6.2 Appendix, but this is the economic-throughput implication.)

**C) Fee routing creates a governance dependency loop**

The docs state gas fees contribute to **staking rewards** and the **Community Pool**.

But the Truth Dashboard analysis of Community Pool behavior shows spending is **spiky, bursty, and often inactive**, not a steady programmatic funding engine (e.g., ~**89.2%** of weeks showing zero outflow in the analyzed window; high concentration across a small number of spend weeks; long inactivity streaks).

**Interpretation:** with a thin fee base, you get:

-   weak continuous funding,

-   more dependence on episodic governance spending,

-   higher political friction per unit of progress,

-   and weak “operating cadence” as a direct consequence.

* * *

### **6.3.4.5 Key takeaway**

**Key takeaway:** Terra Classic’s L1 fee economy is **not merely “down” — it is structurally constrained** by (a) collapsing on-chain participation, (b) a fee surface area that no longer includes the historical stable swap fee engines, and (c) an incentive/funding loop that routes scarce fee flows into a governance process whose spending cadence is demonstrably *bursty* rather than programmatic. ​​

* * *

## **6.3.5 Off-chain market demand is present but volatile and detached from on-chain recovery**

Truth Dashboard provides **LUNC 24h Trading Volume (USD)** from **CoinGecko market\_chart/range volume data**, over a visible range Feb 2025 → Feb 2026.

**Key observed facts (off-chain trading volume):**

-   **Latest 24h volume:** **$13.17M**

-   **Max volume in range:** **$570.78M**

-   **Average daily volume in range:** **$22.26M**

-   Latest period: **\-16.19% vs previous period**

**Interpretation:**

-   Terra Classic still exhibits tradable “market demand” (speculative participation), but **the on-chain MAW trend does not confirm that trading interest converts into L1 utilization**.

-   This gap typically indicates: the asset trades as an *idea / lottery ticket / community trade*, while *economic activity on the chain remains weak*.

![IBC volume time-series chart with one pronounced spike and smaller later peaks.](/assets/report/images/6-3-5-1-e620fb40.png)

*Source: [https://truth.terra-classic.money/#/volume](https://truth.terra-classic.money/#/volume)*

* * *

## **6.3.6 DEX demand and liquidity: evidence of micro-scale volume in 2026**

**User-provided DEX snapshot (Vyntrex “DEX Volume Chart”, monthly):**

-   **Feb 2026 Total DEX volume:** **$98,761**

-   Venue breakdown shown: Garuda DeFi ($32,957), Terraport ($32,465), Terraswap ($20,865), Astroport ($11,244), others near-zero.\
    *(Source: user screenshot “Vyntrex DEX Volume Chart”, Feb ’26.)*

**Interpretation:**

-   Sub-$100k monthly DEX volume is *economically negligible* for an L1 ecosystem and implies:

    -   Thin liquidity, wide spreads, weak routing depth.

    -   Poor product-market fit for DeFi primitives on-chain (at least in that snapshot).

    -   Any “burn via DEX activity” narratives are mechanically constrained by low base volume (ties directly into 6.2 burn effectiveness limits).

![Vyntrex DEX volume chart comparing Terra Classic decentralized exchanges over time.](/assets/report/images/6-3-6-1-bf1512fa.png)

*Source: [https://vyntrex.io/dexes/chart](https://vyntrex.io/dexes/chart)*

* * *

## **6.3.7 Attention proxies (search interest): inconsistent and not a substitute for usage**

**Why include this at all?**

Attention metrics (search + social + page views) are *demand proxies*, but they measure **interest**, not **economic usage**. For Terra Classic they are especially important because the chain’s post-2022 narrative is heavily retail-driven (burn discourse, “$1 LUNC” memes, exchange-led flows), so the *top-of-funnel* can look alive even while *on-chain utility* is structurally down.

### **6.3.7.1 What we treat as “attention proxies” in this report**

-   **Search intent:** Google Trends (indexed 0–100), comparing queries like “Terra Classic”, “Terra Luna”, “LUNC”, “USTC”.

-   **Discovery demand:** CoinMarketCap “Most Visited” list placement (visibility / curiosity / speculative interest).

-   **Social attention:** LunarCrush-style social engagement metrics (mentions, interactions, sentiment)—useful but noisy and easy to game.

**Discipline note:** none of these metrics, by themselves, prove product-market fit, sustainable user growth, or fee sustainability. They can *lead* usage, but can also remain fully decoupled from it.

* * *

### **6.3.7.2 Evidence: search interest shows spikes, not a stable growth curve**

Google Trends comparisons (global, 2022–2026) show:

-   **Large event-driven spikes** (notably around the 2022 collapse period and subsequent bursts).

-   **A low baseline thereafter**, with occasional short-lived jumps—more consistent with **reactive curiosity** than with steady adoption.

![Google Trends interest-over-time chart comparing Terra Classic, LUNC, and USTC over a five-year range.](/assets/report/images/6-3-7-2-1-6a92144e.png)

*Source: [https://trends.google.com](https://trends.google.com)*

**Interpretation:** the query mix itself matters. When “rising” terms skew toward *price, burns, news,* or *token tickers*, that is usually **speculative discovery**, not “I’m about to use a Terra Classic app.”

**Key takeaway:** search interest is **episodic**, not compounding. It behaves like a narrative asset, not like a usage curve.

![Google Trends interest-over-time chart comparing Terra Classic, LUNC, and USTC over a shorter recent period.](/assets/report/images/6-3-7-2-2-e8676bea.png)

*Source: [https://trends.google.com](https://trends.google.com)*

* * *

### **6.3.7.3 Positive signal: Terra Classic repeatedly appears among CoinMarketCap “Most Visited”**

CoinMarketCap screenshots show Terra Classic listed within the “Most Visited” leaderboard.

![CoinMarketCap table of the most viewed cryptocurrencies, including Terra Classic, with prices and performance changes.](/assets/report/images/6-3-7-3-1-455f1d45.png)

*Source: [https://coinmarketcap.com/most-viewed-pages/](https://coinmarketcap.com/most-viewed-pages/)*

This is not trivial:

-   Being “Most Visited” implies **ongoing awareness and curiosity** that many similarly-sized assets do not sustain.

-   It suggests Terra Classic still has **mindshare** and a **large retail attention pool**—a real strategic asset if conversion is possible.

However, we **do not have hard evidence** (in this report corpus) for *why* Terra Classic is consistently visited. Plausible drivers include:

-   **Speculative monitoring** (price watchers / volatility)

-   **Narrative hooks** (burn tax discourse; “supply reduction” story)

-   **Legacy notoriety** (the historical crash remains a magnet)

-   **Exchange-driven visibility** (trending lists, hot markets)

**We should not claim causality** here: the drivers above are hypotheses unless we add a source (e.g., referral breakdown, survey, CMC traffic source analytics, or campaign tracking).

**Key takeaway:** Terra Classic still wins **top-of-funnel attention**—but it’s an *unmonetized asset* unless it translates into usage.

* * *

### **6.3.7.4 The core warning: attention ≠ demand (and it’s currently not converting)**

The strongest cross-signal in dataset is the **disconnect**:

-   **Attention remains visible** (search spikes; CMC visits; social chatter)

-   While **L1 usage indicators** trend down (monthly active wallets / on-chain activity declining, per charts and dashboards elsewhere in 6.3)

This pattern is typical of ecosystems where:

1.  The “story” is easier to sell than the product, and

2.  Participation is dominated by **trading**, not **using**.

**Investor-grade conclusion:** attention metrics do not contradict the thesis that on-chain demand is structurally weak; they mainly show Terra Classic still has a **reachable audience**.

* * *

### **6.3.7.5 What would “conversion” look like (measurable)**

If attention is to matter, it must convert into **repeatable economic activity**. The conversion targets are measurable and should be tracked as a funnel:

**Attention → On-chain:**

-   Search/social spikes → **new wallets / reactivated wallets**

-   CMC visits → **bridge inflows / IBC transfers / CEX-to-chain flows**

-   Narrative bursts → **DEX volume, swap count, fee revenue**

-   Community campaigns → **dApp MAU**, not just impressions

**Key takeaway:** Terra Classic’s current attention is a **marketing asset**, not an adoption proof. The report should treat it as *potential energy* that the ecosystem has repeatedly failed to convert into sustainable on-chain demand.

* * *

## **6.3.8 DEX volume external triangulation: DeFiLlama 24h DEX volume and protocol rankings**

**What this subchapter covers:** Whether Terra Classic has any credible *exchange utility* (even if broader DeFi is dead), and what the “top protocols” look like under an external ranking lens.

#### **Evidence (verifiable)**

DeFiLlama snapshot:

-   **DEXs Volume (24h): $7,336**

-   Protocol rankings show the top TVL protocols on Terra Classic are primarily DEXs, with:

    -   **Terraswap (DEXs): $259,509 TVL**

    -   **GarudaDeFi (DEXs): $238,653 TVL**

![DeFiLlama protocol rankings table with TerraSwap, GarudaSwap, Loop Finance, Eris Protocol, and other Terra Classic protocols.](/assets/report/images/6-3-8-1-2012a9c6.png)

*Source: [https://defillama.com/chain/terra-classic](https://defillama.com/chain/terra-classic)*

#### **Analysis (what it implies)**

1.  **$7,336 daily DEX volume is not “low”; it’s “economically irrelevant.”\
    **At ~$7k/day, the chain cannot support:

    -   meaningful LP returns without heavy subsidies,

    -   competitive price execution,

    -   sustainable protocol revenue,

    -   significant arbitrage participation.

2.  **Top “protocols” are tiny and concentrated.\
    **When the #1 and #2 DEXs have TVL of roughly **$260k** and **$239k**, the entire DEX layer becomes fragile:

    -   single-wallet flows can move prices,

    -   liquidity is shallow,

    -   slippage dominates,

    -   volumes become noise-level and easy to manipulate.

3.  **Ranking composition matters: it’s mostly legacy names and “residual shells.”\
    **The long tail includes protocols with **$0** TVL, which indicates either discontinued usage, unsupported deployments, or residual tracking entries.**Interpretation discipline:** This does not claim “protocols are dead” individually; it shows that under an external accounting lens, most of the ecosystem does not register as holding user capital.

#### **Key takeaway**

**DEX utility is present only as a residual micro-market.** DeFiLlama shows Terra Classic DEX volume and DEX TVL at levels consistent with a chain that no longer functions as a meaningful venue for on-chain exchange.

* * *

## **6.3.9 Market demand exists, but it is mostly off-chain and concentrated**

**What this subchapter covers:** Terra Classic still attracts *trading demand*, but the center of gravity is off-chain (CEX spot + perps), which does not translate into L1 utility.

#### **Evidence (verifiable)**

CoinMarketCap “Terra Classic Markets” export (spot pairs and venue concentration) shows, among others:

-   **LUNC/USDT (Binance): $3,156,790 (24h)** — listed as **16.67%** of reported market volume in the table view

-   **LUNC/TRY (Binance): $1,408,514 (24h)** — **7.44%**

-   **LUNC/USDT (Bybit): $2,192,276 (24h)** — **11.57%**

![CoinMarketCap Terra Classic markets table with exchange pairs, spot prices, volumes, and liquidity.](/assets/report/images/6-3-9-1-e5e0b971.png)

*Source: [https://coinmarketcap.com/currencies/terra-luna/](https://coinmarketcap.com/currencies/terra-luna/)*

#### **Analysis (what it implies)**

1.  **Speculative demand ≠ network demand.\
    **Spot trading volume can be large while the L1 remains economically inactive. CEX trading is an off-chain order book activity; it does not require:

    -   Terra Classic dApps,

    -   Terra Classic stablecoin usage,

    -   Terra Classic on-chain liquidity.

2.  **Venue concentration increases fragility and narrative risk.\
    **The table shows large contributions from a handful of venues/pairs. That creates dependency risk: a delisting, fee change, or policy change can materially impact perceived demand.

3.  **This explains the “attention paradox.”\
    **Terra Classic can be watched, traded, and discussed while still lacking:

    -   meaningful DeFi TVL,

    -   meaningful DEX volume,

    -   meaningful IBC throughput (as shown elsewhere).

#### **Key takeaway**

**There is market demand for the ticker, not for the chain.** Terra Classic’s demand signal is dominated by off-chain trading activity that does not automatically create fees, TVL, or usage on Terra Classic L1.

* * *

## **6.3.10 Leverage is a separate demand regime (and can mask utility collapse)**

**What this subchapter covers:** Perpetuals / leverage can generate large volumes and attention even when underlying on-chain utility is collapsing—creating a misleading “revival” signal.

#### **Evidence (bounded)**

-   CoinMarketCap “Perpetual” markets screenshots including **Open Interest** and **Funding Rate** columns across multiple venues (Binance, KuCoin, Bybit, etc.).

![CoinMarketCap Terra Classic markets table listing exchanges, LUNC pairs, prices, volumes, and liquidity.](/assets/report/images/6-3-10-1-16e4e8da.png)

*Source: [https://coinmarketcap.com/currencies/terra-luna/](https://coinmarketcap.com/currencies/terra-luna/)*

#### **Analysis (what it implies)**

1.  **Leverage demand is reflexive and mostly narrative-driven.\
    **Perps demand often comes from:

    -   volatility,

    -   “lottery ticket” price narratives (especially low unit price assets),

    -   mean-reversion trading,

    -   funding-rate harvesting,

    -   market maker inventory games.\
        None of those require on-chain usage to grow.

2.  **Leverage can inflate “activity” proxies.\
    **A chain can show:

    -   significant trading volume,

    -   strong social chatter,

    -   repeated “price pumps”\
        while simultaneously showing:

    -   tiny IBC volume,

    -   tiny DeFi TVL,

    -   tiny DEX volume.\
        This divergence is exactly why we separate **market regime demand** from **economic utility demand** in this chapter.

3.  **Open interest is not adoption.\
    **Open interest measures outstanding leveraged positioning, not users paying fees on Terra Classic, not developers shipping, not apps generating revenues.

4.  **Strategic implication:** leverage without utility increases reputational volatility.\
    The ecosystem becomes vulnerable to “pump → dump → despair” cycles because the underlying economic base is too thin to stabilize price discovery through real usage.

#### **Key takeaway**

**Perps can keep Terra Classic “alive” as a trading object even if the chain is economically hollow.** Leverage is its own demand regime and must not be confused with adoption, throughput, or utility.

* * *

## **6.3.11 Consolidated KPI table (state-of-demand snapshot)**

| **Dimension** | **Metric** | **Value** | **Window / Note** | **Evidence** |
| --- | --- | --- | --- | --- |
| On-chain usage | Monthly Active Wallets | 17,009 | Jan 2026 |  |
| On-chain usage | Peak MAW | 498,729 | Aug 2022 |  |
| On-chain usage | Drawdown | \-96.59% | Aug 2022 → Jan 2026 |  |
| Current activity | Transactions | 9,124,618 | 30D |  |
| Current activity | Active addresses | 12,322 | 30D |  |
| IBC demand | IBC volume | $482,994 | 30D (In $154,053 / Out $328,941) |  |
| IBC demand | IBC transfers | 6,593 | 30D |  |
| Off-chain demand | LUNC 24h volume | $13.17M | latest day in range |  |
| Off-chain demand | Max 24h volume | $570.78M | peak day in range |  |
| DeFi demand | DEX volume | $98,761 | Feb 2026 monthly (Vyntrex) | user screenshot |

* * *

## **6.3.12. Conclusion: demand exists mostly off-chain; L1 usage is thin and trending down**

**Evidence-supported conclusion:**

-   On-chain participation (MAW) is down **~97% from peak** and continues to weaken into 2026.

-   IBC volume and transfers are low on a 30D basis in the provided snapshot.

-   Off-chain trading remains meaningful but volatile and does not imply L1 recovery.

-   DEX volume in Feb 2026 is micro-scale in the provided venue snapshot, limiting any DeFi-driven economic flywheel. (user screenshot)
