"""The file check of the library rehearsal, read out of the workflow as the runner reads it.

Run it from the repository's root:

    python3 -B -m unittest discover -s src/test/python/testing/gating
"""
import contextlib
import io
import os
import pathlib
import runpy
import tempfile
import unittest
import urllib.error
import zipfile
from unittest import mock

WORKFLOW = pathlib.Path(__file__).resolve().parents[5] / ".github" / "workflows" / "library-rehearse.yml"
GROUP, VERSION = "io.github.example", "1.2.3"
PLUGIN = f"{GROUP}.first"

# Every element that the check asks of a POM.
# language=xml
POM = (
    "<project><packaging>{packaging}</packaging><name>n</name><description>d</description><url>u</url>"
    "<licenses><license><name>l</name></license></licenses>"
    "<developers><developer><name>d</name></developer></developers><scm><url>s</url></scm></project>"
)


def indentation(line):
    return len(line) - len(line.lstrip(" "))


def run_block(step):
    """The lines of a step's run block, less the block's indentation, as YAML reads them."""
    lines = WORKFLOW.read_text("utf-8").splitlines()
    named = next(i for i, line in enumerate(lines) if line.strip() == f"- name: {step}")
    start = next(i for i in range(named, len(lines)) if lines[i].strip() == "run: |") + 1
    indent = indentation(lines[start])
    block = []
    for line in lines[start:]:
        # The block ends at the first line, not blank, that is indented less than its first.
        if line.strip() and indentation(line) < indent:
            break
        block.append(line[indent:])
    return block


class LibraryRehearseScriptTest(unittest.TestCase):

    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.temp = pathlib.Path(folder.name)

    def embedded_check(self):
        """The script bash writes: it ends at the first line that is PYTHON alone, with no space before it."""
        block = run_block("Check the files")
        start = next(i for i, line in enumerate(block) if line.endswith("<<'PYTHON'"))
        self.assertTrue("PYTHON" in block[start + 1:], "no line ends the script")
        end = block.index("PYTHON", start + 1)
        self.assertEqual(['python3 -I "$RUNNER_TEMP/check_files.py"'], block[end + 1:end + 2], "the script is not run")
        return "\n".join(block[start + 1:end]) + "\n"

    def make_pom(self, artifact, packaging):
        folder = self.temp.joinpath("m2", *GROUP.split("."), artifact, VERSION)
        folder.mkdir(parents=True)
        (folder / f"{artifact}-{VERSION}.pom").write_text(POM.format(packaging=packaging), "utf-8")
        return folder

    def check(self):
        """Runs the check, Maven Central answering 404: its exit status, and the errors and warnings it printed."""
        script = self.temp / "check_files.py"
        script.write_text(self.embedded_check(), "utf-8")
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
            runpy.run_path(str(script), run_name="__main__")
        found = [line for line in printed.getvalue().splitlines() if line.startswith(("::error::", "::warning::"))]
        return end.exception.code, found

    def test_demands_the_marker_and_the_catalog_file(self):
        self.make_pom("catalog", "toml")
        plugin = self.make_pom("plugin", "jar")
        for suffix in (".jar", "-sources.jar", "-javadoc.jar"):
            with zipfile.ZipFile(plugin / f"plugin-{VERSION}{suffix}", "w") as jar:
                jar.writestr("META-INF/MANIFEST.MF", "Manifest-Version: 1.0\n")
                if suffix == ".jar":
                    # language=properties
                    jar.writestr(f"META-INF/gradle-plugins/{PLUGIN}.properties", "implementation-class=example.Plugin\n")
        self.assertEqual(
            (1, [
                f"::error::{GROUP}:catalog:{VERSION}: no catalog-{VERSION}.toml",
                f"::error::{GROUP}:plugin:{VERSION}: no marker {PLUGIN}:{PLUGIN}.gradle.plugin:{VERSION} of its plugin {PLUGIN}",
            ]),
            self.check())


if __name__ == "__main__":
    unittest.main()
