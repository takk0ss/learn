---
title: "Open source is free but not free from rules, and its licences are still property rights"
minutes: 25
---

Lecture 7 is subtitled *Freedom and ethics*. Its applied topic, open source software (OSS), sets up the theory: in Kant's autonomy, as in an open-source licence, freedom does not mean the absence of rules.

## Freedom comes from rules

Slide 2: *Open source software may seem an anarchist's dream. It's free! "Property is theft!", said Proudhon, the French philosopher. But there are rules... Wait, aren't those ideas opposed? OSS is "free", but not free from rules and its use is defined by property rights. Just like in Kant's autonomy, true freedom is not being free from rules. Freedom comes from rules.*

The course notes frame the week the same way: some say the freedom of OSS is inherently ethical, others want "ethical licences" (such as "Hippocratic" or "no harm" licences) that restrict its use further. *Is it true that more freedom is always good if unrestrained by ethics? Kant argues that the concept of freedom is worthless if disconnected from ethics in his view of freedom as autonomy.*

## Be strict and avoid "part-time anarchy"

Slide 3: OSS *you can use it, modify it, share it. You can even sell it*. Two lessons follow.

1. *A good lessons from Kant – be strict, avoid a slippery slope (e.g. make sure you're not cherry-picking IP rights). You cannot take OSS and claim it as yours, for instance, because you made a small improvement.* Avoid *"part-time anarchy"*: *Property (of others) is theft. But the fruits of my labour are valuable.*
2. *Open source is not the end of property rights. Collective property rights are still IP rights. We agree to share some things with rules on how to share.*

Part-time anarchy is exactly what the universal law test catches: a maxim that treats others' work as free for the taking and one's own as property makes an exception for oneself.

## Open source is not public domain

Slide 4 draws the line:

| | Public domain software | Open source software |
|---|---|---|
| Copyright | none | yes |
| Licence needed | no | yes, and it sets the rules |
| Use of the code | as you wish | as the licence allows |
| Whose wishes count | nobody's | *respect for those who participated and their wishes* |

*It's free but not a free-for-all. Don't treat OSS as if it were public domain software.*

## Open source has three drawbacks

Slide 4 also lists drawbacks, which show why property rights still matter:

- *Using open software could expose a user to liability for intellectual property infringement, if say parts of the code you are using turn out to have been illegally copied in the past.*
- *If there's a data breach, there's nobody to sue, and any vulnerabilities in the source code are widely advertised and available for all to see.*
- *If there is a "viral" license, modifications of the software code must be distributed under the same license. If your company adds their own code to this modified software they could lose exclusive rights to that code to the holder of the license.*

A team that links a copyleft (viral) library into its product and then keeps its own changes closed is breaking the licence it accepted.

## Respecting a licence is keeping a promise

Slide 5: *For Kant, respecting a software license/contract would be like respecting a promise – collective property rights still require that we never treat others as a mere means to an end.* So the Lecture 6 tools apply directly. A maxim of breaking a licence whenever convenient, universalized, ends the practice of licensing: no one would release code under conditions no one keeps. And breaking it uses the contributors merely as a means, since they shared their work only on those conditions.

The rest of the lecture (slide 5) covers the autonomy formula, Kant on suicide, other problems with Kantian ethics, and morality and free will.

```quiz
[
  {
    "q": "According to slide 2, how is open source like Kant's autonomy?",
    "options": ["True freedom is not being free from rules; freedom comes from rules", "Both reject property rights", "Both say freedom means doing whatever one wants", "Both make ethics depend on consequences"],
    "answer": 0,
    "explain": "OSS is free, but not free from rules, and its use is defined by property rights."
  },
  {
    "q": "What is \"part-time anarchy\" (slide 3)?",
    "options": ["Treating others' property as theft but the fruits of my own labour as valuable", "Contributing to open source only part of the time", "Using public domain code in a commercial product", "Releasing code with no licence"],
    "answer": 0,
    "explain": "Cherry-picking IP rights: Kant says be strict and avoid the slippery slope."
  },
  {
    "type": "tf",
    "q": "Open source software, like public domain software, has no copyright.",
    "answer": false,
    "explain": "Slide 4: OSS has licences, which are still intellectual property rights."
  },
  {
    "q": "Which is one of slide 4's drawbacks of using OSS?",
    "options": ["With a viral licence, a company that adds its own code could lose exclusive rights to it", "OSS can never be sold", "OSS cannot be modified", "OSS is always public domain"],
    "answer": 0,
    "explain": "The other two: liability if parts were illegally copied, and nobody to sue after a breach while vulnerabilities are visible to all."
  },
  {
    "type": "free",
    "q": "Explain, using slide 5 and the humanity formula, why respecting an open-source licence is a duty for Kant.",
    "model": "For Kant, respecting a software licence is like keeping a promise (slide 5): the user accepts the code on the licence's conditions, such as attribution or sharing derived work under the same terms. Breaking those conditions while using the code treats the contributors merely as a means, because they shared their work only on those terms and did not and could not consent to its use otherwise; collective property rights are still IP rights (slide 3). The universal law formula agrees: if everyone broke licences whenever convenient, no one could share code on conditions, so the practice the maxim relies on would disappear, a contradiction in conception and so a perfect duty.",
    "points": ["licence = promise / contract (slide 5)", "breaking it uses contributors merely as a means (no consent to that use)", "OSS licences are still property rights", "optionally the universal law test: contradiction in conception"],
    "rows": 5,
    "explain": "Slide 5 links the applied topic to the humanity formula."
  }
]
```
