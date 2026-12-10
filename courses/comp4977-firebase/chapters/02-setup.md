---
title: "Setup is a console project, GoogleService-Info.plist, the SDK package and one call to FirebaseApp.configure()"
minutes: 12
---

Every Firebase lab starts with the same steps, and the midterm asked about two of them (questions 2 and 72). The deck lists them on slides 7 to 9; the to-do and anonymous-auth scripts walk through them in the console.

## Three steps in the Firebase console

Slide 7:

1. **Create a Firebase project** at `console.firebase.google.com`. The scripts name it (FireTask, TodoList) and turn off Google Analytics and Gemini, which the labs do not need.
2. **Register your iOS application.** Provide the app's **Bundle Identifier** (for example `ca.bcit.TodoListApp`, copied from Xcode's project settings) and an app nickname. The bundle ID must match Xcode exactly, or the SDK cannot connect.
3. **Download `GoogleService-Info.plist`** and drag it into the root of the Xcode project, added to all targets. The to-do script puts it in a group named Other.

The plist holds the project's keys and IDs; the SDK reads it at launch. That is the answer to midterm question 2, against distractors such as `firebase-config.json` and `FirebaseConfig.swift`.

## The SDK comes from Swift Package Manager

Slide 8: in Xcode, File » Add Package Dependencies, enter

```text
https://github.com/firebase/firebase-ios-sdk
```

and choose the package products the app needs. The deck lists **FirebaseAuth, FirebaseFirestore, FirebaseStorage**; the anonymous-auth script picks **FirebaseAuth, FirebaseCore and FirebaseFirestore**. Each product is a module you `import` in the files that use it: `import FirebaseCore` for configuration, `import FirebaseAuth` for `Auth`, `import FirebaseFirestore` for `Firestore`.

## FirebaseApp.configure() runs once, at launch

Slide 9 puts it in the SwiftUI `App` struct's initializer:

```swift
import SwiftUI
import FirebaseCore

@main
struct MyApp: App {
  init() {
    FirebaseApp.configure()
  }
  var body: some Scene {
    WindowGroup {
      ContentView()
    }
  }
}
```

The anonymous-auth script uses the older **AppDelegate** form, which the console's own instructions show, and which midterm question 72 asked about:

```swift
class AppDelegate: NSObject, UIApplicationDelegate {
  func application(_ application: UIApplication,
      didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey : Any]? = nil) -> Bool {
    FirebaseApp.configure()
    return true
  }
}

@main
struct FireTaskApp: App {
  @UIApplicationDelegateAdaptor(AppDelegate.self) var delegate
  ...
}
```

`@UIApplicationDelegateAdaptor` is how a SwiftUI app gets an AppDelegate at all. Either way the call must happen before any `Auth.auth()` or `Firestore.firestore()` call. The to-do script's check: build with **Command-B**; no errors means Firebase is connected.

## Turning on sign-in and the database

Two more console steps before the app can use them:

- **Authentication** (Build » Authentication, or Security » Authentication in the newer console) » Get started » choose a sign-in method and **enable** it: Email/Password for the to-do app, Anonymous for the task app.
- **Firestore Database** » Create database. The to-do script picks the **Standard edition** (documents up to 1 MiB), location `nam5 (United States)`, which cannot be changed later, and **Start in test mode**.

Test mode and production mode differ in their starting rules:

| Mode | Starting security rules |
|---|---|
| Production | *Your data is private by default.* Clients get access only as your rules allow. |
| Test | Open: anyone with the database reference can view, edit and delete all data, for the next **30 days**. |

The test-mode rule is a date check, `allow read, write: if request.time < timestamp.date(...)`, set 30 days out.

## Order the steps

A project is ready when the steps happen in this order: create the project, register the bundle ID, add the plist, add the package, configure at launch, then enable a sign-in method and create the database (the last two can be done any time before the app uses them).

```quiz
[
  {
    "type": "reorder",
    "q": "Put the setup steps in order.",
    "lines": ["Create a Firebase project in the console", "Register the iOS app with its bundle identifier", "Download GoogleService-Info.plist into the Xcode project", "Add the firebase-ios-sdk package and choose its products", "Call FirebaseApp.configure() at launch"],
    "explain": "Slides 7 to 9. Enabling a sign-in method and creating the database follow in the console."
  },
  {
    "q": "What must you provide when registering the iOS app in the Firebase console?",
    "options": ["The bundle identifier", "The Apple ID password", "The simulator's UDID", "The GoogleService-Info.plist"],
    "answer": 0,
    "explain": "Slide 7: bundle identifier and app name. The plist is what you download after registering."
  },
  {
    "q": "Where does FirebaseApp.configure() go in a SwiftUI app, according to slide 9?",
    "options": ["In the App struct's init()", "In ContentView's body", "In every view model", "In GoogleService-Info.plist"],
    "answer": 0,
    "explain": "Or in an AppDelegate's didFinishLaunchingWithOptions, connected with @UIApplicationDelegateAdaptor."
  },
  {
    "q": "Which property wrapper connects an AppDelegate class to a SwiftUI App struct?",
    "options": ["@UIApplicationDelegateAdaptor(AppDelegate.self)", "@StateObject", "@EnvironmentObject", "@AppStorage"],
    "answer": 0,
    "explain": "The anonymous-auth script: `@UIApplicationDelegateAdaptor(AppDelegate.self) var delegate`."
  },
  {
    "q": "A Firestore database created in test mode:",
    "options": ["lets anyone with the database reference read, edit and delete all data for 30 days", "is private until you write rules", "can only be read by signed-in users", "deletes all data after 30 days"],
    "answer": 0,
    "explain": "Production mode is the one that starts private."
  },
  {
    "type": "match",
    "q": "Match each import to what it gives you.",
    "pairs": [
      ["import FirebaseCore", "FirebaseApp.configure()"],
      ["import FirebaseAuth", "Auth.auth()"],
      ["import FirebaseFirestore", "Firestore.firestore()"]
    ],
    "explain": "Each package product is its own module."
  }
]
```
