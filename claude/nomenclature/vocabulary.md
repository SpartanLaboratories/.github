# Vocabulary — grades, levels, sets and evaluated options
{"name":"Vocabulary — grades, levels, sets and evaluated options","code":"G-N-VO","id":112}

The words for three scales, how much work an issue is, where a piece of documentation sits, and
which group a test belongs to, and for how an option of a question put at the team's console
fares in its evaluation. Each word names one thing and means what this file says wherever it
is used. The rules that use a word are at the home its entry names; this file says what the word
means and holds none of those rules (R-1000 (Single source) [1000-T2]).

## The three words
{"name":"The three words","code":"G-N-VO-W","id":1060}

### grade
{"name":"grade","code":"G-N-VO-W-1","id":10023}
The size of an issue's work: one of four, numbered 1 to 4 from the smallest to the largest. An
issue is graded when it is given its grade, and re-graded when that grade changes. A grade is
always written out, as in "grade 3". What each grade is, what it decides, and who records it where
are in R-143 (Work grades) [143-T5]; the forms committed content never carries are in
R-1301 (3. Work grades) [1301-T1].

```jsonl
{"term":"grade","not":["work level"],"case":"any"}
```

### level
{"name":"level","code":"G-N-VO-W-2","id":10024}
"Level" is the word used for documentation: where a piece of documentation sits, one of the four
documentation levels. The levels and their definition are on the organization's documentation
page, R-1028 (The four levels) [1028-T1]. Neither the size of work nor a group of tests is called a level;
"level" in its everyday senses ("top-level", a log level) names none of these scales.

```jsonl
{"term":"level","not":["maturity level","documentation ring"],"case":"any"}
```

### set
{"name":"set","code":"G-N-VO-W-3","id":10025}
A named group of tests of one kind. A set is called by its name, never by a number. The sets and
their folders are on the organization's testing page, R-1026 (The seven sets) [1026-T1] and R-1027 (Separate
each set by folder / package) [1027-T1].
"Set" in its everyday sense (a set of files) names no group of tests.

```jsonl
{"term":"set","not":["test level"],"case":"any"}
```

## An evaluated option
{"name":"An evaluated option","code":"G-N-VO-E","id":1336}

### Triple A
{"name":"Triple A","code":"G-N-VO-E-1","id":10181}
Jev's Choice on a question put at the team's console, when Jev's evaluation rates it A (0.90 and up)
in each of its three readings: the Choice, the Noul and the Score (R-10134 (Questions) [10134-T32], **Saying
it**). It is also written "AAA", and the question is a Triple A question.

```jsonl
{"term":"Triple A","not":[]}
```

### Gold Star
{"name":"Gold Star","code":"G-N-VO-E-2","id":10182}
A Triple A option that is also the option the question's recommender recommends; the question is a
Gold Star question.

```jsonl
{"term":"Gold Star","not":[]}
```
