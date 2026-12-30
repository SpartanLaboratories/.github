# Boards — the names of the dashboards and their parts
<!-- {"name":"Boards — the names of the dashboards and their parts","code":"P-N-B","id":140} -->

The names of the dashboards every Spartan Labs repository keeps: the boards, their groups, and how
the boards use the interface elements named in
[R-139 (UI elements — one name per element)](https://github.com/SpartanLaboratories/SpartanUI/blob/main/docs/nomenclature/ui.md "139-T2").

## Dashboards and boards
<!-- {"name":"Dashboards and boards","code":"P-N-B-DB","id":1117} -->

"Dashboard" is the umbrella for two groups, and every member of either is a **board**:

| Group | Shows | Its boards |
|-------|-------|------------|
| **State boards** (`docs/dashboards/`) | what the code is and does at a named commit | the **system board**, the **supersystem board**, the **repository state board**; planned: the **org project board**, the **intra-org dependency board** |
| **Work boards** (`docs/plans/`) | how the work is going | the **issue board**, the **tracking board** (a tracking issue's issue board), the **repository work board**, the **org work board** (one board for the organization, in `OrganizationPage`) |

```jsonl
{"term":"board","not":["Page"],"allow":["GitHub Pages","Pages site","Pages workflow","Pages deploy","Pages source","Pages permission","Pages setting","Pages artifact","Pages scope","Pages and OIDC","Pages action","Pages environment","Pages API","Pages endpoint","Pages enablement","Enable Pages","enable Pages","Enabling Pages","enabling Pages","Page helper"]}
```

What each board shows:

| Board | Shows |
|-------|-------|
| **system board** | one system as built: its function first, in its Tabs, then what a consumer can rely on in the Guarantees Panel, then the Context Panel (the roadmap, the unscheduled issues, the plans) |
| **supersystem board** | a group of systems and how they interact, its planned systems drawn dashed |
| **repository state board** | the repository's systems and how they interact, its planned systems drawn dashed |
| **issue board** | one issue: its gap, the options considered, the verdict and the as-built state, and, while its run is alive, the work in progress |
| **tracking board** | a tracking issue's issue board, its Rows the tracking issue's units, each with its progress |
| **repository work board** | every run in the repository at once, and the landed issues |
| **org work board** | every repository of the organization at once: each one's runs, landed issues and tracking chains, linking to that repository's boards |

A board's own word for itself, in its text and its labels, is "board"; the file names and the
scripts follow (`check-board.js`). The kind ids the scripts and the data use are identifiers and
keep their spelling: `plan-board`, an issue or a tracking board (its `<meta name="dashboard">`
and `plan.json`'s `schema: "plan-board/1"`), `work-board`,
and `org-work-board` (its `<meta name="dashboard">` and its `board.json`'s `schema: "org-work-board/1"`).

"Page" is retired: it never names a board (GitHub Pages is something else, and so are its site, workflow, deploy, source, permission, setting, artifact, scope, action, environment, API and endpoint, and enabling it; "Page helpers", the helpers of a paged read, is something else too).

A work board's **data view** is its data file shown on the board, read-only, as the file holds it, the fields kept as data only left
out: an issue or a tracking board's `plan.json`, a repository or the org work board's `board.json`. It stands in the board's Source
Tab.

```jsonl
{"term":"data view","not":["JSON view"]}
```

"JSON view" is retired: it is the data view.

## Companions of the boards
<!-- {"name":"Companions of the boards","code":"P-N-B-CB","id":1118} -->

Beside the boards stand their companions, which are not boards: none is held to a board's template or checks, and no committed board links one. The Whiteboards, the ideas files and the published copies stand as last written: nothing writes or refreshes them, and each is kept where it stands, a Whiteboard or a published copy on its page and an ideas file in its repository.

| Companion | What it is |
|-----------|------------|
| **system Whiteboard** | a private Claude Whiteboard beside a system board: the system's as-built structure as last generated, with its open issues, follow-ups and ideas as notes, and room around it for the user's own thinking |
| **supersystem Whiteboard** | the same beside a supersystem board: its systems as sections and how they interact |
| **repository Whiteboard** | the same for a repository: its supersystems and systems as sections and how they interact |
| **org Whiteboard** | one for the organization, drawn from the org work board, with a free area for the ideas that span repositories |
| **ideas file** | a repository's committed ideas as last written, `docs/plans/ideas.json`, and the organization's, `docs/plans/org-work-board/ideas.json`: each idea's kind, its text and the parts it concerns |
| **published copy** | a committed board also published as a private claude.ai page, as it stood when last published: still that board, the page only where the copy is read |

Together they are "the Whiteboards" ("Whiteboard" capitalised, the product's name), "the ideas files" and "the published copies". A Whiteboard is never called a board, and a board never a Whiteboard.

## Board UI
<!-- {"name":"Board UI","code":"P-N-B-BU","id":1119} -->

Every visible element on a board takes its name from
[R-139 (UI elements — one name per element)](https://github.com/SpartanLaboratories/SpartanUI/blob/main/docs/nomenclature/ui.md "139-T3");
the look follows the boards' colour coding and Legends.

A board's compound names follow
[R-1114 (Naming)](https://github.com/SpartanLaboratories/SpartanUI/blob/main/docs/nomenclature/ui.md#naming "1114-T1"):
the reference that ends a Verdict statement ("§4.2", opening the section's excerpt) is its
**section Chip**, a landed unit's pull request and merge commit on its As built Cell ("PR #89",
"merge 8122af7", each opening what it names) are its **PR Chip** and **merge Chip**, a figure and
its noun in a Cell's head or foot (the Gap Cell's "· 2 evidence", the Verdict Cell's "1 step · 0
tests · 2 risks", a stage's substage with substages of its own in the step Panel, "11 of 19 done
· at 2-3-12", the figure muted at zero) is a **count Label**, and the Chip headed "Now" that holds
the run's latest report in the step Panel is the **Now Chip**.

Where a template's CSS class names an element's kind it carries the type word, so a reader can tell
the kind from the markup without the board: `.card`, `.chip`, `.badge`, `.cell`, `.ring`, `.arrow`,
`.guarantee-card`, and `.kpi-tile` (a KPI Tile), `.verdict-pill` (a verdict Pill), `.dep-pill` (a
DualStatePill), `.legend` (a Legend), `.stepbar` (a StepBar), `.wip-panel` (the WIP Panel), `.unit-card` (a unit Card in a tracking board's chain), `.party-orbit` (a party Orbit), `.entry-chip` (an entry Chip), `.orbit-label` (a party Orbit's Label),
`.fullpulse` (a FullPulse),
`.col-fullpulse` (a whole column's FullPulse), `.colcell-fullpulse` (a Cell carrying its column's
FullPulse at phone width), `.upnext-ring` (the up-next Ring) and `.fillpulse` (the live dot's
FillPulse).

A row exists only for a specific use of a `ui.md` term on the boards, such as a compound name built
on it, or for a deviation from `ui.md`, and never restates `ui.md`
([R-1000 (Single source)](../../Structure.md#single-source "1000-T1")). Each row says what its term is for on
the boards.
The rows stand in three groups, each in `ui.md`'s family order: **deviated**, where the boards depart
from `ui.md` (a row that also names subtypes of its term stands here and names them); **subtyped**,
where the boards name subtypes of the term; and **as-is**, where the boards use the term as `ui.md`
defines it.

### Deviated
<!-- {"name":"Deviated","code":"P-N-B-BU-1","id":10039} -->

| Term | Its purpose on the boards |
|------|---------------------------|
| **Chip** | an issue Chip, an issue by its number, opening its board, or the GitHub issue while it has none; the "part of" Chip, the parent issue, in the header; a branch Chip, the run's branch, in the header; the chain Chip, a tracking board's chain in its header: how many units have landed, which are in progress and which is up next; the org work board's unlinked Chip, saying a board is not linked yet; an entry Chip, a numbered mark on a party Orbit of the Who feels it sub-Tab, and beside its line in the list: a downstream entry by its number, opening it in the inspector, in the colour its entry has on the Consequences sub-Tab, not neutral as `ui.md`'s Chip is |
| **Badge** | in the head of its Card, not on the Card's corner as `ui.md`'s Badge is: on a Consequences Card, the effect Badge, how a downstream party is affected; the need Badge, whether a consumer must change to adopt it; the API-change Badge, whether a public surface was added, changed, deprecated or removed; the version Badge, the release the change takes, in the line at the head of the Consequences sub-Tab, outside any Card, and in the head of a tracking board's unit Card: its bump, its release mark (Release marks, below) and its version |
| **CodeLabel** | a `code` span in the data, a path, a sha, a branch, a class; plain inside a Chip, a Pill, a Tile, a Badge or a Tag |
| **Tracer** | from a KPI Tile up to the part of the Timeline Tile it belongs to (the steps that made the Tile's figure), in their kind of work's colour, labelled with how long that part took; under 760 px its label alone, on the Tile |

### Subtyped
<!-- {"name":"Subtyped","code":"P-N-B-BU-2","id":10040} -->

| Term | Its purpose on the boards |
|------|---------------------------|
| **Panel** | the Guarantees Panel (headed "Guarantees"), the Context Panel (headed "Context"), the WIP Panel (the Panel that holds the WIP strip), the step Panel, a system Panel on the Systems Tab (its own Card the heading; a subsystem's inside its supersystem's), the org work board's repository Panel and organization Panel (a sub-organization's repository Panels inside its organization Panel) and, on an org work board generated while it read the organization's ideas file, its Ideas Panel (headed "Ideas", after the organization Panels on its Repositories Tab: that ideas file, one idea Card per idea), the inspector: the side Panel that shows the selected item, a Hide Button right of its heading |
| **Card** | a guarantee Card, one guarantee a consumer can rely on; a Consequences Card, one consequence of the change as it now stands; an As built Card, one Row as built: its state, its statements and every change from the verdict; a unit Card, a tracking board's unit in progress, with its own run; on a board generated while it read an ideas file, the Ideas Card, in an issue or a tracking board's Context, the ideas of the repository's ideas file that name its issue; on such a board too, an idea Card, one idea of the organization's ideas file, on the org work board's Ideas Panel |
| **Cell** | a Gap, Considered, Verdict or As built Cell; a step Cell |
| **Orbit** | the party Orbits of the Who feels it sub-Tab, on an issue or a tracking board: round the change, one party Orbit per kind of downstream party, the systems innermost, then the published artifacts, then the repositories, consumers and operators |
| **Tab** | each of a board's views: a state board's six core Tabs, its optional ones, its **API & seams** Tab (its public surface and its seams, on a board whose data holds a surface) and a supersystem or repository state board's Systems Tab; a system or a supersystem board's **Reach** Tab (who uses the system, Orbit by Orbit, near to far); a work board's Tabs, among them an issue or a tracking board's **Design** Tab (its Rows across the four columns, Gap to As built), **Timeline** Tab (the Timeline Tile, and the KPI Tiles below it) and **Decisions** Tab (the decision log: every option considered, a declined one kept on record), a tracking board's **Landing Order** Tab (its units as a dependency graph, in landing order), the repository and the org work board's **Run record** Tab (the landed runs and their lanes; on the org work board, the lanes and the landing calendar) and **Blocking** Tab (the open issues, ranked by what waits on each), and a tracking board's **Run record** Tab (its units' runs); on an issue board whose issue has BLUF files ([R-1407 (BLUF file)](documents.md#bluf-file "1407-T2")), its **BLUF files** Tab, between its Tests Tab and its Source Tab (those files, one at a time beside a contents Panel that lists them by `src` and `test`, then by stage), which a tracking board never has; a work board's **Source Tab**, what the board is made from, read-only: its data view, and on an issue board first its plan; a **sub-Tab**, a Tab nested in a Tab, its set a tablist of its own: on an issue or a tracking board, the As built Tab's three sub-Tabs, "Final state", "Who feels it" and "Consequences", in that order, and the Tests Tab's five, "By Row" (the Rows against the test sets) first; on an issue board, a fourth sub-Tab of As built, "How it was built" (the Rows against the implementation stages, and the change's lines by folder), last; on an issue board, the Source Tab's four, "Plan" (the plan as it stands), "Annotated plan", "Redline" and "Data" (its data view), in that order |
| **Tile** | the KPI Tiles, an issue board's counts, each with the Bar of what it counts; the Timeline Tile, the time the run took, step visit by step visit; the repository work board's Runs Tile, every run by its state, and its Landed Tile, the runs that have landed |
| **Pill** | a verdict Pill, the verdict on an option weighed or on a quality review; an as-built Pill, a Row's as-built state; the research-state Pill, the state of a Row's research, in the head of its Considered Cell; the blocked Pill, "⊘ blocked by #n" on the unit up next while a blocker has not landed, in the waiting colour (yellow), drawn by the templates from the unit's blockers alone |
| **Tag** | a header fact with its label (the branch, the systems, a system board's visibility); "UP NEXT" on the unit up next; "⊟ archived" on a system no longer developed; the kind Tag, an idea's kind (fix, improvement, feature, exploration or future, shown in capitals), on the Ideas Card and on an idea Card where a board has them |
| **DualStatePill** | the dependency DualStatePill: the build state on the status scale and the locality on a neutral ramp |
| **PartitionBar** | the footprint PartitionBar, on an issue board's "How it was built" sub-Tab: the change's lines by folder, each folder as wide as the lines changed under it, its own folders in a line under it |
| **Ring** | the research Ring, the research scale on a Considered Cell; the up-next Ring, a still outer Ring on the unit up next; whatever is being worked on, while its run waits on the user |
| **Arrow** | the charging Arrow, the connector into a Verdict Cell; the connectors of a tracking board's units chain |
| **Switch** | the theme Switch (☀ light, ☾ night) and the inspector Switch, in the header, drawn in the neutrals (never the accent or a status colour) |
| **Button** | the inspector's Hide Button, hiding the inspector as the inspector Switch does; the option Button, an option in a Considered Cell, opening it in the inspector; the "back to now" Button, returning the step Panel from a finished step to the current one |
| **ToggleButton** | the kind ToggleButtons, above the footprint PartitionBar, one per kind of file the change holds (code, tests, ABI dumps, build files, documents, generated boards): lit while the PartitionBar counts that kind, not lit while it leaves it out; the filter ToggleButtons, the counts at the head of the API & seams Tab on a system or a supersystem board, one lit at a time: lit while the table shows only the Rows it counts, not lit otherwise |

```jsonl
{"term":"sub-Tab","not":["subtab","sub-tab","SubTab"]}
{"term":"API & seams","not":["API and seams"]}
{"term":"Source Tab","not":["Sources Tab","Plan Tab"]}
```

"subtab" is retired, "sub-tab" is retired and "SubTab" is retired: each is spelled sub-Tab.
"API and seams" is retired: it is spelled API & seams.
"Sources Tab" is retired and "Plan Tab" is retired: each is the Source Tab.

### As-is
<!-- {"name":"As-is","code":"P-N-B-BU-3","id":10041} -->

| Term | Its purpose on the boards |
|------|---------------------------|
| **Row** | an issue board's design point, a tracking board's unit |
| **Disclosure** | a stage of the step Panel (an implementation stage, a plan stage, or a tracking board's architecture stage), a stage's substage that has substages of its own, a remediation's stage, a stage of the Document step, a finished step's visit, a finished Implementation view, a folder line of a step's file list |
| **CodeBlock** | an option's signature, beneath its name |
| **ShareBar** | the Tiles' Bars, but the Quality Reviews Tile's (a SlotBar) and the Timeline Tile's (a Timeline); in the table of landed runs, each run's As built Cell, its Rows by as-built state; on an issue board's Consequences sub-Tab, the line that gives an ABI dump before and after the change; on its Final state sub-Tab, the built statements by state |
| **SlotBar** | the Quality Reviews Tile's Bar, one slot per review allowed, and in the table of landed runs one for each run, one slot per review up to the most any run shown has: filled in order by each review's result, under each filled slot that review's findings (how many, then how many of each severity and kind), under an empty one "not used"; a review still recorded as running on a board that has landed or was cancelled is drawn "–", "no verdict recorded" |
| **StepBar** | the WIP strip of an issue board (its progress strip) and of a tracking board, its chevrons labelled with the step names; the research indicator (planning, research, verification) and the plan step's StepBar (plan writing, plan accepted) in the step Panel, their chevrons labelled with those names; a tracking board's own chain on the phase's Card, one chevron per unit labelled with the unit's name, and in the header's chain Chip under its sentence, one chevron per unit labelled with the unit's issue number; a tracking issue's chain on the state boards' roadmap and on the repository work board's Rows, one chevron per unit labelled with the unit's name, on a line of its own like the WIP strip |
| **Timeline** | the Timeline Tile's Bar: one part per timed step visit |
| **Legend** | one per Tab or per Tile, and one per repository Panel and one for the Ideas Panel where the org work board has one; an issue board's Timeline Tile carries two, its kinds of work (one entry per family, with its steps' shades) and its step visits (one entry per visit, with its times) |
| **FillPulse** | the live indicator's dot while the view is live and changing |
| **FullPulse** | whatever is being worked on, but not while its run waits on the user (the Ring row) |

## Release marks
<!-- {"name":"Release marks","code":"P-N-B-RM","id":1337} -->

A release mark says, on the version Badge, why a change that moves no version moves none. Its
name in the data is an identifier and keeps its spelling; its words are the Badge's.

| Mark | When it stands | Its words on the version Badge |
|------|----------------|--------------------------------|
| **rides** (`release.rides: "<version>"`) | the change lands into a version already set and not yet released on the branch it lands into, and is released with it | "rides <version>, unreleased" (on a unit Card the same) |
| **first** (`release.first: "<version>"`) | the change made an artifact's first release, at that version; it replaces `release.unreleased` once the landing's release has been made | "first release, <version>", in place of "no version moves" (on a unit Card the same) |

## Plan document views
<!-- {"name":"Plan document views","code":"P-N-B-PD","id":1138} -->

A plan document view shows a plan as a document, in one of three forms, each a sub-Tab of an issue board's Source Tab:

| View | What it is |
|------|------------|
| **plan** | the plan as it stands, with no notes and no marks |
| **annotated plan** | the plan as a document, with notes in a margin saying what became of each part |
| **redline** | the current plan marked against the version it replaced: its **inserted** text, the new wording, and its **struck** text, the wording it replaced, still shown, crossed out |

```jsonl
{"term":"annotated plan","not":["commented plan","noted plan","as-built plan"]}
{"term":"redline","not":["Diff","Change view","Comparison"],"allow":["**Diffs**","Diff check"]}
{"term":"struck","not":["Removed"]}
```

"commented plan" is retired, "noted plan" is retired and "as-built plan" is retired: each is an annotated plan.
"Diff" is retired, "Change view" is retired and "Comparison" is retired: each is a redline.
"Removed" is retired: it is struck text.

Its parts:

| Term | Its purpose in the view |
|------|-------------------------|
| **contents Panel** | the view's contents list, under its heading |
| **contents Disclosure** | an entry of the contents Panel that opens in place: its body, its **subcontents**, shown or hidden under it, independently of the other entries |
| **margin Card** | an annotated plan's note in the margin, one per decided statement, in three kinds: built as planned (one folded line), amended, and changed course (the built statement with its departures) |
| **unchanged-blocks Disclosure** | a redline's folded stretch, a run of unchanged blocks, labelled "N unchanged blocks", opened in place |

```jsonl
{"term":"contents Panel","not":["Contents area","Sidebar","TOC","Navigation"]}
{"term":"contents Disclosure","not":["Expander"]}
{"term":"margin Card","not":["Margin note","Annotation","Callout","Sticky"]}
{"term":"unchanged-blocks Disclosure","not":["Hunk"]}
```

"Contents area" is retired, "Sidebar" is retired, "TOC" is retired and "Navigation" is retired: each
is a contents Panel. "Expander" is retired: it is a contents Disclosure. "Margin note" is retired,
"Annotation" is retired, "Callout" is retired and "Sticky" is retired: each is a margin Card.
"Hunk" is retired: it is an unchanged-blocks Disclosure.
