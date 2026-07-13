---
title: "12.4. Investor Measurement System: KPI Stack + Leading Indicators"
description: "This section converts the diagnosis into an investor grade measurement system : a minimal, repeatable set of KPIs that (a) cannot be hand waved, (b) can be refreshed on a schedule, and (c) makes it obvious whether..."
status: reviewed
reviewed: true
section: "12. What Must Happen Next: Accountability, Proof, and Investor Measurement"
sectionOrder: 12
articleOrder: 4
sourceUrl: "https://terraclassic.featurebase.app/en/help/articles/7681329-124-investor-measurement-system-kpi-stack-leading-indicators"
featurebaseArticleId: "7681329"
sourceCreatedAt: "2026-01-27T07:29:32.207Z"
sourceUpdatedAt: "2026-02-15T19:27:56.705Z"
importedAt: "2026-07-13T14:07:31.207Z"
sourceBodySha256: "5ba41b0eec8d89b925cb6d7f640b6127137e0e32620099fbb99738cc34bb368b"
contentSha256: "88037a4e3119c0abef4b08d706871c9c34519328e08b0d2cdd56f21b367de91a"
tocDepth: 3
---

This section converts the diagnosis into an **investor-grade measurement system**: a minimal, repeatable set of KPIs that (a) cannot be hand-waved, (b) can be refreshed on a schedule, and (c) makes it obvious whether Terra Classic is **improving**, **stagnating**, or **slipping**.

The goal is not to predict price. The goal is to measure whether Terra Classic is becoming a chain that a rational counterparty (investor, exchange, builder, liquidity provider) would underwrite.

* * *

## **12.4.1 How to read this system**

### **12.4.1.1 The investor problem**

In distressed ecosystems, narratives recycle faster than reality changes. So the measurement system must:

1.  **Separate “procedural activity” from “economic throughput.”\
    **Transaction counts can be “non-zero” while demand and capital movement remain tiny. Your system must privilege demand and throughput measures.

2.  **Detect governance/delivery failure early.\
    **Most collapses don’t start with a hack; they start with drift: missed votes, missed releases, unclear ownership, broken endpoints, slow incident response.

3.  **Treat “proof” as a deliverable.\
    **If control-plane, mandates, and assurance aren’t published, the correct investor interpretation is: “risk exists and is being externalized.”

### **12.4.1.2 A simple rule**

You should only upgrade your “confidence tier” if **at least two adjacent layers** improve together:

-   If *governance metrics* improve but *demand* doesn’t, you have procedural reform without adoption.

-   If *demand spikes* but *governance + assurance* don’t improve, you have an attention cycle, not recovery.

* * *

## **12.4.2 The KPI Stack (5 layers)**

Think of Terra Classic as five stacked layers. Each layer has:

-   **Core KPIs** (lagging but definitive)

-   **Leading indicators** (early warnings)

-   **Minimum proof** (what has to be publicly measurable)

* * *

##### **Layer 0 — Integrity & Assurance (Binary Gate)**

This is the “do we even underwrite this?” layer. If Layer 0 fails, investors should treat all other improvements as fragile.

**L0-A. Security assurance (binary)**

-   **KPI:** Post-2022 audit / bounty program present? (Yes/No)

-   **Current (confirmed):** No post-2022 audit or bounty proof (binary gap).

**Leading indicators**

-   Public launch of a scoped assurance program (with timeline + scope boundaries).

-   Any reproducible security posture evidence (audit IDs, repo tags, reports).

**Investor interpretation**

-   Without it, Terra Classic carries **structural assurance discounting**: you’re not pricing “risk,” you’re pricing “unknown risk.”

**L0-B. Control-plane clarity (binary + drift)**

-   **KPI:** Dated, public “Control-Plane Registry” exists and is maintained? (Yes/No + last updated date)

-   Why it matters: when domains, endpoints, docs, and key UIs are operator-held, the chain inherits **key-person risk** and **routing integrity risk** (this was already captured in Chapter 11’s “control-plane as a take” concept).

**Leading indicators**

-   Changelog frequency (monthly is reasonable).

-   Endpoint redundancy growth (more independent operators, fewer single points).

**Investor interpretation**

-   If control-plane is opaque, every incident becomes a reputational multiplier: counterparties can’t verify what is “official.”

* * *

##### **Layer 1 — Governance Execution & Decision Quality (Operational Reality)**

This layer measures whether the chain is being stewarded like infrastructure or like a chatroom.

**L1-A. Participation health (validator discipline proxy)**

