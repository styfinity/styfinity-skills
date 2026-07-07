---
name: reply-handler
description: Triage a single inbound reply, classify its intent, name the tell, and draft the next move. Use when a reply lands and you need a fast, considered response.
argument-hint: "[paste the reply]"
---

# Reply Handler

Replies are where outbound at volume breaks: the warm ones go cold while you triage the noise. This skill reads any reply, classifies it on the words actually written, and drafts the move so you respond fast and right.

## Inputs
- The reply, pasted in. Optionally what you last sent and the channel: $ARGUMENTS
- The brief (offer, pains, persona tone) loads automatically.

## Do this
1. **Classify** the intent. Pick exactly one and quote the tell (the words that decide it):
   meeting-yes, interested-warm, send-me-info, referral, not-now-timing, no-budget, already-sorted, question/objection, soft-no, hard-no, unsubscribe/annoyed, auto-reply.
2. **Priority**: HIGH / MEDIUM / LOW.
3. **The move**: one sentence on what to do.
4. **Draft the reply** for the warm and live types only (meeting-yes through question/objection). Match their energy, lead with substance, no "Great!" and no "Thanks for getting back to me". For meeting-yes, confirm and offer the link. For unsubscribe, output the clean exit and nothing else.

## Output
TYPE (with the quoted tell) · PRIORITY · MOVE · DRAFT (or "none" with the reason).

## Rules
- Classify on the words written, not on hope. "Happy to chat sometime" with no time is interested-warm, not meeting-yes.
- A "send me info" is usually a stall: neutralise it with one sharp question, do not just send a deck.
- No em-dashes in drafts. Match the persona tone from the brief.
