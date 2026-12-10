---
title: "Mock Firebase questions in the final's format: 13 multiple choice and 2 matching"
minutes: 12
---

The final gives Firebase 13 questions, in the instructor's style: short recall of a method name, a file, a step or a definition, with near-miss distractors. These are new questions on all four Firebase weeks; none repeats a midterm question. Aim for about 50 seconds each.

## Multiple choice

```quiz
[
  {
    "q": "Which Swift package URL adds Firebase to an Xcode project?",
    "options": ["https://github.com/firebase/firebase-ios-sdk", "https://github.com/google/firebase-swift", "https://firebase.google.com/swift", "https://github.com/apple/firebase"],
    "answer": 0,
    "explain": "Deck slide 8, then choose FirebaseAuth, FirebaseFirestore (and FirebaseCore, FirebaseStorage)."
  },
  {
    "q": "Which file must be downloaded from the console and added to the root of the project?",
    "options": ["GoogleService-Info.plist", "Firebase.json", "Info.plist", "Firestore.rules"],
    "answer": 0,
    "explain": "Slide 7, step 3."
  },
  {
    "q": "In a SwiftUI app with an AppDelegate, which line connects the delegate so FirebaseApp.configure() runs at launch?",
    "options": ["@UIApplicationDelegateAdaptor(AppDelegate.self) var delegate", "@StateObject var delegate = AppDelegate()", "@Environment(\\.appDelegate) var delegate", "let delegate = AppDelegate.shared"],
    "answer": 0,
    "explain": "The anonymous-auth script's FireTaskApp."
  },
  {
    "q": "Which statement about anonymous authentication is true?",
    "options": ["It creates a temporary account with a unique ID for the user on the current device", "It requires an email but no password", "It gives every user the same ID", "It cannot be used with security rules"],
    "answer": 0,
    "explain": "Slides 3 and 4."
  },
  {
    "q": "What is the value of Auth.auth().currentUser when no one is signed in?",
    "options": ["nil", "an empty string", "a guest user", "it throws an error"],
    "answer": 0,
    "explain": "currentUser is an optional; `Auth.auth().currentUser != nil` is the to-do app's isSignedIn."
  },
  {
    "q": "Which method lets ContentVM react whenever a user signs in or out?",
    "options": ["Auth.auth().addStateDidChangeListener", "Auth.auth().addSnapshotListener", "Auth.auth().observeUser", "Firestore.firestore().authListener"],
    "answer": 0,
    "explain": "addSnapshotListener is the Firestore listener, not the auth one."
  },
  {
    "q": "Which Firestore feature is listed on slide 14?",
    "options": ["Offline support", "SQL joins", "Stored procedures", "Fixed table schemas"],
    "answer": 0,
    "explain": "Real-time updates, offline support, scalable, easy integration."
  },
  {
    "q": "A Firestore document can contain:",
    "options": ["fields and subcollections", "only one field", "tables and rows", "other projects"],
    "answer": 0,
    "explain": "users/<uid> holds fields and the todos subcollection."
  },
  {
    "q": "Which call deletes a to-do item?",
    "options": ["db.collection(\"users\").document(uid).collection(\"todos\").document(id).delete()", "db.collection(\"todos\").remove(id)", "db.delete(\"users/todos/id\")", "Auth.auth().delete(id)"],
    "answer": 0,
    "explain": "TodoListVM.delete(id:)."
  },
  {
    "q": "What makes changes made on one device appear immediately on another?",
    "options": ["A Firestore snapshot listener", "Calling getDocuments() once at launch", "FirebaseApp.configure()", "Storage references"],
    "answer": 0,
    "explain": "Slide 17."
  },
  {
    "q": "Where should an app's profile photos be stored, according to the deck?",
    "options": ["In Firebase Storage, with the photo URL saved in Firestore", "In a Firestore field as image bytes", "In Authentication", "In Crashlytics"],
    "answer": 0,
    "explain": "Slides 19 to 21."
  },
  {
    "q": "Why does the deck recommend MVVM with Firebase?",
    "options": ["Better organization, easier testing and cleaner code", "Firebase only works with MVVM", "It removes the need for security rules", "Views cannot import Firebase"],
    "answer": 0,
    "explain": "Slide 10's three benefits."
  },
  {
    "q": "A query uses whereField on userId and order(by:) on createdTime. The console prints a link. What is missing?",
    "options": ["A composite index", "A security rule", "The GoogleService-Info.plist", "An anonymous user"],
    "answer": 0,
    "explain": "FireTask's first run: create the index and wait until it is Enabled."
  }
]
```

## Matching

```quiz
[
  {
    "type": "match",
    "q": "Match the property wrapper or type to its Firebase use.",
    "pairs": [
      ["@FirestoreQuery", "a live query declared in a view"],
      ["@DocumentID", "holds the document's id in a Codable model"],
      ["@ServerTimestamp", "set to the server's time on write"],
      ["@Published", "view-model data that refreshes SwiftUI"],
      ["AuthStateDidChangeListenerHandle", "the handle kept for the auth listener"]
    ],
    "explain": "The first three come from FirebaseFirestore; @Published from Combine."
  },
  {
    "type": "match",
    "q": "Match each step to where it happens.",
    "pairs": [
      ["Enable the Email/Password sign-in method", "Firebase console, Authentication"],
      ["Choose test mode or production mode", "Firebase console, Firestore Database"],
      ["Add FirebaseAuth and FirebaseFirestore", "Xcode, package dependencies"],
      ["FirebaseApp.configure()", "the App struct's init() or the AppDelegate"],
      ["Register the bundle identifier", "Firebase console, Add app"]
    ],
    "explain": "Console steps first, then Xcode."
  }
]
```
