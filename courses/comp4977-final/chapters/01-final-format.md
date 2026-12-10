---
title: "The final: 70 recall questions in one hour, weighted to Firebase, SwiftUI and the post-midterm weeks"
minutes: 8
---

The final is one hour of multiple choice and matching with a handwritten cheat sheet. Nothing is written or coded, so what counts is recognizing the right API name, property wrapper or definition quickly.

## The exam post: 50 multiple choice, 20 matching, one hour

| Item | The exam post |
|---|---|
| When | Thursday Dec 10 2026, 10:30 to 11:30 AM, room SE12-325 |
| Format | *50 multiple choice questions and 20 match-two-columns questions* |
| Cheat sheet | *one hand-written cheat sheet on a standard 8 1/2" X 11" piece of paper. You can write on both sides* |
| Coverage | *the exam will cover all topics covered in the course*, but *the majority of questions will come from week 7 and later* |

Seventy questions in sixty minutes is about 50 seconds each. Matching questions are faster than they look: fill in the pairs you are sure of first, and the rest narrow down.

## The breakdown puts two thirds of the marks after the midterm

| Topic | Questions | Taught in | Where it is in this course |
|---|---|---|---|
| Swift & SwiftUI | 22 | weeks 1-6, binding with classes in week 9 | the Swift & SwiftUI module; midterm drills here |
| Firebase | 13 | weeks 7, 9 and 12 | the Firebase module; 9 midterm questions here |
| Adaptive UI | 9 | week 9 | the adaptive UI and MapKit module |
| Map | 6 | week 10 | the adaptive UI and MapKit module |
| Testing | 6 | week 11 | the newer-APIs module |
| Apple Foundation Models | 5 | week 6 | the newer-APIs module |
| Chart | 3 | week 11 (the "SwiftUI Widgets" script) | the newer-APIs module |
| SwiftData | 3 | weeks 5 and 12 | the newer-APIs module |
| Localization | 2 | week 7 | the newer-APIs module |
| Photos | 2 | week 12 (the SwiftData polish script) | the newer-APIs module |

The lines add up to 71 for a 70-question exam; one topic will get one fewer. Firebase alone is 13 questions, more than any single topic except Swift and SwiftUI.

## The Fall 2025 midterm is the best guide to question style

There is no past final. The closest evidence is last year's midterm: 80 questions, same instructor, with an answer key. Every question maps to a final topic:

- **Firebase, 9 questions:** `GoogleService-Info.plist`, `FirebaseApp.configure()`, `Firestore.firestore()`, `createUser(withEmail:password:)`, `signIn(withEmail:password:)`, `signOut()`, `currentUser`, `addDocument()`, and "document-oriented". This term's midterm had no Firebase, so these are the only past questions on the topic.
- **Swift and SwiftUI, 63 questions:** far more than the final's 22, so they are drills, not a forecast.
- **Adaptive UI, 6 and SwiftData, 2.**
- **Nothing on Map, Testing, Foundation Models, Chart, Localization or Photos**, which are 24 of the final's questions and need the topic modules.

Three posted answers are doubtful. Question 1's keyed tuple is missing its `=`. Question 51's key misdescribes `_printChanges()`. Question 69's key is wrong outright. The drills flag each one.

## The questions test names, not reasoning

The midterm's questions ask for the exact spelling of an API ("Which method signs in a user?"), the meaning of a keyword or wrapper, a difference between two similar views, or one line of output. Distractors are plausible misspellings: `Auth.auth().loginUser`, `Firestore.getInstance()`, `FirebaseApp.start()`. So the cheat sheet should hold exact signatures, the pairs that are easy to confuse (`@StateObject` / `@ObservedObject`, `Marker` / `Annotation`, `addDocument` / `setData`), and the short lists a matching question can be built from.

## The order to work in tonight

1. The midterm's Firebase, adaptive UI and SwiftData questions, then the other three midterm lessons.
2. The topic modules, heaviest first: Firebase, Swift & SwiftUI, adaptive UI and Map, then the newer APIs.
3. Copy the cheat sheet by hand, adding whatever the drills show you missed.
4. Take [mock final A](#/comp4977-final/mock-final-a) with a 60-minute timer, reread the lessons its misses point to, then take [mock final B](#/comp4977-final/mock-final-b).

```quiz
[
  {
    "q": "How many questions does the final have, and of what kinds?",
    "options": ["50 multiple choice and 20 matching, no coding", "60 multiple choice, 10 matching and 1 coding", "80 multiple choice", "50 multiple choice and a written section"],
    "answer": 0,
    "explain": "The exam post: 50 multiple choice and 20 match-two-columns questions, one hour."
  },
  {
    "q": "Which post-midterm topic has the most questions?",
    "options": ["Firebase (13)", "Adaptive UI (9)", "Map (6)", "Testing (6)"],
    "answer": 0,
    "explain": "Only Swift & SwiftUI (22) has more."
  },
  {
    "type": "tf",
    "q": "The Fall 2025 midterm has questions on MapKit and XCTest.",
    "answer": false,
    "explain": "It has none on Map, Testing, Foundation Models, Chart, Localization or Photos: 24 of the final's questions."
  },
  {
    "q": "What is allowed into the exam?",
    "options": ["One handwritten letter-size sheet, both sides", "One typed sheet", "Nothing", "Lecture slides"],
    "answer": 0,
    "explain": "The sheet must be hand-written; the print page in this module is a draft to copy."
  }
]
```
