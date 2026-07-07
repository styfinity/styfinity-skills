---
name: value-prop-lister
description: Extract and rank the real value propositions from won-deal evidence and customer quotes, not from marketing copy, and write them to the outreach brief. Use when building the brief or sharpening messaging.
argument-hint: "[paste won-deal notes / customer quotes]"
---

# Value-Prop Lister

Most value props are marketing fiction: what the company wishes mattered. The real ones are in the words of people who already bought. This skill extracts those and ranks them by evidence.

## Inputs
- Won-deal notes, customer quotes, testimonials, call transcripts, churn-save notes: $ARGUMENTS
- If available, the `## Company & positioning` section of the brief for context.

## Do this
1. Pull every distinct outcome or reason-to-buy that appears in the evidence. Quote the source line for each.
2. Collapse duplicates into a single value prop stated in the customer's language, not the company's.
3. Rank them by: how often it appears (frequency) and how decisive it was to the purchase (weight). Put the deal-closers at the top.
4. For each, note the proof that backs it (the quote, the metric, the case). Mark any value prop that has no evidence as ASPIRATIONAL, do not rank it with the proven ones.

## Output
Write a ranked, numbered list to the `## Value propositions` block of `outreach-brief.md`, each line: the value prop in buyer language + the evidence in parentheses. List ASPIRATIONAL ones separately below.

## Rules
- Evidence over opinion. If it is not in the source material, it does not get ranked.
- Buyer's words, not the brand's.
- Never upgrade an aspirational claim into a proven one to make the list look stronger.