Use “participation” as a reliability signal, not a virtue signal.

**Core KPIs (already quantified)**

-   In a 50-proposal window:

    -   **% of all votes not voted:** **39.99%**

    -   **Validators with 100% non-participation (“never voters”): 19**

    -   **Voting power controlled by never voters:** **13.38%**

-   In a 116-proposal window:

    -   **% votes not voted:** **30.39%**

    -   **Never voters:** **3**

    -   **Never voters’ voting power:** **3.08%**

**Leading indicators**

-   Rolling 90D reduction in:

    -   % votes not voted

    -   “never voter” voting power

-   Shrinking “high non-participation cohorts” (e.g., >80%, >90%).

**Investor interpretation**

-   A chain cannot credibly claim execution readiness when a material share of voting power behaves like an absentee board.

**L1-B. Delegator participation (legitimacy proxy)**

The report already frames delegator turnout as structurally tiny (validators decide in practice).

**KPI (recommended)**

-   Delegator turnout as % of active wallets (monthly).

**Leading indicators**

-   Delegator turnout rising alongside clearer mandates/proof publication (Layer 0 + 2).

**Investor interpretation**

-   If turnout remains negligible, the “governance brand” is effectively **validator governance**, which concentrates accountability.

* * *

##### **Layer 2 — Delivery & Reliability (Can the chain ship?)**

This is where “recovery plan” claims either become operational—or get exposed.

**L2-A. Release cadence & execution**

**KPIs (recommended)**

-   Number of production upgrades shipped per 12 months.

-   % shipped on published timeline.

-   Mean time from proposal pass → implementation → verification.

**Leading indicators**

-   Public delivery board (issue tracker) with milestones, owners, and dates.

-   Clear “definition of done” for funded work (not forum replies).

**Investor interpretation**

-   Mature chains ship like engineering organizations: predictable cadence, stable interfaces, test discipline, postmortems.

**L2-B. Incident responsiveness (time-to-truth)**

Measure how quickly the ecosystem produces a reliable “what happened / what to do” message.

**KPIs (recommended)**

-   Time to first public incident notice (minutes/hours).

-   Time to status normalization (hours/days).

-   Number of independent confirmations (more = better).

**Leading indicators**

-   Centralized status page + mirrored validator communications.

* * *

##### **Layer 3 — Demand & Throughput (The “Reality Layer”)**

This is the layer investors should overweight. If Layer 3 doesn’t recover, everything else is governance theater.

**L3-A. Monthly Active Wallets (MAW) — primary demand proxy**

The Truth Dashboard makes the demand collapse explicit:

-   **Jan 2026 MAW:** **17,009**

-   **All-time peak (Aug 2022):** **498,729**

-   **Drawdown:** **\-96.59%**

-   **12M rolling average:** **24,502**

-   **12M trend slope:** **\-138.85 wallets/month**

-   **YoY (Jan 26 vs Jan 25): -46.7%**

This is not “post-crash volatility.” This is **persistent low participation** (and the bottom months are recent).

**Leading indicators**

-   3-month MAW trend reversal (slope turns positive).

-   Threshold reclaims:

    -   sustain >25k, then >50k for multiple months (not a single spike).

**Investor interpretation**

-   With MAW ~17k and declining, supply-side narratives face a hard cap: the address-level participation base is too small to support durable ecosystem economics.

**L3-B. IBC throughput — “utility filter”**

From the report’s Map of Zones cross-check (30D snapshot):

-   **IBC volume:** **$482,994** (In $154,053 / Out $328,941)

-   **IBC transfers:** **6,593**

-   **Transactions:** **9,124,618**

-   **Active addresses:** **12,322**

-   **Active IBC addresses:** **711**

**Why this matters**

-   IBC volume is difficult to “narrate around.” If Terra Classic were meaningfully used as an interchain zone, capital would show up here.

**Leading indicators**

-   Active IBC addresses rising (not just transfers).

-   IBC volume rising faster than tx counts (meaning value is moving, not just actions).

**Investor interpretation**

-   High tx count + tiny IBC volume = economically thin. It doesn’t prove spam; it proves **weak capital throughput**.

* * *

##### **Layer 4 — App-Layer Economics (Liquidity, Fees, Stable Settlement)**

If the ecosystem is “alive,” it should emit measurable economic exhaust: TVL, volume, fees, stable settlement.

**L4-A. TVL (liquidity depth)**

The report cites a DeFi footprint around **~$505k TVL** across top entries (micro-TVL).

