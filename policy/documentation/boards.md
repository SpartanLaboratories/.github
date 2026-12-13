# Boards as documentation
<!-- {"name":"Boards as documentation","code":"P-D-B","id":136,"pointerMark":1} -->

Every repository keeps two groups of boards: the state boards and the work boards.
Each board is defined in
[R-140 (Boards — the names of the dashboards and their parts)](../nomenclature/boards.md "140-T2").

## The state boards
<!-- {"name":"The state boards","code":"P-D-B-SB","id":1101} -->

The state boards are the repository's architecture documentation, browsable and of high fidelity.

## The system type and adoption state of each system
<!-- {"name":"The system type and adoption state of each system","code":"P-D-B-AS","id":1341} -->

The state boards record the system type of each system and, for each system of a Traditional system
type, its adoption state, with the justification of a declined system and the augmentation class
of each addition of an augmented one, in the terms of [R-151 (Systems — the system types and the adoption state)](../nomenclature/systems.md "151-T2").
A delinquent system is a gap.

## The work boards
<!-- {"name":"The work boards","code":"P-D-B-WB","id":1102} -->

The work boards are the audit trail of the repository's architectural decisions. An issue board is
a general representation with little code; the issue's `plan.md` and `final-implementation.md`
keep the details beside it.
