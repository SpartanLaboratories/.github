# Internal Consistency Enforcement
<!-- {"name":"Internal Consistency Enforcement","code":"S-E","id":40} -->

The triggers that flag a statement on the pages of S, P and D as breaking the structure that
[R-1 (Structure)](../Structure.md "1-T6") sets; 3.1 also flags a rule of G that S, P or D should hold.
Each trigger names what raises its flag, what becomes of the statement it is raised on, and whether
that is done and reported or asked first. A flag raised is a candidate: nothing changes until its
response is made.

## How a trigger reads
<!-- {"name":"How a trigger reads","code":"S-E-TR","id":1346} -->

Each trigger has three parts:

- **Condition.** What in a page raises the flag.
- **Response.** What becomes of the statement the flag is raised on: it is corrected, made a
  pointer, moved or removed, or shown with what it lacks.
- **Permission.** **Do**: the response is made, then reported with every place it touched.
  **Ask**: the response is proposed, with the places on every side and the reason, and made only
  once the Administrator decides it.

A response is Do only where it changes no rule's meaning: every reader of the page is required to
do after it what they were required to do before, or a decision already made and recorded names the
change. Where a trigger has a part of each, its response is split in two, one under each permission;
a case the Do part does not plainly cover is asked.

## 1. Single source
<!-- {"name":"1. Single source","code":"S-E-SS","id":1347} -->

