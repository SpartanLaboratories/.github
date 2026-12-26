# Plan: the release process recognises a module the publishing plugin publishes

- **Covers:** [SpartanLaboratories/.github#36](https://github.com/SpartanLaboratories/.github/issues/36), "The release
  process recognises a module the publishing plugin publishes".
- **Architecture:** unit 4, slug `release-process`, of the roadmap after SpartanLabsBuildFramework 1.0.0
  ([section 7.10 of its architecture](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/main/docs/plans/65-roadmap-after-1-0-0/architecture.md#710-organization-rules-and-documents)).
- **Branch:** `fix/issue-36-release-process`, cut from `main` at `5bf7b82`. The plan is committed with the work.
- **What this plans:** two demands that the file check of the rehearsal does not make, and the tests of the check.
- **Status:** planning only. No version moves.

## Requirements

1. The rehearsal, and so a publish, fails when a Gradle plugin module declares a plugin id whose marker,
   `<id>:<id>.gradle.plugin` at the module's version, the build did not make.
2. It fails when a version catalog's POM has no `<artifact>-<version>.toml` beside it.
3. A library's module, a plugin module with all its markers and a catalog with its file pass. So does a module whose
   jar holds a plugin descriptor written by hand, for which Gradle publishes no marker, a platform's part of a
   multiplatform library included.
4. A missing jar is reported as missing, and no marker is asked of its module while it is missing.

## Root cause

In `.github/workflows/library-rehearse.yml`, step "Check the files":

- `:163-167`: files are demanded for the packaging `jar` alone, so a catalog (`toml`) needs nothing beside its POM.
- `:151-182`: no jar is opened, so nothing knows which plugin ids a module declares. `:135` accepts any
  `<group>.gradle.plugin` that was made, and `:186` demands only the named coordinates. A publish cannot name a marker:
  `library-publish.yml:73-74` takes coordinates of the group `io.github.<owner>` alone.

On repositories built by Gradle 9.7.1, with Maven Central answering 404, the script as it stands exits 0 and reports
nothing when a marker or a catalog's `.toml` is taken away.

## Fix

What the built files hold, from samples built by Gradle 9.7.1 (Java, Kotlin/JVM and Kotlin Multiplatform 2.4.0) and
from the framework's published `1.0.0` files:

- A plugin module's jar holds `META-INF/gradle-plugins/<id>.properties` for each declared id, and each id has a marker
  of packaging `pom` at the module's version. The sources and javadoc jars hold no descriptor of a declared id.
- In a Java or Kotlin/JVM module, a descriptor written by hand in `src/main/resources` is in the jar and in the sources
  jar, and has no marker.
- In the JVM part of a multiplatform library, a descriptor written by hand is in the jar and not in the sources jar,
  which holds no resources. The part's `.module` names the root it belongs to in `component.url`, as the published
  `markers-core-jvm`'s does; a plugin module's `.module` has none.
- Kotlin 2.4.0 fails the build of a multiplatform module that applies `java-gradle-plugin`, so no such part declares a
  plugin.
- A version catalog's POM has the packaging `toml`, with the `.toml` beside it.
- The Maven publish plugin's `coordinates(version = …)` gives the markers the same version
  ([0.37.0](https://github.com/vanniktech/gradle-maven-publish-plugin/blob/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish/MavenPublishBaseExtension.kt)).

All of the change is in the script embedded in `library-rehearse.yml`. It stays embedded: in a called workflow the
checkout is the caller's repository, which does not hold this repository's files.

1. Import `zipfile` (`:119`), and add `markers_due = []` to the lists of `:125`.
2. Before `on_central`, add:

   ```python
   def plugin_ids(jar):
       """The plugin ids a jar's descriptors, META-INF/gradle-plugins/<id>.properties, name."""
       prefix, suffix = "META-INF/gradle-plugins/", ".properties"
       with zipfile.ZipFile(jar) as entries:
           return {n[len(prefix):-len(suffix)] for n in entries.namelist() if n.startswith(prefix) and n.endswith(suffix)}
   ```

3. Inside the loop, after `packaging` (`:163`), read the module's `.module` once:

   ```python
   module = pom.with_suffix(".module")
   metadata = json.loads(module.read_text("utf-8")) if module.is_file() else {}
   ```

   and have the Java column (`:177-181`) read it:

   ```python
   found = {v.get("attributes", {}).get("org.gradle.jvm.version") for v in metadata.get("variants", [])} - {None}
   java = ", ".join(str(j) for j in sorted(found)) or "-"
   ```

4. Replace `:164-167` with:

   ```python
   # What stands beside a POM: a library's or a Gradle plugin's jars, a version catalog's file. A marker and a platform are a POM alone.
   for suffix in {"jar": (".jar", "-sources.jar", "-javadoc.jar"), "toml": (".toml",)}.get(packaging, ()):
       if base + suffix not in files:
           errors.append(f"{name}: no {base + suffix}")
   # The plugins a module declares: Gradle writes their descriptors into its jar and not into its sources jar, and publishes a marker
   # for each. A descriptor written by hand is in both jars and has none. A platform's part of a multiplatform library, whose .module
   # names its root, declares no plugin, and its sources jar holds no resources. While a jar is missing, that alone is reported.
   part = "url" in metadata.get("component", {})
   if packaging == "jar" and not part and {f"{base}.jar", f"{base}-sources.jar"} <= files:
       for plugin in sorted(plugin_ids(pom.parent / f"{base}.jar") - plugin_ids(pom.parent / f"{base}-sources.jar")):
           markers_due.append((name, plugin, f"{plugin}:{plugin}.gradle.plugin:{version}"))
   ```

5. After the loop, when every module made is known, add:

   ```python
   # A build applies a plugin by its id through its marker, which Gradle publishes at the module's version.
   errors += [f"{name}: no marker {marker} of its plugin {plugin}" for name, plugin, marker in markers_due if marker not in made]
   ```

Both findings are errors, in a rehearsal as before a publish, like a missing jar. A missing jar is still reported by
the file check, and the marker demand waits for both the jar and the sources jar: without the sources jar a descriptor
written by hand cannot be told from a declared one, and the run fails on the missing jar already. A jar that cannot be
read as a zip ends the step with Python's error, as a POM that is not XML does. `belongs` and the publish job do not
change.

No README or CHANGELOG change: in this repository only a change of the scripts under `scripts/` adds a CHANGELOG entry
(R-135), and what the README says of the rehearsal stays true.

## Regression test

Two sets, offline and of the standard library alone, each run from the repository's root before a commit; each file's
docstring gives its command. No workflow of this repository runs tests.

### Component

- **Set, package, path:** component, `testing.component`,
  `src/test/python/testing/component/test_library_rehearse.py` (new), run with
  `python3 -B -m unittest discover -s src/test/python/testing/component`. It holds every case of the check.
- **How:** it takes the script out of the workflow (the lines between `<<'PYTHON'` and `PYTHON`, less their
  indentation), writes it to a temporary folder beside a made-up `m2` repository with real zip jars, and runs it with
  `runpy`, the variables it reads set and `urllib.request.urlopen` mocked to answer 404. `PUBLISH` is `false` and
  `COORDINATES` empty.
- **Repository:** a library with a hand-written descriptor in its jar and sources jar; a plugin module whose jar names
  `io.github.example.first` and `io.github.example.second`, with both markers and a `.module` without `component.url`;
  a catalog. All in the group `io.github.example` at `1.2.3`. Each case changes one thing.
- **Assertions**, on the exit status and the `::error::` and `::warning::` lines:

| Case | Passes on `main` | After the fix |
|---|---|---|
| Everything made | yes | status 0, no line |
| The second marker removed | no | status 1, exactly `::error::io.github.example:plugin:1.2.3: no marker io.github.example.second:io.github.example.second.gradle.plugin:1.2.3 of its plugin io.github.example.second` |
| The second marker at `1.2.4` only | no | status 1, the same line |
| The catalog's `.toml` removed | no | status 1, exactly `::error::io.github.example:catalog:1.2.3: no catalog-1.2.3.toml` |
| The plugin module's jar removed | yes | status 1, exactly `::error::io.github.example:plugin:1.2.3: no plugin-1.2.3.jar` |
| The library's sources jar removed | yes | status 1, exactly `::error::io.github.example:library:1.2.3: no library-1.2.3-sources.jar` |
| The library's javadoc jar removed | yes | status 1, exactly `::error::io.github.example:library:1.2.3: no library-1.2.3-javadoc.jar` |
| A platform's part added: a hand-written descriptor in its jar alone, and a `.module` naming a root | yes | status 0, no line |

### Gating

- **Set, package, path:** gating, `testing.gating`, `src/test/python/testing/gating/test_library_rehearse.py` (new), run
  with `python3 -B -m unittest discover -s src/test/python/testing/gating`.
- **What it adds:** it reads the script as the runner does. It takes the step's `run` block less the block's
  indentation, as YAML does, and ends the script at the first line that is `PYTHON` alone, as bash does; the line that
  runs the file must follow. An end line indented further than the block leaves bash writing the rest of the step into
  the file: the check never runs, and the step passes. The component test finds the end line with its spaces stripped,
  so it does not see this.
- **One case**, for the new function and both demands, with the variables and the mock of the component test: a plugin
  module whose jar names `io.github.example.first` and has no marker, and a catalog without its `.toml`. Status 1 and
  exactly these two lines, which `main` does not print:

  ```text
  ::error::io.github.example:catalog:1.2.3: no catalog-1.2.3.toml
  ::error::io.github.example:plugin:1.2.3: no marker io.github.example.first:io.github.example.first.gradle.plugin:1.2.3 of its plugin io.github.example.first
  ```

## Risks

- **Every library gets the check at the merge**, since each calls the workflow from `main`. A build that passed fails
  only where a marker or a catalog's file is missing, or in the next three cases. The framework's published `1.0.0`
  files pass.
- **A module that switches markers off** (`gradlePlugin { isAutomatedPublishing = false }`) fails, as its plugin could
  not be applied by its id. No module of the framework does this.
- **A jar that bundles another plugin's descriptor**, as a shaded dependency can, is asked for that marker and fails.
  No module of the framework bundles one.
- **A platform's part is known by its `.module`.** One published without module metadata, holding a descriptor written
  by hand, is asked for a marker. Kotlin publishes the metadata by default.
- **A build that packs the generated descriptors into its sources jar** leaves those markers unchecked. Gradle does not
  do this by itself.
- **A later Kotlin that lets a multiplatform module declare a plugin** would leave that part's markers unchecked.
- **No run on GitHub before the merge.** The check first runs at a library's next rehearsal. A start by hand of the
  framework's release workflow, as a rehearsal of its default branch, shows it and publishes nothing.

## Version control

Branch `fix/issue-36-release-process`. One `fix:` change: the workflow and the tests together, with this plan, and no
`__pycache__`. It lands before SpartanLaboratories/KotlinBottools#89 and
SpartanLaboratories/SpartanLabsBuildFramework#79. SpartanLaboratories/.github#47 changes the same workflow afterwards.

### Stages

| id | name | brief | kind | steps |
|---|---|---|---|---|
| `demands` | The marker and catalog demands | The rehearsal asks for the marker of each declared plugin id and for the file of a version catalog, held by gating and component tests. | work | `demands-test: Write the gating and component tests`; `demands-check: Add the two demands to the file check` |
| `verification` | The verification | The tests pass, the workflow parses, and the changed check passes the framework's published files. | check | `verify-test: The gating and component tests`; `verify-workflow: The workflow file parses`; `verify-published: The published 1.0.0 files pass` |

`verify-workflow` parses the file as YAML, with `actionlint` as well where it is installed. `verify-published` runs the
changed script, Maven Central answering 404, on the nine modules of the framework's `1.0.0` as Maven Central serves
them (or Google's mirror of it, where Central throttles): status 0 and no `::error::`.
