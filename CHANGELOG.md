# Changelog

All notable changes to this project are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- BLUF files, in the policy on planning documents: an issue's folder also holds one page for each
  file the work changed, in each stage, which says what the file is, why it is needed, where it sits
  and how it is built, the last by links to the code. They are documentation of level 3, beside the
  plan, which keeps all its prose. Each stage of the work ends in a commit of its own, which the pages
  link. The vocabulary has a page for the names of such documents, `policy/nomenclature/documents.md`.
- The Tab "BLUF files", in the boards' vocabulary: on an issue board whose issue has BLUF files, it
  shows them one at a time beside a list of them, between the Tests Tab and the Source Tab.
- The shared workflow `post-footer-cleanup.yml`, which removes the footer that Claude Code puts at
  the end of what it posts from the descriptions of issues and pull requests, when one is opened or
  edited. A run by hand lists the existing ones that have it or, when told to, cleans them. This
  repository calls it from `post-footer.yml`; no other one does yet.
- The workflow `projects.yml`, which adds, updates and removes items of the GitHub Projects of the
  organization and of its games organization, and reads back what it set. It prints nothing of a
  Project.
- The shared workflow `library-release.yml`, which a repository's own release workflow calls. It
  rehearses a release: it builds and tests one commit of the default branch and checks the files
  that would go to Maven Central, unsigned. After a publish it makes each tag and its GitHub release.
- The workflow `library-publish.yml`, which publishes one library of the organization, or of its
  games organization, to Maven Central. It rehearses the release, then signs and publishes those same
  files, in a job that runs no code of the library. The secrets stand once, in this repository. Both
  workflows rehearse through `library-rehearse.yml`. A library calls `library-release.yml` from
  `main`, so a change here reaches every library at once.
- The rule checker reads a level the register declares under a root, a segment with no folder,
  file or id (`"levels"`), a folder of another repository (a repository's `"folders"`), and a
  file of a third repository in that folder, as `Structure.md` states them under Files and
  folders.
- The rule checker and the fetch script also read an item's JSON line in a `jsonl` code block of
  its own under the heading, on every page of the four roots.

### Changed

- A plan shows only code that settles a decision, such as a public signature or a chosen algorithm,
  and no full listings: its prose settles the rest, and the code is read in Git, which the BLUF files
  link. A plan already accepted stays as it is.
- The rule checker reads G's repository, `claude-global`, by the address G's register gives
  (`"url"`, which that register now needs) in place of a copy under `claude/` here: a full
  address into `claude-global` is a link into G, and a link into `claude/` is no longer one.
  With no `--claude`, the checker and the fetch script read G from `~/.claude` alone.
- The rule checker no longer reads the register's list of files not yet converted
  (`"notConverted"`): every registered file is read whole, and a register that still holds the
  key is refused.
- The rule checker's `--write` retires the own id of a pointer that is gone, or repointed at
  another target, on its target's list (`{ "by": <its new id> }`, or `{ "by": null }`), where
  it took the id off the list; a retired id is never given again, and `--pointers-at` lists the
  ids retired on a list with what replaced them.
- The rule checker's finding on the id of a folder's title line names the folder's core file, not
  its index file.

### Removed

- The rule checker's `--renumber` and the fetch script's `--old`, with the table from the ids
  before the tiers to the ids that took their place, which the checker carried at the end of G's
  index. The table can be read in `claude-global` at commit `c86539b`, in `rule-index.md`, and
  the two options here at commit `18c9f1e`.

### Fixed

- The rule checker accepts a pointer rule or a splinter as the replacement of a retired id, and
  no longer reports the pointers and pointer rules of a retired id as parts that nothing holds.
- The rule checker reads a quoted heading on a line that names a file by its path against that
  file alone, so it is no longer reported against another file of the same base name; a bare
  file name still stands for any file of that name.
