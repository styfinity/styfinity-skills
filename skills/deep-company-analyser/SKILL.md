---
name: deep-company-analyser
description: Analyse a company from its website and any notes into positioning, value props, and competitive reality, and write it to the outreach brief. Use first when building the canonical brief, or when researching a target account before outreach.
argument-hint: "[company name or website]"
---

# Deep Company Analyser

Turn a company and its public footprint into the top of a canonical outreach brief: what they actually do, how they make money, and the competitive reality they operate in. Reason only from what you are given plus widely-known facts about this type of business; if you are inferring rather than stating, say so.

## Inputs
- Company name and website: $ARGUMENTS
- Anything else the user pastes: positioning copy, an About page, a deck, recent news.

## Do this
1. Read everything provided. If a website is given and you have a fetch tool available, read the homepage, the product/pricing pages, and the about page.
2. Write three sections, plain English, no marketing gloss:
   - **What they do** (2-3 sentences) and **how they make money** (the actual model).
   - **Stage and trajectory** — size signals, growth signals, what they are clearly pushing on now.
   - **Competitive reality** — who they really compete with, where they win, where they are exposed. Name the thing the market would say about them, not the thing they say about themselves.
3. Flag any section where you had too little to go on, and name the one source that would fill the gap.

## Output
Write the three sections to the `## Company & positioning` block of `outreach-brief.md` in the project root (create the file from the example template if it does not exist). Then show the user what you wrote and ask if anything is off before moving on.

## Rules
- No flattery, no hype, no "leading provider" language. Plain and true.
- Separate fact from inference explicitly.
- Never invent a metric, a customer, or a funding event.
