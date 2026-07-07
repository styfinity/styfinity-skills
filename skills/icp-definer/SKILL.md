---
name: icp-definer
description: Define the ideal customer profile from pipeline evidence (won/lost and churn data) with qualification criteria and disqualifiers, and write it to the outreach brief. Use when building the brief or when targeting feels scattered.
argument-hint: "[paste won/lost deal data + churn data]"
---

# ICP Definer

Your ICP is not who you wish you sold to. It is who you actually win, keep, and make money on. This skill derives it from evidence, then turns it into a filter you can target against.

## Inputs
- Won deals, lost deals, and churn data (the more, the sharper): $ARGUMENTS
- Offer and value props from the brief, if present.

## Do this
1. Find the pattern in the **wins**: firmographics (size, sector, geo, stage), the situation they were in, and what triggered the purchase.
2. Find the pattern in the **losses and churn**: who looked like a fit but was not, and the early tell.
3. Write the ICP as three blocks:
   - **Firmographics** — the hard filters (size range, sector, geo, stage).
   - **Qualification criteria** — the must-be-true situation signals (the triggers that mean "now").
   - **Disqualifiers** — the auto-park signals drawn straight from your losses and churn.
4. If the data is thin, say so and mark the ICP as PROVISIONAL with the assumptions called out.

## Output
Write the three blocks to the `## ICP` section of `outreach-brief.md`. This becomes the filter that `lead-qualifier`, `pipeline-analyser`, and the copy skills all score against.

## Rules
- Evidence-led. A "perfect fit" with no win behind it is a hypothesis, not an ICP.
- Disqualifiers come from real losses, not guesses.
- Tight beats broad. A narrow ICP you can actually find beats a wide one you cannot.