These triggers enforce [R-1000 (Single source)](../Structure.md#single-source "1000-T6").

### 1.1 Repetition
<!-- {"name":"1.1 Repetition","code":"S-E-SS-1","id":10188} -->

- **Condition.** A rule, a definition or a fact is stated in two places, in whole or in part, and
  the two say the same.
- **Response, Do.** Where one of the two stands in its home by the triggers under 3, the two are
  settled as [R-1000 (Single source)](../Structure.md#single-source "1000-T8") says, and the one made a
  pointer keeps only what it adds.
- **Response, Ask.** Where neither of the two, or both, could be the home, which one stays is
  asked, as that rule says.
- **Permission.** Do where the home is plain; Ask otherwise.

### 1.2 Drift
<!-- {"name":"1.2 Drift","code":"S-E-SS-2","id":10189} -->

- **Condition.** A rule is stated in two places that once said the same and now differ: one
  requires what the other does not, or says it in a way that changes what is required.
- **Response.** One of two:
  - **1.2.1 Align, then point.** The two are settled as
    [R-1000 (Single source)](../Structure.md#single-source "1000-T9") says of a rule stated twice; where the
    one that stays is the older or less correct, it is first brought into line with the other.
  - **1.2.2 Point, and state the difference.** One of the two becomes a pointer at the other,
    followed by what it adds or where it deviates, each with its reason, as
    [R-1000 (Single source)](../Structure.md#single-source "1000-T7") allows.
- **Permission.** Do for 1.2.1 where the home is plain and a decision already made and recorded says
  which of the two is right; Ask otherwise, and always for 1.2.2, which decides that the two places
  differ.

## 2. Nomenclature compliance
<!-- {"name":"2. Nomenclature compliance","code":"S-E-NC","id":1348} -->

The terms are those the vocabularies define,
[R-33 (Nomenclature)](../policy/nomenclature/INDEX.md "33-T2"): each with what it names, the words it rules
out and the uses it allows.

### 2.1 Defined terms properly used
<!-- {"name":"2.1 Defined terms properly used","code":"S-E-NC-1","id":10190} -->

- **Condition.** A page uses a term for what it names and says of it what its definition rules
  out, or writes it in a form its vocabulary does not give.
- **Response, Do.** The term takes the form its vocabulary gives, where only its form differs.
- **Response, Ask.** Where the page says what the definition rules out, which of the two is
  corrected is asked: the page, or the definition as the vocabulary's own rules say.
- **Permission.** Do for a form; Ask otherwise.

### 2.2 Defined terms used only where defined
<!-- {"name":"2.2 Defined terms used only where defined","code":"S-E-NC-2","id":10191} -->

- **Condition.** A page uses a term's word in its ordinary sense, where the word reads well as
  ordinary English but the thing the term names is not meant, outside the uses its vocabulary
  allows.
- **Response, Do.** Another word that carries the ordinary sense replaces it, where it does so with
  the sentence otherwise unchanged.
- **Response, Ask.** Where no word replaces it alone, the wording is asked; where the ordinary use
  should stay, it is added to the uses the vocabulary allows, as the vocabulary's own rules say.
- **Permission.** Do where another word replaces it alone; Ask otherwise.

### 2.3 Avoided terms
<!-- {"name":"2.3 Avoided terms","code":"S-E-NC-3","id":10192} -->

- **Condition.** A page uses a word a term rules out, outside the uses its vocabulary allows.
- **Response, Do.** The word gives way to the wording the vocabulary says to use instead.
- **Response, Ask.** Where the vocabulary gives no wording, or the sentence needs rewording around
  it, the wording is asked.
- **Permission.** Do where the vocabulary's wording replaces the word alone; Ask otherwise.

### 2.4 Missing use of a term
<!-- {"name":"2.4 Missing use of a term","code":"S-E-NC-4","id":10193} -->

- **Condition.** A page means what a term names and says it in generic wording: another word, a
  looser phrase or a description its vocabulary does not rule out.
- **Response, Do.** The term replaces the wording, where it does so with the sentence otherwise
  unchanged.
- **Response, Ask.** The sentence is reworded around the term, where the term does not fit it as it
  stands.
- **Permission.** Do where the term replaces the wording alone; Ask otherwise.

## 3. Placement
<!-- {"name":"3. Placement","code":"S-E-PL","id":1349} -->

Where an item stands decides who reads it and what a difference from it means.

### 3.1 In the rule system
<!-- {"name":"3.1 In the rule system","code":"S-E-PL-1","id":10194} -->

- **Condition.** A rule stands in a root other than the one whose holdings, as
  [R-1 (Structure)](../Structure.md "1-T7") lists them, cover it. Between P and D the test is
  [R-1012 (The placement test)](../Structure.md#the-placement-test "1012-T1"). Between G and S, P and D, either
  way, it is a guard: a rule belongs in G where it governs only how an AI session works, what it
  reads, how it is run and whom it asks; it belongs in S, P or D where it governs the rule system, a
  repository or its code whoever does the work, a person working without an AI session included.
  Of a rule that does both, the part that holds whoever works stands in S, P or D, and G keeps only
  what it adds for a session.
- **Response.** The rule moves to that root, keeping its id
  ([R-1004 (`id`)](../Structure.md#id "1004-T2")), and its old place points at it where its readers still
  need it and may.
- **Permission.** Ask.

### 3.2 Letter code
<!-- {"name":"3.2 Letter code","code":"S-E-PL-2","id":10195} -->

- **Condition.** An item's `code` is not the one its place gives it
  ([R-1007 (`code`)](../Structure.md#code "1007-T1")), or a segment the register gives does not read as the
  name of the item it stands for.
- **Response, Do.** A code is brought to its place by the checker's `--write`, never by hand.
- **Response, Ask.** A segment is changed in the register, which changes the code of every item
  under it and no id.
- **Permission.** Do for a code; Ask for a segment.

### 3.3 Folder and file location
<!-- {"name":"3.3 Folder and file location","code":"S-E-PL-3","id":10196} -->

- **Condition.** A file stands in a folder whose subject is not its own, a file's name is not the
  one [R-1001 (Files and folders)](../Structure.md#files-and-folders "1001-T1") gives what it is, or a rule
  stands in a file or a section whose purpose is not its own
  ([R-1002 (Sections)](../Structure.md#sections "1002-T2")).
- **Response, Do.** A file is renamed to the one name
  [R-1001 (Files and folders)](../Structure.md#files-and-folders "1001-T2") gives it, which changes no id.
- **Response, Ask.** Any other move: the item moves to the folder, file or section whose subject it
  shares, keeping its id and taking the code of its new place.
- **Permission.** Do where [R-1001 (Files and folders)](../Structure.md#files-and-folders "1001-T3") gives
  one name; Ask otherwise.

### 3.4 Unreachable rule
<!-- {"name":"3.4 Unreachable rule","code":"S-E-PL-4","id":10197} -->

- **Condition.** A rule stands where its readers never read it, or its condition can never occur.
- **Response.** A rule its readers never read moves to where they do, or is removed; a rule whose
  condition can never occur is corrected to the case it was meant for, or removed.
- **Permission.** Ask.

## 4. Stale guidance
<!-- {"name":"4. Stale guidance","code":"S-E-SG","id":1350} -->

A rule is stale when what made it right is gone. A stale rule is corrected or removed, and a removed
rule's id is retired ([R-1004 (`id`)](../Structure.md#id "1004-T3")).

### 4.1 Dated
<!-- {"name":"4.1 Dated","code":"S-E-SG-1","id":10198} -->

- **Condition.** A rule's occasion has passed: it governs a task, a release, a migration or a state
  that is over, and nothing it requires still applies.
- **Response.** The rule is removed, or corrected to what of it still applies.
- **Permission.** Ask.

### 4.2 Superseded by a rule
<!-- {"name":"4.2 Superseded by a rule","code":"S-E-SG-2","id":10199} -->

- **Condition.** A newer rule governs the same case and requires otherwise, or requires the same, so
  that the older adds nothing.
- **Response.** The older rule is removed, its id retired with the newer one's as its replacement,
  so that each pointer at it is repointed at the newer ([R-1008 (Pointers)](../Structure.md#pointers "1008-T9")).
- **Permission.** Do where a decision already made and recorded says the newer replaces the older;
  Ask otherwise.

### 4.3 Superseded by a system
<!-- {"name":"4.3 Superseded by a system","code":"S-E-SG-3","id":10200} -->

- **Condition.** A rule requires its reader to do what a tool, a script, a framework or a platform
  the organization uses now does or enforces itself.
- **Response.** The rule is removed, or corrected to what the system leaves to its reader, pointing
  at the system's home where the rule system holds one.
- **Permission.** Ask.

### 4.4 Changed basis
<!-- {"name":"4.4 Changed basis","code":"S-E-SG-4","id":10201} -->

- **Condition.** What a rule rests on (a platform's behaviour, a figure, the way a tool or a
  repository works) has changed in substance since the rule was written, so that it should require
  something else.
- **Response.** The rule is corrected to the basis as it is, or removed.
- **Permission.** Ask.

### 4.5 Outgrown by its reader
<!-- {"name":"4.5 Outgrown by its reader","code":"S-E-SG-5","id":10202} -->

- **Condition.** A rule was written to correct how its reader worked, and its reader no longer works
  that way, or the rule now leads its reader to work worse.
- **Response.** The rule is removed, or corrected to what still serves its reader.
- **Permission.** Ask.

### 4.6 Dead reference
<!-- {"name":"4.6 Dead reference","code":"S-E-SG-6","id":10203} -->

- **Condition.** A rule names a file, a path, a command, a tool, a model or a rule that no longer
  exists where it says. A pointer inside the rule system is the checker's
  ([R-1008 (Pointers)](../Structure.md#pointers "1008-T10")) and raises no trigger.
- **Response, Do.** Where the target has only moved or been renamed, the rule names it as it is
  now, its meaning unchanged.
- **Response, Ask.** Where the target is gone, the rule is corrected to what stands in its place,
  or removed.
- **Permission.** Do for a target that moved; Ask for one that is gone.

## 5. Replacement guidance
<!-- {"name":"5. Replacement guidance","code":"S-E-RG","id":1351} -->

A rule states what is required now.

### 5.1 A replaced rule still named
<!-- {"name":"5.1 A replaced rule still named","code":"S-E-RG-1","id":10204} -->

- **Condition.** A rule names an older rule or practice only to set it aside, as in "when
  `<condition>`, do not `<old rule>`; do `<new rule>`", and its reader would not come to the older
  one if it were not named.
- **Response.** The mention of the older is deleted, and the rule states the newer alone.
- **Permission.** Do where the older is a rule the system once stated and states nowhere now; Ask
  otherwise, since where a reader could come to the older on their own (a common default, a
  platform's, another page's), the "do not" is a rule of its own and stays.

### 5.2 History in rule text
<!-- {"name":"5.2 History in rule text","code":"S-E-RG-2","id":10205} -->

- **Condition.** A rule's text carries its history: a date, when or by whom it was decided, what it
  used to say, or the incident that led to it.
- **Response, Do.** The history is removed, where the rule means the same without it.
- **Response, Ask.** Where its reader needs the reason to apply the rule, the wording that keeps the
  reason without the history is asked.
- **Permission.** Do where the rule means the same without it; Ask otherwise.

## 6. Contradiction
<!-- {"name":"6. Contradiction","code":"S-E-CN","id":1352} -->

- **Condition.** Two different rules have conditions that overlap, and in the overlap their
  responses conflict: a reader cannot follow both.
- **Response.** Which rule governs the overlap is decided; the other is corrected so that its
  condition no longer reaches it, or gives way to the first there, saying so.
- **Permission.** Ask.

## 7. Unactionable rules
<!-- {"name":"7. Unactionable rules","code":"S-E-UR","id":1353} -->

- **Condition.** When a rule applies, or what it requires, cannot be told from its text: a part is
  missing, or its wording leaves the call to its reader, as "appropriately", "where sensible" or "as
  needed" do.
- **Response.** The rule is shown, with what is missing and a wording that would supply it, and is
  corrected once the wording is decided.
- **Permission.** Ask.

## 8. Mechanisable rules
<!-- {"name":"8. Mechanisable rules","code":"S-E-MR","id":1354} -->

- **Condition.** A rule is kept as text that a script, a hook or a setting could enforce.
- **Response.** The rule is shown with the enforcement proposed; its text is cut, to a pointer at
  the enforcement's home where the rule system holds one, only once the enforcement exists.
- **Permission.** Ask.
