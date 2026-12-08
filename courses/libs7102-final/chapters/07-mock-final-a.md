---
title: "Mock final A: six short answers, answer three or four, and an essay"
minutes: 120
---

This is a full final in the real format. Section 1 has six short-answer questions, of which you answer three (or four); section 2 is an essay on a dilemma. Give yourself 55 minutes for each section and 5 to read the paper first. Answer before you reveal anything. For the questions you skip, write one line on what you would argue, then read the model: a question you skipped here may be the one you meet.

## Section 1 covers lectures 1 to 10, mostly in computing cases

None of these is a listed question word for word; each is the kind of variant the practice list calls *typical*. Each answer should take about 18 minutes and run to two solid paragraphs.

```quiz
[
  {
    "type": "free",
    "q": "Is this argument true? Is it valid? Is it sound? Type each claim, and repair the argument if it can be repaired.\n\n> P1 FitTrack sold its users' location data to advertisers without asking them.\n> P2 Selling users' data without asking them is wrong.\n> C Therefore FitTrack's developers ought to be fired.",
    "model": "The first question is a trick: an argument is not a claim, so it is neither true nor false; only its premises and conclusion are (lecture 1). P1 is empirical, settled by the company's records. P2 is a value claim, and so is C, an \"ought\". The argument is invalid. Even if P1 and P2 were true, C would not have to be true, because nothing in the premises connects a company's wrong act to what should happen to its developers. They may not have made the decision at all. An argument is valid only if true premises guarantee the conclusion.\n\nIt can be repaired by adding two premises. P3 (empirical): FitTrack's developers built the feature that sold the data. P4 (value): anyone who builds a product feature that does wrong ought to be fired. With P1 to P4 the conclusion follows, so the repaired argument is valid. It is sound only if every premise is true, and P4 is doubtful: it ignores whether the developers knew what the feature was for, and whether firing rather than a lesser response is warranted. So the repaired argument is valid but, I think, unsound, and an unsound argument does not show the conclusion false; it simply fails to support it.",
    "points": [
      "says an argument cannot be true or false; only claims can",
      "types P1 empirical, P2 and C value",
      "judges it invalid: true premises would not guarantee the conclusion",
      "repairs it with the missing premises, at least one of them a value premise",
      "says validity is not soundness and names the doubtful premise"
    ],
    "rows": 9,
    "explain": "Lecture 1 warns that this question can score zero if validity and soundness are confused. The commonest slip is calling the argument invalid because P2 or C seems false: disagreement with a premise is about soundness."
  },
  {
    "type": "free",
    "q": "At midnight a developer fixes a colleague's failing build before a release, because she likes him and cannot bear to see him in trouble. Is her action right according to Kant? Does it have moral worth? Explain, and say whether Kant is right to judge it this way.",
    "model": "For Kant an action is right if it conforms to the moral law, and it has moral worth only if it is also done from duty, because it is right (lecture 6, slide 15). Helping others is an imperfect duty: we must help at least sometimes, so fixing the build conforms to duty and is right. But she acts from an inclination, her liking for this colleague, and inclinations, even kind ones, are *necessarily accidental/contingent* (slide 16). She might not help a colleague she disliked, though he has the same dignity. So the act is right but has no moral worth, like Kant's shopkeeper who gives correct change to protect his reputation.\n\nKant's judgement is partly right: a motive that depends on liking someone cannot be relied on, and morality cannot rest on it. But I think it goes too far. Aristotle argued that we are responsible for our character and can train our emotional dispositions (lecture 7, slide 27). A developer who has trained herself to care about her teammates is not acting on an accident, and we would trust her more, not less, than one who helps only because she reasons it is her duty. The Charlie case (slide 28) shows the cost of Kant's view: someone who must defeat an inclination to kill his parents every morning gets full moral worth for it, while a person of settled good character gets none for kindness.",
    "points": [
      "distinguishes right (conforms to the moral law) from moral worth (right + done from duty) (L6 s15)",
      "classifies her motive as an inclination, accidental even when kind (L6 s16)",
      "says the act is right, as helping others is an imperfect duty, but has no moral worth",
      "evaluates Kant's view, for example that inclinations can be trained (L7 s27) or with Charlie (L7 s28)",
      "takes a side"
    ],
    "rows": 9,
    "explain": "Students often say the act is wrong for Kant because it comes from inclination. Kant says it lacks moral worth, not that it is wrong (listed questions K1 to K3)."
  },
  {
    "type": "free",
    "q": "A start-up founder adopts the maxim: \"When I need funding, I will promise investors a working demo I know I cannot deliver, in order to get the money.\" Test the maxim with the first formulation of the Categorical Imperative. Is there a contradiction in conception or in will, and what kind of duty results? Is the founder also treating the investors merely as means?",
    "model": "The first formulation says to act only on a maxim you could at the same time will to become a universal law. The test has four steps (lecture 6, slide 24): state the maxim; recast it as a universal law of nature for all rational agents; Test 1, ask whether the maxim is even conceivable in a world governed by that law; Test 2, if it is, ask whether one could rationally will to act on it in such a world. Universalized, the maxim becomes: every founder who needs funding promises demos they know they cannot deliver. In that world no investor would believe a founder's promise, so the promise could no longer get the money: the maxim defeats its own end. That is a contradiction in conception, as with Kant's false promise, and failing Test 1 gives a perfect duty, which admits no exceptions: never make a promise you do not intend to keep.\n\nThe humanity formula agrees: we may use people as a means, as we use a baker, but never merely as a means (slide 23). Investors are used as means in any funding deal, which is fine when they consent to what is really done. Here their consent is obtained by deceit, so they could not have agreed to the deal that actually takes place: they are treated merely as a means to the founder's end. A demo that honestly states what is still unbuilt would use them as means while respecting them as ends.",
    "points": [
      "states the formula of the universal law and the four steps, with two tests (L6 s24)",
      "universalizes the maxim correctly",
      "finds a contradiction in conception: promises lose meaning, the maxim defeats its end",
      "says failing Test 1 gives a perfect duty with no exceptions (L6 s25)",
      "distinguishes means from merely as means, using consent obtained by deceit (L6 s23)"
    ],
    "rows": 9,
    "explain": "A frequent mistake is to universalize by asking whether investors would agree, or whether the consequences would be bad. Universalizing is a test in one's own mind about whether the maxim can still work, not a vote and not a consequence count."
  },
  {
    "type": "free",
    "q": "Ana never feels any temptation to pad her timesheet and enjoys working honestly. Ben is tempted every week but always resists and records his hours truthfully. Who is morally better, according to Aristotle and according to Kant? Explain using Aristotle's four characters.",
    "model": "Aristotle distinguishes four characters (lecture 8). The incontinent, weak or impetuous, fail to act rightly. The continent know what is right, feel tempted to do something else, and do right through strength of will, with an internal conflict *because they are not perfectly virtuous*. The perfectly virtuous are motivated only by what is moral; nothing tempts them, and they do right and enjoy it. Ben is continent and Ana perfectly virtuous, so for Aristotle Ana is better: her emotional dispositions have been trained to the golden mean, and her honesty is part of the flourishing life, eudaimonia, that virtuous action constitutes. Ben does the right thing but his character is not yet fully formed.\n\nKant judges the other way. Ben acts from duty against inclination, so his honesty clearly has moral worth: right, and done because it is right. Ana's honesty, if it comes from her enjoyment of honest work, flows from an inclination, so for Kant it is right but has no moral worth. Kant's good will is Aristotle's continent person. I think Aristotle is closer to the truth: an employer would rather trust Ana, whose honesty does not depend on winning a weekly struggle, and Kant's view that inclinations are accidental ignores that character can be trained.",
    "points": [
      "names and describes the four characters: weak, impetuous, continent, perfectly virtuous",
      "identifies Ben as continent and Ana as perfectly virtuous",
      "says Aristotle ranks the perfectly virtuous higher; links to eudaimonia or the golden mean",
      "says Kant gives Ben's act moral worth (from duty) and Ana's none if from inclination",
      "takes a side with a reason"
    ],
    "rows": 9,
    "explain": "Prep quiz question 23 tests the same point: someone who feels bad doing right is continent, not perfectly virtuous. Answers that say Kant praises Ana miss that her enjoyment is an inclination."
  },
  {
    "type": "free",
    "q": "A security analyst says: \"I know the audit report is false, and that belief alone is what makes me refuse to sign it.\" Would Hume agree? Explain Hume's theory of motivation, and why reason is means-end reasoning for Hume.",
    "model": "Hume would not agree that the belief alone moves her. His theory of motivation says motive = desire + belief (lecture 8, slide 11). Reason supplies beliefs, about the world and about the means to our ends, but only a desire, a passion, sets an end, so a belief by itself cannot move us. The belief that the report is false tells the analyst nothing about what to do unless she also wants something: not to deceive, to be trustworthy, to keep her integrity. Another analyst with the same belief and a strong desire for a bonus would sign. The theory is descriptive, about how motivation works, and Hume's law makes the same point: no ought from is.\n\nThat is why reason for Hume is means-end reasoning. It cannot choose our ends; it works out how to reach the ends our desires set, and passions themselves are neither rational nor irrational. An apparent fight between reason and emotion is really two desires, a calm one (to keep her integrity) and a lively one (to avoid a row with her manager). For virtue ethics, then, the analyst's refusal shows a good character: her calm, trained desire for honesty wins. Kant would disagree, since he holds that reason alone can motivate and that only acting from reason gives moral worth.",
    "points": [
      "states motive = desire + belief; a belief alone cannot motivate (L8 s11)",
      "explains with the case: the belief needs a desire such as honesty or integrity",
      "says reason is means-end: it finds means to ends set by desire; passions are neither rational nor irrational",
      "redescribes the conflict as calm vs lively passions",
      "contrasts Kant, for whom reason alone can motivate"
    ],
    "rows": 9,
    "explain": "Listed questions VE7 to VE9 in one case. The trap is to say Hume denies that beliefs matter; he says they matter only together with a desire."
  },
  {
    "type": "free",
    "q": "A tech company pays its top engineers 40 times what it pays its contract cleaners. Would Rawls's difference principle allow this? Would Nozick? Explain each answer.",
    "model": "Rawls asks what principles we would choose behind the veil of ignorance, not knowing whether we would be an engineer or a cleaner. He does not require equal outcomes. The difference principle, part 1 of his second principle, allows inequality only if it works to everyone's advantage: differences are just *if and only if the great expectations of the more advantaged play a part in improving the expectations of the least advantaged* (lecture 10, slide 25). So the 40-to-1 gap is just only if paying engineers that much is what makes the cleaners better off than they would otherwise be, for example because it keeps the company that employs them in business. If the gap only rewards talent from the natural lottery, which Rawls calls morally arbitrary, and the cleaners gain nothing from it, it is unjust.\n\nNozick rejects that kind of test. Justice depends on the history of holdings, not on their pattern at one moment, so time-slice evaluation is ruled out. A holding is just if it was acquired by just acquisition and just transfer: no stealing, fraud or enslavement, and free exchange (slide 36). If the salaries come from contracts freely agreed without fraud or monopoly abuse, the distribution is just however unequal it is. Forcing the company to redistribute would violate its owners' rights. I side with Rawls: from behind the veil no one would agree to a rule that ignores how the worst-off fare.",
    "points": [
      "explains the veil of ignorance",
      "states the difference principle: inequality just iff it improves the expectations of the least advantaged (L10 s25)",
      "applies it: allowed only if the gap benefits the cleaners; natural lottery morally arbitrary",
      "states Nozick's entitlement theory: justice in acquisition and transfer; no time-slice (L10 s35 to s36)",
      "applies it: just if from free contracts; takes a side"
    ],
    "rows": 9,
    "explain": "A common error says Rawls forbids all inequality (listed question RN6 is built on that mistake). Another describes Nozick as against the state altogether: he accepts a minimal state."
  }
]
```

