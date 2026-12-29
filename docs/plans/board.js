/* board.js: board.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit board.json and re-embed. */
window.dashboardLive&&window.dashboardLive("board",
{
  "schema": "work-board/1",
  "repo": "SpartanLaboratories/.github",
  "generated": "2026-12-29T22:27:26Z",
  "asOf": "2026-12-29",
  "tree": {
    "ref": "main",
    "sha": "6bb3312"
  },
  "links": {
    "repoBoard": "../dashboards/index.html"
  },
  "systems": [
    {
      "slug": "release-process",
      "name": "release-process",
      "slot": 1,
      "top": "release-process",
      "status": "built",
      "board": "docs/dashboards/release-process/index.html"
    }
  ],
  "groups": [
    {
      "key": "other",
      "issue": null,
      "title": "Other runs, oldest first",
      "board": null
    }
  ],
  "rows": [
    {
      "issue": 36,
      "title": "The release process recognises a module the publishing plugin publishes",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-25",
      "parent": null,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 94,
          "repo": "SpartanLaboratories/KotlinBottools",
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 79,
          "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-29T15:02:26Z",
          "hold": "enables"
        },
        {
          "issue": 22,
          "repo": "SpartanLaboratories/SpartanGraphics",
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 65,
          "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 129,
          "repo": "SpartanLaboratories/WebTools",
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 20,
          "repo": "SpartanLaboratories/SpartanGraphics",
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 41,
          "repo": "SpartanLaboratories/GeneralTools",
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 162,
          "repo": "SpartanLabsGaming/MyGameTools",
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 128,
          "repo": "SpartanLaboratories/WebTools",
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 89,
          "repo": "SpartanLaboratories/KotlinBottools",
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-28T00:38:43Z",
          "hold": "enables"
        }
      ],
      "board": "36-release-process/dashboard.html",
      "folder": "36-release-process/",
      "branch": "fix/issue-36-release-process",
      "system": "release-process",
      "step": "document",
      "detail": "Document: 6 of 6 stages done; every stage done.",
      "since": "2026-12-26T15:43:01Z",
      "updated": "2026-12-26T16:18:49Z",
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
          "note": "The eight cases of the component test and the one of the gating test pass, and the code review found nothing. Changes requested for one minor finding on the tests: no case covers the Java column of the summary, whose lines the change rewrote.",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "building",
      "fixOf": null,
      "landed": null,
      "reconciliation": {
        "state": "planned",
        "landed": null,
        "total": null
      },
      "active": true,
      "systemName": "release-process",
      "run": {
        "visits": [
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-26T15:05:20Z",
            "to": "2026-12-26T15:23:07Z",
            "ms": 1067000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-26T15:23:07Z",
            "to": "2026-12-26T15:24:10Z",
            "ms": 63000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-26T15:24:10Z",
            "to": "2026-12-26T15:25:05Z",
            "ms": 55000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-26T15:25:05Z",
            "to": "2026-12-26T15:28:30Z",
            "ms": 205000
          },
          {
            "step": "remediation",
            "label": "Resolution",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-26T15:28:30Z",
            "to": "2026-12-26T15:39:22Z",
            "ms": 652000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-26T15:39:22Z",
            "to": "2026-12-26T15:42:29Z",
            "ms": 187000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-26T15:42:29Z",
            "to": "2026-12-26T15:43:01Z",
            "ms": 32000
          }
        ],
        "activeMs": 2261000,
        "untimed": 1,
        "rows": 2,
        "asBuilt": {
          "amended": 1,
          "as-planned": 1
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-26T15:28:30Z",
            "findings": {
              "test": 2,
              "code": 1
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-12-26T15:42:29Z",
            "findings": {
              "test": 1,
              "code": 0
            },
            "route": "on-the-spot"
          }
        ],
        "sized": "2026-12-26T15:05:20Z",
        "merged": null
      },
      "group": "other",
      "order": 0
    }
  ],
  "roadmap": [],
  "unscheduled": [
    {
      "issue": 52,
      "title": "The Dokka page does not describe a build on the JVM build framework",
      "labels": [],
      "created": "2026-12-28",
      "system": null,
      "unassigned": true
    },
    {
      "issue": 50,
      "title": "The Dokka page asks for failOnWarning.set(true), and the publishing plugin sets it as a default a script can turn off",
      "labels": [],
      "created": "2026-12-27",
      "system": null,
      "unassigned": true
    },
    {
      "issue": 47,
      "title": "Automatic snapshots of a library's default branch",
      "labels": [
        "type: feature"
      ],
      "created": "2026-12-26",
      "system": "release-process"
    },
    {
      "issue": 45,
      "title": "boards.md names the org work board's data by its older schema, org-work-board/1",
      "labels": [],
      "created": "2026-12-26",
      "system": null,
      "unassigned": true
    },
    {
      "issue": 43,
      "title": "The Commenting page leaves the group of some imports open",
      "labels": [],
      "created": "2026-12-26",
      "system": null,
      "unassigned": true
    },
    {
      "issue": 37,
      "title": "R-30 says how Gradle plugin and task code logs",
      "labels": [],
      "created": "2026-12-25",
      "system": null,
      "unassigned": true
    },
    {
      "issue": 34,
      "title": "R-137 import groups: the Spartan Laboratories prefix does not match the organization's packages",
      "labels": [],
      "created": "2026-12-22",
      "system": null,
      "unassigned": true
    },
    {
      "issue": 32,
      "title": "The Dokka page does not say whether an unpublished module may stay out of the root aggregate",
      "labels": [],
      "created": "2026-12-15",
      "system": null,
      "unassigned": true
    },
    {
      "issue": 31,
      "title": "Component tests: say whether a test's own temporary directory and a restored system property count as simulated",
      "labels": [],
      "created": "2026-12-15",
      "system": null,
      "unassigned": true
    },
    {
      "issue": 19,
      "title": "rule-check --write: a quote of a file the same run rewrites is left stale until a second run",
      "labels": [],
      "created": "2026-12-05",
      "system": null
    },
    {
      "issue": 18,
      "title": "rule-check: the retired parts of a retired tiered id are reported as orphans",
      "labels": [],
      "created": "2026-12-05",
      "system": null
    },
    {
      "issue": 17,
      "title": "Structure and rule-check.js: let a third-party skill's SKILL.md hold pointers that stand on their targets' lists",
      "labels": [
        "type: feature"
      ],
      "created": "2026-11-29",
      "system": null
    },
    {
      "issue": 16,
      "title": "rule-check.js: check that the list of installed third-party skills is complete",
      "labels": [
        "type: feature"
      ],
      "created": "2026-11-29",
      "system": null
    },
    {
      "issue": 15,
      "title": "rule-check: a retired id whose replacement is a pointer rule or a splinter is reported as naming neither an id in use nor a retired one",
      "labels": [
        "type: bug"
      ],
      "created": "2026-11-23",
      "system": null
    },
    {
      "issue": 14,
      "title": "rule-check: a quoted heading that wraps onto the next line is not found",
      "labels": [],
      "created": "2026-11-21",
      "system": null
    },
    {
      "issue": 13,
      "title": "rule-check: a quoted section reference is matched by a file's base name, so files that share a name are confused",
      "labels": [],
      "created": "2026-11-21",
      "system": null
    },
    {
      "issue": 6,
      "title": "documentation/dokka.md: a broken KDoc link only fails the build with failOnWarning, which the standard does not ask for",
      "labels": [],
      "created": "2026-11-08",
      "system": null,
      "unassigned": true
    }
  ],
  "issues": [
    {
      "issue": 6,
      "state": "OPEN",
      "created": "2026-11-08"
    },
    {
      "issue": 13,
      "state": "OPEN",
      "created": "2026-11-21"
    },
    {
      "issue": 14,
      "state": "OPEN",
      "created": "2026-11-21"
    },
    {
      "issue": 15,
      "state": "OPEN",
      "created": "2026-11-23"
    },
    {
      "issue": 16,
      "state": "OPEN",
      "created": "2026-11-29"
    },
    {
      "issue": 17,
      "state": "OPEN",
      "created": "2026-11-29"
    },
    {
      "issue": 18,
      "state": "OPEN",
      "created": "2026-12-05"
    },
    {
      "issue": 19,
      "state": "OPEN",
      "created": "2026-12-05"
    },
    {
      "issue": 20,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-06",
      "closedAt": "2026-12-07",
      "title": "Plan board: a retime cannot separate two events of one name recorded at the same arrival time"
    },
    {
      "issue": 31,
      "state": "OPEN",
      "created": "2026-12-15"
    },
    {
      "issue": 32,
      "state": "OPEN",
      "created": "2026-12-15"
    },
    {
      "issue": 33,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-21",
      "closedAt": "2026-12-23",
      "title": "R-135 has no rule for the CHANGELOG of a repository's second version line"
    },
    {
      "issue": 34,
      "state": "OPEN",
      "created": "2026-12-22"
    },
    {
      "issue": 35,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-23",
      "closedAt": "2026-12-23",
      "title": "Versioning (R-150): say how build tooling that carries third-party tools is versioned"
    },
    {
      "issue": 36,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-12-25",
      "closedAt": "2026-12-26"
    },
    {
      "issue": 37,
      "state": "OPEN",
      "created": "2026-12-25"
    },
    {
      "issue": 43,
      "state": "OPEN",
      "created": "2026-12-26"
    },
    {
      "issue": 45,
      "state": "OPEN",
      "created": "2026-12-26"
    },
    {
      "issue": 47,
      "state": "OPEN",
      "created": "2026-12-26"
    },
    {
      "issue": 50,
      "state": "OPEN",
      "created": "2026-12-27"
    },
    {
      "issue": 52,
      "state": "OPEN",
      "created": "2026-12-28"
    }
  ]
}
);
