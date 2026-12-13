# Changelog

All notable changes to this project are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- The rule checker reads a level the register declares under a root, a segment with no folder,
  file or id (`"levels"`), a folder of another repository (a repository's `"folders"`), and a
  file of a third repository in that folder, as `Structure.md` states them under Files and
  folders.

### Fixed

- The resolve-issue pipeline reads a tracking issue's sub-issues and blockers through
  `gh api graphql`, since `gh issue view --json` offers no `subIssues`, `blockedBy` or
  `parent` field; the dashboards' system rules and the presenter read them the same way.
- The resolve-issue pipeline re-runs the change's tests when the `prepare-landing` sync merged
  base commits, re-runs them after on-the-spot minor fixes, routes on a `minor`/`other` tag
  that QA now gives each finding, sends `issue` and `paths` with `land`, and proves a grade-2
  fix the user built before its test by running the test against the base.

### Changed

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
