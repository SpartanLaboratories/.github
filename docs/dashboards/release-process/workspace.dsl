// release-process — C4 model as code (Structurizr DSL). Source of truth for the structure shown on the board beside it.
// As-is at .github fix/issue-36-release-process 315b5f5 (2026-12-26). Code is authoritative on any conflict.
workspace ".github" "The organization's shared files, rules and release workflows." {

    !identifiers hierarchical

    model {
        maintainer = person "Maintainer" "Rehearses, publishes and releases a library."
        libraries = softwareSystem "Library repositories" "The repositories WebTools, GeneralTools, MyGameTools and SpartanLabsBuildFramework." "External"
        github = softwareSystem "GitHub" "Runs the workflows and holds each library's tags and releases." "External"
        central = softwareSystem "Maven Central" "Validates and serves what is published." "External"
        org = softwareSystem ".github" "The organization's shared ground: its community health files, its policies, its design manifesto and the structure they are written in, and the workflows that release its libraries." {
            process = container "release-process" "Rehearses a library's release, publishes it to Maven Central, then tags it." "GitHub Actions" {
                release = component "library-release.yml" "What a library's release needs apart from its publish: it rehearses, or tags and releases." "called workflow" "Public"
                callRehearse = component "Rehearse, of a release" "Calls the rehearsal, when no releases are named." "calling job" "Internal"
                tag = component "Tag and release" "Makes each missing tag, and its release on GitHub." "job" "Internal"
                rehearse = component "library-rehearse.yml" "Builds and tests one commit, and checks the files a publish would hold." "called workflow" "Public"
                inputs = component "Inputs and commit" "Refuses an input out of its form, and a commit that is not on the default branch outside a pull request." "steps" "Internal"
                build = component "Build and make the files" "Builds and tests each module, and makes its files, unsigned." "Gradle" "Internal"
                files = component "check_files.py" "Checks each POM, jar, catalog and marker the build made." "Python 3" "Internal"
                unsigned = component "unsigned-files" "The files the check passed, kept for a publish." "artifact" "Internal"
                publish = component "library-publish.yml" "Rehearses, signs and uploads a library." "started by hand" "Public"
                request = component "Check the request" "Refuses what may not be published: branch, owner or group." "job" "Internal"
                publishRehearse = component "Rehearse, of a publish" "Calls the rehearsal for the named library, whose warnings then stop the publish." "calling job" "Internal"
                sign = component "Publish to Maven Central" "Takes the unsigned files and runs publish.py with the secrets of the environment maven-central." "job" "Internal"
                publishPy = component "publish.py" "Signs each file, uploads one bundle and waits for the outcome." "Python 3 · gpg" "Internal"
            }
        }
        maintainer -> libraries "Starts the release workflow of"
        maintainer -> org.process.publish "Starts"
        libraries -> org.process.release "Call, from main"
        org.process.release -> org.process.callRehearse "Runs, with no releases named"
        org.process.release -> org.process.tag "Runs, with releases named"
        org.process.callRehearse -> org.process.rehearse "Calls"
        org.process.tag -> github "Makes tags and releases on"
        org.process.rehearse -> org.process.inputs "Runs first"
        org.process.inputs -> org.process.build "Lets start"
        org.process.build -> org.process.files "Makes the files for"
        org.process.files -> central "Asks for versions of"
        org.process.files -> org.process.unsigned "Passes, when a publish follows"
        org.process.publish -> org.process.request "Runs first"
        org.process.request -> org.process.publishRehearse "Lets start"
        org.process.publishRehearse -> org.process.rehearse "Calls, with publish: true"
        org.process.publishRehearse -> org.process.sign "Lets start"
        org.process.sign -> org.process.unsigned "Downloads"
        org.process.sign -> org.process.publishPy "Runs"
        org.process.publishPy -> central "Uploads a signed bundle to"
    }

    views {
        systemContext org "Context" ".github and who touches it." {
            include *
            autoLayout lr
        }
        container org "Containers" "release-process and what it works with." {
            include *
            autoLayout lr
        }
        component org.process "Components" "release-process as built at 315b5f5." {
            include *
            autoLayout tb
        }
        dynamic org.process "Publish" "One publish, as built." {
            maintainer -> org.process.publish "starts it, from main"
            org.process.publish -> org.process.request "checks the request"
            org.process.request -> org.process.publishRehearse "in order"
            org.process.publishRehearse -> org.process.rehearse "calls, with publish: true"
            org.process.files -> org.process.unsigned "keeps the checked files"
            org.process.sign -> org.process.unsigned "takes them"
            org.process.sign -> org.process.publishPy "runs, with the secrets"
            org.process.publishPy -> central "uploads one bundle, reads its state"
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
