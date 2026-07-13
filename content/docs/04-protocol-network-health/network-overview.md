---
title: "4.1. Network Overview"
description: "Terra Classic is a live Proof of Stake Layer 1 blockchain operating as a Cosmos SDK family chain with a standard validator set, on chain governance, and a production public endpoint surface area (RPC/LCD/gRPC) used..."
status: reviewed
reviewed: true
section: "4. Protocol & Network Health (L1 Reality)"
sectionOrder: 4
articleOrder: 1
sourceUrl: "https://terraclassic.featurebase.app/en/help/articles/4826210-41-network-overview"
featurebaseArticleId: "4826210"
sourceCreatedAt: "2026-01-26T19:11:26.470Z"
sourceUpdatedAt: "2026-02-27T18:04:49.350Z"
importedAt: "2026-07-13T14:07:31.207Z"
sourceBodySha256: "a5002c244108afd0218d2dd75aa5bab43935de0e3b451acc8ffb64d6696e8fdf"
contentSha256: "4baf56fa700c6c2f9165962f207d807e014fe0610fef59fb0f34a8ef969ed4eb"
tocDepth: 2
---

:::video src="/assets/report/videos/chapter-04.mp4" poster="/assets/report/video-posters/chapter-04.jpg" title="4.1. Network Overview" :::

Terra Classic is a live Proof-of-Stake Layer-1 blockchain operating as a Cosmos-SDK family chain with a standard validator set, on-chain governance, and a production public endpoint surface area (RPC/LCD/gRPC) used by wallets, explorers, dashboards, and application backends. From a “state of the chain” perspective, the primary question is not “does it run?”—it does—but **how robust and professionally operable the network is today**, and how that operational reality impacts builders and investors.

* * *

## **4.1.1 What “the network” means in practice**

For an L1 chain, “the network” is not only validators producing blocks. It is a stack of interdependent components that must work reliably for users and apps:

1.  **Consensus & block production** (validators, CometBFT, P2P networking)

2.  **State machine & modules** (Cosmos SDK-based application logic, including governance, staking, treasury/community pool, oracle, and CosmWasm smart contracts)

3.  **Public access layer** (RPC/LCD/gRPC endpoints used by wallets/dApps)

4.  **Indexing & analytics** (explorers, indexers like FCD-style APIs)

5.  **Operational tooling** (monitoring, incident response, upgrade coordination, postmortems)

The chain can be “up” while user experience is effectively “down” if public endpoints degrade, indexers lag, or tooling becomes fragmented. This distinction becomes essential later in this chapter (4.2 reliability, 4.4 operational maturity).

* * *

## **4.1.2 Network environments and identifiers**

Terra Classic maintains at least:

-   **Mainnet:** columbus-5

-   **Testnet:** rebel-2

These identifiers show up consistently in the endpoint documentation and endpoint operator maps.

**Why it matters:**

-   Many ecosystem failures are not “chain failures” but **wrong network wiring** (apps using stale endpoints, wrong chain ID, or mismatched client configs).

-   A credible ecosystem report must treat network identifiers as part of the operational contract with builders.

* * *

## **4.1.3 Public network access surface (what builders actually depend on)**

Terra Classic is accessible through multiple third-party public endpoint operators. The evidence corpus lists the key service types:

-   **LCD (REST)** – commonly used for transactions and light queries

-   **RPC** – Tendermint/CometBFT RPC for consensus-level queries and tx broadcast

-   **gRPC** – structured queries for apps and indexers

-   **FCD-style APIs** – “richer” endpoints used for gas prices, supply queries, etc.

A consolidated operator map appears in the evidence pack, including endpoints from PublicNode, BiNodes, Hexxagon, and LuncBlaze, and explicitly notes the **“development and light workloads / no SLA”** nature of these public services.

**Current operational reality (state):**

-   The ecosystem relies heavily on **a small set of public operators** for critical access paths.

-   Public endpoints typically have **no formal SLA**, may be rate-limited, and can become implicit central points of failure for user experience.

![Terra Classic public network endpoints page listing LCD and FCD service URLs and its no-SLA warning.](/assets/report/images/4-1-3-1-439ef0ed.png)

*Source: [https://terra-classic.io/docs/full-node/network-endpoints](https://terra-classic.io/docs/full-node/network-endpoints)*

* * *

## **4.1.4 Explorers and indexing layer: “visibility is part of uptime”**

In practice, Terra Classic users infer “chain health” through explorers and dashboards. The evidence corpus lists a set of commonly used explorers/indexers and notes uneven reliability and lack of formal uptime guarantees.

**State risk to highlight (without dramatizing):**

-   When indexing services or explorers lag, users experience “phantom outages” (balances appear wrong, txs appear stuck, staking UI breaks), even if block production is normal.

-   This is not a purely technical problem; it is an operational maturity and ecosystem coordination problem (covered later in 4.4).

* * *

## **4.1.5 Block production characteristics (high-level, state view)**

A practical chain-health anchor is **block time**. The evidence pack cites an observed average block time near ~6 seconds (e.g., ~5.97s reported via StakeBin stats snapshot and FCD block timestamp deltas).

**Important limitation (state-first, evidence honest):**

-   The provided evidence supports a *current/near-term* view of block time stability, but it is not yet a rigorous monthly time series across 2022–2026 due to pruning and lack of exported datasets.

**What we can responsibly say now:**

Terra Classic’s **recent block production appears stable** and roughly aligned with the expected Cosmos-chain cadence (~6s), which supports the claim that the chain is operationally healthy at the consensus layer *today*.

![Validator.info Terra Classic Blocks dashboard showing total blocks, average block interval, TPS, and recent blocks.](/assets/report/images/4-1-5-1-e1ea568b.png)

*Source: [https://validator.info/terra-classic/blocks](https://validator.info/terra-classic/blocks)*

* * *

## **4.1.6 Upgrade governance exists; the network is upgradeable (but don’t confuse “upgradeable” with “modern”)**

Terra Classic clearly has an upgrade mechanism that is used in production; governance records show repeated upgrade proposals and successful executions (e.g., early examples like **11310 Upgrade to v1.0.5** are present in the governance dashboard).

However, for this report’s purpose, the key state point is:

-   **Upgradeability** (the chain can ship changes) is not the same as **stack competitiveness** (the chain keeps pace with Cosmos leaders).

-   The “behind peers” issue is real, but the **causal analysis** belongs later (Ch. 5/7/10/11), not in a network overview. (We will keep Chapter 4 factual and state-based, then analyze drivers elsewhere, as agreed.)

![Validator.info governance table filtered to Terra Classic software upgrade proposals and their outcomes.](/assets/report/images/4-1-6-1-4ab30b8f.png)

*Source: [https://validator.info/terra-classic/governance?searchString=upgrade](https://validator.info/terra-classic/governance?searchString=upgrade)*

* * *

## **4.1.7 Key operational risks visible already (network overview level)**

This section is intentionally short—deep dives happen in 4.2–4.5.

1.  **Endpoint concentration risk:** heavy reliance on a small group of public operators; no SLA; rate-limit risk.

2.  **Visibility risk:** explorer/indexer reliability becomes user-perceived reliability.

3.  **Security posture “surface”:** chain security includes upstream dependency advisories and operational response (expanded in 4.3). Evidence pack documents dependency advisories and patches as part of upgrade work.

4.  **Data retention/pruning constraint:** historical measurement via public endpoints can be limited (pruned heights), affecting transparent long-range analytics without dedicated archival infrastructure.
