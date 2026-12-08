---
title: "Closing a copyleft library to fund charity is still breaking a promise, and Kant judges it by the maxim"
minutes: 35
---

The instructor's two Lecture 7 cases share a shape with Lecture 6's: break the terms on which code was shared, because the money would do good. Each tempts a consequentialist answer, which is the point: the final's essay asks you to apply Kant (and virtue ethics) and say why the other answer is wrong.

## The misused open-source code: Sam's maxim fails Test 1

The case: Jamie builds data-management tools for charities on a widely used open-source library whose licence *requires that any derivative works must be shared under the same open-source terms and include proper attribution*. Sam suggests adding proprietary features and making the result closed-source, arguing the extra profit *could then be redirected to support more charitable initiatives*.

- **Maxim:** "I will close the source of a modified copyleft library (A) when doing so raises profits (C) in order to fund charity (E)."
- **Universalized:** everyone who can profit from closing copyleft code does so. Then no one would release code under copyleft terms, because the terms would mean nothing, and there would be no copyleft libraries to modify. The maxim cannot achieve its end in the world it creates: a **contradiction in conception**, so a **perfect duty** to keep the licence.
- **Humanity formula:** the library's contributors shared their work on stated conditions. Closing it uses them *merely as a means* to the company's profit, however it is later spent. Slide 5: respecting a licence *would be like respecting a promise*.
- **The charity:** irrelevant to rightness. That the end is good does not change the means; a good end pursued by any means needed is a hypothetical imperative.

So Jamie should follow the licence. If Jamie follows it only to avoid a lawsuit, the action is right but heteronomous, without moral worth; it has moral worth if Jamie keeps the terms because the contributors' conditions must be respected.

## The exclusive feature: Priya's project and the spirit of the licence

The case: a tech company wants to take Priya's free educational open-source project, add proprietary premium features and sell a subscription version, arguing the revenue would fund development and reach more students. The case says to *assume that they find a way to not face legal consequences so her decision is purely an ethical one.*

The legal assumption matters for Kant. If the licence permits commercial use (slide 3: you can *even sell* OSS), selling is not theft, and supporting the plan may be **permissible**. If the plan works only through a loophole that defeats what contributors were promised, the misleading-truth problem returns (slide 26): keeping the letter of the terms while defeating their spirit looks like deception, and the maxim "I will exploit loopholes in licences when I can avoid legal consequences" universalizes no better than breaking them outright. Slide 2's point applies: OSS is *free, but not free from rules*.

What Kant rules out is Priya's reasoning from the money alone: "it will reach more students" is the consequentialist argument. Her question is whether the company's maxim respects the contributors as ends, and whether she could will it as a legislator of universal laws (the autonomy formula).

## Writing it as an essay paragraph

The low-mark pattern the instructor warns against is a paragraph of definitions not applied, or one that retells the case. A paragraph that scores names one technical term, defines it, and applies it to one fact of the case:

> The humanity formula forbids treating anyone *merely* as a means: we may use others' work only while respecting them as ends, which requires that they could consent to the use (Lecture 6, slide 23). The library's contributors released their code on the condition that derived works stay open. Closing Jamie's version uses their work in a way they explicitly refused, so it treats them merely as instruments of the company's profit, whatever charity that profit later funds.

```quiz
[
  {
    "type": "free",
    "q": "Should Jamie follow the open-source licence or close the modified library to fund more charity? Answer as a Kantian, using the universal law formula, the humanity formula and the difference between autonomy and heteronomy.",
    "model": "Jamie should follow the licence and keep the library open. Sam's maxim is: I will close the source of a modified copyleft library when that raises profits, in order to fund charity. Universalized, everyone closes copyleft code whenever it pays; then copyleft terms would mean nothing, no one would release code under them, and there would be no library to modify, so the maxim cannot work in the world it creates: a contradiction in conception, and a perfect duty not to act on it. The humanity formula agrees: the contributors shared their work on the condition that derived works stay open, so closing it uses them merely as a means to the company's profit, and respecting a licence is like keeping a promise (slide 5).\n\nThe charity does not change the verdict, because for Kant consequences do not make an action right; reasoning from a desired end to whatever means achieve it is the hypothetical imperative. Finally, Jamie's motive matters. If Jamie keeps the licence only from fear of being sued, the action is heteronomous, right but without moral worth; if Jamie keeps it because a rational legislator of universal laws would will that shared code be used on its authors' terms, the action is autonomous and has moral worth.",
    "points": ["thesis: follow the licence", "maxim and universalization; contradiction in conception → perfect duty", "humanity formula: contributors used merely as a means; licence as promise", "charity irrelevant: consequences / hypothetical imperative", "autonomy vs heteronomy applied to Jamie's motive"],
    "rows": 10,
    "explain": "Each technical term is defined and applied to a fact of the case."
  },
  {
    "q": "In the exclusive-feature case, why does the assumption that there are no legal consequences matter?",
    "options": ["It makes the question purely ethical; for Kant the question is whether the maxim respects contributors, not whether one gets caught", "It means Kant would allow anything", "It makes the case utilitarian", "It removes the property rights"],
    "answer": 0,
    "explain": "Avoiding consequences is a hypothetical reason; the moral law binds either way."
  },
  {
    "type": "tf",
    "q": "Slide 3 says open-source software can be sold.",
    "answer": true,
    "explain": "You can use it, modify it, share it. You can even sell it, within the licence."
  }
]
```
