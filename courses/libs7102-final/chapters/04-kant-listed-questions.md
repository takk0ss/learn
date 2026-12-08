---
title: "The 15 listed Kant questions, answered in writing"
minutes: 75
---

The practice list's Kant section (*Lecs 6 and 7 Kant*) has fifteen questions, numbered K1 to K15 here. Each is the question as listed, with the model answer from the lesson that teaches it in [Lecture 6](#/libs7102-l6) or [Lecture 7](#/libs7102-l7). Write your answer first, then reveal the model and tick only the points your answer actually makes. On the final a question may be reworded or tied to a computing case, so learn the reasoning, not the wording.

## Moral worth comes from acting from duty, not from inclination

```quiz
[
  {
    "type": "free",
    "pq": "K1",
    "q": "Can an action be right (e.g. correct), but have no moral worth, according to Kant? Explain.",
    "model": "Yes. For Kant an action is right if it conforms to the moral law, but it has moral worth only if it is also done from duty, that is, because it is right (slide 15: *action with moral worth = right + done because it's right*). Kant's own example is the shopkeeper who does not shortchange a customer out of concern for his reputation: giving the correct change is right, but it is done from self-interest, an inclination, so it has no moral worth (slide 16).\n\nThe same holds for kind motives: caring for someone sick out of love is right, and it would be wrong to let them die, but it has no moral worth, because inclinations, even altruistic ones, are accidental (slide 16). In computing, a developer who credits an open-source library only because the company's lawyers check for it does the right thing without moral worth; one who credits it because the author is owed that respect acts with moral worth.",
    "points": [
      "yes: right = conforms to the moral law; moral worth = also done from duty (because it is right)",
      "the shopkeeper example: right, out of self-interest, no moral worth",
      "inclinations, even kind ones, are accidental and give no moral worth",
      "own example, ideally from computing"
    ],
    "rows": 7,
    "explain": "Answers often stop at 'yes, the shopkeeper'. Define both terms (right, moral worth) and say why inclination fails: it is accidental."
  },
  {
    "type": "free",
    "pq": "K2",
    "q": "Are actions performed from inclination wrong, according to Kant? Explain.",
    "model": "No, not in themselves. An inclination is a desire or emotion one happens to have, such as self-interest, fear, sympathy or love. Kant's question about an action from inclination is not whether it is wrong but whether it has moral worth. An action done from inclination can be right, as when a parent nurses a sick child out of love; slide 16 says this is right, *of course (it would be wrong to just let them die)*, but *has no moral worth whatsoever*. Whether an action is right depends on whether it conforms to the moral law, tested by the Categorical Imperative.\n\nWhat inclination cannot do is give the action moral worth, because inclinations are accidental: the shopkeeper's concern for reputation or a friend's sympathy may be gone tomorrow (slide 16, course notes). So an engineer who patches a vulnerability because she enjoys the challenge acts rightly but without moral worth, and an engineer who leaks a trade secret because he resents his manager acts wrongly; in both cases it is the act, tested by the CI, that is right or wrong, not the inclination.",
    "points": [
      "no: inclination does not make an act wrong",
      "an act from inclination can be right (sick child out of love, slide 16)",
      "it lacks moral worth because inclinations are accidental/contingent",
      "rightness is a separate question, decided by the moral law (CI)",
      "own example"
    ],
    "rows": 7,
    "explain": "The trap is 'yes, Kant says inclination is bad'. Kant says inclination gives no moral worth, which is different."
  },
  {
    "type": "free",
    "pq": "K3",
    "q": "Does an action performed out of kindness have moral worth, according to Kant? Explain.",
    "model": "No. Kindness is an inclination, and for Kant only actions done from duty, because they are right, have moral worth (slide 15). Even altruistic inclinations, such as a parent's love for their child, are *necessarily accidental/contingent* (slide 16): I may feel kind today because the person is my friend, which is not morally relevant since every human being has dignity, and I may not feel it tomorrow because I am angry (course notes). Reason, unlike emotion, is not an accidental motivation (slide 12).\n\nThe kind action may well be right: caring for a sick person out of love is right, *but has no moral worth whatsoever* (slide 16). A senior developer who spends a weekend helping a struggling junior colleague out of fondness does something right; it has moral worth only if done because helping others is a duty (an imperfect duty, slide 26). Aristotle will disagree: for virtue ethics the right emotion is part of acting well (Lecture 8).",
    "points": [
      "no: kindness is an inclination",
      "only actions from duty have moral worth",
      "inclinations, even altruistic ones, are accidental (they may vanish tomorrow)",
      "the kind act can still be right (sick person cared for out of love)",
      "own example; optionally contrasts with Aristotle"
    ],
    "rows": 7,
    "explain": "Two marks are easy to lose: saying the kind act is wrong, and not saying why inclination fails (it is contingent)."
  }
]
```