**Leading indicators**

-   TVL growth that is not a single-protocol artifact (breadth matters).

-   Stablecoin market cap expansion (see L4-C).

**Investor interpretation**

-   Micro-TVL means user experience degrades (slippage, thin markets), and “partnership narratives” are not constrained by capital reality.

**L4-B. DEX volume (velocity + concentration)**

Vyntrex monthly snapshot (Feb ’26 in the report) shows:

-   **Total monthly DEX volume:** **$205,658**

-   Concentrated in Terraport, Garuda DeFi, Terraswap, Astroport, with the rest nearly de minimis.

**Leading indicators**

-   Rising monthly DEX volume sustained for 3+ months.

-   Concentration falling (share of top-1/top-2 venues declines).

**Investor interpretation**

-   A micro-volume DEX layer is not an “ecosystem,” it’s a fragile trading surface.

**L4-C. Stable settlement footprint (strategic viability)**

The report explicitly frames stablecoin footprint around **~$0.5M** as strategically fatal to payments/commerce narratives.

**Leading indicators**

-   Any credible expansion in stable settlement base (market cap + usage).

-   Clear product path: why users would hold/route stable value on Terra Classic.

* * *

## **12.4.3 The investor scorecard (practical implementation)**

Below is a report-ready scorecard that can be standing “Investor Measurement” module. It’s intentionally simple: **Green / Amber / Red** per layer.

##### **Layer 0 — Integrity & Assurance**

-   **Green:** post-2022 assurance program exists + dated control-plane registry maintained.

-   **Amber:** control-plane published, assurance pending with dated commitments.

-   **Red:** no assurance, no registry (or stale registry).

##### **Layer 1 — Governance Execution**

-   **Green:** % votes not voted <15% AND never-voter power <1%.

-   **Amber:** improving trend but still above thresholds.

-   **Red:** persistent non-participation and material “never voter” power (as currently observed).

##### **Layer 2 — Delivery & Reliability**

-   **Green:** roadmap milestones hit with proof; postmortems exist; incident response metrics published.

-   **Amber:** delivery improving but proof still inconsistent.

-   **Red:** “announcements” replace delivery telemetry.

##### **Layer 3 — Demand & Throughput**

-   **Green:** MAW up and stable (3–6 months) + IBC volume/active IBC addresses rising.

-   **Amber:** demand stabilizes but throughput remains thin.

-   **Red:** MAW continues declining; throughput remains economically tiny (current state).

##### **Layer 4 — App Economics**

-   **Green:** TVL + volume + stable settlement expand together.

-   **Amber:** one metric improves but others stagnate.

-   **Red:** micro-TVL + micro-volume persists (current state).

* * *

## **12.4.4 Leading indicator set (the “Early Warning System”)**

A good investor system detects failure sequences early. Here is the minimal set that tends to turn before major deterioration becomes obvious.

##### **A) Governance drift indicators (30–90 day lead)**

1.  **% votes not voted** starts rising again (or stops improving).

2.  “Never voter” cohort expands, or never-voter voting power rises.

3.  Proposal activity shifts to low-substance signaling (few measurable deliverables).

##### **B) Control-plane stress indicators (immediate)**

1.  Endpoint instability / routing confusion across “official” surfaces.

2.  Docs/domains change hands without changelog.

3.  No single canonical place for incident truth.

##### **C) Market microstructure stress indicators (0–30 day lead)**

1.  DEX volume collapses further or concentrates harder (top venue dominates more).

2.  IBC active addresses fall (fewer real interchain participants).

3.  Stable settlement footprint remains de minimis (no path to payments credibility).

##### **D) Demand failure indicators (30–180 day lead)**

1.  MAW slope stays negative (current: -138.85 wallets/month smoothed).

2.  MAW remains below key thresholds for extended periods (below 25k for 8 months; below 50k for 22 months).

3.  IBC volume stays sub-scale (current 30D IBC volume under $0.5M).

* * *

## **12.4.5 What this system forces (and why it matters)**

This KPI stack is designed to make three forms of “optimism without proof” impossible:

1.  **“Recovery is happening”\
    **→ Then MAW and throughput must show it. (They currently don’t.)

2.  **“Governance is fine”\
    **→ Then “never voters” should not control material voting power, and vote non-participation should not be structurally high. (It currently is, depending on window.)

3.  **“The ecosystem is big”\
    **→ Then TVL, DEX volume, fees, and stable settlement should be non-trivial. (The report quantifies micro-scale reality.)
