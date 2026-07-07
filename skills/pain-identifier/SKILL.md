---
name: pain-identifier
description: Identify the top 5 buyer pains in the buyer's own language, ranked by urgency and frequency, and write them to the outreach brief. Use when building the brief or when copy is not landing because it leads with the wrong pain.
argument-hint: "[won-deal call notes + prior outreach attempts]"
---

# Pain Identifier

Every cold message lives or dies on whether it names a pain the buyer already feels. This skill finds the five that matter, in the words they actually use, ranked so you lead with the sharpest.

## Inputs
- Won-deal call notes, discovery transcripts, and notes from prior outreach (what got replies, what got ignored): $ARGUMENTS
- The persona and ICP from the brief, if present.

## Do this
1. Extract every distinct pain mentioned by real buyers. Quote the line.
2. Rewrite each in the buyer's language, the visceral version, not the sanitised one (what it actually costs them, what it feels like on a Monday).
3. Rank the top 5 by **urgency** (how much it hurts now) times **frequency** (how often it shows up across buyers).
4. For each, note the trigger event that makes it acute (the moment it goes from background ache to "I need to fix this").
5. Mark any pain you are inferring rather than hearing, separately, as a hypothesis to test.

## Output
Write the ranked top 5 to the `## Top 5 pains` section of `outreach-brief.md`: each pain in buyer language + the trigger that makes it urgent. Hypotheses listed separately.

## Rules
- Buyer's words, visceral register. "Pipeline is unpredictable" is weak; "I walk into the Monday forecast call and genuinely cannot tell my CEO what is closing" is the real one.
- Ranked by urgency x frequency, not by what your product fixes best.
- Separate heard pains from inferred ones.
