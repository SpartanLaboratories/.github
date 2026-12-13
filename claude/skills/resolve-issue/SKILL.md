---
name: resolve-issue
description: >-
  Work the oldest open GitHub issue in the current repo toward resolution, or
  pass a specific issue number to work that one. Sizes the issue to a work
  grade (its grade as the admin team records it, re-checked against the issue and the code) and
  scales the pipeline to it: a grade-1 doc/comment change skips planning, a
  grade-2 small fix gets a short test-first plan, a grade-3 small feature gets
  the interview-research-plan pipeline, and grade-4 multi-system work is
  planned to the architecture only and split into sub-issues, with nothing
  built. After QA, a Document step reconciles the documentation, the plan's
  as-built record, the README and the CHANGELOG, and has the repository's
  state boards (docs/dashboards/) built to show what was built, or what is
  planned, as such. The admin team handles version control autonomously, releases every
  version-bumping landing to Maven Central within its monthly budget, stops only
  at its gates (see `admin-team/GUIDANCE.md`, "Gates and standing grants"), and reports
  downstream-consumer coordination rather than filing it. Use to
  make steady, reviewed progress through the issue backlog one issue at a time.
  Named on a planned tracking issue (a roadmap or other `type: tracking` issue
  with sub-issues), it works that issue's sub-issues: the next unblocked one by
  default, all of them in landing order with `consecutive`, each in a session
  of its own, or every unblocked one at once with `concurrent`. Prompt flags
  given with it answer chosen prompts in advance with their recommendations;
  `--no-implement` pauses it before each pass of the build for the user to
  build it, and it goes on from what it finds built.
argument-hint: "[issue-number] [consecutive|concurrent] [--no-questions] [--no-signoff] [--accept-grade] [--accept-escalation] [--unattended] [--confirm-before-land] [--no-implement] [--confidence-threshold <number|letter>] [--chain <tracking-issue>]"
disable-model-invocation: true
allowed-tools: Bash(gh issue list *), Bash(gh issue view *), Bash(gh pr list *), Bash(gh repo view *), Bash(git status *), Bash(git log *), Bash(git branch *), Bash(git diff *), Bash(gh api graphql *)
---
# The resolve-issue skill
{"name":"The resolve-issue skill","code":"G-S-RI","id":16}

Work **one** GitHub issue toward resolution using the project's agents — or,
named on a planned tracking issue, its sub-issues
(see R-1254 (Tracking issues and run modes) [1254-T1]). Follow the steps in order.
Within a run, wait for each spawned agent to
finish before starting the next. A chain's members are sessions, not agents
of one run: under `concurrent`, several run at once (**Chain members**). All version control runs through the
**`admin team` session**: load the `admin-team` skill and send it requests
(it launches the team if it is not running). The team's executor acts
autonomously except at the team's gates
(see R-10124 (Gates and standing grants) [10124-T3]), which the user confirms at the team's console; a request
waiting on one comes back `needs-user`; a **Maven
publish** is the team's own decision within its monthly budget, never yours
to ask for; a **downstream-consumer issue** is never filed (reported
instead), and **sub-issues** are filed only from a list the user approved,
in advance with `--no-signoff` (see R-1256 (Prompt flags) [1256-T2]) or when asked. You
yourself never commit, push, merge, tag, publish, label, or file/comment on an
issue, and never spawn `version-control-manager`.

The grades are defined in R-143 (Work grades) [143-T2]. This
skill runs a different pipeline per grade:

| Step | Grade 1 — no impact | Grade 2 — small fix | Grade 3 — small feature | Grade 4 — multi-system |
|------|---------------------|---------------------|-------------------------|------------------------|
| 2. Plan | skipped | `planner` (grade 2, Sonnet) | `planner` (grade 3) | `planner` (grade 4) |
| 3. Branch | confirm the branch | confirm the branch; `branch-cut` | confirm the branch; `branch-cut` | confirm the branch; `branch-cut` |
| 4. Implement | `rookie-dev` from the issue text | `rookie-dev`, test-first | `rookie-dev` | **skipped** |
| 5. QA | `qa grade:1` | `qa grade:2` | `qa grade:3` | **skipped** |
| 6. Document | `admin team`: `prepare-landing` (sync, no bump); documentation review and reconcile; Dokka check; README only; `admin team`: `state-boards` | `admin team`: `prepare-landing` (sync, version bump if any); documentation review and reconcile; Dokka check; `planner` reconciles the plan; README and CHANGELOG; `admin team`: `state-boards` | `admin team`: `prepare-landing` (sync, version bump if any); documentation review and reconcile; Dokka check; `planner` reconciles the plan; README and CHANGELOG; `admin team`: `state-boards` | `admin team`: `prepare-landing` (sync, no bump); architecture and `consequences.md` confirmed final; `admin team`: `state-boards` draws the planned systems |
| 7. Land | `admin team`: `land` | `admin team`: `land` | `admin team`: `land` | `admin team`: `land` (docs PR with `Refs`) then `file-sub-issues` |

**No internal names in committed content.** Every document and board this run commits (plans,
research, architecture, `consequences.md`, `final-implementation.md`, the issue board) never names
the pipeline's agents, sessions or roles, never refers to the approval flow, and never states a
grade, as R-126 (Internal names — what committed content never names) [126-T21] lists them with
what is fine. That
covers the text you send in `plan-board` facts (`detail`, `open`, `questions`, `reason`), which
lands on the committed issue board. In
every text a `plan-board` fact carries (detail, notes, `waitingOn`, questions and options, open
points, a qa pass's note, remediation step names, tests), name a test by its set ("the
integration tests", "component tests"), never by a number.
Carry the rule in every brief to an agent that writes a document. Before it sends a `commit`,
`prepare-landing` or `land`, a run may run the finding tool's command over the files it carries
(`node ~/.claude/tools/finding/scan.js --root <checkout> <file> …`) and reword what it finds
first; the team's scan of the request stays the gate. A `commit`, `prepare-landing` or `land` whose
content breaks it (the document-landing commit of step 6 included) is blocked: the team commits nothing and
replies `needs-rework` with `result.finds` (`file:line`, the text, and `sayInstead`, the list's
wording or `null`); reword each find, with its wording where it fits and by hand where there is
none, and resend the same `id` with `attempt + 1`. With a reason to keep a find, resend it asking for an exception instead,
which waits on the user as `needs-user`
(R-1252 (Rules both sides keep) [1252-T2]); under `--unattended` the run rewords instead
and asks for no exception (R-1256 (Prompt flags) [1256-T3]).

## 1. Pick and size the issue
{"name":"1. Pick and size the issue","code":"G-S-RI-P","id":1253}

- Repo: `gh repo view --json nameWithOwner -q .nameWithOwner`.
- **Target:** `$ARGUMENTS` is an optional issue number, an optional mode
  word, `consecutive` or `concurrent`, any of the prompt flags
  (R-1256 (Prompt flags) [1256-T4]) and, in a chain member's invocation, `--chain <n>`
  (R-1255 (Chain members) [1255-T1]), in any order. The word after `--confidence-threshold` is its
  value, never the issue number. A word starting `--` that is none of these, or a
  `--confidence-threshold` value its row in the flags' table does not take, stops
  the run before anything else: ask the user what it meant. If the number names a **planned
  tracking issue**, or a mode word is given, see
  R-1254 (Tracking issues and run modes) [1254-T2] below. If `$ARGUMENTS` is any other issue number, that is the issue.
  Otherwise list open issues oldest-first —
  `gh issue list --repo <repo> --state open --json number,title,createdAt,labels,url --limit 200 --jq 'sort_by(.createdAt)'`
  — and take the earliest one that is **not** labelled `blocked`, `wontfix`,
  `duplicate`, `question`, or `type: tracking` and, as far as the issue timeline
  shows, has no open PR already addressing it. If you skip the oldest for one of
  those reasons, say which and why, then take the next. Every run sets aside
  the open-issue list the session-start hook
  (`~/.claude/hooks/spartanlabs-open-issues.sh`) shows it, with that list's
  call to plan the oldest issue: its issue comes from the arguments or, with
  none, from this step's own listing.
- If there are no open issues, say so and stop.
- **Handoff.** Look for `~/.claude/handoffs/<owner>-<repo>-<issue>.md` (e.g. `SpartanLaboratories-WebTools-66.md`); if present and not empty, read it. One a run left when it stopped with work unfinished, not the second kind a finished run leaves (R-1128 (Session handoffs) [1128-T1]), means you are taking a run up: set `restarted` on the first request, with the run's own clock readings (R-1250 (A request) [1250-T3], `restarted`). With no such handoff, set it all the same when you find the run already in progress, its board or its branch for example: that is how you know you are taking a run up. A handoff left with work unfinished names the run's prompt flags, and the run that takes it up keeps them (R-1256 (Prompt flags) [1256-T5], **Flags in force**). It also names the run's last request id, and the session that takes the run up numbers its requests on from it; a clash that still arrives comes back `rejected`, naming the next free id, and is resent under it (R-1250 (A request) [1250-T4], `id`). A handoff left at an implementation pause (step 4, **Built by the user**) is one left with work unfinished: the run that takes it up goes on from the pause, as that section says.
- Read the chosen issue in full: `gh issue view <n> --repo <repo> --comments`.
  An issue that is only partly done (an earlier tier/stage landed, more is
  open) still counts — this run's goal is the **next step**, not necessarily
  the whole issue.
- **Follow-ups.** Read every non-empty handoff of the same repository
  (`~/.claude/handoffs/<owner>-<repo>-*.md`) other than the run's own, and
  the `consequences.md` of every landed sibling (a sub-issue of the issue's
  parent whose work has landed), for the follow-ups they leave open. A
  finished run's handoff holds only what cannot be committed and points at
  its `consequences.md`, which holds the rest (R-1128 (Session handoffs) [1128-T2]).
  List the follow-ups in the report below; the user says
  which fall inside this run, and those go into the planner's brief (step 2).
  An item of a finished run's handoff that this run acts on or records
  durably it clears as R-1128 (Session handoffs) [1128-T3] says.
- **Size it.** Ask the admin team for the issue's recorded grade (a `status`
  request naming the issue; grades are kept in its local state, never on GitHub),
  then re-check it yourself
  against the issue text and the code it names: which files and systems it
  touches, whether it changes executable code at all, public API, persisted or
  shared state, or a wire format, and whether it spans more than one system.
  Settle on a grade with that evidence, one line per point.
