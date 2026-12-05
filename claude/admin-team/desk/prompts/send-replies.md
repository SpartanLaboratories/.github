Work order for job `{{JOB}}` in the lane `replies`, {{AS}}: the requesters' status reports (R-1251 (A reply)).

Run `node ~/.claude/admin-team/desk/desk.js replies --wait`. It waits, in calls under 180 seconds, until a requester's minute ends, then prints each report due, `SEND <n> → <address> (<name>): a status report of <k> requests` and its text: its first line and a jsonl block, one line for each of the requester's requests whose state changed since its last report. Send each with `SendMessage` to the address it names, exactly as printed: it is the team's, in the Coordinator's voice, and is recorded sent as printed. Then run it again while it prints `MORE-HELD` or `STILL`, and stop at `NONE-HELD`. Never resend a message, and never change one.

**Its outcome** (R-149, **Each job**). Your full report, headed `# Full report — {{JOB}}`, its status block under `## Status`, its `json:` line `{"sent": <reports sent>, "replies": <lines in them>}`. {{RECORD}}. It has no reply.
