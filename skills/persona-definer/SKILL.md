---
name: persona-definer
description: Build a buyer persona from titles, call notes, and day-to-day context, capturing their language, pressures, and the tone to use with them, and write it to the outreach brief. Use when building the brief or before writing to a new buyer type.
argument-hint: "[title + call notes / context]"
---

# Persona Definer

Outbound lands when it sounds like it came from inside the buyer's world. This skill builds the persona that makes that possible: not a demographic, but how this person thinks, what they are measured on, and how they want to be spoken to.

## Inputs
- The buyer's title, call notes, transcripts, and any day-to-day context: $ARGUMENTS
- The ICP and pains from the brief, if present.

## Do this
1. Define the persona by **what they are measured on** (their number) and **what success looks like for them this year**.
2. Capture **what keeps them up at night** in the role, in their own words where you have them.
3. Capture their **language**: the terms they use, the terms they would never use, their reading level, how they talk about the problem.
4. Set the **outreach tone**: how blunt or warm, how technical or plain, how senior the register. Name what would make them trust a message and what would make them delete it.
5. If multiple distinct buyers exist (champion vs economic buyer), build a short persona for each.

## Output
Write each persona to the `## Personas` section of `outreach-brief.md`, one block per buyer: title, measured-on, pressures, language, outreach tone.

## Rules
- Write to what they are measured on, not what your product does.
- Use their words. Borrowed buyer language is the highest-converting copy there is.
- No generic personas. If it could describe any executive, it is not done.