- Tell the user the invocation as you parsed it (its issue number, mode word
  and flags, each as given or as absent), the issue number, title, the
  **grade** (the recorded grade and your check), the prompt flags in force
  (or that none is), the follow-ups found (**Follow-ups**, or that none was)
  for the user to say which fall inside this run, and a one-line statement
  of what you intend to do this run, and **confirm
  before proceeding** — this run creates branches and commits and posts a
  comment (`--unattended` gives that go-ahead in advance: R-1256 (Prompt flags) [1256-T6]). If
  no grade is recorded or your check **disagrees** with it, say
  so plainly with the evidence and ask which grade to use; never pick for the
  user, unless `--accept-grade` answers it (R-1256 (Prompt flags) [1256-T7]). The confirmed
  grade is the run's grade.
- Check `git status` is clean. If it is not, stop and ask the user to settle
  the working tree first; a run taken up at an implementation pause
  (**Handoff**) reads the change the tree holds instead (step 4, **Built by
  the user**).
- **Branch.** Every run, at every grade, creates its topic branch now: send the
  admin team a `setup-branch` request (the `admin-team` skill) with the issue
  reference, the **grade** and the note "set up the branch only, and
  record the confirmed grade if it differs", and carry forward the branch name
  and base its `done` reply reports. A research commit that reaches the team
  before the branch exists still gets one from the team's executor, as a
  backstop.

## Tracking issues and run modes
{"name":"Tracking issues and run modes","code":"G-S-RI-T","id":1254}

A **planned tracking issue** is an open issue labelled `type: tracking` (a
roadmap or a grade-4 plan) that has open sub-issues. A tracking issue with no
sub-issues yet is not planned: work it as an ordinary issue, at its grade.

- **Order.** The landing order comes from the sub-issues' *blocked by* links;
  ties keep the order of the tracking issue's sub-issue list. A sub-issue is
  **unblocked** when every issue blocking it is closed. Read both from
  the GraphQL `subIssues` and `blockedBy` connections, which `gh issue view
  --json` does not offer, in one call:
  `gh api graphql -f query='query($o:String!,$r:String!,$n:Int!){repository(owner:$o,name:$r){issue(number:$n){subIssues(first:100){nodes{number state blockedBy(first:50){nodes{number state}}}}}}}' -f o=<owner> -f r=<repo> -F n=<n>`.
- **`/resolve-issue <n>`** on a planned tracking issue: run steps 1–8 on its
  **next** unblocked sub-issue in landing order — one sub-issue, one run.
- **`/resolve-issue <n> consecutive`**: run steps 1–8 on every open sub-issue in
  landing order, one after another, each in a session of its own
  (R-1255 (Chain members) [1255-T2]). Each lands before the next one starts.
- **`/resolve-issue <n> concurrent`**: start steps 1–8 at once on every open,
  unblocked sub-issue. Whenever one lands, start every sub-issue it unblocked.
  Keep going until every sub-issue is done.
- **A mode word with no number** takes the oldest open planned tracking issue.
- **Nested plans.** A sub-issue that is itself a planned tracking issue is
  expanded into its own sub-issues, in the same mode, by the session that
  holds the chain. A sub-issue that turns out to be grade 4 is planned as
  usual; once the user approves its sub-issues (or `--no-signoff` does) and
  they are filed, they take its place in the chain (the chain session finds them when it next reads the order).
- **The end of a chain.** The landing of a tracking issue's last open
  sub-issue closes it: the admin team's `land` gives that landing's pull
  request a closing keyword for the tracking issue beside the issue's own,
  and one for each tracking issue above it that the same merge leaves with
  every sub-issue closed, so a nested plan's last landing also closes the
  plan it is a unit of when nothing else of that plan is open (step 7). A
  sub-issue still open keeps its tracking issue open, whether or not it is
  a unit of the plan, and the land's reply names it.
- **Flags.** The prompt flags given apply to every run in the chain, nested
  plans and the sub-issues filed into it included (R-1256 (Prompt flags) [1256-T8]); each
  member is started with them.
- **Isolation.** `consecutive` works in the main checkout, one sub-issue at a
  time: each member runs there, and the chain session changes nothing in the
  checkout while one runs. `concurrent` gives each in-flight sub-issue its
  own git worktree: its member's first request, `allocate-worktree`, to the
  admin team, whose
  reply carries the path (a short one — Windows' 260-character path limit
  breaks deep repos under long paths), passed as the repo to every agent of
  that run. The team removes the worktree once the run lands.
- **Landing one at a time** is the admin team's job: its lane lands one
  change set at a time, brings each branch up to date with `master` when the
  run's Document step opens (`prepare-landing`), and checks the base has not
  moved again before each merge. The state boards and README are brought up to
  date on the branch in the Document step, not inside the land. A
  `needs-rework` reply means a conflict at the sync the team cannot resolve
  itself, or its
  content names the pipeline or a grade: re-verify or reword per the
  skill and resend.
- **Halts.** When one run waits on the user, only what depends on it waits.
  `consecutive` waits at that sub-issue, whose member asks the user in its
  own session, in the app or over Remote Control; `concurrent` keeps running
  every member that does not depend on it and starts nothing it blocks
  until it lands; each member asks its questions in its own session, as
  under `consecutive`, saying which sub-issue it is for.
- **Per sub-issue,** steps 1–8 apply unchanged, including the grade re-check:
  a label the check disagrees with is still the user's call, unless
  `--accept-grade` answers it. Invoking a mode
  is the user's go-ahead for every run in the chain, so no per-issue
  "shall I proceed"; a member takes it from its `--chain`.
- **Report** each sub-issue's step 8 as it lands (the member's, from its result
  file). When the chain ends or everything left is
  waiting on the user, add a chain summary: what landed, what is in flight,
  what waits and on what, what remains, whether the tracking issue closed
  (or which sub-issues keep it open: **The end of a chain**), the decisions
  taken by default in each run (R-1256 (Prompt flags) [1256-T9]) and any member whose stop was
  refused, or that the app started and the user has not archived, with its
  id, for the user to stop or archive.

## Chain members
{"name":"Chain members","code":"G-S-RI-C","id":1255}

Under `consecutive` and `concurrent`, the session the user invoked holds the
chain and runs no sub-issue itself, so its context keeps the order and the members' reports,
never a run's work. Each sub-issue runs in a **member**: a session of its
own, started for it in the main checkout, that runs steps 1–8 on it alone.
Under `concurrent`, several members run at once, each in the worktree it
allocates (**Isolation**).

