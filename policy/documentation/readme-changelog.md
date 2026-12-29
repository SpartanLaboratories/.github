# READMEs and CHANGELOGs
<!-- {"name":"READMEs and CHANGELOGs","code":"P-D-RC","id":135,"pointerMark":1} -->

## The README
<!-- {"name":"The README","code":"P-D-RC-RM","id":1099} -->

A change that alters what lands on a repository's default branch (`master` or `main`), such as a
new command, endpoint, module, dependency, build or run step, a protocol change or an
architectural shift, updates that repository's `README.md` in the same change, so that the README
keeps describing the project accurately. A change that would update a `README.md` the repository
does not have creates it. The update is proportional to the change: a bug fix or an internal
refactor that leaves the project's external shape as it was needs no README change.

## The CHANGELOG
<!-- {"name":"The CHANGELOG","code":"P-D-RC-CL","id":1100} -->

Every repository keeps a `CHANGELOG.md` in the Keep a Changelog layout, and a repository without
one gets one. A change that lands adds its entry (Added, Changed, Fixed, Removed, …) in the same
change: under `## [X.Y.Z] - <date>` when the landing bumps a version, which is known by then, and
otherwise under `## [Unreleased]`. In a repository whose modules carry their own versions, each
module version the bump moves gets a section of its own, `## [<artifactId> <version>] - <date>`,
also when the bump moves one module only: a landing's sections stand in the alphabetical order of
their artifactIds, and an entry that touches several of those modules is repeated under each. A
moved module that publishes nothing gets no section of its own: an entry that touches only such
modules goes under the sections of the published modules the landing moved. A module released only
as files on a release of the repository, with nothing of it in a package registry, counts here as
published, and its sections take the name its release tags carry. A repository with a
second version line, that of a module versioned apart from the version the other modules share,
keeps that line's CHANGELOG in the line's module, in the same Keep a Changelog layout, and the
root `CHANGELOG.md` names each of that line's releases in one line with a link to its section: in
the section of the shared version when the two are released together, and under a heading of its
own, `## [<artifactId> <version>] - <date>`, when that line is released alone. Sections already
landed keep their headings. A change that lands into a tracking issue's branch rather than the
default branch adds its entry under `## [Unmerged: #<tracking issue>]`, and the landing that
merges that branch into the default branch renames the heading to `## [X.Y.Z] - <date>`, the
version its bump sets, or, in a repository whose modules carry their own versions, files its
entries under the sections of the module versions its bump sets. A comment- or doc-only change
adds no entry. In `SpartanLaboratories/.github`, only a change to the organization's own scripts,
under `scripts/`, adds an entry. `SpartanLaboratories/claude-global`, the Claude Code
configuration, has no version: only a change to what a session does, such as a rule, a step, an
agent, a skill or a setting, adds an entry, under a heading dated with the day it lands,
`## <date>`, and a change to wording or formatting adds none.
