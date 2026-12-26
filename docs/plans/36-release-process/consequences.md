# Consequences: the release process recognises a module the publishing plugin publishes

What the change of [`plan.md`](plan.md) does to its surroundings and leaves behind, for
[SpartanLaboratories/.github#36](https://github.com/SpartanLaboratories/.github/issues/36), unit `release-process` of the
[roadmap after SpartanLabsBuildFramework 1.0.0](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/main/docs/plans/65-roadmap-after-1-0-0/architecture.md#101-the-units-in-order).
The build is recorded in [`final-implementation.md`](final-implementation.md).

## 1. What the change reaches

- **Published artifacts:** none changes, and no version moves.
- **Libraries:** every rehearsal and publish runs the new check from the merge on, with no change to a library's own
  workflows, since each calls the workflow from `main`.
- **This repository:** its first tests, under `src/test/python/`. The README gains only its pointer to
  the boards under `docs/`, and the CHANGELOG is unchanged ([`plan.md`](plan.md#fix)).

## 2. Neighbouring issues

The library moves and the framework's own publication, which GitHub lists as blocked by #36, no longer wait for it.

- [KotlinBottools#89](https://github.com/SpartanLaboratories/KotlinBottools/issues/89), the first library's move: the
  roadmap also orders it after its units 2 and 5, and unit 5 is still open.
- [SpartanLabsBuildFramework#79](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/79): it still
  waits for [#78](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/78) and a release that holds
  it.
- [.github#47](https://github.com/SpartanLaboratories/.github/issues/47) changes the same workflow next. Both test sets
  should keep passing with its change.

## 3. Follow-ups

All are open.

| Follow-up | Where it lands |
|---|---|
| The check has not run on GitHub. Its first run is a library's next rehearsal, or a start by hand of the framework's [release workflow](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/main/.github/workflows/release.yml) on its default branch without `releases`, which is a rehearsal and publishes nothing | After the merge. No issue |
| The release process's written instructions, kept outside this repository, do not mention plugin markers | With whoever keeps them |
| No workflow of this repository runs these tests; they are run by hand before a commit | No issue |
| R-135 (READMEs and CHANGELOGs) gives this repository's CHANGELOG an entry only for a change under `scripts/`, while the CHANGELOG records the shared workflows too | No issue |

## 4. The plan's risks

The risks of [`plan.md`](plan.md#risks), and what is known of each. All but the first are limits of the check that stay.

| Risk | Outcome |
|---|---|
| A build that passed fails only where a marker or a catalog's file is missing, or in the next three rows | The framework's published `1.0.0` files pass. No other library's build has run the check |
| A module that switches markers off (`isAutomatedPublishing = false`) fails | It does, on a sample. No module of the framework switches them off |
| A jar that bundles another plugin's descriptor is asked for that marker and fails falsely | No module of the framework bundles one |
| A platform's part published without module metadata, holding a descriptor written by hand, is asked for a marker | Kotlin publishes the metadata by default |
| A build that packs the generated descriptors into its sources jar leaves those markers unchecked | No module of the framework does |
| A later Kotlin that lets a multiplatform module declare a plugin would leave that part's markers unchecked | Kotlin 2.4.0 does not |

## 5. Known gaps

- **No plugin module or version catalog published by the publishing plugin has been checked:** none can exist before a
  release that holds [#78](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/78). The framework's
  `1.0.0`, which the check passes, is published by its build's own conventions.
- **The artifacts of `io.github.spartanlabsgaming` were not checked** (Maven Central answered 429), nor any module that
  is not released yet.
- **A plugin declared only by a descriptor written by hand is asked for no marker.** Gradle publishes none for it.
