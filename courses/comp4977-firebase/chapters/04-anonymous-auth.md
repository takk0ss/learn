---
title: "Anonymous sign-in gives each device a user id without asking for credentials, and the id keeps users' data apart"
minutes: 12
---

Week 12 returned to Firebase with anonymous authentication and a task-list app, FireTask. The deck is four slides; the script builds the app.

## Signing in without a password

Slide 2: anonymous authentication *allows you to transparently sign-in a user without asking them for a password or any other credentials.* The script calls it *one of the most powerful, but constantly underrated features of Firebase Authentication*, and gives the reason for it: *We need to distinguish one user from another.*

Slide 3, what it is:

- Firebase Authentication creates and uses **temporary anonymous accounts**.
- They let users who **haven't yet signed up** work with data protected by security rules.
- If an anonymous user later signs up, you can **link their sign-in credentials to the anonymous account**, so they keep their protected data in future sessions.

Slide 4, how it works:

- When signing in anonymously, the Firebase SDK **requests a unique ID for the person using the app on the current device**.
- That identifier **represents the user in subsequent API calls**.
- It can be used to **arrange data in Firestore so that it becomes easy to tell apart which user the data belongs to**.

| | Email and password | Anonymous |
|---|---|---|
| User types | email, password | nothing |
| Call | `createUser(withEmail:password:)` / `signIn(withEmail:password:)` | `signInAnonymously()` |
| Identity | the account, on any device | this device's temporary account |
| Gets a uid | yes | yes |
| Upgrade path | n/a | link credentials later, keep the data |

## One line at launch signs the user in

The console step is Security » Authentication » Get started » **Anonymous** » enable » Save. In the app, the AppDelegate signs in right after configuring:

```swift
func application(_ application: UIApplication,
    didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey : Any]? = nil) -> Bool {
   FirebaseApp.configure()
   Auth.auth().signInAnonymously()
   return true
}
```

From then on `Auth.auth().currentUser?.uid` is this device's id, exactly as for an email user.

## The uid is stored on every document and used to filter

The app keeps all tasks in one top-level collection, `tasks`, and tags each one with its owner. The model:

```swift
struct Task: Codable, Identifiable {
    @DocumentID var id: String?      // Firestore-managed, no default value
    var title: String
    @ServerTimestamp var createdTime: Timestamp?
    var userId: String?
    var isCompleted: Bool
}
```

`TaskRepository.addTask` copies the task, clears its `id` and sets `userId = Auth.auth().currentUser?.uid` before `addDocument(from:)`. `loadData()` reads only this user's tasks:

```swift
db.collection("tasks")
   .order(by: "createdTime")
   .whereField("userId", isEqualTo: currentUserId)
   .addSnapshotListener { (querySnapshot, error) in ... }
```

This is slide 4's "tell apart which user the data belongs to". The email/password app reached the same goal differently, with a path per user: `users/<uid>/todos`.

## A filter plus a sort needs an index

The first run shows no saved tasks. The Xcode console says *The database needs to be indexed* and prints a URL. Opening it shows Firestore's "Create or update indexes" page; **Create** builds a composite index on `userId` and `createdTime`. It *takes minutes, not seconds*; when its status changes from Building to **Enabled**, the query works. Firestore needs such an index whenever a query filters on one field and orders by another.

## Two simulators, two users

The script's last step runs the app in a second simulator. That simulator signs in anonymously too, gets a different uid, and sees an empty list: each user's tasks are their own, though no one typed a password.

```quiz
[
  {
    "q": "What does anonymous authentication let an app do?",
    "options": ["Sign a user in transparently, without asking for a password or any other credentials", "Skip FirebaseApp.configure()", "Read every user's data", "Sign in with Apple automatically"],
    "answer": 0,
    "explain": "Deck slide 2."
  },
  {
    "q": "According to slide 4, what does the Firebase SDK request when signing in anonymously?",
    "options": ["A unique ID for the person using the app on the current device", "The user's email address", "A password reset link", "A new Firebase project"],
    "answer": 0,
    "explain": "That id represents the user in later API calls and keeps their Firestore data apart."
  },
  {
    "q": "An anonymous user decides to sign up. What does slide 3 say can happen to their data?",
    "options": ["Their sign-in credentials can be linked to the anonymous account, so they keep their protected data", "It is deleted", "It moves to a new project", "It must be exported by hand"],
    "answer": 0,
    "explain": "Linking credentials upgrades the temporary account."
  },
  {
    "q": "Which call signs the user in anonymously?",
    "options": ["Auth.auth().signInAnonymously()", "Auth.auth().signIn(withEmail: \"\", password: \"\")", "Auth.auth().anonymous()", "FirebaseApp.anonymous()"],
    "answer": 0,
    "explain": "The script calls it in the AppDelegate right after FirebaseApp.configure()."
  },
  {
    "q": "How does FireTask show each user only their own tasks?",
    "options": ["Each task stores userId, and the query uses whereField(\"userId\", isEqualTo: uid)", "Each user gets a separate Firebase project", "The app deletes other users' tasks", "Tasks are kept in UserDefaults"],
    "answer": 0,
    "explain": "addTask sets userId from Auth.auth().currentUser?.uid; loadData filters on it."
  },
  {
    "q": "Why does the first run of FireTask show no saved tasks?",
    "options": ["The query filters on userId and orders by createdTime, which needs a composite index that must be created first", "Anonymous users cannot read data", "addSnapshotListener only works on devices", "The plist is missing"],
    "answer": 0,
    "explain": "The console prints a link to create the index; it takes minutes to become Enabled."
  },
  {
    "type": "match",
    "q": "Match each property wrapper in the Task model to its job.",
    "pairs": [
      ["@DocumentID", "filled with the Firestore document's id"],
      ["@ServerTimestamp", "filled with the server's time when written"]
    ],
    "explain": "Both come from FirebaseFirestore."
  }
]
```
