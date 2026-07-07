---
name: onboard
description: Build your entire canonical outreach brief in one pass. Runs the eight brief-builder skills in sequence (company, value props, offer, ICP, personas, competitors, market size, pains) and assembles outreach-brief.md so it loads into every future session automatically. Use once, first, when setting up.
argument-hint: "[company + website, or 'use the notes in this repo']"
---

# Onboard — build your canonical brief in one pass

This is the one-command setup. It captures your ICP, personas, value props, offer, competitors, market size, and pains into a single canonical `outreach-brief.md`, which the SessionStart hook then loads into every future session. One briefing, context loaded forever.

## Inputs
- Company and website, plus any evidence you can paste (won-deal notes, customer quotes, pipeline export, call notes, competitor names): $ARGUMENTS
- If the user has little to paste, ask for the few highest-value inputs first (website, 3-5 won-deal notes, the main competitors) rather than blocking on everything.

## Do this — run the eight brief-builders in order
Work through these skills in sequence, applying each one's workflow and writing its output to the matching section of `outreach-brief.md` (create the file from `outreach-brief.example.md` if it does not exist). Carry the output of each step forward as context for the next.
1. **deep-company-analyser** → Company & positioning
2. **value-prop-lister** → Value propositions (ranked from evidence)
3. **offer-definer** → The offer (one sentence + outcome, proof, risk reversal, CTA)
4. **icp-definer** → ICP (firmographics, qualifiers, disqualifiers)
5. **persona-definer** → Personas (language, pressures, tone)
6. **competitor-finder** → Competitors & landmines
7. **tam-sam-som-sizer** → Market size
8. **pain-identifier** → Top 5 pains (buyer language, ranked)

Then add a short **Voice & tone** section if the user's writing samples make it clear.

## Output
A complete `outreach-brief.md` in the project root, sectioned and saved. Finish by showing the user a one-screen summary (ICP in a line, top 3 pains, the offer sentence) and asking what to sharpen. Tell them it now loads automatically every session.

## Rules
- Evidence over invention at every step. Flag any section that was thin and name the one input that would sharpen it.
- Do not fabricate metrics, customers, or funding events to fill gaps.
- Keep the user in the loop: confirm the ICP and offer before treating the brief as canonical.
