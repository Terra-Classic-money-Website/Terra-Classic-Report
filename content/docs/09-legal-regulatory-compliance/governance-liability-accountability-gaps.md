---
title: "9.2. Governance Liability and Accountability Gaps"
description: "Terra Classic governance is often described in “DAO like” terms: token holders and validators vote, proposals pass or fail, and the chain upgrades or funds work through on chain decisions. This structure is..."
status: reviewed
reviewed: true
section: "9. Legal, Regulatory, and Compliance Risk"
sectionOrder: 9
articleOrder: 2
sourceUrl: "https://terraclassic.featurebase.app/en/help/articles/3348393-92-governance-liability-and-accountability-gaps"
featurebaseArticleId: "3348393"
sourceCreatedAt: "2026-01-27T07:25:27.179Z"
sourceUpdatedAt: "2026-02-15T19:27:56.705Z"
importedAt: "2026-07-13T14:07:31.207Z"
sourceBodySha256: "e81889ff6e222c22961d8a48d206646e754e8ce587d86aa95863dbcb47f968eb"
contentSha256: "4daf274da67b8844dda78f90e13e930255cf287f86406c47956f4c3a785c484f"
tocDepth: 3
---

## **9.2.1. What this article covers (and why it matters)**

Terra Classic governance is often described in “DAO-like” terms: token holders and validators vote, proposals pass or fail, and the chain upgrades or funds work through on-chain decisions. This structure is frequently assumed to reduce individual liability because “there is no company.”

This article tests that assumption.

It focuses on three practical questions:

1.  **If something goes wrong, who is legally accountable?** (liability surface)

2.  **Who can credibly represent Terra Classic to third parties?** (authority graph / agency risk)

3.  **Where does governance create “action without ownership”?** (accountability gap)

This is not legal advice. It is a risk mapping exercise designed to help readers understand how “decentralized” governance can still create real-world liability and partner friction.

* * *

## **9.2.2. Baseline reality: a protocol can have governance without a legal “principal”**

**Claim label: Evidence (report corpus).**

Across the report’s earlier “control-plane” and partner-readiness sections, Terra Classic is described as having **no official marketing org / foundation / legal entity running communications** and **no authoritative social accounts that can issue binding statements**.

**Interpretation (bounded).**

In traditional corporate governance, a legal entity (company/foundation) is the principal: it can sign contracts, appoint spokespersons, accept liability, and be sued. In Terra Classic, the governance layer can make decisions, but there is no comparable, explicit “principal” with recognized authority. The result is a system that can produce binding *on-chain outcomes* (upgrades, parameter changes, community pool spends) while producing ambiguous *off-chain accountability*(who answers to exchanges, users, regulators, or courts).

* * *

## **9.2.3. The legal trend: “DAO-like” structure does not reliably shield participants from liability**

This section matters because Terra Classic governance resembles the structures at issue in recent DAO litigation theory: decentralized decision-making, token-based participation, and treasury-like assets.

### **9.2.3.1 Courts have allowed DAOs to be treated as suable entities (unincorporated association / partnership theories)**

**Claim label: Evidence (public legal sources).**

-   In Commodity Futures Trading Commission v. Ooki DAO, a U.S. federal court entered a default judgment against Ooki DAO after the DAO failed to appear, following earlier procedural rulings that allowed the DAO to be sued and served (including via online forum posting).

-   In Lido DAO litigation, the court held that plaintiffs plausibly alleged the DAO qualifies as a **general partnership** under California law (at the pleadings stage), which is important because partnership status can expand who may be targeted for liability theories.

-   In bZx DAO litigation (Sarcuni v. bZx DAO), the court found plaintiffs sufficiently alleged a **general partnership** theory to proceed (at least in part).

**Interpretation (bounded).**

These cases do *not* say “all token holders are always liable.” They show something narrower but still material:

-   Courts are increasingly willing to treat decentralized collectives as **legally addressable** (they can be sued).

-   Plaintiffs and regulators have viable procedural pathways to pursue claims using **old legal categories**(unincorporated association / partnership) rather than waiting for a bespoke “DAO law” to exist everywhere.

### **9.2.3.2 Why this matters for Terra Classic (without over-claiming)**

**Claim label: Interpretation (bounded).**

Terra Classic differs from many DeFi DAOs (it is a full L1 chain), but the governance **risk logic** is comparable:

-   **Collective decision-making** exists (validators + delegators vote; proposals allocate resources and direct execution).

-   **Control points exist beyond voting** (code merge/release, canonical comms routing, exchange liaison, infrastructure control).

-   **Treasury-like assets exist** (community pool) and are used ons.

This combination is precisely what creates “theories of acco ial contexts: if harm occurs (user losses, misleading statements, sanctions breach, market manipulation allegations, etc.), counterparties may seek a legally reachable target among visible operators.

* * *

## **9.2.4. Control-plane mapping: where governance decisions become real-world power**

This is the operational core of the accountability problem: Terra Classic can be “decentralized by stake” yet still concentrate effective power in thin control planes.

### **9.2.4.1 Repository control and release authority (code is a liability surface)**

**Claim label: Evidence (report corpus).**

The report documents that at least **nine individuals** appear to have maintainer/merge capabilities across the classic-terra GitHub organization, with two maintainers appearing most active in recent periods.

**Interpretation (bounded).**

This is not primarily a “malici is a governance-liability claim:

-   In adversarial settings, **the people who can change the protocol** (or approve changes) are the most legible “operators.”

-   Thin maintainer surfaces increase the probability that outsiders treat governance outcomes as being effectively controlled by a small, identifiable group—regardless of whether that’s *fair*.

