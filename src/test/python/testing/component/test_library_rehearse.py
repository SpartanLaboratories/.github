"""The file check of the library rehearsal, run on a made-up repository of built files.

Run it from the repository's root:

    python3 -B -m unittest discover -s src/test/python/testing/component
"""
import contextlib
import io
import json
import os
import pathlib
import runpy
import tempfile
import textwrap
import unittest
import urllib.error
import zipfile
from unittest import mock

WORKFLOW = pathlib.Path(__file__).resolve().parents[5] / ".github" / "workflows" / "library-rehearse.yml"
GROUP, VERSION = "io.github.example", "1.2.3"
FIRST, SECOND, BY_HAND = f"{GROUP}.first", f"{GROUP}.second", f"{GROUP}.byhand"

# Every element that the check asks of a POM.
# language=xml
POM = (
    "<project><packaging>{packaging}</packaging><name>n</name><description>d</description><url>u</url>"
    "<licenses><license><name>l</name></license></licenses>"
    "<developers><developer><name>d</name></developer></developers><scm><url>s</url></scm></project>"
)


def embedded_check():
    """The script between <<'PYTHON' and PYTHON in the workflow, less its indentation."""
    lines = WORKFLOW.read_text("utf-8").splitlines()
    start = next(i for i, line in enumerate(lines) if line.endswith("<<'PYTHON'"))
    end = next(i for i in range(start, len(lines)) if lines[i].strip() == "PYTHON")
    return textwrap.dedent("\n".join(lines[start + 1:end]) + "\n")


def write_jar(path, plugins=()):
    with zipfile.ZipFile(path, "w") as jar:
        jar.writestr("META-INF/MANIFEST.MF", "Manifest-Version: 1.0\n")
        for plugin in plugins:
            # language=properties
            jar.writestr(f"META-INF/gradle-plugins/{plugin}.properties", "implementation-class=example.Plugin\n")


