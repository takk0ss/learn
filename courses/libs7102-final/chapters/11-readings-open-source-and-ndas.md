---
title: "The open-source and NDA readings: ethical licences and fair NDAs"
minutes: 15
---

The two Lecture 7 readings on ethical open-source licences and the Lecture 10 reading on NDAs, with the facts worth remembering and the theory each fits best. The remote-work readings are in the [previous lesson](#/libs7102-final/readings-remote-work).

## Ethical licences restrict open source, and that breaks its definition (Lecture 7)

*Ethical Open Source: Is the world ready?* (Lisa Lifshitz, Torkin Manes, October 2019) compares three licences that add moral clauses to permissive licences.

| Licence | Based on | Forbids |
|---|---|---|
| Hippocratic (Coraline Ada Ehmke) | MIT | uses that harm well-being in violation of the UN Universal Declaration of Human Rights |
| Anti-996 | MIT | breaking labour law; named for the 9 am-9 pm, six-day schedule |
| Just World / Do No Harm | BSD 3-clause | a long list: weapons, gambling, tobacco, fossil fuels... (still a draft) |

The Open Source Initiative said the Hippocratic licence is not open source: it breaks Open Source Definition rules 5 and 6, no discrimination against persons or groups or against fields of endeavour. Critics cite enforceability and vagueness (who decides what is "adversely addictive"?). Defenders reply that the GPL was once a strange ideology too, and Lifshitz thinks the real value of these licences is disruptive: they draw attention to the ethics. Narrow licences such as Anti-996 spread more easily.

The ZDNet piece (Steven Vaughan-Nichols, late 2020) covers Ehmke's new Organization for Ethical Source. It attacks **Freedom Zero**, the freedom to run a program for any purpose. Hippocratic 2.1 is used by projects such as VCR, react-leaflet and WeTransfer. Developer pressure in 2019 made Chef cancel a contract with US immigration enforcement (ICE). Older attempts failed: the 2009 eGPL, and the JSON licence's unenforced "Good, not Evil" clause. Eben Moglen holds that Freedom Zero comes first, so such licences cannot be free software. Ehmke replies that "software freedom must not come before human freedom".

**Theory.** This is the Lecture 7 course-notes question: is more freedom always good when ethics does not restrain it? Kant says no: freedom as autonomy is worthless cut off from ethics, so Freedom Zero is freedom from rules, not Kant's freedom. Whatever the terms, accepting a licence is a promise to keep. For virtue ethics, Ehmke's appeal to developers' responsibility for how their code is used is a claim about character.

## An NDA is fair only if both sides benefit (Lecture 10)

*Non-Disclosure Agreements For Developers: What To Know Before You Sign* (Kimberly Bond, an IP lawyer, Smashing Magazine, 2017). An NDA is a contract in which a receiving party keeps a disclosing party's information confidential. It can be mutual. NDAs protect trade secrets such as algorithms and customer lists, and pre-patent inventions under first-to-file patent systems. Bond's cautionary cases: Twitter co-founder Noah Glass, and a developer who said his ideas reached Pinterest.

Six red flags: an overly broad definition of "confidential"; an excessive term (merely confidential information should expire, trade secrets need not); every clause one-sided, with no willingness to negotiate; a non-compete beyond the project (California barely enforces them); damages that do not distinguish intentional, negligent and no-fault breach; an NDA that obligates you to do the work. Signing before the first conversation about the project is also unreasonable. The fixes: discuss it, ask for edits, compare it with a standard NDA, or put a confidentiality clause in the contract instead.

**Theory.** Bond's red flags are slide 4's lesson: a contract needs consent plus reciprocal benefit. Signing before you know the project is the imperfect-knowledge failure, and "no negotiation" is the power failure (slide 9). Rawls: would you accept the clause behind the veil, not knowing if you are the client or the developer? Nozick: any NDA signed voluntarily is a just transfer. For Kant, a signed NDA is a promise, and a fair one must be kept whatever it costs you (Lecture 7, slide 5).

```quiz
[
  {
    "q": "Why did the Open Source Initiative say the Hippocratic License is not an open-source licence?",
    "options": [
      "It discriminates against persons or groups and fields of endeavour, breaking rules 5 and 6 of the Open Source Definition",
      "It is based on the GPL",
      "It charges a fee",
      "It hides the source code"
    ],
    "answer": 0,
    "explain": "Freedom Zero, the freedom to run a program for any purpose, is what ethical licences restrict."
  },
  {
    "type": "tf",
    "q": "On Kant's view of freedom as autonomy, Freedom Zero (running software for any purpose, unrestricted by ethics) is the highest form of freedom.",
    "answer": false,
    "explain": "For Kant, freedom disconnected from ethics is worthless: freedom comes from rules (Lecture 7)."
  },
  {
    "q": "Bond lists an NDA where every clause favours the client, which refuses to negotiate, as a red flag. Which Lecture 10 idea explains why it is unfair even if you sign?",
    "options": [
      "A contract's moral force needs consent plus reciprocal benefit; unequal power undermines it",
      "Consent alone gives a contract moral force",
      "Nozick's difference principle",
      "Hobbes's state of nature"
    ],
    "answer": 0,
    "explain": "Slide 9's two failures: imperfect knowledge (signing before you know the project) and power (no negotiation)."
  },
  {
    "type": "free",
    "q": "A client asks you to sign an NDA before telling you anything about the project. It defines \"confidential\" as anything you learn while working with them, lasts 10 years, includes a two-year non-compete covering all software work, and the client refuses to change any clause. Using the NDA reading, is it fair to sign? Answer with the contract ideas from Lecture 10 and one of Rawls or Nozick.",
    "model": "Bond's reading flags almost every term. Signing before the first conversation about the project is unreasonable; the definition of confidential information is overly broad; ten years is an excessive term for information that is merely confidential (only trade secrets need indefinite protection); a non-compete beyond the project's scope reaches your other clients; and refusing to negotiate any clause is a red flag on its own.\n\nLecture 10: a contract's moral force comes from consent plus reciprocal benefit, not consent alone. Here consent is weak in both of slide 9's ways: imperfect knowledge (you do not know the project yet) and power (no negotiation). The benefit is one-sided, so signing would not make the agreement fair.\n\nRawls: behind the veil of ignorance, not knowing whether you would be the client or the developer, no rational person would accept these clauses, so they fail as fair terms. (Nozick would disagree: any NDA signed voluntarily is a just transfer, and the developer may simply refuse.) The fair course is to ask for edits, compare it with a standard NDA, or offer a confidentiality clause in the contract instead.",
    "points": [
      "red flags from the reading: timing, broad definition, excessive term, non-compete beyond scope, no negotiation",
      "consent + reciprocal benefit (slide 4)",
      "imperfect knowledge and power (slide 9)",
      "Rawls's veil (or Nozick: voluntary = just transfer)",
      "what to do instead"
    ],
    "rows": 10,
    "explain": "Name the red flags, then the Lecture 10 test."
  },
  {
    "type": "match",
    "q": "Match each reading to the lecture it was assigned with.",
    "pairs": [
      [
        "How My Boss Monitors Me (NYT)",
        "Lecture 8: remote work I, trust"
      ],
      [
        "How workplace bullying went remote (BBC)",
        "Lecture 9: remote work II, bullying"
      ],
      [
        "Ethical Open Source: Is the world ready? (Torkin Manes)",
        "Lecture 7: open source"
      ],
      [
        "Non-Disclosure Agreements for Developers (Smashing)",
        "Lecture 10: contracts"
      ]
    ],
    "explain": "The ZDNet ethical-source article also goes with Lecture 7."
  }
]
```
