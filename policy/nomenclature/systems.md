# Systems — the system types and the adoption state
<!-- {"name":"Systems — the system types and the adoption state","code":"P-N-S","id":151} -->

The names of the kinds of system the organization builds, for its system boards, for telling one
system from another, and for how its systems are thought of in general: the system types and
their property sheets, and, for a system of a Traditional type, its adoption state, its additions
and their augmentation classes.

## System types
<!-- {"name":"System types","code":"P-N-S-ST","id":1338} -->

A **system type** is the kind of system a system is. The types form one tree: two top-level types,
Traditional and Novel, and the types under Traditional.

| Type | Under | What it is |
|------|-------|------------|
| **Traditional** | — | the top-level type whose types are Meta, Primitive and Common; only a system of a Traditional type has an adoption state |
| **Novel** | — | every system that fits no Traditional type; it has no adoption state until its type becomes a Traditional type |
| **Meta** | Traditional | a system that aids the development process: a tool for the developer, unseen by the consumer of the end product, the application |
| **Build** | Meta | the system a repository builds with, such as SpartanLabsBuildFramework |
| **Failure** | Meta | the failure system, such as the failure module of the planned Phalanx repository |
| **Logging** | Meta | the logging system |
| **Testing** | Meta | the testing system |
| **Primitive** | Traditional | a system other systems need, of no purpose by itself, such as the coordinates and geometry systems of GeneralTools |
| **Common** | Traditional | a recognizable system, met regularly |
| **Networking** | Common | a networking system, such as the WebTools systems |

```jsonl
{"term":"system type","not":[]}
{"term":"Traditional","not":[]}
{"term":"Novel","not":[]}
{"term":"Meta","not":[]}
{"term":"Build","not":[]}
{"term":"Failure","not":[]}
{"term":"Logging","not":[]}
{"term":"Testing","not":[]}
{"term":"Primitive","not":[]}
{"term":"Common","not":[]}
{"term":"Networking","not":[]}
```

## Property sheets
<!-- {"name":"Property sheets","code":"P-N-S-PS","id":1342} -->

A system type can have a **property sheet**: the values a system of that type records, so that
systems of the type can be told apart and compared at a glance. Each value on it is a
**property**. Only the types below have one.

| Type | Property | What it is |
|------|----------|------------|
| **Networking** | **Data Format** | the format of the data the system sends and receives, such as JSON |
| **Networking** | **API Style** | the style of the interface the system offers, such as REST |
| **Networking** | **Protocol** | the protocol the system communicates over, such as HTTP |

```jsonl
{"term":"property sheet","not":[]}
{"term":"property","not":[]}
{"term":"Data Format","not":[]}
{"term":"API Style","not":[]}
{"term":"Protocol","not":[]}
```

## Adoption states
<!-- {"name":"Adoption states","code":"P-N-S-AS","id":1339} -->

A system of a Traditional type has an **adoption state**: where its repository stands on the
organization's standard system of that type. A standard system below 1.0 counts as one that exists.

| State | What it is |
|-------|------------|
| **standard** | the repository uses the standard system, changing only the settings it provides |
| **augmented** | the repository uses the standard system with code of its own added; each addition has an augmentation class (Augmentation classes, below) |
| **declined** | the repository declines to use the standard system, whether or not it builds its own system instead, and gives its justification |
| **unstandardized** | no standard system of the type exists |
| **intended** | the repository has not adopted a standard system below 1.0 and has not declined it |
| **delinquent** | the repository has not adopted a standard system at 1.0 or above and gives no reason for declining it; the board works it out, and it is never recorded by hand |

```jsonl
{"term":"adoption state","not":[]}
{"term":"standard","not":[]}
{"term":"augmented","not":[]}
{"term":"declined","not":[]}
{"term":"unstandardized","not":[]}
{"term":"intended","not":[]}
{"term":"delinquent","not":[]}
```

## Augmentation classes
<!-- {"name":"Augmentation classes","code":"P-N-S-CL","id":1340} -->

An **addition** is functionality an augmented system adds to the standard system, in code of its
repository's own. Each addition has an **augmentation class**: where the standard system stands on
that functionality, not where the repository's own code stands.

| Augmentation class | What it is |
|--------------------|------------|
| **unconsidered** | the standard system makes no mention of it |
| **planned** | it is on the standard system's plan or roadmap only |
| **partial** | the standard system implements it, with part of the functionality missing |
| **excluded** | the standard system explicitly does not plan it |

```jsonl
{"term":"addition","not":[]}
{"term":"augmentation class","not":[]}
{"term":"unconsidered","not":[]}
{"term":"planned","not":[]}
{"term":"partial","not":[]}
{"term":"excluded","not":[]}
```