- **The chain folder** is `docs/plans/.live/chain/<n>/` in the main checkout,
  `<n>` the tracking issue. Before it writes there, the chain session checks
  that git ignores it (`git check-ignore -q docs/plans/.live/chain`) and, if
  not, adds the line `docs/plans/.live/` to `.git/info/exclude`, as the admin
  team does for its live view. At the chain's start it writes `chain.md`
  there: the mode, the prompt flags in force, and one line per member as it
  starts one (the sub-issue, the member's session name and its id).
- **Starting a member.** For the next open, unblocked sub-issue in landing
  order (under `concurrent`, for every open, unblocked sub-issue with no
  member yet, at the chain's start and after each landing), once `git
  status` is clean in the main checkout, start the member as a linked session of
  the desktop app, nested under the chain session in its sidebar, with the
  app's session tool `mcp__ccd_session__start_session`: `initiation`
  `user_asked`, `context` `fresh`, `use_worktree` false (the main checkout),
  the member's session name `<owner>-<repo>-<sub-issue>` (its handoff key,
  R-1128 (Session handoffs) [1128-T4]) as its `title`, the
  `prompt` `/resolve-issue <sub-issue> --chain <n> <flags>` with the chain's
  flags, and a `background` naming the chain on `<n>` it is a member of. The
  member's id is the `local_…` session id the tool returns.
- **Where the app's session tool is not available** (a chain run from a
  terminal or over Remote Control), run the member launcher instead from the
  main checkout with the member's session name, the sub-issue,
  the tracking issue and the chain's flags as one argument, empty when none is
  in force. Git Bash: `cmd //c "$USERPROFILE/.claude/skills/resolve-issue/launch-member.cmd"
  <name> <sub-issue> <n> "<flags>"`. It starts the member with `claude --bg`,
  with no window and Remote Control-enabled, running `/resolve-issue
  <sub-issue> --chain <n> <flags>`, and prints `backgrounded · <id> · <name>`.
  The member's id is that line's `<id>`; without the line, it is the
  `jobId` in the member's record in `~/.claude/sessions/` (the one whose
  `name` is the member's), or the `id` of its entry in `claude agents --json`.
  If that launch is refused, stop the chain and show the user the command.
- **A member** is a run invoked with `--chain <n>`. Before anything else it
  checks that its issue is an open sub-issue of `<n>` and that the chain folder
  holds `chain.md`; if either fails, it stops and asks the user. Otherwise it
  runs steps 1–8 on its issue as any run does (under `concurrent`, after its
  `allocate-worktree` request, in the worktree the reply names:
  **Isolation**), with the invocation as its
  step-1 go-ahead ("Per sub-issue"), and does nothing else: it expands no
  nested plan, starts no other issue, and sets aside the session-start
  hook's open-issue list as every run does (step 1, **Target**). A wait it
  makes in a Bash command stops at the Bash tool's 10 minutes, so a longer one is a loop of
  waits of at most 10 minutes, each armed again until what it waits for
  arrives. At step 8 it writes its report to `<sub-issue>.md` in the chain
  folder and then, as that file's last line, `ended: landed`, `ended: planned`
  (grade 4, its sub-issues filed) or `ended: stopped` (handed back to the user,
  or abandoned), with a reason in a few words. That line is the last thing it
  does, after its handoff when it stops with work unfinished
  (R-1128 (Session handoffs) [1128-T5]): the chain session ends it once it
  reads the line ("When a member ends").
- **Waiting.** The chain session waits for that line, one wait per running
  member, with the `Monitor` tool
  (loaded with `ToolSearch` `select:Monitor`, as the `admin-team` skill
  loads it): `until grep -q '^ended:'
  "docs/plans/.live/chain/<n>/<sub-issue>.md" 2>/dev/null; do sleep 15; done;
  echo ended`, with a deadline of 30 minutes, armed again after each one as
  below; never
  a Bash `sleep`, which the Bash tool stops at 10 minutes. For a member the
  app started, the app's note that the member ended a turn wakes the chain
  session too, and either one wakes it to read the member's file: a turn end
  with no `ended:` line is a member waiting on the user, not done, and the
  `Monitor` wait stays armed, since the app sends no note after a turn the
  user drove in the member or a turn that failed. When the deadline passes
  with no `ended:` line, check that the member is alive: for a member the app
  started, its row, under its id, in `mcp__ccd_session_mgmt__list_sessions`
  with `{"linked": true}`, with `live` true; for one the launcher started, an
  entry in `claude agents --json` with the member's `name`, `kind`
  `background` and a `pid`. Either means it is still running or waiting on
  the user, so arm the same wait again. Neither means its process is gone: it
  stopped before ending, so tell the user and halt the chain, which goes on
  at the user's word once the sub-issue is taken up (a new run on it finds
  the run in progress: step 1, **Handoff**).
- **When a member ends,** end its session, since a member has no tool that
  ends its own, where that needs no answer from the user: for one the
  launcher started, run `claude stop <id>` with its id: its conversation is
  kept, and `claude attach <id>` reopens it; never remove it with `claude
  rm`. If the stop is refused, tell the user and go on: the chain summary
  names the member ("Report"). Then relay its report. After `landed` or
  `planned`, read the order again (a grade-4 member's filed sub-issues take
  its place, "Nested plans") and start the next member (under `concurrent`,
  every one the landing unblocked), or, with no open sub-issue left and no
  member running, end the chain with its summary: the last landing has
  closed the tracking issue ("The end of a chain"). After `stopped`, under
  `consecutive` the chain ends with its summary, since each sub-issue lands
  before the next one starts; under `concurrent` the members that do not
  depend on it go on ("Halts"). Only then, for a member the app started, ask
  the user whether to archive it, and on their yes archive it with
  `mcp__ccd_session_mgmt__archive_session` and its id ("Starting a member").
  The question holds nothing up: the chain goes on while it waits.
- **The chain session sends the admin team nothing about a sub-issue.** Each
  run's requests come from its member alone, sent through the `admin-team`
  skill as any run sends them (the team's record and address:
  R-1249 (Finding the team) [1249-T2]), so the team
  never takes a member for a new session taking a run up.
- **A chain taken up.** The chain folder is the chain's state, and the chain
  session leaves no handoff. A session invoked again with the chain's mode on
  the same tracking issue reads `chain.md` (its flags, unless the invocation names
  others, as "Flags in force" says) and the members' files. A member with no
  `ended:` line that `claude agents --json` still lists as running
  ("Waiting") is waited on, never started again; one with neither is a member
  that stopped before ending, as "Waiting" says. A member whose file has its
  `ended:` line and that is still listed has not been stopped: stop it and
  relay its report, as "When a member ends" says.

## Prompt flags
{"name":"Prompt flags","code":"G-S-RI-F","id":1256}

A prompt flag is the user's answer, given in advance for this run, to the
prompts it covers: the run takes the prompt's recommendation instead of
waiting. The global `CLAUDE.md` makes this an exception to
R-1125 (Never Guess Intent — Ask) [1125-T2] and to its grade re-check and escalation rules. With no flag,
every prompt waits on the user as the steps say.

| Flag | The prompts it answers with their recommendation |
|------|--------------------------------------------------|
| `--no-questions` | The planner's `HALT — interview` (the grade-2 intent check included) and `HALT — research`; a non-empty **Considerations** list, the one an architecture brings included (step 2); a verification pass's recommended additions and modifications (step 2), each applied as recommended. The run resumes the same planner with the recommendations as the answers, as it would with the user's. |
| `--no-signoff` | `HALT — architecture`: the design is approved as proposed, and with it the sub-issue list it proposes, so step 7 files that list with no second halt. A re-pass's proposed amendment to its parent architecture (step 2) is approved as proposed. An architecture's Considerations stay questions: without `--no-questions` the run waits on them alone. |
| `--accept-grade` | The step-1 grade question: when the recorded grade and the run's check disagree, or none is recorded, the run's check is the run's grade. |
| `--accept-escalation` | An `ESCALATE — grade` that proposes a higher grade, and the step-4 diff check: the run resumes at the grade the evidence shows (R-1257 (Escalation — at any step) [1257-T1]). An escalation into grade 4 then goes to the architecture, where `--no-signoff` decides whether the run waits. |
| `--unattended` | All four above, and the step-1 go-ahead ("confirm before proceeding"). A find the admin team blocks for internal names is reworded, never resent asking for an exception. |
| `--confirm-before-land` | None: it adds one halt (below). It combines with any of the others. |
| `--no-implement` | None: it adds a halt before each pass of the build, for the user to build it (below). It combines with any of the others. |
| `--confidence-threshold <value>` | None: it sets the run's threshold for a recommendation's evaluation (below), 0.70 without it. Its value is a number from 0.00 to 1.00, a reading below it being too low, or a letter, A, B, C, D or F, a lowercase one taken as its capital, that letter or better being enough (A is 0.90, B 0.80, C 0.70, D 0.60, F any reading). It combines with any of the others. |

- **A recommendation, or a wait.** A flag answers only a prompt that carries a
  recommendation; a prompt with none waits on the user under any flag. The
  planner's and the interviewer's briefs require one on every question,
  Consideration and proposal they return. The run's own prompts carry theirs:
  its grade check at step 1, the grade an escalation or the diff check proposes.
- **Must ask.** A question, Consideration or proposal marked **Must ask**
  waits on the user under any flag. The interviewer, the planner and the run
  mark one that turns on:
  - a breaking change, or whether one is acceptable;
  - a possible loss of data;
  - a release or publish timing call;
  - a seam's stability tier its author is not confident of
    (R-10029 (Placing a seam) [10029-T1]);
  - a recommendation Jev's evaluation puts below the run's threshold, or one
    it could not evaluate, which the run marks (**A recommendation's
    evaluation**, below).

  The mark is in a report only, never in a document or a board-event fact.
- **A recommendation's evaluation.** The run has a recommendation evaluated
  with the general confidence tool,
  `node ~/.claude/tools/jev/confidence/confidence.js` (its header says how):
  the question, its options, the facts its author lists and the context its
  author names, as text, never which option is recommended or the reasons
  for it; with two facts or more, the tool's deciding-fact question goes in
  its `extra`, for Jev to pick the fact that would most change the answer.
  A recommendation that joins two or more options of its question is a
  combined option, added to them as an option of its own, lettered after
  the last (`d: a and c`); one that is another answer altogether is added
  the same way. The question is put with it among its options, and it is
  evaluated as any other option, the tool told which options it joins. A
  recommendation on a question with no options is sent as a proposal of its
  own, its text without its reasons, and has a Noul and a Score only. The
  run evaluates at two moments, never ahead of them:
  - **Before a flag takes a recommendation.** Each recommendation a flag
    would take is evaluated before the flag takes it, however many come at
    once. The run marks it **Must ask** when the recommended option's
    reading is below the run's threshold (0.70, below which a reading's
    letter is D or F, unless `--confidence-threshold` sets another): until
    the user picks one of Jev's three readings, the lowest of those asked of
    the Choice (asked in both orders), the Noul and the Score; or when the
    Noul on whether any option fits is below it; or when the tool gives no
    number (the key missing, TypeSafe unreachable or refusing, the month's
    cap reached).
  - **As it brings a question to the user.** Every question the run brings
    to the user with a recommendation, whether no flag covers it or a mark
    makes it wait, is put with its evaluation: each reading from 0.00 to
    1.00 with its letter (A 0.90 and up, B 0.80 to 0.89, C 0.70 to 0.79, D
    0.60 to 0.69, F below 0.60) and the model that gave it, and the one
    thing that would change it, as its author gave it, tagged with the
    author (`interviewer`, `planner`, or `run` for the run's own), and as
    Jev picks it among the facts, tagged `Jev`; when both name the same
    fact, it is one line with both tags. With one fact, Jev's line is that
    fact; with none, there is no Jev line. A recommendation evaluated
    before a flag would take it is put with that evaluation, not evaluated
    again. Of the questions put together that have no evaluation yet, the
    first five in the order put are evaluated and the rest are put with no
    number; a question put with no number says why. A question with no
    recommendation is put with no number.

  Every call counts against the tool's one cap of $5 a calendar month
  (UTC), whoever makes it.
- **Stops no flag removes.** Under any flags, the run still stops at:
  - a prompt with no recommendation: `rookie-dev`'s **Not done / blocked**
    list (step 4), a third failed `qa` pass (step 5), `BLOCKED — system
    unresolved` (step 6, task 6);
  - a prompt marked **Must ask**;
  - a move into or out of grade 4 at the step-1 check against the recorded
    grade, and an `ESCALATE — grade` that proposes grade 3 for a one-unit
    architecture. A mid-run escalation into grade 4 is not one: under
    `--accept-escalation` it goes on to the architecture, where
    `--no-signoff` decides whether the run waits (the flag's row above);
  - a working tree that is not clean (step 1);
  - the admin team's `needs-user` replies (its gate), which wait at its
    console. A failed publish is not one: the `land` replies `done` with
    `result.release.status` `failed`, and the team asks the user at its
    console whether to retry or drop it (step 7);
  - the harness's permission prompts.

  In a chain, each stops only its own sub-issue
  (R-1254 (Tracking issues and run modes) [1254-T3], **Halts**).
- **What a default leaves behind.** A prompt a flag answers is no halt: the run
  sends no `halted` or `resumed` for it, and no board-event fact, document or
  comment names the prompt, the flag or the default; the choice shows only as
  the design, the grade or the work it settles. The run keeps, for step 8, the
  **decisions taken by default**: each prompt, the options it offered, the
  recommendation taken with its readings (each with its letter, and the
  model that gave them), the flag that took it, and where the choice now
  shows.
- **Flags in force.** The step-1 report names the flags in force, with
  `--confidence-threshold`'s value. A handoff the run leaves with work
  unfinished names them, and a run that takes it up keeps them; flags named in
  the invocation that takes it up replace them. In a chain they apply to every
  sub-issue run (R-1254 (Tracking issues and run modes) [1254-T4], **Flags**).
- **`--confirm-before-land`.** Once step 6's tasks are done, before its final
  `document` event and the document-landing commit, the run halts and puts the
  decisions taken by default to the user (or says none was taken), as for any
  halt; its `halted` event names the landing as what waits, never a default.
  The user's answer lands the run as it stands, or names decisions to reopen:
  each goes back to the step that took it as the user's answer there, and the
  run resumes from that step, carrying forward what is still valid, as on an
  escalation.
- **`--no-implement`.** At grades 2 and 3, the run halts before each
  implementation pass it would start, for the user to build what the pass
  would, then takes the work up again from what it finds built (step 4,
  **Built by the user**). At grades 1 and 4 it has no effect, and the step-1
  report says so.

## Escalation — at any step
{"name":"Escalation — at any step","code":"G-S-RI-E","id":1257}

Any agent may report `ESCALATE — grade`: the work is bigger than its grade (a
grade-1 change needs code, a grade-2 fix changes public API or state, a grade-3
feature needs a second system). When one does, **stop**, relay the evidence and
the grade it proposes, and ask the user. On a new grade, resume from step 2 at
that grade, carrying forward whatever is still valid (the branch, any plan).
Never finish bigger work under a smaller grade, and never re-grade without the
user; `--accept-escalation` is the user's answer in advance (R-1256 (Prompt flags) [1256-T10]).
The same applies to the **diff check** in step 4.

A grade-1 run has no board until it escalates. On resuming at the new grade,
send `sized` first, as step 1 would have at that grade (the folder, the
grade, the baseline and the step the board starts at), with the escalation in
its `detail`, then go on from step 2; the `escalated` event is for a run that
already has a board.

## Halted — at any step
{"name":"Halted — at any step","code":"G-S-RI-H","id":1258}

A run is **halted** when nothing is being actioned. That is the whole test: no
kind of wait (a planner halt, a `qa` stop, a `needs-user` reply) halts a run by
itself.

- One action is being worked on and it waits on the user: nothing is being
  actioned, so the run is halted.
- Several lanes of work run in parallel and one item waits on the user: the
  other lanes are still being actioned, so there is no halt.
- Those lanes come to a stopping point and only the lane waiting on the user
  remains: nothing is being actioned, so the run is halted then.

Send the `halted` event when the run becomes halted, not when the wait begins
(see R-1264 (Plan-board events (grades 2–4, every run)) [1264-T1] below).

## 2. Plan — `planner` (grades 2–4)
{"name":"2. Plan — `planner` (grades 2–4)","code":"G-S-RI-PL","id":1259}

**Grade 1 skips this step.** The issue text is the spec.

Spawn `planner` with the repo-qualified issue reference (`<owner>/<repo>#<n>`),
the issue text, the confirmed **grade**, the topic branch step 1 created, and
the follow-ups the user put
inside this run (step 1, **Follow-ups**). For grade 2, pass
`model: "sonnet"`; grades 3 and 4 use the planner's own model. The planner
scales its pipeline to the grade (see R-1226 (Work grades) [1226-T1]) and writes
into the issue's folder under `docs/plans/` (see R-138 (Planning documents) [138-T4]).

A **grade-3 sub-issue of a grade-4 plan** gets the planner's detailed re-pass:
pass the parent issue reference and the path to its `architecture.md`. The
planner re-validates the unit's slice against the code as it is now, including
siblings that have landed, and writes a full implementation plan; steps 3–7
then implement it in the same run as for any grade-3 issue. A re-pass that
finds the parent architecture no longer fits halts with a proposed amendment —
relay it to the user and wait (`--no-signoff` approves it: R-1256 (Prompt flags) [1256-T11]).

At grade 3 the planner opens the plan step's stages on the board itself
(`plan-stage`, R-1264 (Plan-board events (grades 2–4, every run)) [1264-T2]): write, check/accept, write consequences
and report, after a sub-issue's re-pass, which the board opens with the
pass. At grade 4 it opens the architecture step's: write, which the board
opens at `researched`, again for a design sent back or reconsidered, then
check/accept and report; your sign-off opens the last, write consequences.
A halt keeps the stage it falls in. The report is the planner's `COMPLETE` (grade 3)
or `HALT — architecture` (grade 4), your relay of it and any halt it causes;
your `plan-accepted` closes it at grade 3, your `architecture-signed-off` at
grade 4, and `plan-accepted` closes write consequences. At your relay, read
the report's **Plan stages not sent** first: when it lists `report`, send
`plan-stage` `report` yourself, with the detail it gives and the relay's `at`;
then send each other stage it lists as a `late-update`; and only then
`halted`, `architecture-signed-off` or `plan-accepted`, whichever the report
leads to. `architecture-signed-off` and `plan-accepted` each carry a
`detail`: one plain sentence giving the result of the stage each closes. It
lands on the committed board, so "No internal names in committed content"
(above) holds for it. `plan-accepted` also carries the board verdicts block
of the planner's report that leads to it (`verdicts`, R-1264 (Plan-board events (grades 2–4, every run)) [1264-T3]):
the block of its last report, the one returned once the answers to whatever
it put to the user are folded in, so it rests on the plan as accepted. Copy
it as it stands, never editing it, and send no `verdicts` when that report
carries no block.

**`planner` halts and hands work back to you.** Its report leads with one of
these shapes; route on it:

- **`HALT — interview`** — it has questions about the user's intent that must
  be answered before any design happens. Relay the question list to the user
  **verbatim**, with the recommendations attached, and wait. Never answer on
  the user's behalf, and never pick the recommended option to keep things
  moving; a prompt flag that covers the halt is the user's answer given in
  advance (R-1256 (Prompt flags) [1256-T12]). Once the user answers, **resume the same planner** with
  `SendMessage` (its context is intact) carrying the answers — do not spawn a
  fresh `planner`, which would lose the interview and the research.
- **`HALT — research`** — research overturned an answer or raised a new
  decision. Relay it as for the interview and resume the same planner.
- **`HALT — architecture`** (grade 4) — the grand design needs sign-off. Relay
  the architecture document path, the decomposition, the proposed sub-issues,
  and any open decisions, sending first what its **Plan stages not sent**
  calls for (above); wait for the user to approve it, as proposed or with
  changes, or to have it reconsidered (`--no-signoff`: R-1256 (Prompt flags) [1256-T13]); then
  resume the same planner with `SendMessage`. An approval is the sign-off:
  send `architecture-signed-off` at it, before you resume the planner. A
  design to be reconsidered is no sign-off: send none, and the planner
  redrafts it and returns a new `HALT — architecture`.
- **`ESCALATE — grade`** — see R-1257 (Escalation — at any step) [1257-T2] above.
- **`COMPLETE`** — the plan is drafted (grades 2–3), or the architecture is
  signed off and the sub-issue list is final (grade 4). Continue to step 3.
- **`VERIFIED`** — the report on verifying an existing plan (below): route
  on its verdict as that paragraph says.
- **`RECONCILED`** — the reconcile-plan task is done (step 6, task 4).

A halt is not a failure and not a reason to fill in the gap yourself.

Always run this step for the issue at hand, even when a **broader/epic plan**
already exists that covers it as one item among several (e.g. a phase/epic
plan listing issues #46–#50). That parent plan is input for `planner`, not a
substitute for an issue-specific plan — pass it along as context, but still
have `planner` produce a plan for this issue's own scope at this issue's grade.

If instead an **issue-specific plan document already exists** for this exact
issue (its own doc, scoped to just this issue, not a multi-issue epic plan),
do not have `planner` redo the design from scratch. Spawn `planner` to
**verify** the existing draft instead: re-check its factual/codebase claims
against current `master` and sanity-check its design decisions, then report `VERIFIED`
with a verdict (`sound`, `needs edits` or `unsound`) plus any concrete
additions or modifications — not a rewritten plan
document. The verification runs no research and sends no `researched`; the
run's `sized` names `plan` as its next step, and its `detail` says it is
checking the existing plan and names the plan document it is based on (for
example "Checking the existing plan, `plan.md`, against master."): it is the
board's one signal of a verification
(R-1197 (3. Work in progress) [1197-T27], `wip.plan`). Only fall back
to a full replan if verification turns up the draft being unsound or badly
stale.

When this verification pass comes back with recommended additions or
modifications, **relay them to the user and wait for a decision before**
**having anything applied to the plan document.** Do not have `planner` (or
anyone) edit the plan file on the strength of its own recommendation alone —
the user may accept a delta, reject it in favor of an existing convention, or
want it applied differently. Only after the user decides, resume `planner`
to make the agreed edit (`--no-questions` decides in advance: R-1256 (Prompt flags) [1256-T14]).
The `plan-accepted` that follows carries the board verdicts block of the
planner's last report, as for any plan (above).

- If the returned **Considerations** list is non-empty, **stop**: relay it to
  the user and wait (`--no-questions`: R-1256 (Prompt flags) [1256-T15]). Do not guess a design.
  Once the user answers, resume the same planner with `SendMessage` carrying
  the answers, to fold them into the plan, and send `plan-accepted` when it
  returns `COMPLETE` with no Considerations left.
- Otherwise keep the plan document path (grades 2–3), or the architecture
  document path and the approved sub-issue list (grade 4), plus the recommended
  approach.

## 3. Branch — confirm the branch, `branch-cut`
{"name":"3. Branch — confirm the branch, `branch-cut`","code":"G-S-RI-B","id":1260}

Confirm the topic branch step 1 created: send the admin team a
`setup-branch` request with the issue reference, the **grade**, the `branch`
and the note "confirm only", and carry forward the name, base and head its
`done` reply reports. The team records the grade only if it changed since
step 1 (an escalation) and never creates the branch here: a `needs-rework`
reply means the branch does not exist and nothing was created. Then, at grades 2–4, send the `branch-cut` event with the
branch and the plan's stages (R-1264 (Plan-board events (grades 2–4, every run)) [1264-T4] below). A run whose branch
already exists still sends `branch-cut` after `plan-accepted`, with its stages.
Under `--no-implement`, step 4 opens with the pause (**Built by the user**).

**Grade 4:** go straight to step 6 (Document): its `prepare-landing` sync (no
bump), the confirmation that the architecture and `consequences.md` are final,
and its `state-boards` task, which draws the planned systems dashed.

## 4. Implement — `rookie-dev` (grades 1–3)
{"name":"4. Implement — `rookie-dev` (grades 1–3)","code":"G-S-RI-I","id":1261}

- **Grade 1:** spawn `rookie-dev` with the issue text as its spec, the work
  grade, and "comment and documentation changes only — no executable line may
  change; if the issue needs one, stop and report `ESCALATE — grade`; commit
  nothing".
- **Grade 2:** spawn `rookie-dev` with the plan document path, the grade,
  and "implement it on the current branch, **test-first**: write the regression
  test, run it and record it failing, then fix; commit nothing".
- **Grade 3:** spawn `rookie-dev` with the plan document path, the grade,
  and "implement it on the current branch; commit nothing".
- **Grades 2–3, a plan with a stage table:** also give `rookie-dev` the fields
  its board events need (R-1153 (Board events (when you run inside a /resolve-issue run)) [1153-T3]).

**Built by the user (`--no-implement`, grades 2 and 3).** The run starts no
implementation pass before the user has built: it pauses first, and spawns
`rookie-dev` only for what the user leaves.

- **When it pauses.** Before the first build, once step 3 has sent
  `branch-cut`; after a re-plan an escalation sends the run back to; before a
  re-pass on a **Not done / blocked** list, once the plan's re-pass has
  settled it; and before each fix pass of step 5, the on-the-spot pass for
  minor fixes and a remediation pass alike. Building what the user left,
  right after the check (below), is the same pass and brings no second
  pause. The Document step's passes change documents and do not pause.
- **The pause.** Write the run's handoff (R-1128 (Session handoffs) [1128-T6]),
  since the session may stop while it waits: the pause, what
  the pass would build, the flags in force, the plan document, the branch,
  its base, any worktree and the run's last request id. Tell the user, in
  the run's session, where to build (the checkout, or the worktree's path),
  what the pass would build
  (the plan's stages, the items the re-passed plan settles, or the review's
  fixes), and that their commits on the branch are theirs to make and are
  read as part of the change. At the first build of a grade-2 fix, add that
  the plan's regression test comes first, and that its failing run before
  the fix, when kept, goes in the word that hands the work back. Send
  `halted` once the run is halted (R-1258 (Halted — at any step) [1258-T1]), with
  `waitingOn` what the pass would build ("the implementation of the plan",
  "the fixes the review asks for"), never the flag. Where a plan re-pass
  gates part of the fixes (step 5), one pause covers them all: the user may
  make the rest at once, and the run tells them when the re-pass has settled
  the others; it is halted once the re-pass ends.
- **Taking it up.** The run takes the work up on the user's word in its own
  session, or as a new run on the issue that reads the handoff (step 1,
  **Handoff**, which sets `restarted`). Either way, send `resumed` with the
  gist of the user's word, clear the handoff, then:
  1. **The check.** Spawn `rookie-dev` with the plan document path, the
     grade, what the pass was to build, the change set as it stands (`git
     diff --merge-base <base-branch> --stat`, the untracked files from `git
     status --porcelain`, and the commits on the branch past its base, `git
     log <base-branch>..HEAD`) and "what the pass was to build is in place in
     whole, in part or not at all: change nothing and send no board event;
     report each stage of the plan's stage table (each file-by-file item,
     where it has none; each fix, at a fix pass) as built, partly built (what
     is in place and what is left) or not started, with `path:line`
     evidence, and each deviation from the plan".
  2. **The record.** For each stage reported built, oldest first, send its
     `late-update` (R-1264 (Plan-board events (grades 2–4, every run)) [1264-T5] below): the board draws it done with
     no time. At a fix pass with every fix made, send the event the pass
     would end with, an `implementation-stage` with `remediation`, its fixes
     done. Put each deviation to the user for its reasoning, one halt for
     them all; it carries no recommendation, so it waits under any flag.
  3. **The rest.** Where there is a deviation to log or something left,
     resume the same `rookie-dev` with `SendMessage`: to log each deviation
     in `final-implementation.md`, with the reasoning the user gave, and to
     build the rest of what the pass was to build on what is in place, as the
     grade's brief above says, changing nothing in place save as the plan
     requires, and reporting a clash between the plan and what is in place
     under **Not done / blocked**; at grade 2, with the fix already in place,
     it runs the regression test against the base and records that failing
     run instead (its brief's grade-2 rule for a fix built before its test). It sends the board events of what it builds, as on any
     build.

  Then the rest of this step applies as to any build: a **Not done /
  blocked** list, an escalation, and the diff check over the whole change
  set, the user's part included. At a fix pass, the rest of step 5 applies
  instead.
- **The commit.** Once `rookie-dev` has built what the user left, with no
  **Not done / blocked** list and no escalation, and after the diff check
  (at a fix pass, before the next `qa` pass or step 6), send the admin team
  a `commit` request (the `admin-team` skill) with the issue, the branch,
  the worktree and `paths`, every path of the change set not yet committed
  (the code and tests, what the user left uncommitted, and the plan
  documents), and wait for its `done`. The team scans it as any commit; a
  find is reworded and the request resent. With nothing built after the
  check, nothing is committed here: what is uncommitted rides the next such
  commit, or the code-landing commit (step 6, task 0).

**Steps laid out during a stage.** The run may add steps to a stage in the
plan's stage table, or nest steps under one of its steps, when they only lay
out work the plan already holds; anything else goes back to `planner` for a
re-pass. Either way it then sends `implementation-stage`
(R-1264 (Plan-board events (grades 2–4, every run)) [1264-T6] below).

Then:

- If its report has a **Not done / blocked** list, **stop**: relay it and offer
  the user either one `planner` re-pass to resolve the gap or to hand back as
  is. Do not fill in the missing design yourself.
- If it reports `ESCALATE — grade`, see R-1257 (Escalation — at any step) [1257-T3].
- **Diff check.** Run `git diff --merge-base <base-branch> --stat`, with the
  untracked files from `git status --porcelain`, and read the diff against
  the grade: grade 1 touches only comments, KDoc and Markdown; grade 2 changes
  no public signature, persisted or shared state, or wire format, and stays in
  one component; grade 3 stays inside one system. If the diff crosses its
  grade, **stop and ask the user** with the evidence, as for an escalation
  (`--accept-escalation`: R-1256 (Prompt flags) [1256-T16]).

## 5. QA — `qa` (grades 1–3)
{"name":"5. QA — `qa` (grades 1–3)","code":"G-S-RI-Q","id":1262}

Spawn `qa` with `grade:<N>` over the change set (`git diff --merge-base
<base-branch>` plus untracked files), the plan document path (or, for grade 1,
the issue text) and, for grade 2, the recorded fail-before/pass-after test
run: `rookie-dev`'s or, for a fix the user built (step 4, **Built by the
user**), the one the user gave; for a fix the user
built before its test, the run against the base that `rookie-dev` recorded. QA
gates the **tests and the code** only — the test-inspector and the code-reviewer
(grade 1: the code-reviewer alone, checking that the diff is comments and
documentation only and matches the issue); documentation is reviewed in step 6.
Keep its gate verdict, the test-inspector **Test run** block, the code review,
and the path to the visual test report. At grades 2–3, just before each pass,
this one and every re-run, send the `qa-pass` event with `verdict: "running"`
(R-1264 (Plan-board events (grades 2–4, every run)) [1264-T7] below).

- **PASS** -> step 6.
- **CHANGES REQUESTED, every fix minor** — each is easily made and has no
  fallout: a misplaced or misnamed test, a small mechanical code fix that
  changes no behaviour, public API or design. Route on the tags in the
  report's **Severity** section; an untagged finding is `other`. Fix them on
  the spot (a short `rookie-dev` pass), then re-run the change's own tests
  (the test-inspector's run, not a full `qa` pass). If they pass, record what
  was fixed for step 8 and go on to step 6 **without another `qa` pass**; if
  they fail, the fixes were not minor after all: go on as for a remediation
  pass (below), which counts toward the three `qa` passes.
- **CHANGES REQUESTED, otherwise** -> do a remediation pass: `rookie-dev` for a
  code or test gap; `planner` then `rookie-dev` if the plan itself is wrong.
  When the plan re-pass gates only part of the fixes, split them: the fixes
  the re-pass could change wait for it, and the rest go to `rookie-dev` at
  once, beside the re-pass (the board shows both sub-steps current). Judge
  the split each time; when in doubt, a fix waits.
  Then re-run `qa`, without asking the user. **At most three `qa` passes** in
  all, so at most two remediation loops; a pass whose fixes are all minor ends
  the loop as above. If the third pass still fails, stop and hand the user the
  findings, the report path, and the branch as it stands.

Under `--no-implement`, each fix pass, on the spot or a remediation, opens
with the pause and ends with the commit of step 4, **Built by the user**.

## 6. Document (every grade)
{"name":"6. Document (every grade)","code":"G-S-RI-D","id":1263}

Runs after the last `qa` verdict — `PASS`, or `CHANGES REQUESTED` with every
fix minor and fixed on the spot — and at grade 4 straight after step 3. From
its first task on, only documents change on the branch, and the Dokka
configuration a level-2 documentation finding needs at grades 2–3 (task 2). Report it on the issue
board with the `document` event (see R-1264 (Plan-board events (grades 2–4, every run)) [1264-T8] below): send it when
the step starts and at every task change, so each task's state stays current,
with `tasks` giving the id, name and state of every task the grade and the
repository apply to; a task they do not, such as the Dokka check where Dokka
is not used, stays out of the list and does not count. The tasks, in this
order (the grades that skip one are named on it), which follows the
documentation levels: the inline documentation and the API reference (tasks 1
to 3), then the plan documents, README and CHANGELOG (tasks 4 and 5), then the
boards (task 6):

0. **Open — `admin team`: `prepare-landing`.** Send a `prepare-landing` request
   (the `admin-team` skill) with the fields a `land` carries: the issue, the
   **grade**, the branch and worktree, the change set (`paths`), the `qa`
   verdict as the `qa` field of R-1250 (A request) [1250-T5] writes it
   (`NONE` for grade 4), `publish` (true only if the user asked for a publish
   this run). The team's executor commits the change set,
   syncs the branch with its base (a merge, the repository's way), decides
   and commits the version bump the grade calls for (none at grades 1 and 4),
   and replies `done` with the head sha, `result.head` — the **code-landing
   commit** — and `result.versions`, one `<module>:<version>` entry per module
   the bump moved, empty when no version moved. Carry both forward: every
   state board is stamped at the sha, and task 5 files the CHANGELOG entry
   under the versions.
   **A sync that merged base commits is re-tested.** Note the branch's head
   before you send the request. When the sync merged the base into the branch
   (`git log --merges --format=%H <noted head>..<result.head>` lists a merge),
   re-run the change's own tests on the merged head (the test-inspector's run,
   as for a conflict below) before task 1, even though the merge had no
   conflict: the `qa` verdict was given before the base's commits were in. A
   failure stops the run: relay the failing tests, the merge and the branch to
   the user, since from here on only documents change on the branch.
   A `needs-rework` reply with `result.overlap` means a conflict the team
   cannot resolve itself, in the files it names: re-verify with the change's
   own tests (the test-inspector's run), and `qa` if the conflict touches
   code the change
   altered, fix what breaks, then resend the same `id` with `attempt + 1` and
   the fresh `qa` verdict. A `needs-rework` reply with `result.conflicts` means
   a `README.md` or `CHANGELOG.md` conflict with the merge left open: fix the
   markers in those files in the worktree and resend the same `id` with
   `attempt + 1`; the team's executor finishes the merge.
   A `done` reply can carry `result.overlap` too: files both the base and
   the branch changed that merged cleanly. That is information, not a
   conflict, and nothing is resent for it.
1. **Documentation review** (grades 1–3). Spawn `documentation-reviewer` over
   the change set (`git diff --merge-base <base-branch>` plus untracked
   files). It reviews the inline
   documentation (documentation level 1) before the generated API reference
   (documentation level 2), and reports findings only; keep its report.
2. **Reconcile documentation** (grades 1–3). Spawn `rookie-dev` for a short
   pass that applies the findings to the inline documentation (KDoc, line
   comments), to any document the findings name and, for a level-2 finding,
   to the Dokka configuration it names (grades 2–3), changing **no
   behaviour, API or test**. Grade 1 changes no build file, so at grade 1 a
   finding that needs a Dokka configuration change is an `ESCALATE — grade`
   (**Escalation — at any step**). Then spawn `documentation-reviewer` once more, over the same
   change set (`git diff --merge-base <base-branch>` plus untracked files),
   which now holds the reconcile's edits. Findings left
   after that second review are fixed on the spot (a short `rookie-dev` pass,
   or wording directly) with no further review.
3. **Dokka check** (grades 1–3, only where the repository applies the
   `org.jetbrains.dokka` plugin in a build file or convention plugin). Run the repository's Dokka task — `dokkaGenerate`
   (or the `dokkaGeneratePublicationHtml` the repository's CI runs) under
   Dokka 2, `dokkaHtml` under Dokka 1. It must complete cleanly: no warnings,
   none about undocumented public API or unresolved KDoc links among them.
   Nothing from it is committed; its output is build output. A failure goes
   back to task 2, then the check runs again.
4. **Reconcile plan** (grades 2–4). Resume the **same `planner`** with
   `SendMessage` (its context is intact) to reconcile the plan with the build,
   per its "When resumed in the Document step's reconcile-plan task"
   paragraph: `final-implementation.md` (the state of the build, not the run's
   steps: no qa pass or remediation named in it; every deviation from the plan,
   with its secondary links), `consequences.md` (the known gaps the build leaves open,
   the outcome of the plan's assumptions and follow-ups, the sibling units), the
   earlier plan's `consequences.md` for a fix to earlier work, the parent's link
   line for a sub-issue, the "did not hold in the build" notes in
   `research/README.md`, and every open point this run raised settled — as a
   deviation in `final-implementation.md`, or as a follow-up or known gap in
   `consequences.md`. **No open point is committed open**, whatever raised it.
   The planner returns `RECONCILED`, listing the documents it reconciled
   and where each open point was settled; one it lists as unsettled goes
   back to it before task 5.
   At **grade 4** the planner wrote `consequences.md` at sign-off; the task only
   confirms the architecture and `consequences.md` are final.
5. **README and CHANGELOG** (grades 1–3). Spawn `rookie-dev` for a short pass
   from the plan's **Documentation impact** section and the as-built record
   (`final-implementation.md`): the README delta R-135 (READMEs and CHANGELOGs) [135-T5]
   calls for, proportional (none when the change leaves
   the project's external shape as it was), and a CHANGELOG entry in the Keep a
   Changelog layout (`### Added` / `### Changed` / `### Fixed` / `### Removed`
   / `### Deprecated` / `### Security`) — under `## [X.Y.Z] - <date>` when
   `prepare-landing` bumped a version (pass `rookie-dev` the entries of its
   `done` reply's `result.versions`), else under `## [Unreleased]` — creating
   `CHANGELOG.md` if the repository has none. **Grade 1** updates the README
   only, no CHANGELOG entry.
6. **State boards — `admin team`: `state-boards`.** Send a `state-boards`
   request with the issue, the **grade**, the branch and worktree, the
   systems the change touched and the code-landing sha. The team's presenter
   builds, on the branch: the changed systems' state boards as built, the
   supersystem and repository state boards, `systems.json`, the README's
   dashboard pointer, the template splice, the tracking board re-embed and the
   repository work board, all stamped "as-is at `<branch>` @ `<code-landing
   sha>`"; at grade 4 the planned systems drawn dashed. The team raises the
   issue board's `state-boards` step itself, also making the commit task
   (`document-landing`) current, and replies `done` with the paths. At
   **grade 1**, which has no issue board, the team raises no step: it first
   seeds the repository's pending corrections onto the branch, and the reply's
   paths include them.
   A reply reporting `BLOCKED — system unresolved`: **stop** and ask the user
   which system the work belongs to; resend the same `id` with `attempt + 1`
   and the answer.

Then the **document-landing commit**. First finish any task that is truly
unfinished (and, under `--confirm-before-land`, halt: R-1256 (Prompt flags) [1256-T17]), then
send the final `document` event, with each task in its true
state, and wait for its `done` before sending the `commit`: the team commits
nothing while another task on the issue board is not done (a grade-1 run has
no issue board, so it sends no such event and the check does not apply). Then
send a `commit` request carrying every document the step wrote or changed (the
reconciled plan documents, the README and CHANGELOG), any Dokka configuration
task 2 changed, the issue's board files,
its tracking board's, the repository work board, the state-board files and
every other path the `state-boards` reply names (at grade 1, the boards seeded
onto the branch); the executor splits them per its guidelines, `docs:` type, and the Dokka
configuration as its own `build:` commit. Its `done` reply's
sha is the **document-landing commit**. The team closes the board's commit task
before it commits; send no `document` event after the `commit` request, because
it would dirty the worktree, save the one the reply below calls for. A
`needs-rework` with `result.unfinished` means another task on the board is not
done, naming each, and nothing was committed: finish any that is truly
unfinished, send a `document` event with their true states, wait for its
`done`, then resend the same `id` with `attempt + 1`. A
`needs-rework` with `result.finds` means a file names the pipeline or a work
grade: reword each `file:line`, with its `sayInstead` where it fits and by hand
where it is `null` (or have the agent that wrote it reword it), and resend the
same `id` with `attempt + 1`. Then step 7.

The presenter is not a pipeline step: it runs as a service of the `admin team`
session, building the state boards on the run's `state-boards` request (task 6)
and keeping the **issue board** true from the `plan-board` events you send at
each step transition (see R-1264 (Plan-board events (grades 2–4, every run)) [1264-T9] below).

## Plan-board events (grades 2–4, every run)
{"name":"Plan-board events (grades 2–4, every run)","code":"G-S-RI-PE","id":1264}

At each of these moments send the admin team a `plan-board` request (the
`admin-team` skill; fire-and-forget) with the `event` and the facts you have.
The presenter keeps the issue's board — `docs/plans/<…>/<issue>-<slug>/dashboard.html`
— and the repository work board true from it. Grade 1 has no plan folder and
sends none.

| Moment | `event` | Facts |
|--------|---------|-------|
| Step 1 sized (the run's first action after sizing), or a grade-1 run resumed at a higher grade (its first action there: **Escalation — at any step**) | `sized` | the request's `folder` and `grade`, and in `facts`: `baseline`, the baseline sha; `systems`, the issue's systems if known; `step`, the step the board starts at (`interview`, `research` or `plan`); when the run verifies an existing plan (step 2), a `detail` saying it is checking the existing plan and naming the plan document it is based on |
| The run is halted (see R-1258 (Halted — at any step) [1258-T2]) | `halted` | what waits on the user; for every question it puts to the user, in any step, `questions`: each question's text (and its options, if any); then `resumed` with the answer's gist |
| Research questions being drafted (sent by the planner itself) | `research-planning` | `drafted`: questions drafted so far |
| A research batch spawned (sent by the planner itself) | `research-started` | `researching`: per question, its slug and the board Row ids it bears on (`[]` for none) |
| A researcher returned (sent by the planner itself) | `research-returned` | `returned`: the question slug and its findings path |
| Verification of the findings starts (sent by the planner itself) | `verification-started` | — |
| Research verified, or nothing to research (sent by the planner itself, when R-10108 (2.2 Research) [10108-T1], "Board events during research", says) | `researched` | the research README path; none when nothing was researched |
| Grade-4 sign-off: the user approves the architecture, as proposed or with changes (step 2); it closes the architecture stage report and opens write consequences, the board staying at its architecture step until `plan-accepted` | `architecture-signed-off` | the architecture path, the approved unit list; `detail`: one plain sentence giving the result of the stage it closes |
| A plan stage opens, on a grade-3 plan a `plan-writer` drafts, or an architecture stage at grade 4 (sent by the planner itself, when R-10111 (Board events at the plan step) [10111-T6] says; `report` by the run where step 2 says) | `plan-stage` | `stage`: the stage it opens (`write`, `check`, `consequences` or `report`, or the pass's first stage to go back to it, `re-pass` on a sub-issue; at grade 4 `write`, `check` or `report`); `detail`: one plain sentence giving the result of the stage it closes |
| A plan or architecture stage passed over, recorded late with no time (sent by the planner itself for one it finds it passed over, and by the run for those step 2 says, never `report`); an implementation stage the check found built during an implementation pause (sent by the run: step 4, **Built by the user**) | `late-update` | `event`: `plan-stage`, or `implementation-stage` for an implementation stage, which also carries `stages`, every stage's id and name with its state as it then stands; `stage`: the stage; `detail`: one plain sentence giving its result; no `at` |
| The plan accepted: planner COMPLETE, once whatever its report put to the user is answered (step 2); at grade 4 it closes write consequences | `plan-accepted` | the plan path, consequences path; `verdicts`: the board verdicts block of the planner's report that leads to the event, copied as it stands (step 2; R-10120 (The board verdicts block) [10120-T5]), left out when the report carries none; `detail`: one plain sentence giving the result of the stage it closes |
| Step 3 done | `branch-cut` | branch, worktree, `stages`: every stage of the plan, its id and name |
| A stage of the plan's stage table ends; each rookie-dev report on a plan without one, and each remediation report | `implementation-stage` | the stage, `stages`: every stage's id and name with its state (`done`, `current`, `todo`), `final-implementation.md` path, deviations; a closing check stage's entry in `stages` also carries `result` (`passed` or `failed`), and the stage's report goes in `detail`, as its end report, written by whoever carries the stage out; during a remediation loop also `remediation`: the qa pass it answers, the route (`on-the-spot` / `remediation` / `re-plan-then-remediation`) and its sub-steps with their state; `tests`: the test classes the stage added or amended (`added`/`amended`: class, module, testSet, path, tests, rows). It names no `step`. A stage's end is sent by `rookie-dev` for the stages it builds (R-1153 (Board events (when you run inside a /resolve-issue run)) [1153-T4]), and by the run for a stage it carries out itself, when the stage ends and before its next request. When `rookie-dev` returns, the run sends no `implementation-stage` for a stage it reported: only the events its report lists under **Events not sent**, and its own (a remediation's report, a halt, an escalation) |
| The plan's stage table revised while a stage runs (steps added, or a step given steps of its own) | `implementation-stage` | `stages` as they stand, none closed, so the board reads the revised table and its nested steps; `detail`, the run's latest report. It names no `step` |
| Each step the plan's stage table names completes, at any depth (one event per step, however long the list) | `step-complete` | `stage`, the stage's id; `stepId`, the step's id; no `detail` and no report. It names no `step`. The run sends it for a step it carries out itself, when the step completes and before its next request; `rookie-dev` sends it for its own (R-1153 (Board events (when you run inside a /resolve-issue run)) [1153-T5]), and the run sends only those its report lists under **Events not sent**, once it returns |
| Just before each `qa` pass is spawned | `qa-pass` | `qa: {pass: N, verdict: "running"}`, `at` |
| Each qa verdict | `qa-pass` | pass number, verdict, finding counts by kind (test, code) and by `severity` (`minor` — easily made, no fallout — and `other`), the route step 5 takes from them, `rows`: the board Row ids the findings touch, report path; `tests`: what the qa run ran (`ran`: class, module, passed, failed, skipped) and the counts of the untouched modules' tests (`other.byModule`) from the test-inspector report |
| Step 6 starts, each task change in it, and once more before the document-landing commit | `document` | `tasks`: every applicable task's id and name with its state (`done`, `current`, `todo`), like `implementation-stage`'s `stages` — ids `documentation-review`, `reconcile-documentation`, `dokka-check`, `reconcile-plan`, `readme-changelog`, `state-boards` (the board adds `document-landing`, which the run need not send); once `prepare-landing` replied, the code-landing sha |
| An escalation | `escalated` | the proposed grade and evidence |
| The run is abandoned | `cancelled` | the reason |

**Progress reviews.** Every agent in this run's tree writes a progress note every 10 minutes
it runs (its agent file, "Progress review every 10 minutes"):
`docs/plans/.live/progress/<issue>/<name>.js` in the checkout, git-ignored, deleted when the
agent finishes. The board's step Panel shows the notes live; they need no event. When you
brief a subagent, give it the issue number so it can name the file.

On **every** event but `late-update` also send `at` (the ISO time the moment
happened, so a queued event keeps its true time; read it from the clock with
`date -u +%FT%TZ` at that moment, never rounded or estimated), and `open`
whenever an open point is raised or resolved:
`[{text, raised, ref?, resolved?}]` — e.g. a plan inconsistency the
implementer raises for the planner, or an item left to the maintainer; read
`raised` and `resolved` from the clock the same way, at the moment the point is
raised or resolved. During a remediation loop, `implementation-stage` also
carries `rows`: the board Row ids the fixes touch.

**Correcting your own record.** The run corrects its own events on its own
board, never the team's, through two more events: `retime` for an event's
recorded time, until it sends `land`, and `reword` for its recorded text, until
the document-landing commit. When the team's reply says the arrival check
replaced an event's `at`, send a `retime` with your own clock reading and the
reason. Their facts and limits: R-10138 (`plan-board` fields) [10138-T1]. The
implementer and the planner may each correct the board events they sent
themselves, the same two ways
(R-1153 (Board events (when you run inside a /resolve-issue run)) [1153-T6]; R-10108 (2.2 Research) [10108-T2],
"Board events during research"); the team's reply to one lands in your
conversation, as every reply to a subagent's request does
(R-1272 (6. Subagents) [1272-T1]).

The team raises the issue board's `state-boards` step itself inside the
`state-boards` request of step 6, the commit task (`document-landing`) inside
that request and the `commit` after it, and `landed` itself inside `land`; the
board's landing steps are `landing → merge → landed`. When the presenter fixes
a defect in the `dashboards` skill during any of this, the team syncs those
files to the `.github` mirror itself; step 8 mentions them if the `done`
reply lists them.

**Boards at the start of a run.** When a run is sized, the team lays its
board in seconds, so it can be viewed as the work begins, with its Gap and
Considered filled behind it; no board is laid ahead of a run. It also seeds the
run's boards with the previous landing's landed state — the parent tracking board
(its filed units, its unit landed, the next one up) and the previously landed sibling's issue
board as `landed` — from the main checkout's live view, so the run's branch
carries them and they ride its document-landing commit. A grade-1 run sends no
`sized` unless it escalates (**Escalation — at any step**), and its landing carries the repository's pending corrections all the
same: the team seeds them onto its branch when it accepts its `state-boards`
request, and the document-landing commit carries the paths the reply names
(R-10127 (Board lanes) [10127-T9], Seeding). There is no separate corrections work
in any landing.

## 7. Land it — `admin team`: `land`
{"name":"7. Land it — `admin team`: `land`","code":"G-S-RI-L","id":1265}

Under `--confirm-before-land`, the run has already halted once before the
document-landing commit (R-1256 (Prompt flags) [1256-T18]). The change set is already committed: the code-landing commit (step 6, task 0)
and the document-landing commit (end of step 6). Send the admin team a `land`
request with the issue, the **grade**, the branch and worktree, the change set
(`paths`, as for `prepare-landing`), the code-landing sha (`head`), the `qa` verdict as for `prepare-landing` (step 6,
task 0), the plan or architecture document, every `.md` file created or
updated this run (for the resolution comment's links), and `publish: true`
only if **the user asked for a
publish this run** (it lets the release use the budget's reserve; every
version-bumping landing is considered for release regardless). The team:
checks the base has not moved since the `prepare-landing` sync (if it has, it
re-syncs; `needs-rework` on a conflict it cannot resolve itself); opens the PR, whose closing
keywords also close the issue's tracking issue when this landing closes the last of its
open sub-issues, and each tracking issue above it that closes in turn
(R-1254 (Tracking issues and run modes) [1254-T5], **The end of a chain**; `result.tracking`); merges; posts the
**issue-resolution comment** (steps taken + links to any plan/design docs); deletes the branch and any worktree
it allocated; considers the release — its publisher releases a moved
published-module version to Maven Central when the monthly budget allows
(`result.release.status` in the reply: `published`, `deferred`, `failed` or `none`);
and shows the landed state in the live view. No board commit and no version
bump happen in the land. Wait for the reply: a `needs-rework` means
a conflict the team cannot resolve itself — re-verify and resend the same
`id` with
`attempt + 1` (with `result.conflicts`, fix the markers as in step 6, task 0);
a `needs-user` means a gate is waiting on the user at the team's console.
A clean re-sync inside the `land` merges new base commits with no re-test (the
team never runs a change's tests); the repository's required CI checks on the
pull request are the only guard there, so say so in step 8 when the reply
reports a re-sync.

**Grade 4** lands the planning documents only: a `docs:` PR that says
`Refs #<n>` — never `Closes` — and no version bump. After the `done` reply,
send a `file-sub-issues` request with the **user-approved** list and
`approval`: `sign-off`, or `no-signoff` when the flag approved it: the team
files each as a sub-issue of this issue, records its proposed grade in its own state (never on GitHub), and
its landing-order dependencies as *blocked by* links, labels this issue
`type: tracking`, and adds a comment listing the sub-issues. The issue stays
open until the landing of its last sub-issue closes it
(R-1254 (Tracking issues and run modes) [1254-T6], **The end of a chain**). If the user has not approved the list,
neither at the sign-off nor in advance with `--no-signoff` (R-1256 (Prompt flags) [1256-T19]),
send nothing and the list goes back to the user.

- Relay the `done` reply's **result** as-is.
- Surface a `needs-user` reply to the user: a gate waits at the team's
  console.
- A `done` reply whose `result.release.status` is `failed` has landed the
  change; only the publish failed. Tell the user, with the reply's reason,
  that the team asks at its console whether to retry or drop it; the run
  sends nothing more about it.
- Any downstream-consumer coordination the executor flagged rather than filed
  is in the result.
- Do not re-run or second-guess the team's completed steps.
- **An upstream defect.** The land files no issue. When the work exposed a
  defect in a repository this project depends on (upstream), send the admin
  team a `file-issue` request after the `done` reply: `github`, the
  repository the fix belongs in; `title` and `body`, the problem and a
  proposed fix; `surfacedIn`, this repository and issue (`owner/repo#n`).
  Its `done` carries `result.issue` and `result.filed` (`false` when an open
  issue already covers it). A defect in a downstream consumer is never filed
  (step 8).

## 8. Report
{"name":"8. Report","code":"G-S-RI-R","id":1266}

- The issue, its **grade**, and whether it is now **resolved**, a **step
  taken** (with what remains), or — grade 4 — **planned**, with the sub-issues
  filed and their grades.
- For a sub-issue, the tracking issues its landing closed (`result.tracking`),
  or none.
- The plan or architecture document and any other `.md` files, with their
  merged links.
- Under `--no-implement`, what each implementation check found (each stage
  or fix built, partly built or not started) and what the run built after it.
- The `qa` verdict, the code review's verdict, and the visual test-report path.
- The documentation review's final verdict, the Dokka check's result where it
  ran, and the README and CHANGELOG changes (or that none was needed).
- The code-landing and document-landing commits, by sha.
- The dashboards `presenter` created or updated, with their merged links, and
  anything it reported as not shown.
- The commits / PR / merge / issue comment that landed, by reference, and any
  upstream issue the run's `file-issue` filed, or the open one it found
  (`result.issue`, `result.filed`).
- The release outcome from `result.release`: published (coordinates, tags,
  release URLs), deferred (reason and the month's usage), failed, or none.
- Anything handed back to the user: `rookie-dev` blockers, escalations,
  unresolved planner open decisions, a failed publish waiting on the user's
  retry or drop at the admin team's console, and any downstream-consumer
  coordination the land's result flagged.
- The **decisions taken by default** under the run's prompt flags, each as
  R-1256 (Prompt flags) [1256-T20] lists it, its readings included, or that none was taken. They stay in this report:
  never on a board or in a document.
- If the work exposed a defect in a repo that *consumes* the project (downstream),
  report it as coordination — do not file it: `file-issue` files upstream
  only (step 7).

A run that finishes (resolved, a step taken, or planned) leaves a handoff,
`~/.claude/handoffs/<owner>-<repo>-<issue>.md`, only when something it leaves
cannot be committed: the second kind R-1128 (Session handoffs) [1128-T7]
describes, holding only that and pointing at the run's
`consequences.md`, where every follow-up that can be committed is.

Do not start a second issue. One issue per `/resolve-issue` — except in the
`consecutive` and `concurrent` modes above, which work every sub-issue of one
planned tracking issue (each in a member of its own).