## Imperatives are commands of reason, and pleasure is not our master

```quiz
[
  {
    "type": "free",
    "pq": "K4",
    "q": "Explain the difference between a hypothetical and a categorical imperative.",
    "model": "A hypothetical imperative is *a command of reason that applies only conditionally, i.e. assuming the presence of a desire* (slide 18). Its form is \"if you want X, then do Y\": *if you want to guarantee your freedom (not go to prison), then you must comply with patent legislation and respect trade secrets*. It is means-end reasoning: reason works out the means to whatever ends one's desires set, so it binds only those who have the desire.\n\nThe Categorical Imperative commands without conditions: it *admits of no exceptions and defines ends, not just means to whatever ends you happen to have*. It is Kant's supreme principle of morality, for example in the universal law formula, *act only on that maxim whereby you can at the same time will that it should become a universal law*. Morality must be categorical because moral obligations do not depend on how we feel or what our goals are; if they did, we could justify any action whatsoever. A developer told \"if you want to keep your job, don't copy the competitor's code\" has a hypothetical reason she can drop the moment she is sure she won't be caught; \"don't steal\" binds her either way.",
    "points": [
      "hypothetical: command of reason conditional on a desire, 'if you want X, do Y'",
      "hypothetical = means-end reasoning, example (patents/prison or reputation/honesty)",
      "categorical: no exceptions, defines ends, binds every rational being",
      "says morality must be categorical, else any action could be justified",
      "own example contrasting the two"
    ],
    "rows": 8,
    "explain": "Give both definitions, an example of each, and why only the categorical can ground morality."
  },
  {
    "type": "free",
    "pq": "K5",
    "q": "Is a hypothetical imperative a command of reason? Explain.",
    "model": "Yes. Slide 18 defines it as *a command of reason that applies only conditionally, i.e. assuming the presence of a desire*. Reason really does tell you that if you want to stay out of prison you must respect patents and trade secrets, just as it tells you that 2 + 2 = 4; the command is correct means-end reasoning, *reason operating merely to work out what means will satisfy your ends (desires), whatever they are*.\n\nBut it is not a moral command and cannot be the foundation of morality, because it binds only those who have the desire: someone who does not care about their reputation has no reason from it to be honest, and the same reasoning can recommend wrong actions (if you want the bonus, sell the algorithm). Moral obligations do not apply conditionally; only the Categorical Imperative, which defines ends and admits no exceptions, is the supreme principle of morality. Acting on hypothetical imperatives with ends set by inclination is, in Lecture 7's terms, heteronomous.",
    "points": [
      "yes, it is a command of reason (slide 18 definition)",
      "explains it as means-end reasoning with an example",
      "but it binds only conditionally, given a desire",
      "so it cannot ground morality (could justify any action); only the CI can"
    ],
    "rows": 6,
    "explain": "The trap is answering 'no'. The point is that it is reason, but only instrumental reason."
  },
  {
    "type": "free",
    "pq": "K6",
    "q": "What is Kant's view on pleasure? Does Kant deny the claim that humans desire pleasure? Explain.",
    "model": "No. Kant agrees with the utilitarians that we do seek pleasure and avoid pain: *pleasure and pain are important for us* (slide 11). What he denies is that they are our *sovereign masters*, as Bentham put it. That rejects psychological hedonism, the claim that pleasure and pain avoidance are the ultimate motive of every action: because we can reason and choose freely, we can act from duty, as someone who keeps a promise simply because they promised and see that keeping promises is their duty.\n\nKant also rejects normative hedonism, the claim that pleasure is the only thing with intrinsic value, because rational beings have intrinsic value. Acting to feel pleasure is not wrong in itself, but *actions that maximize pleasure may be wrong* and *moral actions can cause pain*. A developer who enjoys the bonus for shipping a product built on a competitor's stolen trade secret has maximized pleasure and still acted wrongly; one who reports the theft and loses a friend for it has caused pain and acted rightly.",
    "points": [
      "says Kant accepts that humans desire pleasure and avoid pain",
      "denies they are our 'sovereign masters' (Bentham): rejects psychological hedonism",
      "explains why: we can act from duty, by reason (promise example)",
      "rejects normative hedonism: pleasure is not the only intrinsic good (rational beings have intrinsic value)",
      "gives A (pleasure-maximizing action may be wrong) and B (moral action can cause pain) with an example"
    ],
    "rows": 8,
    "explain": "Prep quiz Q15 asks the same: Bentham was right that we seek pleasure and avoid pain, but these are not our sovereign masters. Answering 'Kant thinks pleasure is bad' loses the mark."
  }
]
```

