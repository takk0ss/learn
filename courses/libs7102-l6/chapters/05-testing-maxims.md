---
title: "A maxim is tested in four steps: failing the first gives a perfect duty, failing the second an imperfect one"
minutes: 40
---

The universal law formula becomes a decision procedure. Slide 24 takes it from the Stanford Encyclopedia of Philosophy (SEP): four steps, two of which are tests. Listed questions K7 to K10 all ask about this procedure.

## A maxim states the act, the circumstance and the end

The course notes define a **maxim** as *a principle that explains the reason for why you are performing the action in a given circumstance*. Its form (SEP): **"I will A in C in order to realize or produce E"**, where A is an act type, C a type of circumstance and E the end.

Example: "I will copy a competitor's patented code (A) when a deadline is close (C) in order to ship on time (E)."

## The four steps contain two tests

Slide 24:

1. *formulate a maxim that enshrines your reason for acting as you propose.*
2. *recast that maxim as a universal law of nature governing all rational agents, and so as holding that all must, by natural law, act as you yourself propose to act in these circumstances.*
3. **Test 1:** *consider whether your maxim is even conceivable in a world governed by this law of nature. If it is* [no contradiction in conception], *then,*
4. **Test 2:** *ask yourself whether you would, or could, rationally will to act on your maxim in such a world. If you could* [no contradiction in will], *then your action is morally permissible.*

```diagram
{ "type": "flow", "dir": "tb", "title": "Testing a maxim (slides 24-25)", "nodes": [ { "id": "m", "label": "1. Formulate the maxim", "sub": "I will A in C to produce E" }, { "id": "u", "label": "2. Universalize it", "sub": "a law of nature for all" }, { "id": "t1", "label": "3. Test 1: conceivable?", "sub": "no: contradiction in conception, perfect duty" }, { "id": "t2", "label": "4. Test 2: can you will it?", "sub": "no: contradiction in will, imperfect duty" }, { "id": "ok", "label": "Passes both: permissible", "sub": "not a duty", "kind": "pill" } ], "edges": [ { "from": "m", "to": "u" }, { "from": "u", "to": "t1" }, { "from": "t1", "to": "t2", "label": "yes" }, { "from": "t2", "to": "ok", "label": "yes" } ], "hi": ["t1", "t2"], "caption": "Duties come only from a failed test: the CI works by forbidding." }
```

Universalizing does not mean asking whether everyone would agree, or whether everyone already does it. The course notes: *This is a test one does in one's own mind to determine whether it is rational for one to will it to be like a law of nature.* It is a thought experiment: would my maxim still *make sense/work as designed in a hypothetical world governed by it?*

## A contradiction in conception: the maxim defeats itself

Slide 28 runs a maxim that fails Test 1:

- Maxim: *"I am to lie when in trouble"*.
- Universal law: *"Everyone who is in trouble is entitled to lie"*.
- Test 1: *No, the maxim is not even conceivable in that scenario. One's word would be meaningless in a world where all are entitled to lie. It's a contradiction in conception because in a world governed by this law, the maxim serves no purpose.*
- Test 2: not needed.
- *Conclusion: We can never lie (perfect duty - admits of no exceptions).*

The course notes' false promise works the same way: *If everyone made false promises when they needed money, no one would believe those promises, and there would be no such thing as a promise.* So the universalized maxim destroys the practice it relies on and can no longer achieve its end.

## A contradiction in will: conceivable, but you cannot rationally want it

Slide 31: Kant's example is indifference to the needs of others. *It is not contradictory to imagine a world in which everyone is indifferent to the needs of others. We can conceive it. But is it rational for one to will for everyone to be like this?* Kant: *"a will which resolved itself in this way would contradict itself, inasmuch as cases might often arise in which one would have need of the love and sympathy of others and in which he would deprive himself, by such a law of nature springing from his own will, of all hope of the aid he wants for himself"*. *Conclusion: We should not be indifferent to the need of others all the time (imperfect duty - admits of exceptions).*

## Perfect duties never bend; imperfect duties must be met sometimes

