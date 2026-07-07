---
name: n8n-workflow-builder
description: Design an n8n automation workflow with node structure, API endpoints, error handling, and test steps. Use when automating an outbound or RevOps process (enrichment, sequencing, CRM sync, lead routing).
argument-hint: "[workflow description + tools involved]"
---

# n8n Workflow Builder

Turn an outbound automation idea into a buildable n8n workflow: the nodes in order, the real API calls, the error handling that stops it silently breaking, and the steps to test it before it touches a live list.

## Inputs
- What the workflow should do, and the tools involved (CRM, enrichment, sending tool, Slack, sheets): $ARGUMENTS

## Do this
1. **Node structure** — list the nodes in execution order (Trigger, then each step), with the node type for each (Webhook, HTTP Request, IF, Set, Merge, the relevant app node) and what it does in one line.
2. **API endpoints** — for each integration, the actual endpoint, method, key headers/auth, and the request/response shape. Flag where an API key or OAuth is needed.
3. **Error handling** — where it will break (rate limits, missing fields, empty enrichment, dedupe), and the handling: retry-with-backoff, error branch, dead-letter to a sheet, and a guard so it never sends on bad data.
4. **Test steps** — how to test safely: pin sample data, run node by node, dry-run the send to a test inbox, and the success criteria before going live.

## Output
The four sections in order. Where useful, a compact node list the user can map straight into the n8n canvas. Note exactly which credentials they must create.

## Rules
- Real endpoints and real node types only. If unsure of an exact endpoint, say so and say where to confirm it.
- Always include a guard that prevents sending on bad or empty data. Never design a workflow that can blast a malformed sequence.
- Build for a safe dry-run before any live send.