## A maxim is tested by universalizing it

```quiz
[
  {
    "type": "free",
    "pq": "K7",
    "q": "What is a maxim, and how can it be tested, according to Kant?",
    "model": "A maxim is the principle that states one's reason for acting in a given circumstance, of the form *I will A in C in order to realize or produce E* (SEP, course notes). For example: \"I will use a competitor's leaked source code when my project is behind in order to ship on time.\"\n\nIt is tested with the first formulation of the Categorical Imperative, *act only on that maxim whereby you can at the same time will that it should become a universal law*, in four steps (slide 24): (1) formulate the maxim; (2) recast it as a universal law of nature that all rational agents follow; (3) Test 1, ask whether the maxim is even conceivable in that world (if not, a contradiction in conception, so a perfect duty never to act on it); (4) Test 2, ask whether you could rationally will to act on it in that world (if not, a contradiction in will, so an imperfect duty). A maxim that passes both is permissible. In the example, if everyone used leaked code whenever behind, nobody would keep code secret or invest in it, so there would be nothing to leak and the maxim could not achieve its end: a contradiction in conception, so a perfect duty not to do it.",
    "points": [
      "defines a maxim (reason for acting in a circumstance; I will A in C to produce E)",
      "names the universal law formula as the test",
      "gives the four steps in order",
      "Test 1 contradiction in conception → perfect duty; Test 2 contradiction in will → imperfect duty; both passed → permissible",
      "works an example"
    ],
    "rows": 9,
    "explain": "Students often skip step 2 or describe universalizing as 'what if everyone agreed'. Work one maxim through the steps."
  },
  {
    "type": "free",
    "pq": "K8",
    "q": "Explain under what circumstances Kant will consider there is a \"contradiction in conception\" when universalizing a maxim.",
    "model": "There is a contradiction in conception when the maxim, once recast as a universal law of nature governing all rational agents, is not even conceivable in a world governed by that law (step 3, Test 1, slide 24): the universal law destroys the very practice the maxim depends on, so in that world the maxim *serves no purpose* (slide 28).\n\nSlide 28's example is \"I am to lie when in trouble\", universalized as \"everyone who is in trouble is entitled to lie\". In that world one's word would be meaningless, so lying would not get anyone out of trouble; likewise if everyone made false promises when they needed money, *no one would believe those promises, and there would be no such thing as a promise* (course notes). The result is a perfect duty, an absolute prohibition with no exceptions: we can never lie. Test 2 is not needed. It differs from a contradiction in will, where the universalized maxim is conceivable (a world of people indifferent to others) but cannot be rationally willed.",
    "points": [
      "the universalized maxim is not conceivable in a world governed by it",
      "because universalizing destroys the practice it relies on (it serves no purpose)",
      "example: lying when in trouble or false promises",
      "result: a perfect duty, no exceptions",
      "contrasts with contradiction in will"
    ],
    "rows": 7,
    "explain": "Say what makes it inconceivable: the maxim undermines itself, not that the results would be bad (that would be Mill's consequentialist reading)."
  },
  {
    "type": "free",
    "pq": "K9",
    "q": "What does it mean to universalize a maxim in the context of the application of the first formulation of the Categorical Imperative?",
    "model": "To universalize a maxim is step 2 of the procedure: to *recast that maxim as a universal law of nature governing all rational agents, and so as holding that all must, by natural law, act as you yourself propose to act in these circumstances* (slide 24). \"I am to lie when in trouble\" becomes \"everyone who is in trouble is entitled to lie\". One then asks whether the maxim is conceivable in that world (Test 1) and whether one could rationally will to act on it there (Test 2).\n\nIt does not mean that the maxim must be accepted by everyone, that everyone actually does it, or that it will become a law. The course notes: *this is a test one does in one's own mind to determine whether it is rational for one to will it to be like a law of nature*; the maxim will not really become a law like gravity. Nor is it the Golden Rule (slide 34). The point is to check whether I am making an exception for myself, privileging my interests over others'.",
    "points": [
      "recast the maxim as a universal law of nature all rational agents follow (slide 24)",
      "example of a maxim and its universalized form",
      "it feeds Tests 1 and 2",
      "not actual agreement, consent or common practice: a thought experiment in one's own mind",
      "purpose: checks whether one makes an exception for oneself"
    ],
    "rows": 7,
    "explain": "The common error is to read 'universal' as 'everyone agrees'. Prep quiz Q16 tests exactly that."
  },
  {
    "type": "free",
    "pq": "K10",
    "q": "What is a perfect duty? What is an imperfect duty?",
    "model": "A perfect duty is an absolute prohibition, *admitting \"of no exception in favor of inclination\"* (slide 25). It arises when a maxim fails Test 1, a contradiction in conception. Perfect duties towards ourselves include no suicide; towards others, no lying and no false promises (slides 26 to 27): *never do*. For example, a developer has a perfect duty never to falsify test results to get a release approved.\n\nAn imperfect duty requires us *to pursue a policy that can admit of such exceptions* (slide 25). It arises when a maxim passes Test 1 but fails Test 2, a contradiction in will, as with indifference to the needs of others (slide 31). Imperfect duties towards ourselves include improving oneself; towards others, helping others: *do sometimes*, and *it would be wrong to never do it* (slide 27). A developer need not mentor every junior colleague who asks, but would fail an imperfect duty by never helping anyone. Because imperfect duties allow exceptions, Kant leaves room for supererogation (slide 33).",
    "points": [
      "perfect duty: absolute prohibition, no exceptions; from a contradiction in conception",
      "examples: no suicide (self), no lying / false promises (others)",
      "imperfect duty: a policy that admits exceptions, do sometimes; from a contradiction in will",
      "examples: improve oneself, help others",
      "own examples or the supererogation link"
    ],
    "rows": 8,
    "explain": "Name the test each comes from and give one example per cell of slide 26."
  }
]
```

