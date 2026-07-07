# Styfinity — 20 B2B Outbound Skills

Twenty Claude Code skills for GTM engineers. A Skill is a markdown file: install it once, and Claude follows that workflow forever.

Build a canonical buyer brief once. Then write signal-led cold emails, LinkedIn DMs, and call scripts, run multi-touch follow-ups, and diagnose your pipeline and reply rates — all from the same brief, in your voice, grounded in real evidence instead of generic AI slop. A SessionStart hook loads your brief into every session automatically, so you never re-explain your ICP again.

Built by [Styfinity](https://styfinity.com). Free.

---

## Install

**Try it now (local):**
```bash
claude --plugin-dir ./styfinity-skills
```

**Install from the marketplace (persistent):**
```bash
/plugin marketplace add styfinity/styfinity-skills
/plugin install styfinity@styfinity
```

Then build your brief in one pass and start writing:
```
/styfinity:onboard
/styfinity:copywriting-first-touch
```

Validate the plugin any time with `claude plugin validate ./styfinity-skills`.

---

## The 20 skills

**Build your brief (run these first — output saves to `outreach-brief.md`):**

Fastest path: `/styfinity:onboard` builds your whole brief in one pass (it runs the eight builders below for you). Prefer control? Run them individually:

| Command | Input | What it does |
|---|---|---|
| `/styfinity:deep-company-analyser` | Company info + website | Positioning, value props, and competitive reality into the brief |
| `/styfinity:value-prop-lister` | Won-deal notes + customer quotes | Extracts and ranks real value props from evidence, not marketing copy |
| `/styfinity:offer-definer` | Offer description + pricing | One sentence plus outcome, proof, risk reversal, and CTA |
| `/styfinity:icp-definer` | Won/lost + churn data | ICP from pipeline evidence with qualification criteria and disqualifiers |
| `/styfinity:persona-definer` | Titles, call notes, context | Buyer persona with language, pressures, and outreach tone |
| `/styfinity:competitor-finder` | Competitor names + deal notes | Competitive map with landmine questions and handling scripts |
| `/styfinity:tam-sam-som-sizer` | ICP + geography | TAM, SAM, SOM with methodology and assumptions flagged |
| `/styfinity:pain-identifier` | Won-deal call notes + prior attempts | Top 5 pains in buyer language, ranked by urgency and frequency |

**Write the outreach:**

| Command | Input | What it does |
|---|---|---|
| `/styfinity:copywriting-first-touch` | Prospect, signal, offer angle | Signal-led cold email under 75 words, subject + low-friction CTA |
| `/styfinity:copywriting-follow-up` | First touch + persona | Touches 2 to 5, each a different angle, no follow-up language |
| `/styfinity:copywriting-linkedin-dm` | Prospect profile + how you found them | Connection request under 200 chars + first and second DM, two variants each |
| `/styfinity:cold-call-script` | Target title + company type | Full script: open, permission, pain, value bridge, ask + 3 objection handlers |
| `/styfinity:objection-handler` | The objection + your honest answer | Answer-first reply that advances to a call, never discounts |

**Run the replies and the conversations:**

| Command | Input | What it does |
|---|---|---|
| `/styfinity:reply-handler` | A reply you paste in | Classifies intent, names the tell, drafts the next move |
| `/styfinity:lead-qualifier` | A lead or thread | Scores against ICP, returns book / nurture / disqualify + next message |
| `/styfinity:meeting-prep-brief` | Company + contact | One-page pre-call brief: snapshot, buyer profile, pains, questions |

**Diagnose and orchestrate:**

| Command | Input | What it does |
|---|---|---|
| `/styfinity:pipeline-analyser` | Pipeline export or CRM data | Flags every at-risk deal, names the root cause, writes the next action per deal |
| `/styfinity:reply-rate-analyser` | Sequence performance data | Diagnoses every underperforming touch and rewrites it (benchmarks: 40% open, 3% reply, 1% meeting) |
| `/styfinity:n8n-workflow-builder` | Workflow description + tools | Node structure, API endpoints, error handling, and test steps |
| `/styfinity:outreach-strategist` | Situation, goal, constraints | A virtual Head of Growth that reads your brief and coordinates the other skills into a composite plan |

**Plus:** a `SessionStart` hook that loads `outreach-brief.md` into every session automatically.

---

## The honest part

Claude does the research, scoring, writing, and triage at machine speed. You hold the judgment on which signal, which message, which moment, and you send everything yourself (there is no clean LinkedIn API, and scrapers get flagged fast). The skills are the easy part. Pointing them is the operator's job. That is the line where [Styfinity](https://styfinity.com) lives.

MIT licensed. Use it, fork it, ship it.
