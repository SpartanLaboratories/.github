/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/.github",
  "issue": 36,
  "slug": "36-release-process",
  "folder": "docs/plans/36-release-process",
  "kind": "issue",
  "title": "Release process",
  "issueTitle": "The release process recognises a module the publishing plugin publishes",
  "function": "The organization's shared release rehearsal, `library-rehearse.yml`, builds one commit of a library and checks the files that would go to Maven Central, before anything is published. It does not notice when a Gradle plugin module's marker is missing, or a version catalog's file. This run is to make the rehearsal notice both. A module on the build framework's publishing plugin is already recognised as published.",
  "status": "building",
  "sized": "2026-12-26T15:05:20Z",
  "parent": null,
  "fixOf": null,
  "branch": "fix/issue-36-release-process",
  "baseline": {
    "ref": "main",
    "sha": "5bf7b82d36754d782c32f8b1a3adacf6688bf6df",
    "date": "2026-12-25"
  },
  "asBuilt": null,
  "systems": [
    {
      "slug": "release-process",
      "name": "release-process",
      "status": "built",
      "board": "docs/dashboards/release-process/index.html",
      "slot": 1
    }
  ],
  "wip": {
    "step": "document",
    "since": "2026-12-26T15:43:01Z",
    "updated": "2026-12-26T16:18:49Z",
    "detail": "Document: 6 of 6 stages done; every stage done.",
    "steps": [
      "sizing",
      "plan",
      "branch",
      "implementation",
      "qa",
      "remediation",
      "document",
      "landing",
      "merge",
      "landed"
    ],
    "current": [
      "built"
    ],
    "questions": [],
    "research": null,
    "interview": [],
    "plan": {
      "state": "re-pass",
      "from": "qa",
      "pass": 1,
      "since": "2026-12-26T15:28:30Z"
    },
    "stages": [
      {
        "id": "demands",
        "name": "The marker and catalog demands",
        "state": "done",
        "rows": [
          "plugin-markers",
          "catalog-file"
        ],
        "brief": "The rehearsal asks for the marker of each declared plugin id and for the file of a version catalog, held by a component test.",
        "kind": "work",
        "steps": [
          {
            "id": "demands-test",
            "name": "Write the component test",
            "state": "done",
            "finished": "2026-12-26T15:24:02Z"
          },
          {
            "id": "demands-check",
            "name": "Add the two demands to the file check",
            "state": "done",
            "finished": "2026-12-26T15:24:11Z"
          }
        ],
        "started": "2026-12-26T15:24:10Z",
        "finished": "2026-12-26T15:24:21Z",
        "report": "The rehearsal's file check now asks for the marker of each plugin id a module declares, at the module's version, and for the .toml file of a version catalog. A component test of four cases holds it: three failed before the change and all four pass after it."
      },
      {
        "id": "verification",
        "name": "The verification",
        "state": "done",
        "rows": [],
        "brief": "The test passes, the workflow parses, and the changed check passes the framework's published files.",
        "kind": "check",
        "steps": [
          {
            "id": "verify-test",
            "name": "The component test",
            "state": "done",
            "finished": "2026-12-26T15:24:21Z"
          },
          {
            "id": "verify-workflow",
            "name": "The workflow file parses",
            "state": "done",
            "finished": "2026-12-26T15:24:22Z"
          },
          {
            "id": "verify-published",
            "name": "The published 1.0.0 files pass",
            "state": "done",
            "finished": "2026-12-26T15:24:35Z"
          }
        ],
        "started": "2026-12-26T15:24:21Z",
        "finished": "2026-12-26T15:24:35Z",
        "report": "The component test passes, the workflow file parses as YAML, and the changed check passes the nine modules of the framework's published 1.0.0 with no error or warning. actionlint is not installed here, so it was not run.",
        "result": "passed"
      }
    ],
    "remediation": {
      "pass": 2,
      "route": "on-the-spot",
      "steps": [
        {
          "id": "fixes",
          "name": "Fixes for Quality Review 2's findings",
          "state": "done",
          "finished": "2026-12-26T15:42:58Z",
          "report": "A component case now covers the Java column of the summary. Nine component cases and one gating case pass."
        }
      ]
    },
    "open": [],
    "event": {
      "name": "document",
      "at": "2026-12-26T16:18:49Z",
      "note": "6 of 6 stages done"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-26T15:05:20Z",
          "endedBy": "sized",
          "to": "plan"
        }
      ],
      "plan": [
        {
          "since": "2026-12-26T15:05:20Z",
          "ended": "2026-12-26T15:23:07Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "sized",
            "at": "2026-12-26T15:05:20Z"
          },
          "detail": "A module on the publishing plugin is already recognised as published. What is left is the shared rehearsal: it does not notice a plugin module's missing marker or a version catalog's missing file.",
          "plan": {
            "state": "writing",
            "since": "2026-12-26T15:05:20Z"
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-26T15:23:07Z",
          "ended": "2026-12-26T15:24:10Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-26T15:23:07Z"
          },
          "detail": "The plan has the rehearsal demand the marker of each declared plugin id and the file of a version catalog, held by a component test.",
          "branch": "fix/issue-36-release-process"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-26T15:24:10Z",
          "ended": "2026-12-26T15:25:05Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-26T15:24:35Z",
            "note": "verification reported done; Quality Review next"
          },
          "detail": "The component test passes, the workflow file parses as YAML, and the changed check passes the nine modules of the framework's published 1.0.0 with no error or warning. actionlint is not installed here, so it was not run.",
          "stages": [
            {
              "id": "demands",
              "name": "The marker and catalog demands",
              "state": "done",
              "rows": [
                "plugin-markers",
                "catalog-file"
              ],
              "brief": "The rehearsal asks for the marker of each declared plugin id and for the file of a version catalog, held by a component test.",
              "kind": "work",
              "steps": [
                {
                  "id": "demands-test",
                  "name": "Write the component test",
                  "state": "done",
                  "finished": "2026-12-26T15:24:02Z"
                },
                {
                  "id": "demands-check",
                  "name": "Add the two demands to the file check",
                  "state": "done",
                  "finished": "2026-12-26T15:24:11Z"
                }
              ],
              "started": "2026-12-26T15:24:10Z",
              "finished": "2026-12-26T15:24:21Z",
              "report": "The rehearsal's file check now asks for the marker of each plugin id a module declares, at the module's version, and for the .toml file of a version catalog. A component test of four cases holds it: three failed before the change and all four pass after it."
            },
            {
              "id": "verification",
              "name": "The verification",
              "state": "done",
              "rows": [],
              "brief": "The test passes, the workflow parses, and the changed check passes the framework's published files.",
              "kind": "check",
              "steps": [
                {
                  "id": "verify-test",
                  "name": "The component test",
                  "state": "done",
                  "finished": "2026-12-26T15:24:21Z"
                },
                {
                  "id": "verify-workflow",
                  "name": "The workflow file parses",
                  "state": "done",
                  "finished": "2026-12-26T15:24:22Z"
                },
                {
                  "id": "verify-published",
                  "name": "The published 1.0.0 files pass",
                  "state": "done",
                  "finished": "2026-12-26T15:24:35Z"
                }
              ],
              "started": "2026-12-26T15:24:21Z",
              "finished": "2026-12-26T15:24:35Z",
              "report": "The component test passes, the workflow file parses as YAML, and the changed check passes the nine modules of the framework's published 1.0.0 with no error or warning. actionlint is not installed here, so it was not run.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-26T15:25:05Z",
          "ended": "2026-12-26T15:28:30Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-26T15:25:05Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-26",
              "at": "2026-12-26T15:28:30Z",
              "findings": {
                "test": 2,
                "code": 1
              },
              "severity": {
                "minor": 0,
                "other": 3
              },
              "route": "re-plan-then-remediation",
              "note": "The four cases of the component test pass. Changes requested: the check demands a marker that is never published for a descriptor written by hand in the JVM part of a multiplatform library. Two findings are on the tests: the cases of a missing jar have no test, and no test stands in the gating set."
            }
          ]
        },
        {
          "since": "2026-12-26T15:39:22Z",
          "ended": "2026-12-26T15:42:29Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-26T15:39:22Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-26",
              "at": "2026-12-26T15:42:29Z",
              "findings": {
                "test": 1,
                "code": 0
              },
              "severity": {
                "minor": 1,
                "other": 0
              },
              "route": "on-the-spot",
              "note": "The eight cases of the component test and the one of the gating test pass, and the code review found nothing. Changes requested for one minor finding on the tests: no case covers the Java column of the summary, whose lines the change rewrote."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-26T15:28:30Z",
          "ended": "2026-12-26T15:39:22Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-26T15:39:21Z",
            "note": "review"
          },
          "detail": "The check asks no marker of a multiplatform library's platform part, and reports a missing jar alone. Eight component cases and one gating case pass; on main's workflow three and one of them fail.",
          "remediation": {
            "pass": 1,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "id": "re-pass",
                "name": "Plan re-pass for Quality Review 1's findings",
                "state": "done",
                "started": "2026-12-26T15:28:31Z",
                "finished": "2026-12-26T15:37:55Z",
                "report": "The plan now asks no marker of a multiplatform library's platform part, nor of a module with a missing jar, and adds a gating test and four component cases."
              },
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 1's findings",
                "state": "done",
                "started": "2026-12-26T15:37:55Z",
                "finished": "2026-12-26T15:39:21Z",
                "report": "The check asks no marker of a multiplatform library's platform part, and reports a missing jar alone. Eight component cases and one gating case pass; on main's workflow three and one of them fail."
              },
              {
                "id": "review",
                "name": "Quality Review 2",
                "state": "current",
                "started": "2026-12-26T15:39:21Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-26",
              "at": "2026-12-26T15:28:30Z",
              "findings": {
                "test": 2,
                "code": 1
              },
              "severity": {
                "minor": 0,
                "other": 3
              },
              "route": "re-plan-then-remediation",
              "note": "The four cases of the component test pass. Changes requested: the check demands a marker that is never published for a descriptor written by hand in the JVM part of a multiplatform library. Two findings are on the tests: the cases of a missing jar have no test, and no test stands in the gating set."
            }
          ]
        },
        {
          "since": "2026-12-26T15:42:29Z",
          "ended": "2026-12-26T15:43:01Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-26T15:42:58Z",
            "note": "fixes"
          },
          "detail": "A component case now covers the Java column of the summary. Nine component cases and one gating case pass.",
          "remediation": {
            "pass": 2,
            "route": "on-the-spot",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 2's findings",
                "state": "done",
                "finished": "2026-12-26T15:42:58Z",
                "report": "A component case now covers the Java column of the summary. Nine component cases and one gating case pass."
              }
            ]
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-26",
              "at": "2026-12-26T15:42:29Z",
              "findings": {
                "test": 1,
                "code": 0
              },
              "severity": {
                "minor": 1,
                "other": 0
              },
              "route": "on-the-spot",
              "note": "The eight cases of the component test and the one of the gating test pass, and the code review found nothing. Changes requested for one minor finding on the tests: no case covers the Java column of the summary, whose lines the change rewrote."
            }
          ]
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-26",
        "at": "2026-12-26T15:28:30Z",
        "findings": {
          "test": 2,
          "code": 1
        },
        "severity": {
          "minor": 0,
          "other": 3
        },
        "route": "re-plan-then-remediation",
        "note": "The four cases of the component test pass. Changes requested: the check demands a marker that is never published for a descriptor written by hand in the JVM part of a multiplatform library. Two findings are on the tests: the cases of a missing jar have no test, and no test stands in the gating set."
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-26",
        "at": "2026-12-26T15:42:29Z",
        "findings": {
          "test": 1,
          "code": 0
        },
        "severity": {
          "minor": 1,
          "other": 0
        },
        "route": "on-the-spot",
        "note": "The eight cases of the component test and the one of the gating test pass, and the code review found nothing. Changes requested for one minor finding on the tests: no case covers the Java column of the summary, whose lines the change rewrote."
      }
    ],
    "qaMax": 3,
    "waitingOn": null,
    "resume": null,
    "blockers": {
      "waitsOn": [],
      "blocks": []
    },
    "landing": null,
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-26T15:43:01Z",
          "finished": "2026-12-26T15:48:24Z",
          "report": "The review found one comment and one docstring that claim more than the code does, and two missing language hints."
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile the documentation",
          "state": "done",
          "started": "2026-12-26T15:48:24Z",
          "finished": "2026-12-26T15:55:55Z",
          "report": "The comments now say when a marker is asked for, what its coordinates are and why the check comes after the last POM; the tests pass unchanged."
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile the plan",
          "state": "done",
          "started": "2026-12-26T15:55:55Z",
          "finished": "2026-12-26T16:00:26Z",
          "report": "The as-built record and the consequences are written: three small deviations from the plan, four follow-ups. The README and the CHANGELOG need no change."
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-12-26T16:00:26Z",
          "report": "The as-built record and the consequences are written: three small deviations from the plan, four follow-ups. The README and the CHANGELOG need no change."
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-26T16:01:08Z",
          "finished": "2026-12-26T16:15:05Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-26T16:15:05Z",
          "finished": "2026-12-26T16:18:49Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gaps written",
      "date": "2026-12-26",
      "ref": "#36",
      "note": "nothing to research: the gaps from the issue and the workflow at the baseline"
    },
    {
      "column": "considered",
      "label": "Options weighed",
      "date": "2026-12-26",
      "ref": "plan.md",
      "note": "three options over the two rows, one accepted for each"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-26",
      "ref": "plan.md",
      "note": "one bug fix in two stages, the demands with their test and then the verification; no version moves"
    }
  ],
  "trail": [
    {
      "date": "2026-12-26",
      "column": "gap",
      "label": "Sized; the plan starts"
    },
    {
      "date": "2026-12-26",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Branch `fix/issue-36-release-process` cut; implementation starts at demands"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "demands done; verification current: The verification"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Implementation done (2 stages); Quality Review next"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Quality Review 1: changes requested, 3 findings (3 other; 2 test, 1 code)"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Resolution: re-pass"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Resolution: fixes"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Resolution: review"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Quality Review 2: changes requested, 1 finding (1 minor; 1 test)"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Correction of Quality Review 2: fixes"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: Reconcile the documentation current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: Reconcile the plan current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: 4 of 6 stages done"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: every stage done"
    }
  ],
  "rows": [
    {
      "id": "plugin-markers",
      "group": "Code",
      "name": "The markers of a Gradle plugin module",
      "system": "release-process",
      "where": "`.github/workflows/library-rehearse.yml`",
      "gap": {
        "kind": "missing",
        "summary": "The rehearsal does not notice that a Gradle plugin module's marker is missing. It accepts a marker the build made, but it asks only for the coordinates the release names: when those hold the module and not its marker, a release without the marker passes. A build that applies the plugin by its id finds it through that marker.",
        "evidence": [
          "`.github/workflows/library-rehearse.yml:135` — a marker the build made is accepted as belonging to the release",
          "`.github/workflows/library-rehearse.yml:186` — only the coordinates the release names are asked for; nothing reads which plugin ids a module declares"
        ],
        "source": "#36"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "state": "as-planned",
            "text": "The file check asks for the marker of each plugin id that has a descriptor in a module's jar and none in its sources jar, at the module's version. It looks for them once every module made is known."
          },
          {
            "state": "amended",
            "text": "A missing marker is an error, whether or not the run is a publish, so it stops a publish as it stops a rehearsal. Nine component cases and one gating case pass; on the workflow of `main` three of the nine fail, and so does the gating one. The ninth component case is one the plan does not list."
          },
          {
            "state": "as-planned",
            "text": "The script is still embedded in the step \"Check the files\" of the workflow, and the gating test reads it from there as the runner does. The workflow file parses as YAML; `actionlint` was not run, as it was not installed."
          },
          {
            "state": "as-planned",
            "text": "A module whose `.module` file names a root in `component.url` is a platform's part of a multiplatform library, and is asked for no marker."
          },
          {
            "state": "as-planned",
            "text": "A module is asked for markers only when both its jar and its sources jar are there. A missing one is reported as missing, alone."
          }
        ],
        "files": [
          ".github/workflows/library-rehearse.yml",
          "src/test/python/testing/component/test_library_rehearse.py",
          "src/test/python/testing/gating/test_library_rehearse.py"
        ],
        "summary": null,
        "changes": [
          {
            "what": "A ninth component case, which the plan does not list, covers the Java column of the summary.",
            "why": "Quality Review 2 found no case for that column, whose lines the change rewrote.",
            "when": "Quality Review 2 fixes",
            "ref": "315b5f5",
            "link": "final-implementation.md#deviations-from-the-plan"
          },
          {
            "what": "The comments and the docstring of `plugin_ids` are worded otherwise than in the plan's code.",
            "why": "An older comment said that files are asked for of every module that is more than a POM; they are asked for by packaging. The code is the plan's, comments aside.",
            "when": "Implementation and Document",
            "ref": "886da31",
            "link": "final-implementation.md#deviations-from-the-plan"
          },
          {
            "what": "A missing javadoc jar does not hold the marker check back, though the plan's fourth requirement says so of any missing jar.",
            "why": "Only the jar and the sources jar tell a declared descriptor from one written by hand. A module without its javadoc jar is still asked for its markers, and both are reported.",
            "when": "Implementation",
            "ref": "315b5f5",
            "link": "final-implementation.md#deviations-from-the-plan"
          }
        ]
      },
      "options": [
        {
          "id": "jar-less-sources",
          "name": "Ids of the jar less those of the sources jar",
          "verdict": "accepted",
          "link": "plan.md#fix",
          "summary": "The check asks for a marker for each plugin id that has a descriptor in the module's jar and none in its sources jar: Gradle writes a declared plugin's descriptor into the jar alone.",
          "source": "plan.md, Fix"
        },
        {
          "id": "every-descriptor",
          "name": "Every descriptor of the jar",
          "verdict": "declined",
          "link": "plan.md#requirements",
          "why": "A descriptor written by hand has no marker, so a library that holds one would fail.",
          "summary": "The check asks for a marker for each plugin id the module's jar describes, and does not open the sources jar.",
          "source": "plan.md, Requirements"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The file check demands, at the module's version, the marker of each plugin id that a module's jar describes and its sources jar does not.",
            "ref": "plan.md#fix",
            "excerpt": {
              "ref": "plan.md#fix",
              "heading": "Fix",
              "paragraph": "What the built files hold, from samples built by Gradle 9.7.1 (Java, Kotlin/JVM and Kotlin Multiplatform 2.4.0) and from the framework's published `1.0.0` files:",
              "hash": "bb0d8844d622"
            }
          },
          {
            "text": "A missing marker is an error, in a rehearsal as before a publish.",
            "ref": "plan.md#fix",
            "excerpt": {
              "ref": "plan.md#fix",
              "heading": "Fix",
              "paragraph": "What the built files hold, from samples built by Gradle 9.7.1 (Java, Kotlin/JVM and Kotlin Multiplatform 2.4.0) and from the framework's published `1.0.0` files:",
              "hash": "bb0d8844d622"
            }
          },
          {
            "text": "The script stays embedded in the workflow, whose checkout is the caller's repository.",
            "ref": "plan.md#fix",
            "excerpt": {
              "ref": "plan.md#fix",
              "heading": "Fix",
              "paragraph": "What the built files hold, from samples built by Gradle 9.7.1 (Java, Kotlin/JVM and Kotlin Multiplatform 2.4.0) and from the framework's published `1.0.0` files:",
              "hash": "bb0d8844d622"
            }
          },
          {
            "text": "A platform's part of a multiplatform library, whose .module names a root, is asked for no marker.",
            "ref": "plan.md#fix",
            "excerpt": {
              "ref": "plan.md#fix",
              "heading": "Fix",
              "paragraph": "What the built files hold, from samples built by Gradle 9.7.1 (Java, Kotlin/JVM and Kotlin Multiplatform 2.4.0) and from the framework's published `1.0.0` files:",
              "hash": "bb0d8844d622"
            }
          },
          {
            "text": "No marker is asked of a module while its jar or its sources jar is missing.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "The rehearsal, and so a publish, fails when a Gradle plugin module declares a plugin id whose marker, `<id>:<id>.gradle.plugin` at the module's version, the build did not make. · It fails when a version catalog's POM has no `<artifact>-<version>.toml` beside it. · A library's module, a plugin module with all its markers and a catalog with its file pass. So does a module whose jar holds a plugin descriptor written by hand, for which Gradle publishes no marker, a platform's part of a multiplatform library included. · A missing jar is reported as missing, and no marker is asked of its module …",
              "hash": "917ccc1daa21"
            }
          }
        ],
        "defense": "This is a bug fix in the file check of one workflow. On sample repositories the check as it stands passes when a marker is taken away. A publish cannot name a marker among its coordinates, so the check has to learn from the built files which markers are due. What it accepts as made by the build, and the publish job, do not change.",
        "steps": [
          {
            "id": "demands-test",
            "what": "Write the gating and component tests, with a plugin module that declares two plugin ids, a library that holds a descriptor written by hand, and a platform's part of a multiplatform library.",
            "files": [
              "src/test/python/testing/component/test_library_rehearse.py",
              "src/test/python/testing/gating/test_library_rehearse.py"
            ],
            "check": "Before the fix, the two component cases that take the second marker away or give it another version fail, and so does the gating case.",
            "link": "plan.md#regression-test"
          },
          {
            "id": "demands-check",
            "what": "Read each module's plugin ids from its jars, unless it is a platform's part or a jar is missing, and report every marker that is due and was not made once all modules are known.",
            "files": [
              ".github/workflows/library-rehearse.yml"
            ],
            "check": "Both marker cases end with exactly one error, which names the marker and its plugin; with everything made there is none.",
            "link": "plan.md#fix"
          },
          {
            "id": "verification",
            "what": "Parse the workflow file, and run the changed check on the framework's published `1.0.0` files.",
            "files": [],
            "check": "The file parses, and the check exits 0 with no error.",
            "link": "plan.md#stages"
          }
        ],
        "tests": [
          "component — `test_library_rehearse.py`: with everything made the check passes, and so it does with a platform's part added; the second marker missing, or made at another version only, is one error; a missing jar, sources jar or javadoc jar is reported alone",
          "gating — `test_library_rehearse.py`: the script, read out of the workflow as the runner reads it, reports a plugin's missing marker"
        ],
        "risks": [
          "A module that switches its markers off fails the check, as its plugin could not be applied by its id. No module of the framework does this.",
          "A jar that bundles another plugin's descriptor is asked for that plugin's marker and fails. No module of the framework bundles one.",
          "A platform's part published without module metadata, holding a descriptor written by hand, is asked for a marker. Kotlin publishes the metadata by default.",
          "A build that packs the generated descriptors into its sources jar leaves those markers unchecked. Gradle does not do this by itself.",
          "A later Kotlin that lets a multiplatform module declare a plugin would leave that part's markers unchecked."
        ],
        "source": "plan.md, Root cause, Fix, Regression test, Risks",
        "link": "plan.md#fix"
      }
    },
    {
      "id": "catalog-file",
      "group": "Code",
      "name": "The file of a version catalog",
      "system": "release-process",
      "where": "`.github/workflows/library-rehearse.yml`",
      "gap": {
        "kind": "missing",
        "summary": "The rehearsal does not notice that a version catalog's file is missing. It looks for a module's files only where the POM's packaging is `jar`, and a catalog's is `toml`: a catalog whose POM was made without its `.toml` file passes.",
        "evidence": [
          "`.github/workflows/library-rehearse.yml:164` — the files are checked for the packaging `jar` alone"
        ],
        "source": "#36"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "The file check asks for the `.toml` file beside each POM of packaging `toml`, and a missing one is an error. A component case and the gating case hold it: both pass, and both fail on the workflow of `main`."
          }
        ],
        "files": [
          ".github/workflows/library-rehearse.yml",
          "src/test/python/testing/component/test_library_rehearse.py",
          "src/test/python/testing/gating/test_library_rehearse.py"
        ]
      },
      "options": [
        {
          "id": "toml-beside-pom",
          "name": "The `.toml` file beside a POM of packaging `toml`",
          "verdict": "accepted",
          "link": "plan.md#fix",
          "summary": "The check keeps, for each packaging, the files that must stand beside the POM: the three jars for `jar`, the `.toml` file for `toml`. The plan weighs no other way.",
          "source": "plan.md, Fix"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A POM of packaging toml demands the .toml file beside it.",
            "ref": "plan.md#fix",
            "excerpt": {
              "ref": "plan.md#fix",
              "heading": "Fix",
              "paragraph": "What the built files hold, from samples built by Gradle 9.7.1 (Java, Kotlin/JVM and Kotlin Multiplatform 2.4.0) and from the framework's published `1.0.0` files:",
              "hash": "bb0d8844d622"
            }
          }
        ],
        "defense": "This is a bug fix in the same file check. The packaging in the POM already says that the module is a version catalog, so the check needs to open no file. A missing `.toml` is an error like a missing jar, and a marker or a platform stays a POM alone.",
        "steps": [
          {
            "id": "demands-test",
            "what": "Give the component test's repository a version catalog, and a case that takes its `.toml` file away; give the gating test's a catalog without the file.",
            "files": [
              "src/test/python/testing/component/test_library_rehearse.py",
              "src/test/python/testing/gating/test_library_rehearse.py"
            ],
            "check": "Before the fix, both cases fail.",
            "link": "plan.md#regression-test"
          },
          {
            "id": "demands-check",
            "what": "Ask for the files that belong to each packaging, in place of the jars of the packaging `jar` alone.",
            "files": [
              ".github/workflows/library-rehearse.yml"
            ],
            "check": "The case ends with exactly one error, which names the missing file.",
            "link": "plan.md#fix"
          },
          {
            "id": "verification",
            "what": "Parse the workflow file, and run the changed check on the framework's published `1.0.0` files.",
            "files": [],
            "check": "The file parses, and the check exits 0 with no error.",
            "link": "plan.md#stages"
          }
        ],
        "tests": [
          "component — `test_library_rehearse.py`: a catalog with its file passes; without it the check reports one error",
          "gating — `test_library_rehearse.py`: the script, read out of the workflow as the runner reads it, reports a catalog's missing file"
        ],
        "risks": [
          "The check first runs on GitHub at a library's next rehearsal, after the merge: no workflow of this repository runs tests."
        ],
        "source": "plan.md, Root cause, Fix, Regression test, Risks",
        "link": "plan.md#fix"
      }
    }
  ],
  "impact": {
    "basis": "plan",
    "summary": "Every library that calls the shared rehearsal gets the two demands at the merge, since each calls the workflow from `main`. A build that passed fails only where a plugin's marker or a catalog's file is missing, or where a module has a plugin descriptor without a marker of its own. Nothing is published from this repository, and `README.md` and `CHANGELOG.md` stay as they are.",
    "none": null,
    "release": {
      "bump": "none",
      "note": "the workflow is called from `main`; no version moves",
      "nothingPublished": true
    },
    "downstream": [
      {
        "who": "Libraries that call the shared rehearsal",
        "kind": "repository",
        "system": null,
        "effect": "behaviour",
        "summary": "A rehearsal, and so a publish, stops on a plugin's missing marker or a version catalog's missing file. Until now both passed.",
        "link": "plan.md#risks"
      },
      {
        "who": "SpartanLabsBuildFramework",
        "kind": "repository",
        "system": null,
        "effect": "none",
        "summary": "Its published `1.0.0` files meet the new demands: the verification ran the changed check on its nine modules, with no error or warning.",
        "link": "plan.md#risks"
      }
    ],
    "adaptation": [
      {
        "who": "A library with a module that switches its markers off, or whose jar bundles another plugin's descriptor",
        "system": null,
        "need": "required",
        "summary": "Publish the marker, or keep the descriptor out of the jar: the check otherwise stops its rehearsal. No module of the framework is in either case.",
        "link": "plan.md#risks"
      },
      {
        "who": "A multiplatform library whose platform part holds a plugin descriptor written by hand and is published without module metadata",
        "system": null,
        "need": "required",
        "summary": "Publish the metadata, as Kotlin does by default: the check otherwise asks for a marker that is never published, and stops its rehearsal.",
        "link": "plan.md#risks"
      }
    ],
    "api": [],
    "conversion": [],
    "changes": [],
    "source": "plan.md, Fix and Risks",
    "link": "plan.md#risks"
  },
  "tests": {
    "base": "main",
    "updated": "2026-12-26T15:42:58Z",
    "added": [
      {
        "class": "testing.component.LibraryRehearseCheckTest",
        "testSet": "component",
        "path": "src/test/python/testing/component/test_library_rehearse.py",
        "tests": 9,
        "stage": "Quality Review 2 fixes",
        "rows": [
          "plugin-markers",
          "catalog-file"
        ],
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-26T15:42:29Z"
        }
      },
      {
        "class": "testing.gating.LibraryRehearseScriptTest",
        "testSet": "gating",
        "path": "src/test/python/testing/gating/test_library_rehearse.py",
        "tests": 1,
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-26T15:42:29Z"
        },
        "rows": [
          "plugin-markers",
          "catalog-file"
        ]
      }
    ],
    "amended": [],
    "relevant": []
  },
  "roadmap": null,
  "followUps": [
    {
      "name": "The check's first run on GitHub",
      "note": "After the merge: a library's next rehearsal, or the framework's release workflow started by hand without releases, which publishes nothing."
    },
    {
      "name": "The release process's written instructions do not mention plugin markers",
      "note": "They are kept outside this repository, with whoever keeps them."
    },
    {
      "name": "No workflow of this repository runs these tests",
      "note": "They are run by hand before a commit. No issue."
    },
    {
      "name": "The CHANGELOG rule and the CHANGELOG differ",
      "note": "The rule asks for an entry only for a change under `scripts/`; the CHANGELOG records the shared workflows too. No issue."
    }
  ],
  "documents": [
    {
      "label": "Plan",
      "path": "plan.md",
      "note": "the cause, the fix, its requirements, tests and risks"
    },
    {
      "label": "Final implementation",
      "path": "final-implementation.md",
      "note": "what was built, the acceptance, the verification and the three deviations"
    },
    {
      "label": "Consequences",
      "path": "consequences.md",
      "note": "what the change reaches, the follow-ups, the risks and the known gaps"
    }
  ],
  "notes": {
    "corrections": [
      {
        "what": "The plan was corrected after Quality Review 1, which found that the check demands a marker that is never published. The Verdict of \"The markers of a Gradle plugin module\" gains the two statements the corrected plan adds: no marker is asked of a platform's part of a multiplatform library, nor of a module while its jar or its sources jar is missing. The three statements it held are unchanged.",
        "when": "2026-12-26T15:37:55Z"
      },
      {
        "what": "The Verdicts of both parts, and the impact, were brought to the plan as corrected after Quality Review 1: the steps and tests gain the gating test, the first part's step for the check names the two cases it leaves out, its risks gain a platform's part without module metadata and a later Kotlin, and the impact names the libraries the first of these reaches. The statements are unchanged.",
        "when": "2026-12-26T15:44:52Z"
      }
    ]
  },
  "links": {
    "workBoard": "../index.html",
    "repoBoard": "../../dashboards/index.html",
    "boards": {
      "release-process": "../../dashboards/release-process/index.html"
    }
  }
}
);
