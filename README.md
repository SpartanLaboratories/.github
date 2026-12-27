# SpartanLaboratories/.github

This repository holds the default community health files of the Spartan Laboratories
organization, its policies, its design manifesto and the structure they are written in. The
Claude Code configuration its work runs under is the repository
[`claude-global`](https://github.com/SpartanLaboratories/claude-global).

- [Policy](POLICY.md): what every repository of the organization meets.
- [Design Manifesto](DESIGN.md): what the organization's code aims to be.
- [Structure](Structure.md): how these pages are written and pointed at.
- [Contributing](CONTRIBUTING.md): issues, branches, commits, pull requests and merges.
- [State boards](docs/dashboards/index.html): the repository's registered systems as built.
- [Work boards](docs/plans/index.html): how each issue's planning and development is going.

## Shared workflows

- [Library release](.github/workflows/library-release.yml): the release of a library, which each
  repository that publishes one calls from its own release workflow, from this repository's
  `main`. It rehearses a release: it builds and tests one commit and checks the files that
  would go to Maven Central. After a publish it makes the tags and GitHub releases.
- [Publish a library](.github/workflows/library-publish.yml): publishes one library, of this
  organization or of SpartanLabsGaming, to Maven Central. It runs here alone, and only here do the
  secrets stand, in the environment `maven-central`; a library's repository needs none.
- [Update a Project](.github/workflows/projects.yml): adds, updates and removes items of the
  organizations' GitHub Projects. It prints nothing of a Project, and its tokens stand in this
  repository's environment `projects`.
- [Post footer cleanup](.github/workflows/post-footer-cleanup.yml): removes the footer that Claude
  Code puts at the end of the issues and pull requests it posts, from their descriptions alone. Each
  repository that wants it calls it from a workflow of its own, with that repository's own token;
  the file gives that workflow whole. This repository's is
  [`post-footer.yml`](.github/workflows/post-footer.yml).
