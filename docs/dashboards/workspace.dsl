// github — C4 model as code (Structurizr DSL): the systems and how they interact. Source of truth for the board beside it.
// As-is at .github fix/issue-36-release-process 315b5f5 (2026-12-26). Code is authoritative on any conflict.
workspace ".github" "The organization's shared files, rules and release workflows." {

    !identifiers hierarchical

    model {
        maintainer = person "Maintainer" "Rehearses, publishes and releases a library."
        libraries = softwareSystem "Library repositories" "Each publishes a library; its release workflow calls this one." "External"
        github = softwareSystem "GitHub" "Runs the workflows and holds each library's tags and releases." "External"
        central = softwareSystem "Maven Central" "Validates and serves what is published." "External"
        org = softwareSystem ".github" "The organization's shared ground: its community health files, its policies, its design manifesto and the structure they are written in, and the workflows that release its libraries." {
            process = container "release-process" "Rehearses a library's release, publishes it to Maven Central, then tags it." "GitHub Actions"
        }
        maintainer -> libraries "Starts the release workflow of"
        maintainer -> org.process "Starts a publish in"
        libraries -> org.process "Call, from main"
        org.process -> central "Publishes to"
        org.process -> github "Makes tags and releases on"
    }

    views {
        systemContext org "Context" ".github and who touches it." {
            include *
            autoLayout lr
        }
        container org "Containers" "The registered systems in the repository." {
            include *
            autoLayout tb
        }
        dynamic org "LibraryRelease" "A library's release, as built." {
            maintainer -> libraries "starts, with no releases"
            libraries -> org.process "calls for a rehearsal"
            maintainer -> org.process "starts a publish"
            org.process -> central "uploads one signed bundle"
            maintainer -> libraries "starts, with the releases"
            libraries -> org.process "calls for the tags"
            org.process -> github "makes each tag and release"
            autoLayout lr
        }
        styles {
            element "Person"          { shape person  background #08427b color #ffffff }
            element "Software System" { background #1168bd color #ffffff }
            element "External"        { background #999999 color #ffffff }
            element "Container"       { background #438dd5 color #ffffff }
            element "Component"       { background #85bbf0 color #000000 }
            element "Internal"        { background #c6dcf5 color #000000 }
            element "Standalone"      { background #eeeeee color #000000 border dotted }
            element "Planned"         { background #ffffff color #666666 border dashed opacity 60 }
        }
    }
}