## Section 2 is an essay on one dilemma, with Kant and virtue ethics

Plan for 10 minutes, write for 40, and re-read your thesis and objection for 5. The model is a paragraph plan with the key sentences, which is what your own ten-minute plan should look like.

```quiz
[
  {
    "type": "free",
    "q": "Lena, a data scientist at a city transit agency, has built a model that predicts fare evasion so that inspectors can be sent where it is most likely. It is accurate overall, but it sends inspectors to two low-income neighbourhoods three times as often as elsewhere, partly because past inspections were concentrated there. Her manager tells her to deploy it next week: accuracy is what was asked for, and fare revenue funds bus service. What should Lena do? Your thesis must name the action and the one theory, Kantian ethics or virtue ethics, that justifies it. Discuss what the other theory says and why it fails, and answer one objection.",
    "model": "**Introduction.** Thesis: Lena should refuse to deploy the model as it stands, propose a recalibrated version that corrects for where past inspections were made, and say so openly to her manager. Virtue ethics, not Kantian ethics, explains why. Arguments: Kant gives the right warning (riders must not be treated merely as means) but for the wrong reason and with no way to weigh the revenue; VE's justice and practical wisdom locate the right action between servility and grandstanding.\n\n**The dilemma.** The model works, the revenue funds service that low-income riders depend on, and the manager's request is reasonable on its face. But riders in two neighbourhoods carry three times the inspections, partly because of where inspectors went before, not because of what those riders do.\n\n**Kant's verdict.** Define the CI and the humanity formula. Riders inspected because of where they live, through a feedback loop they cannot know about, are treated as instruments for revenue rather than as rational beings judged on their own conduct. Lena's maxim, \"I will deploy a model I know is skewed when my manager asks, in order to keep my job\", acts from inclination (fear for her job) and uses riders merely as means. Kant forbids deployment.\n\n**Where Kant fails.** Kant's verdict is right but its reason is thin. First, it cannot weigh the fact that matters: the service the revenue funds is a benefit to the same riders. Second, Lena's concern for the riders counts for nothing; only duty gives worth. Third, Kant gives a prohibition, not a course of action: the test *provides duties only by forbidding*.\n\n**Virtue ethics' verdict.** Define VE as aretaic and Hursthouse's criterion. Justice, for Hume an artificial virtue learned from a sense of the common interest, applied: a just agent does not let a few neighbourhoods bear the cost of an error in the data. The golden mean: servility (deploy because told) and self-righteousness (leak the model to the press) are the vices; the mean is to refuse openly and offer a fix.\n\n**Why VE's reason is right.** Practical reason judges which virtue is relevant: loyalty to the manager matters, but justice to riders comes first here. Hume's usefulness test: a disposition to ship known bias is useful to no one in the long run, including the agency. True interest: the professional Lena wants to be is not one who ships what she knows is unfair.\n\n**Objection and reply.** A Kantian objects that VE is relativist or gives no rule. Reply: VE is objectivist, grounded in fixed human needs (to be trusted, to be treated fairly) that do not depend on culture; the guidelines (golden mean, usefulness, consistency) gave a definite course of action here, while Kant gave only a prohibition.\n\n**Conclusion.** Restate what each section showed; no new argument.",
    "points": [
      "thesis names the action (refuse as is, offer a recalibrated model, openly) and one theory",
      "applies Kant: the humanity formula and the maxim, with a verdict",
      "criticizes Kant: verdict or reason, inclination without worth, forbidding only",
      "applies VE: Hursthouse, a named virtue in its golden mean with both vices",
      "uses practical reason, Hume's natural or artificial virtues, or true interest on a fact of the case",
      "answers a real objection without changing sides",
      "keeps the case description short"
    ],
    "rows": 12,
    "explain": "Rawls fits this dilemma too (the least advantaged bear the burden). You may use him as a point a virtuous agent considers, but the thesis must still rest on one theory, and Kant and VE are both required."
  }
]
```