class LibraryRehearseCheckTest(unittest.TestCase):

    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.temp = pathlib.Path(folder.name)
        self.script = self.temp / "check_files.py"
        self.script.write_text(embedded_check(), "utf-8")
        # A descriptor written by hand is a resource, so it is in the sources jar as well.
        self.library = self.make_jars("library", in_jar=[BY_HAND], in_sources=[BY_HAND])
        self.plugin = self.make_jars("plugin", in_jar=[FIRST, SECOND])
        self.write_module(self.plugin, "plugin")
        self.make_marker(FIRST)
        self.second_marker = self.make_marker(SECOND)
        self.catalog_file = self.make_pom(GROUP, "catalog", "toml").with_suffix(".toml")
        self.catalog_file.write_text("[versions]\n", "utf-8")

    def make_pom(self, group, artifact, packaging, version=VERSION):
        folder = self.temp.joinpath("m2", *group.split("."), artifact, version)
        folder.mkdir(parents=True)
        pom = folder / f"{artifact}-{version}.pom"
        pom.write_text(POM.format(packaging=packaging), "utf-8")
        return pom

    def make_jars(self, artifact, in_jar, in_sources=()):
        folder = self.make_pom(GROUP, artifact, "jar").parent
        write_jar(folder / f"{artifact}-{VERSION}.jar", in_jar)
        write_jar(folder / f"{artifact}-{VERSION}-sources.jar", in_sources)
        write_jar(folder / f"{artifact}-{VERSION}-javadoc.jar")
        return folder

    def write_module(self, folder, artifact, variants=(), **component):
        """Writes an artifact's Gradle module metadata, with its variants; any other keyword adds a field to its component or replaces a default."""
        metadata = {"component": {"group": GROUP, "module": artifact, "version": VERSION, **component}, "variants": list(variants)}
        (folder / f"{artifact}-{VERSION}.module").write_text(json.dumps(metadata), "utf-8")

    def make_marker(self, plugin, version=VERSION):
        return self.make_pom(plugin, f"{plugin}.gradle.plugin", "pom", version)

    def check(self):
        """Runs the check, Maven Central answering 404: its exit status, and the errors and warnings it printed."""
        variables = {
            "RUNNER_TEMP": str(self.temp),
            "GITHUB_STEP_SUMMARY": str(self.temp / "summary.md"),
            "COORDINATES": "",
            "PUBLISH": "false",
            "REPOSITORY": "example/library",
            "COMMIT": "0" * 40,
        }
        not_found = urllib.error.HTTPError("https://repo1.maven.org/", 404, "Not Found", None, None)
        printed = io.StringIO()
        with mock.patch.dict(os.environ, variables), \
                mock.patch("urllib.request.urlopen", side_effect=not_found), \
                contextlib.redirect_stdout(printed), \
                self.assertRaises(SystemExit) as end:
            runpy.run_path(str(self.script), run_name="__main__")
        found = [line for line in printed.getvalue().splitlines() if line.startswith(("::error::", "::warning::"))]
        return end.exception.code, found

    def assert_second_marker_is_missed(self):
        missed = (
            f"::error::{GROUP}:plugin:{VERSION}: no marker {SECOND}:{SECOND}.gradle.plugin:{VERSION} of its plugin {SECOND}"
        )
        self.assertEqual((1, [missed]), self.check())

    def test_passes_when_everything_is_made(self):
        self.assertEqual((0, []), self.check())

    def test_fails_when_a_declared_plugin_has_no_marker(self):
        self.second_marker.unlink()
        self.assert_second_marker_is_missed()

    def test_fails_when_the_marker_is_at_another_version_only(self):
        self.second_marker.unlink()
        self.make_marker(SECOND, version="1.2.4")
        self.assert_second_marker_is_missed()

    def test_fails_when_a_catalog_has_no_file(self):
        self.catalog_file.unlink()
        self.assertEqual((1, [f"::error::{GROUP}:catalog:{VERSION}: no catalog-{VERSION}.toml"]), self.check())

    def test_reports_a_missing_jar_alone(self):
        (self.plugin / f"plugin-{VERSION}.jar").unlink()
        self.assertEqual((1, [f"::error::{GROUP}:plugin:{VERSION}: no plugin-{VERSION}.jar"]), self.check())

    def test_reports_a_missing_sources_jar_alone(self):
        (self.library / f"library-{VERSION}-sources.jar").unlink()
        self.assertEqual((1, [f"::error::{GROUP}:library:{VERSION}: no library-{VERSION}-sources.jar"]), self.check())

    def test_reports_a_missing_javadoc_jar(self):
        (self.library / f"library-{VERSION}-javadoc.jar").unlink()
        self.assertEqual((1, [f"::error::{GROUP}:library:{VERSION}: no library-{VERSION}-javadoc.jar"]), self.check())

    def test_asks_no_marker_of_a_platforms_part(self):
        # The sources jar of a multiplatform library's part holds no resources, so a descriptor written by hand is in its jar alone.
        part = self.make_jars("library-jvm", in_jar=[BY_HAND])
        self.write_module(part, "library-jvm", module="library", url=f"../../library/{VERSION}/library-{VERSION}.module")
        self.assertEqual((0, []), self.check())

    def test_the_summary_gives_the_java_a_module_needs(self):
        self.write_module(self.plugin, "plugin", variants=[{"attributes": {"org.gradle.jvm.version": 17}}, {"name": "sources"}])
        self.assertEqual((0, []), self.check())
        rows = (self.temp / "summary.md").read_text("utf-8").splitlines()
        self.assertIn(f"| `{GROUP}:plugin:{VERSION}` | - | 17 | no |", rows)
        # The library has no .module.
        self.assertIn(f"| `{GROUP}:library:{VERSION}` | - | - | no |", rows)


if __name__ == "__main__":
    unittest.main()
