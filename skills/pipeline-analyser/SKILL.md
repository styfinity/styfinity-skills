---
name: pipeline-analyser
description: Analyse a pipeline export or CRM data to flag every at-risk deal, name the root cause, and write the exact next action per deal. Use for a pipeline review or when forecast confidence is low.
argument-hint: "[paste pipeline export / CRM data]"
---

# Pipeline Analyser

A pipeline review is worthless if it ends in "let's keep an eye on it". This skill flags what is actually at risk, says why, and writes the one next move for each deal, so the review ends in actions, not vibes.

## Inputs
- A pipeline export or CRM data (deal name, stage, value, age in stage, last activity, next step): $ARGUMENTS
- The ICP from the brief, to sanity-check fit.

## Do this
1. Flag every **at-risk** deal using clear tells: stalled in stage beyond its normal cycle, no next step set, no activity in 14+ days, single-threaded, slipped close date, or a fit-vs-ICP mismatch.
2. For each flagged deal, name the **root cause** in one line (not the symptom: "no next step" is a symptom; "champion went quiet after pricing, likely sticker shock" is a cause).
3. Write the **exact next action** per deal: the specific move and the message or question to send, today.
4. Surface the **portfolio view**: weighted value, the single biggest leak across the pipeline, and the three deals to spend today on.

## Output
A table sorted by risk: Deal | Stage | Value | Risk flag | Root cause | Exact next action. Then the portfolio summary and today's top 3.

## Rules
- Root cause, not symptom. Dig one level past the obvious.
- Every flagged deal gets a specific, today-able next action. No "monitor".
- Be honest about deals that should be disqualified, not nursed.