-   This widens the gap between “the chain voted” and “who the world blames.”

*Reuse: “Maintainers with merge/approval rights” table from 5.2.7.1, highlighting bus-factor implications.*

### **9.2.4.2 Treasury execution control: “decision passes → ownership remains off-chain**

**Claim label: Evidence (protocol documentation + Cosmos SDK behavior).**

-   Terra Classic documentation describes governance as part of chain lifecycle operations that **execute passed proposals**.

-   Cosmos SDK governance explicitly supports proposals that co e **executed automatically if the proposal passes**.

-   In the Cosmos SDK distribution module, MsgCommunityPoolSpend is described as typically executed via a governance proposal, with governance as the authority.

**Interpretation (bounded).**

This matters because it creates a split:

-   **On-chain:** execution is mechanical and “ownerless” once governance threshold is met.

-   **Off-chain:** the real accountability work (scoping, contracting, milestone verification, proof of delivery, impact measurement) has no enforced, standardized owner unless the community creates one.

The report already flags this as a structural maturity issue: governance data can show proposals passing, but **delivery verification** generally requires off-chain artifacts (milestones, receipts, acceptance criteria, postmortems).

*Proposal submitted → deposit → vote → pass → message execution (automatic) → off-chain delivery (unstandardized).*

### **9.2.4.3 Exchange liaison authority: representation exists, but mandate is informal (public posts + validator profile surfaces).**

-   VegasMorph publicly stated they compiled a report and **sent it to Binance**, which investigated and confirmed scam-related loss (and described coordination with multiple centralized exchanges).

-   Validator directory surfaces for “Vegas Node” list public contact points and position the operator as a community-facing actor, reinforcing real-world discoverability.

**Interpretation (bounded).**

Even when done responsibly, exchange liaison via informal actors creates governance liability/accountability ambiguity:

-   Exchanges and platforms tend to prefer **clear, durable points of contact** for incident response, listings, upgrades, ticker metadata, and compliance escalations.

-   If a small set of individuals become the de facto liaison layer, they can accumulate “apparent authority” without a formal governance mandate—creating agency risk (misstatements, inconsistent commitments, unverifiable backchannel decisions).

* * *

## **9.2.5. The accountability gap: where Terra Classic governance can be “valid” but not “answerable”**

This is the heart of the article: the chain can function while producing outcomes that are hard to audit, hard to attribute, and hard to defend to external stakeholders.

### **9.2.5.1 “Decision density is low” and responsibility diffuses even when pass rates are high**

**Claim label: Evidence (report corpus).**

The report describes two common governance failure modes in low-participation systems:

-   **Thin decision core:** a small subset carries most decisions and execution work.

-   **Diffused responsibility:** when outcomes are delayed or unverified, no reliable owner exists to answer “what happened?”

This is compounded by broader participation dynamics: if significant voting power is held by habitual non-voters, treasury outcomes are effectively decided by a smaller “governance-active minority,” concentrating power and weakening accountability.

### **9.2.5.2 Spends can be approved without “institution-grade” proof standards**

**Claim label: Evidence (report corpus).**

The report explicitly stat omes alone do not prove that passed spends delivered measurable impact, and it defines a “minimum viable accountability packet” as a standard the report will apply later (named owners, milestones, deliverables, acceptance criteria, status reporting, c ortems).

**Interpretation (bounded).**

Where accountability packets are absent or inconsistent, governance decisions can remain legitimate internally while being indefensible externally (to partners, journalists, regulators, or sophisticated investors). That gap increases reputational and compliance scrutiny risk because outsiders default to simple narratives: “a crypto community funds things without oversight.”

* * *

## **9.2.6. Legal exposure (without making legal claims)**

This section connects the control-plane map to plausible legal/compliance exposures—without asserting that any specific actor has violated any law.

### **9.2.6.1 “No principal” increases the probability of misdirected liability**

**Interpretation (bounded, anchored to case trend).**

When there is no obvious entity to sue or regulate, claimants often target:

-   **Operators** (those who can change or run the system)

-   **Promoters/representatives** (those making public claims or interfacing with counterparties)

-   **Treasury decision participants** (those voting to deploy shared assets)

The DAO case trend shows courts and regulators increasingly accepting arguments that decentralized structures do not automatically eliminate these targeting strategies.

### **9.2.6.2 “Apparent authority” is itself a risk surface**

**Interpretation (bounded).**

If exchanges or users treat a small set of community members as “the chain’s representatives,” then statements made during incidents, listings, or compliance negotiations can become legally meaningful—even if the speaker had no formal mandate. That is a classic agency-risk pattern: authority can be inferred from conduct and reliance, not only from formal appointment.

* * *

## **9.2.7. Key takeaways (no recommendations)**

1.  **Decentralized governance does not equal liability immunity.** Courts and regulators have already used unincorporated association / partnership-style theories to pursue DAO-like structures.

2.  **Terra Classic’s effective power concentrates in thin “control planes.”** Code merge rights, exchange liaison, canonical comms routing, and treasury execution mechanics create identifiable operator surfaces even when voting is broadly distributed.

3.  **Community pool spends are mechanically executable but institutionally hard to audit.** The chain can execute passed proposals, but proof-of-delivery and measurable impact live off-chain and are not inherently enforced by protocol.

4.  **Representation is real but informal.** Evidence shows community actors liaising with major exchanges in high-stakes contexts, yet mandate and transparency are not structurally guaranteed.

5.  **The accountability gap is itself a partne ance risk.** When there is no recognized principal and no standardized accountability packet for decisions, external stakeholders default to higher scrutiny and lower trust.
