---
title: "The Fall 2025 midterm: the 17 Firebase, adaptive UI and SwiftData questions"
minutes: 8
---

These are the Fall 2025 midterm's questions, word for word, with the options in the paper's order and the posted answer key. Question numbers are the paper's. The instructor's style carries over to the final: short recall of an API name, a property wrapper or a line of output. Answer each one before opening its explanation. This lesson holds the questions on the final's post-midterm topics; the final gives Firebase 13 questions, adaptive UI 9 and SwiftData 3.

## Firebase is set up once and called through Auth.auth() and Firestore.firestore()

These nine are the only past questions on the final's largest post-midterm topic. Every method name below appears in the Firebase-Platform deck or the to-do scripts.

```quiz
[
  {
    "q": "Question 2. What is the correct file you must include in your Xcode project to configure Firebase?",
    "options": [
      "firebase-config.json",
      "FirebaseSettings.plist",
      "FirebaseConfig.swift",
      "GoogleService-Info.plist",
      "InfoFirebase.plist"
    ],
    "answer": 3,
    "shuffle": false,
    "explain": "The Firebase console's register-app step has you download **GoogleService-Info.plist** and drag it into the root of the Xcode project, added to all targets. The SDK reads the project's keys and IDs from it."
  },
  {
    "q": "Question 72. Which method is typically called in AppDelegate to initialize Firebase in an iOS app?",
    "options": [
      "Firebase.initializeApp()",
      "FirebaseApp.start()",
      "FirebaseApp.configure()",
      "Firebase.setup()",
      "Firebase.beginSession()"
    ],
    "answer": 2,
    "shuffle": false,
    "explain": "`FirebaseApp.configure()` runs once at launch: in the AppDelegate's `didFinishLaunching`, or in a SwiftUI `App` struct's `init()` (Firebase-Platform deck, slide 9)."
  },
  {
    "q": "Question 4. What is the correct way to initialize Firestore in an iOS app after configuring Firebase?",
    "options": [
      "let db = FirestoreApp()",
      "let db = FirebaseFirestore()",
      "let db = Firestore.firestore()",
      "let db = Firestore.getInstance()",
      "let db = Firebase.getFirestore()"
    ],
    "answer": 2,
    "shuffle": false,
    "explain": "`let db = Firestore.firestore()` returns the Firestore instance, after `FirebaseApp.configure()` has run at launch. Every script in the course writes it this way."
  },
  {
    "q": "Question 55. What type of database is Firebase Firestore?",
    "options": [
      "Columnar",
      "Relational",
      "Graph-based",
      "Key-value store",
      "Document-oriented"
    ],
    "answer": 4,
    "shuffle": false,
    "explain": "Firestore is a **document-oriented** NoSQL database: collections hold documents, and documents hold fields (and can hold subcollections, like `users/{uid}/todos`)."
  },
  {
    "q": "Question 65. Which Firebase Firestore method is used to add a new document to a collection in Swift?",
    "options": [
      "setData()",
      "addDocument()",
      "createDocument()",
      "insertData()",
      "pushDocument()"
    ],
    "answer": 1,
    "shuffle": false,
    "explain": "`db.collection(\"books\").addDocument(data: [...])` creates a document with an auto-generated ID (Firebase-Platform deck, slide 16). `setData` writes to a document whose ID you name."
  },
  {
    "q": "Question 22. Which Firebase Authentication method is used to create a new user account with email and password in Swift?",
    "options": [
      "Auth.auth().registerUser()",
      "Auth.auth().createUser()",
      "Auth.auth().signUpWithEmail()",
      "Auth.auth().addUser(email:password:)",
      "Auth.auth().createUser(withEmail:password:)"
    ],
    "answer": 4,
    "shuffle": false,
    "explain": "`Auth.auth().createUser(withEmail: email, password: password)` (Firebase-Platform deck, slide 12) creates the account and signs the user in."
  },
  {
    "q": "Question 47. Which method is used to sign in a user with email and password using Firebase Authentication in Swift?",
    "options": [
      "Auth.auth().loginUser(email:password:)",
      "Auth.auth().authenticateUser(email:password:)",
      "Auth.auth().signIn(withEmail:password:)",
      "Auth.auth().authorize(email:password:)",
      "Auth.auth().connectUser(email:password:)"
    ],
    "answer": 2,
    "shuffle": false,
    "explain": "`Auth.auth().signIn(withEmail: email, password: password)` (Firebase-Platform deck, slide 13)."
  },
  {
    "q": "Question 21. What is the purpose of calling the `Auth.auth().currentUser` in an iOS Firebase Authentication app?",
    "options": [
      "To log out the current user",
      "To retrieve the current signed-in user",
      "To delete the user account",
      "To update the user's email",
      "To reset the user's password"
    ],
    "answer": 1,
    "shuffle": false,
    "explain": "`Auth.auth().currentUser` is the signed-in user, or `nil`. The scripts read the id with `Auth.auth().currentUser?.uid` before saving a user's data."
  },
  {
    "q": "Question 26. What is the correct way to log out a user from Firebase Authentication in an iOS app?",
    "options": [
      "Auth.auth().signOut()",
      "Auth.auth().logout()",
      "Auth.auth().signOutUser()",
      "Auth.auth().disconnect()",
      "Auth.auth().endSession()"
    ],
    "answer": 0,
    "shuffle": false,
    "explain": "`try Auth.auth().signOut()`: it throws, so call it with `try` inside `do`/`catch`. There is no `logout()`."
  }
]
```

## Size classes and stacks decide how a layout adapts

The adaptive-UI deck re-teaches stacks and `Spacer()` (slides 6-7) before size classes, so the four stack questions count here too.

```quiz
[
  {
    "q": "Question 32. Which SwiftUI environment value is used to determine the current vertical size class?",
    "options": [
      "@Environment(\\.verticalDeviceOrientation)",
      "@Environment(\\.verticalLayoutDirection)",
      "@Environment(\\.verticalSizeCategory)",
      "@Environment(\\.verticalScreenSize)",
      "@Environment(\\.verticalSizeClass)"
    ],
    "answer": 4,
    "shuffle": false,
    "explain": "`@Environment(\\.verticalSizeClass)` (and `\\.horizontalSizeClass`) gives `.compact` or `.regular`. The adaptive-UI deck uses the horizontal one to switch between VStack and HStack."
  },
  {
    "q": "Question 64. What is the typical horizontal size class for an iPhone in portrait orientation?",
    "options": [
      "Compact",
      "Regular",
      "Expanded",
      "Wide",
      "Flexible"
    ],
    "answer": 0,
    "shuffle": false,
    "explain": "Every iPhone in portrait is **compact** width and regular height. In landscape the height is compact; Plus and Pro Max models also get regular width."
  },
  {
    "q": "Question 16. What is the difference between a 'ZStack' and an 'HStack' in SwiftUI?",
    "options": [
      "An HStack is used for stacking views on top of each other, while a ZStack is used for arranging views horizontally.",
      "There is no difference between them.",
      "A ZStack is used for error handling, while an HStack is used for displaying data.",
      "An HStack is used for error handling, while a ZStack is used for displaying data.",
      "A ZStack is used for stacking views on top of each other, while an HStack is used for arranging views horizontally."
    ],
    "answer": 4,
    "shuffle": false,
    "explain": "ZStack layers views on top of each other along the z-axis; HStack lines them up left to right; VStack top to bottom."
  },
  {
    "q": "Question 35. How do you align items in a vertical axis with SwiftUI?",
    "options": [
      "Wrap the items in a HStack embedded within a VStack.",
      "Wrap the items in an HStack.",
      "Wrap the items in a VStack embedded in an HStack.",
      "Wrap the items in a VStack."
    ],
    "answer": 3,
    "shuffle": false,
    "explain": "A VStack arranges its children vertically (top to bottom)."
  },
  {
    "q": "Question 45. You have an HStack with a Slider on the left and a color swatch Circle on the right, but you want to reverse their positions. How can this be accomplished?",
    "options": [
      "Create a Separate HStack for each UI object.",
      "Put the Slider on a line above the Circle in the HStack.",
      "Nest the Circle in its own VStack.",
      "Put the Circle on a line above the Slider within the HStack."
    ],
    "answer": 3,
    "shuffle": false,
    "explain": "An HStack places its children left to right in code order, so moving the Circle's line above the Slider's swaps them."
  },
  {
    "q": "Question 57. What is the difference between a 'Spacer' view and a 'Divider' view in SwiftUI?",
    "options": [
      "Divider is used for adding space between views, while Spacer is used for separating views.",
      "There is no difference between them.",
      "Spacer is used for adding space between views, while Divider is a visual element used to separate content with a thin visible line.",
      "Spacer is used for error handling, while Divider is used for displaying data.",
      "Divider is used for error handling, while Spacer is used for displaying data."
    ],
    "answer": 2,
    "shuffle": false,
    "explain": "Spacer is invisible and expands to fill available space; Divider draws a thin line between content."
  }
]
```

## SwiftData manages persistence with little code

```quiz
[
  {
    "q": "Question 71. Which of the following best describes the purpose of SwiftData?",
    "options": [
      "To generate random data for testing purposes",
      "To improve networking performance in Swift apps",
      "To simplify data management operations in iOS applications",
      "To optimize user interface layout in Swift",
      "To secure user data in iOS apps"
    ],
    "answer": 2,
    "shuffle": false,
    "explain": "SwiftData simplifies data management: `@Model` classes are saved and loaded with very little code (`modelContainer`, `@Query`, `modelContext`)."
  },
  {
    "q": "Question 79. In which scenarios would a developer likely choose to use SwiftData in their iOS project?",
    "options": [
      "When developing a weather app that relies on real-time updates",
      "When creating a photo editing app with advanced filters",
      "When designing a music streaming service for personalized playlists",
      "When building a social media platform for sharing images and videos",
      "When working on a fitness tracking app that takes advantage of the latest Swift language features."
    ],
    "answer": 4,
    "shuffle": false,
    "explain": "The key's answer is e. SwiftData needs iOS 17 and Swift's newest features (macros like `@Model`, `@Query`), so it suits a new app built on the latest Swift. The other options describe network-driven or media-heavy apps."
  }
]
```
