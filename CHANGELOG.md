# Changelog

All notable changes to this project are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Changed

- The `architect` agent runs on Fable at max effort, set in its own file. The planner no
  longer passes it a model and no longer falls back to Opus: a Fable usage or rate limit
  stops the architecture step, and the planner reports that it waits on the limit.

### Added

- The rule checker reads a level the register declares under a root, a segment with no folder,
  file or id (`"levels"`), a folder of another repository (a repository's `"folders"`), and a
  file of a third repository in that folder, as `Structure.md` states them under Files and
  folders.
- The `resolve-issue` skill has a contract check, `scripts/contract-check.js`: it checks that
  every request, plan-board event, reply status, `result` field and report word the skill
  names exists in the admin team protocol, the team's documents or the agent briefs, and warns
  about a report word a spawned agent sends that the skill never names.
- The `documentation-reviewer` agent runs on Haiku and reviews every file in two passes, the
  first at medium effort and the second at extra high, and reports every finding with the pass
  that found it and the effort delta between the passes. A `resolve-issue` run sends both
  documentation reviews' deltas to the admin team as one `log-hook`.

### Fixed

- The admin team's land no longer deletes the branch before the merge is confirmed: a failed
  step stops it with a `stopped` reply that says how far it got, a retry reuses the open pull
  request, and a land that merged still gets its release consideration and landed view.
- A job that went to the user (`needs-user`) is finished by recording the user's answer on the
  same job, which settles its follow-up parts; a failed publish is recorded `done` with
  `result.release.status` `failed`, as the team's guidance already said.
- The desk no longer records a worker's report as `done` when its `json:` line is missing,
  does not parse or names an unknown reply word, and a request it cannot read is rejected under
  the id the sender gave, which the reply reader now always shows to its sender.
- A job whose `dependsOn` issues are still open can wait (`desk.js wait-dependency`) while its
  lane runs the next job, instead of holding the lane.
- `desk.js --dry` no longer runs `apply-event.js`.
- Work orders mark the request as quoted data; the desk checks a plan's procedure line by line
  at intake and pins a procedure file by its sha256; the team's settings add deny rules for
  reordered force pushes, repository deletes and visibility changes, and allow `curl` only for
  Maven Central's read-only listings.
- Text the team posts to GitHub is scanned for secrets and internal names first, and a `body`
  given as a path is read only from the request's worktree or repository or the team's work
  folder.
- The publisher builds and uploads from a detached worktree at the merge commit, and creates the
  tag before the upload, so a deferred release ships the code its tag names.
- A release whose issue was written outside the repository's owners, members and collaborators
  waits for the user's yes, `publish: true` counts only with the user's own yes, and
  `resolve-issue` asks the user before it works on such an issue.
- An `idea` from another session is at most 300 characters with no link or address, and lands
  only after the user's yes at the team's console.
- Every route to a `mirror-sync` copies exactly the files listed, each by its own path, and
  only from a job that ended `done`.
- The resolve-issue pipeline reads a tracking issue's sub-issues and blockers through
  `gh api graphql`, since `gh issue view --json` offers no `subIssues`, `blockedBy` or
  `parent` field; the dashboards' system rules and the presenter read them the same way.
- The resolve-issue pipeline re-runs the change's tests when the `prepare-landing` sync merged
  base commits, re-runs them after on-the-spot minor fixes, routes on a `minor`/`other` tag
  that QA now gives each finding, sends `issue` and `paths` with `land`, and proves a grade-2
  fix the user built before its test by running the test against the base.

### Changed

- `resolve-issue` keeps its steps in `SKILL.md` and moves three sets of rules to files it reads
  only when they apply: `chains/RULES.md` (tracking issues, run modes, chain members),
  `flags/RULES.md` (prompt flags) and `board-events/RULES.md` (plan-board events, grades 2–4).
  `SKILL.md` drops from about 83 KB to about 52 KB; the rules keep their ids.
- A `land` waits for the pull request's checks before it merges. A failed or cancelled check
  merges nothing and replies `needs-rework` with `result.checks`; the run fixes it and resends.
- The rule checker no longer reads the register's list of files not yet converted
  (`"notConverted"`): every registered file is read whole, and a register that still holds the
  key is refused.
- The rule checker's `--write` retires the own id of a pointer that is gone, or repointed at
  another target, on its target's list (`{ "by": <its new id> }`, or `{ "by": null }`), where
  it took the id off the list; a retired id is never given again, and `--pointers-at` lists the
  ids retired on a list with what replaced them.

### Fixed

- The resolve-issue pipeline routes a failed publish as the `done` reply it is
  (`result.release.status` `failed`), files an upstream defect with its own `file-issue`
  request, tells the admin team whether the user approved a sub-issue list at the sign-off or
  in advance with `--no-signoff`, and keeps Dokka configuration changes out of grade 1.
- The planner and plan-writer plan for the branch the run already created and leave commits to
  the admin team; the planner names its verification report `VERIFIED`, and the run routes it
  and `RECONCILED`.
- The test-inspector's Test run block lists each class it ran and counts the untouched
  modules' classes, which the run's `qa-pass` event needs.
- `concurrent` chains run each sub-issue in a member session of its own, as `consecutive` does;
  the question about archiving a finished member no longer holds the chain up; a grade-1 run
  that escalates gets its board; a mid-run escalation into grade 4 under
  `--accept-escalation` is no longer listed as a stop; and a clean overlap on a `done` reply is
  read as information.
- The resolve-issue Dokka check no longer lists which repositories use Dokka; whether the
  repository applies the Dokka plugin decides it.
- The planner and rookie-dev credit the admin team, not the old `version-control-manager`
  agent, with research commits, plan placeholders and branching.
- The resolve-issue chain wait no longer calls its 30-minute deadline the most `Monitor`
  allows, a limit nothing in the configuration states.
- The resolve-issue Branch step confirms the branch step 1 created without restating step 1's
  instructions, and says once that it never creates the branch.