Slide 25: failing Test 1 gives *a 'perfect' duty admitting "of no exception in favor of inclination"* (G 4:421), *an absolute prohibition*. Failing Test 2 gives *an 'imperfect' duty requiring you to pursue a policy that can admit of such exceptions.*

![Types of duties: perfect duties are no suicide (towards ourselves) and no lying (towards others); imperfect duties are improve oneself and help others (slide 26)](courses/libs7102-l6/figures/types-of-duties.png)

Slide 27 adds the frequency word for each cell: perfect duties, *never do* (never commit suicide, never make promises you have no intention of keeping); imperfect duties, *do sometimes* (sometimes work to improve oneself, sometimes help others), *it would be wrong to never do it*.

## Permissible is not the same as required

Slide 32: keeping a promise, telling the truth, going for a walk, reading the newspaper, going on a road trip pass both tests. *Permissible doesn't mean they are moral. It means they are not forbidden. ... the test procedure provides duties only by forbidding.* Slide 25: *You can only find out your moral duty when the CI blocks an action (partly or entirely) you could be tempted to do.*

```quiz
[
  {
    "type": "free",
    "pq": "K7",
    "q": "What is a maxim, and how can it be tested, according to Kant?",
    "model": "A maxim is the principle that states one's reason for acting in a given circumstance, of the form *I will A in C in order to realize or produce E* (SEP, course notes). For example: \"I will use a competitor's leaked source code when my project is behind in order to ship on time.\"\n\nIt is tested with the first formulation of the Categorical Imperative, *act only on that maxim whereby you can at the same time will that it should become a universal law*, in four steps (slide 24): (1) formulate the maxim; (2) recast it as a universal law of nature that all rational agents follow; (3) Test 1, ask whether the maxim is even conceivable in that world (if not, a contradiction in conception, so a perfect duty never to act on it); (4) Test 2, ask whether you could rationally will to act on it in that world (if not, a contradiction in will, so an imperfect duty). A maxim that passes both is permissible. In the example, if everyone used leaked code whenever behind, nobody would keep code secret or invest in it, so there would be nothing to leak and the maxim could not achieve its end: a contradiction in conception, so a perfect duty not to do it.",
    "points": ["defines a maxim (reason for acting in a circumstance; I will A in C to produce E)", "names the universal law formula as the test", "gives the four steps in order", "Test 1 contradiction in conception → perfect duty; Test 2 contradiction in will → imperfect duty; both passed → permissible", "works an example"],
    "rows": 9,
    "explain": "Students often skip step 2 or describe universalizing as 'what if everyone agreed'. Work one maxim through the steps."
  },
  {
    "type": "free",
    "pq": "K8",
    "q": "Explain under what circumstances Kant will consider there is a \"contradiction in conception\" when universalizing a maxim.",
    "model": "There is a contradiction in conception when the maxim, once recast as a universal law of nature governing all rational agents, is not even conceivable in a world governed by that law (step 3, Test 1, slide 24): the universal law destroys the very practice the maxim depends on, so in that world the maxim *serves no purpose* (slide 28).\n\nSlide 28's example is \"I am to lie when in trouble\", universalized as \"everyone who is in trouble is entitled to lie\". In that world one's word would be meaningless, so lying would not get anyone out of trouble; likewise if everyone made false promises when they needed money, *no one would believe those promises, and there would be no such thing as a promise* (course notes). The result is a perfect duty, an absolute prohibition with no exceptions: we can never lie. Test 2 is not needed. It differs from a contradiction in will, where the universalized maxim is conceivable (a world of people indifferent to others) but cannot be rationally willed.",
    "points": ["the universalized maxim is not conceivable in a world governed by it", "because universalizing destroys the practice it relies on (it serves no purpose)", "example: lying when in trouble or false promises", "result: a perfect duty, no exceptions", "contrasts with contradiction in will"],
    "rows": 7,
    "explain": "Say what makes it inconceivable: the maxim undermines itself, not that the results would be bad (that would be Mill's consequentialist reading)."
  },
  {
    "type": "free",
    "pq": "K9",
    "q": "What does it mean to universalize a maxim in the context of the application of the first formulation of the Categorical Imperative?",
    "model": "To universalize a maxim is step 2 of the procedure: to *recast that maxim as a universal law of nature governing all rational agents, and so as holding that all must, by natural law, act as you yourself propose to act in these circumstances* (slide 24). \"I am to lie when in trouble\" becomes \"everyone who is in trouble is entitled to lie\". One then asks whether the maxim is conceivable in that world (Test 1) and whether one could rationally will to act on it there (Test 2).\n\nIt does not mean that the maxim must be accepted by everyone, that everyone actually does it, or that it will become a law. The course notes: *this is a test one does in one's own mind to determine whether it is rational for one to will it to be like a law of nature*; the maxim will not really become a law like gravity. Nor is it the Golden Rule (slide 34). The point is to check whether I am making an exception for myself, privileging my interests over others'.",
    "points": ["recast the maxim as a universal law of nature all rational agents follow (slide 24)", "example of a maxim and its universalized form", "it feeds Tests 1 and 2", "not actual agreement, consent or common practice: a thought experiment in one's own mind", "purpose: checks whether one makes an exception for oneself"],
    "rows": 7,
    "explain": "The common error is to read 'universal' as 'everyone agrees'. Prep quiz Q16 offers exactly that as a wrong option: *we must follow only those rules that have actually gained universal consent.*"
  },
  {
    "type": "free",
    "pq": "K10",
    "q": "What is a perfect duty? What is an imperfect duty?",
    "model": "A perfect duty is an absolute prohibition, *admitting \"of no exception in favor of inclination\"* (slide 25). It arises when a maxim fails Test 1, a contradiction in conception. Perfect duties towards ourselves include no suicide; towards others, no lying and no false promises (slides 26 to 27): *never do*. For example, a developer has a perfect duty never to falsify test results to get a release approved.\n\nAn imperfect duty requires us *to pursue a policy that can admit of such exceptions* (slide 25). It arises when a maxim passes Test 1 but fails Test 2, a contradiction in will, as with indifference to the needs of others (slide 31). Imperfect duties towards ourselves include improving oneself; towards others, helping others: *do sometimes*, and *it would be wrong to never do it* (slide 27). A developer need not mentor every junior colleague who asks, but would fail an imperfect duty by never helping anyone. Because imperfect duties allow exceptions, Kant leaves room for supererogation (slide 33).",
    "points": ["perfect duty: absolute prohibition, no exceptions; from a contradiction in conception", "examples: no suicide (self), no lying / false promises (others)", "imperfect duty: a policy that admits exceptions, do sometimes; from a contradiction in will", "examples: improve oneself, help others", "own examples or the supererogation link"],
    "rows": 8,
    "explain": "Name the test each comes from and give one example per cell of slide 26."
  }
]
```

