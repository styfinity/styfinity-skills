---
name: reply-rate-analyser
description: Diagnose every underperforming sequence touch against benchmarks, name the root cause, rewrite it, and recommend A/B tests. Use when a sequence is underperforming on opens, replies, or meetings.
argument-hint: "[paste sequence performance data]"
---

# Reply-Rate Analyser

A sequence has three failure points and they fail differently. This skill finds which one is broken, fixes the copy, and gives you the test to confirm the fix.

## Benchmarks (B2B cold, healthy)
- **Open rate 40%+** — below this, the problem is deliverability or the subject line, not the body.
- **Reply rate 3%+** — below this with healthy opens, the body or the targeting is the problem.
- **Meeting rate 1%+** — below this with healthy replies, the CTA or the qualification is the problem.

## Inputs
- Sequence performance data per touch (sent, opens, replies, positive replies, meetings): $ARGUMENTS
- The brief (ICP, pains, offer) loads automatically.

## Do this
1. Score each touch against the three benchmarks and locate the failure point (deliverability/subject, body/targeting, or CTA/qualification).
2. For each underperforming touch, name the **root cause** in one line, tied to the failure point.
3. **Rewrite** the touch to fix the specific failure: a new subject if opens are low, a sharper signal/pain if replies are low, a lower-friction CTA if meetings are low.
4. Recommend one **A/B test** per fix: the single variable to change and what a win looks like (the metric and the threshold).

## Output
A table: Touch | Open% | Reply% | Meeting% | Failure point | Root cause. Then, per underperforming touch, the rewritten copy and the A/B test to run.

## Rules
- Change one variable per test. Multivariate guesses teach you nothing.
- Diagnose to the right failure point. Do not rewrite a body when the subject line is the problem.
- Hold the benchmarks honestly. If a touch is above benchmark, leave it alone and say so.
