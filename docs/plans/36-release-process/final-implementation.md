# Issue #36 — The release process recognises a module the publishing plugin publishes (as built)

- **Covers:** [SpartanLaboratories/.github#36](https://github.com/SpartanLaboratories/.github/issues/36).
- **Plan:** [`plan.md`](plan.md).
- **Branch:** `fix/issue-36-release-process`, from `main` at `5bf7b82`. No version moves.
- **Consequences:** [`consequences.md`](consequences.md): what the change reaches, the follow-ups, the plan's risks and
  the known gaps.

## As built

- **The check.** In the step "Check the files" of `.github/workflows/library-rehearse.yml`, the embedded script asks for
  the marker of each plugin a module declares, at the module's version, and for a version catalog's `.toml`
  ([`plan.md`](plan.md#fix)). Either one missing is an error, in a rehearsal as before a publish.
- **The tests**, the repository's first ([`plan.md`](plan.md#regression-test)):
  `src/test/python/testing/component/test_library_rehearse.py` with 9 cases and
  `src/test/python/testing/gating/test_library_rehearse.py` with 1.

## Acceptance

| Requirement ([`plan.md`](plan.md#requirements)) | Shown by |
|---|---|
| 1. A declared plugin id without its marker fails | Component and gating cases; the framework's published files with one marker taken out |
| 2. A catalog without its `.toml` fails | Component and gating cases |
| 3. Complete modules and descriptors written by hand pass | Component cases; the framework's published files |
| 4. A missing jar is reported and holds back the marker demand | Component cases, for the jar and the sources jar (deviation 3) |

## Verification

- Component 9 of 9 and gating 1 of 1 pass. Against `main`'s workflow, three component cases and the gating case fail.
- The nine modules of the framework's `1.0.0`, as published: exit status 0 and no error or warning, with `PUBLISH`
  `false` and `true`. With one marker taken out, exactly one error.
- On four repositories of built files, the summary's rows are the same as `main`'s.
- The workflow parses as YAML, and the step's `run` block passes `bash -n`. `actionlint` was not run.

## Deviations from the plan

1. **A ninth component case**, beyond the eight of [`plan.md`](plan.md#component): the summary's "Java it needs" column
   is read from the module's `.module`. The fix reads that file once, for the marker demand and for this column
   ([`plan.md`](plan.md#fix), step 3), and no planned case read the column.
2. **Comments and the docstring of `plugin_ids`** are worded otherwise than in the code of
   [`plan.md`](plan.md#fix). An older comment, "What Maven Central asks of every POM", lost "and of every one that is not
   a POM alone": files are asked for by packaging, not of every module that is more than a POM. The code is the plan's,
   comments aside.
3. **A missing javadoc jar does not hold back the marker demand**, though
   [requirement 4](plan.md#requirements) says so of a missing jar. Only the jar and the sources jar tell a declared
   descriptor from one written by hand, so a module without its javadoc jar is still asked for its markers, and both
   are reported.