```quiz
[
  {
    "type": "reorder",
    "q": "Put the four steps of slide 24 in order.",
    "lines": ["Formulate the maxim", "Recast it as a universal law of nature", "Test 1: is it conceivable in that world?", "Test 2: could you rationally will it?"],
    "explain": "Two steps, then two tests."
  },
  {
    "type": "match",
    "q": "Match each to its duty type (slide 26).",
    "pairs": [
      ["No suicide", "perfect, towards ourselves"],
      ["No lying", "perfect, towards others"],
      ["Improve oneself", "imperfect, towards ourselves"],
      ["Help others", "imperfect, towards others"]
    ],
    "explain": "Perfect: never do. Imperfect: do sometimes."
  },
  {
    "q": "\"I will ignore others' needs to save time.\" Universalized, it is conceivable, but no one can rationally will it. The result is:",
    "options": ["A contradiction in will, so an imperfect duty to help others sometimes", "A contradiction in conception, so a perfect duty to help always", "Permissible, since it passed Test 1", "A hypothetical imperative"],
    "answer": 0,
    "explain": "Slide 31: one would deprive oneself of all hope of the aid one wants for oneself."
  },
  {
    "type": "tf",
    "q": "If a maxim passes both tests, acting on it is a moral duty.",
    "answer": false,
    "explain": "It is only permissible (slide 32). The CI gives duties only by forbidding."
  }
]
```
