---
title: "Firebase is Google's backend-as-a-service: sign-in, a cloud database and file storage behind one SDK"
minutes: 12
---

The final gives Firebase 13 questions, more than any topic except Swift and SwiftUI. It was taught in three steps: the platform deck and an email/password to-do app in week 7, the rest of that app in week 9, and anonymous sign-in with a task list in week 12. This lesson is the platform deck's overview.

## Firebase is a backend you do not have to build

Slide 3: *Firebase is a cloud-based Backend-as-a-Service (BaaS) platform provided by Google.* It provides user authentication, cloud databases, file storage, analytics, push notifications and serverless functions. The benefit: *Developers can focus on the app instead of building backend infrastructure.*

Slide 4 lists the advantages: fast development, no server management, real-time synchronization, scalable architecture, a free tier for learning and prototypes, and a well-supported Swift SDK.

A class project that needs accounts and shared data would otherwise need a web API, a database server and hosting. With Firebase, the app talks straight to Google's services through the SDK.

## Seven services, each with one job

Slide 5's table is the kind of list a matching question is built from:

| Service | Purpose |
|---|---|
| Authentication | User sign-in |
| Firestore | Cloud database |
| Storage | File and image storage |
| Cloud Functions | Serverless backend logic |
| Analytics | Track app usage |
| Crashlytics | Crash reporting |
| Messaging | Push notifications |

The course uses three of them: **Authentication**, **Firestore** and, in the deck only, **Storage**.

## The app reaches every service through the SDK

![Firebase architecture: the SwiftUI app sits on the Firebase SDK, which talks to Firebase's Authentication, Firestore, Storage and Functions (Firebase-Platform deck, slide 6)](courses/comp4977-firebase/figures/architecture.png)

Slide 6 stacks three layers. The SwiftUI app calls the **Firebase SDK** (the Swift packages added to Xcode), and the SDK talks to Firebase's services. The app never builds HTTP requests to Firebase itself.

## MVVM keeps Firebase calls out of the views

![The recommended chain: View, ViewModel, Firebase Service, Firebase (Firebase-Platform deck, slide 10)](courses/comp4977-firebase/figures/mvvm.png)

Slide 10 recommends **MVVM**: the view talks to a view model, the view model calls a Firebase service class, and only that class talks to Firebase. The benefits: *Better organization, Easier testing, Cleaner code.*

The course apps follow it. In the week 7 to-do app, `LoginView` holds `@StateObject var vm = LoginVM()` and its button calls `vm.login()`; only `LoginVM` imports FirebaseAuth. In the week 12 task app, a `TaskRepository` class is the "Firebase service" layer: it owns `Firestore.firestore()` and the queries, and the view models read its `@Published var tasks`.

Slide 18 shows why this works in SwiftUI: a view model is an `ObservableObject` whose `@Published var books = [Book]()` changes when Firebase data arrives, and SwiftUI refreshes the views watching it.

## Security rules protect the data, not the app

Slide 22: *Never rely on the app alone. Use Firebase Security Rules.* Its example is to allow reads and writes only for authenticated users. *Security should always be considered from the beginning.*

The reason is that anyone holding the app's configuration can call Firestore directly, bypassing your Swift code. Rules run on Google's servers, so they apply to every request. The labs start the database in **test mode**, whose default rule lets anyone read and write for 30 days; production mode starts private.

## Do and avoid

Slide 23's best practices:

| Do | Avoid |
|---|---|
| Use MVVM | Firebase calls directly from views |
| Centralize Firebase logic | Large complex documents |
| Handle errors properly | Exposing sensitive data |
| Validate user input | |
| Use security rules | |

```quiz
[
  {
    "q": "What kind of platform is Firebase, according to the deck?",
    "options": ["A cloud-based Backend-as-a-Service (BaaS) platform provided by Google", "An Apple framework for local storage", "A relational database server you host yourself", "A Swift package for UI layout"],
    "answer": 0,
    "explain": "Slide 3. Its benefit: developers focus on the app instead of building backend infrastructure."
  },
  {
    "type": "match",
    "q": "Match each Firebase service to its purpose (slide 5).",
    "pairs": [
      ["Authentication", "User sign-in"],
      ["Firestore", "Cloud database"],
      ["Storage", "File and image storage"],
      ["Cloud Functions", "Serverless backend logic"],
      ["Crashlytics", "Crash reporting"],
      ["Messaging", "Push notifications"]
    ],
    "explain": "Analytics, the seventh, tracks app usage."
  },
  {
    "type": "reorder",
    "q": "Put the layers of slide 10's recommended architecture in order, from the user's side to Google's.",
    "lines": ["View", "ViewModel", "Firebase Service", "Firebase"],
    "explain": "MVVM: views never call Firebase directly."
  },
  {
    "q": "Which is on slide 23's Avoid list?",
    "options": ["Firebase calls directly from views", "Centralize Firebase logic", "Validate user input", "Use security rules"],
    "answer": 0,
    "explain": "Also avoid large complex documents and exposing sensitive data."
  },
  {
    "type": "tf",
    "q": "Validating input in the Swift app is enough to protect Firestore data.",
    "answer": false,
    "explain": "Slide 22: never rely on the app alone; use Firebase Security Rules, which run on the server."
  },
  {
    "q": "In SwiftUI, what makes a view refresh when Firebase data arrives in the view model?",
    "options": ["The view model is an ObservableObject and the data is in a @Published property", "The view calls Firestore every second", "Firebase redraws the view itself", "The data is stored in UserDefaults"],
    "answer": 0,
    "explain": "Slide 18: when data changes, the view model updates and SwiftUI refreshes automatically."
  }
]
```