## Humanity, suicide and autonomy complete the Categorical Imperative

```quiz
[
  {
    "type": "free",
    "pq": "K11",
    "q": "The humanity formula states: \"Act in such a way that you always treat humanity, whether in your own person or in the person of any other never simply as a means, but always at the same time, as an end\". Is it OK to treat someone as a means, if you also treat them as an end? Explain.",
    "model": "Yes. Human beings have instrumental value as well as intrinsic value: *a baker can bake* (slide 21). Slide 23: *we can treat people as a means to an end, and this is permissible (we use the services of the baker, butcher), if while we \"use\" them, we at the same time respect their intrinsic value as human beings*. The formula forbids treating them *simply, or \"merely\"*, as a means, as in torture or slavery, or manipulation and bullying (slide 22).\n\nThe reason is that rational beings have absolute, intrinsic dignity, not contingent value (slide 21), so their value cannot be traded for what they are useful for. A company that hires a contractor, explains the job and pays the agreed rate uses the contractor as a means and respects them as an end; one that promises payment it never intends to make, to get the code written, uses the contractor merely as a means, because the contractor could not consent to what is really being done.",
    "points": [
      "yes, as long as they are also treated as an end",
      "people have instrumental as well as intrinsic value (the baker, butcher)",
      "forbidden: treating someone merely as a means (torture, slavery, manipulation)",
      "grounds it in intrinsic dignity of rational beings",
      "own example contrasting the two"
    ],
    "rows": 7,
    "explain": "The key word is 'merely'. Say what makes the difference: respect for their dignity (they could consent to how they are used)."
  },
  {
    "type": "free",
    "pq": "K12",
    "q": "Why is Kant against suicide? Explain.",
    "model": "For Kant suicide uses a person, oneself, as a mere means to an end, against the humanity formula, which forbids treating humanity *whether in ourselves or in others* merely as a means (slide 11). The end is, for example, no longer experiencing physical pain or mental anguish (course notes), and one's own life is used as the instrument. So suicide is akin to murder, and the duty not to commit it is a perfect duty towards ourselves (Lecture 6, slide 26).\n\nEdwards identifies Kant's arguments (slide 15): man is God's property; it is wrong to treat oneself as a thing, since *man can only dispose of things* (slide 18); and it cannot be moral to *root out the existence of morality in the world*, since suicide *annuls the conditions of all other duties* (slide 19). Edwards replies that one may end one's life freely and compassionately, and that the third argument confuses *I ought to do my duty as long as I am alive* with *it is my duty to go on living as long as possible*, which Kant himself rejects when he praises soldiers who sacrifice their lives (slides 20-21). So one can reject Kant's view on suicide without rejecting Kantian ethics (slide 22).",
    "points": [
      "suicide treats oneself (humanity in oneself) as a mere means (humanity formula)",
      "means/end named (e.g. to end pain); akin to murder; perfect duty to self",
      "Kant's arguments: treating oneself as a thing; removing morality from the world (God's property optional)",
      "Edwards: free and compassionate suicide; confusion of (1) and (2), which Kant rejects (soldiers)",
      "Kantian ethics can be separated from Kant"
    ],
    "rows": 9,
    "explain": "The listed question asks why: the humanity formula carries most marks. Edwards earns the critical-analysis marks."
  },
  {
    "type": "free",
    "pq": "K13",
    "q": "Explain Kant's autonomy formula: \"Act so that through your maxims you could be a legislator of universal laws\"",
    "model": "The autonomy formula is the third formulation of the Categorical Imperative. It is *similar to 1st formulation, only focus now is on legislating rather than following the moral law* (slide 6): I should act only on maxims I could, as a rational being, lay down as laws for all. Autonomy is acting according to a law I chose myself using reason, as opposed to heteronomy, acting on inclinations I did not choose (slide 8).\n\nThe formula matters because it *shows morality is not an external (e.g. social) imposition limiting our freedom* (slide 6). We are bound by the moral law, but we are also its authors, and *it is our ability to legislate our own law - to be its author - that gives us dignity* (course notes). The law is not subjective: reason gives everyone the same law, as it gives everyone 1 + 1 = 2. A developer who keeps an open-source licence's terms because she would will, as a legislator for all, that shared code be used on its authors' terms acts autonomously; one who keeps them only for fear of being sued follows a hypothetical imperative and acts heteronomously.",
    "points": [
      "third formulation; like the first but about legislating, not following",
      "autonomy = acting on a law one chooses by reason (vs heteronomy, inclination)",
      "shows morality is not an external imposition: we are its authors",
      "dignity comes from being able to legislate the law",
      "the law is still objective (reason reaches the same conclusion)",
      "example"
    ],
    "rows": 8,
    "explain": "Explain both what it says (legislator vs follower) and why it matters (freedom and dignity)."
  },
  {
    "type": "free",
    "pq": "K14",
    "q": "What does it mean to act heteronomously?",
    "model": "To act heteronomously is *to act according to inclinations that I have not chosen by myself* (slide 8): desires, moods and emotions which, for Kant, are all accidental. It includes using reason only to find means to an end set by inclination, the hypothetical imperative: *having a great plan for a bank heist or hack a bank* is still not freedom (slide 9). The opposite, autonomy, is acting according to a law I chose myself using reason, the Categorical Imperative.\n\nA heteronomous action may be right or wrong, but it has no moral worth (slide 8). Slide 8's example is returning a wallet because I'm in a good mood, because I like you, because it is ugly or has no cash in it: right, without moral worth; or keeping it because I feel like it: wrong. For Kant the heteronomous agent is not even free, but a slave of their appetites (slide 9). A developer who refuses to leak a trade secret only because she dislikes the rival company acts heteronomously.",
    "points": [
      "acting on inclinations one has not chosen (accidental)",
      "includes means-end reasoning toward ends set by desire (hypothetical imperative)",
      "may be right or wrong, but has no moral worth",
      "wallet example or own example",
      "not true freedom: slavery to appetites; contrast with autonomy"
    ],
    "rows": 7,
    "explain": "Prep quiz Q18 gives the one-line answer: to act according to inclination. The written answer needs the moral-worth point and an example."
  },
  {
    "type": "free",
    "pq": "K15",
    "q": "If we must follow the moral law, can we be truly moral and free, according to Kant? Explain.",
    "model": "Yes; for Kant following the moral law is the only way to be truly free. Freedom is not *simply being able to do as chosen, whatever is chosen*, because then we are *slaves of our appetites* (slide 9); even rationally planning the means to an end set by desire, like a bank hack, is only the hypothetical imperative. Real freedom is autonomy: acting according to a law I chose myself using reason (slide 8), testing every motivation by the Categorical Imperative (slide 9).\n\nThe autonomy formula shows that the moral law is not an external imposition: we are not only its followers but its legislators (slide 6), and our dignity comes from being its authors (course notes). Duty feels like a constraint because we have inclinations, unlike a holy will (slide 7), but it frees us from them. Kant adds that we are free in this sense whatever our circumstances: as objects we belong to the sensible world of necessity, but as subjects to the intelligible world of freedom, so moral action is an *uncaused cause* (slides 32-33). The developer who says \"I had to leak the code, I needed the money\" was, for Kant, still free to act morally.",
    "points": [
      "yes: autonomy is the only real freedom",
      "doing whatever one wants = slavery to appetites; means-end planning is not freedom",
      "autonomy: law chosen by one's own reason (CI)",
      "we legislate the law, so it is not an external imposition; dignity",
      "optionally: duty as constraint (holy will) and the intelligible world / uncaused cause",
      "example"
    ],
    "rows": 9,
    "explain": "The question's 'must' suggests a constraint; the answer turns it around: the constraint is self-given."
  }
]
```
