---
title: "Email and password sign-in is four calls on Auth.auth(): createUser, signIn, currentUser and signOut"
minutes: 14
---

Four of the midterm's nine Firebase questions (21, 22, 26 and 47) asked for an Authentication method name. Every call goes through one shared object, `Auth.auth()`, from `import FirebaseAuth`.

## Firebase offers five ways to sign in

Slide 11 lists the authentication options: **email and password, anonymous login, Apple Sign-In, Google Sign-In, phone authentication**. Its common use case: *Students create accounts to save their data.* The week 7 to-do app uses email and password; the week 12 task app uses anonymous login (the next lesson). Each option is a "sign-in method" you enable in the console before the app can use it.

## The four calls

| Call | What it does | Slide or script |
|---|---|---|
| `Auth.auth().createUser(withEmail: email, password: password)` | creates an account and signs the user in | slide 12; RegisterVM |
| `Auth.auth().signIn(withEmail: email, password: password)` | signs in an existing user | slide 13; LoginVM |
| `Auth.auth().currentUser` | the signed-in user, or `nil`; `.uid` is the unique id | ProfileVM, NewItemVM |
| `try Auth.auth().signOut()` | signs out; it **throws**, so it needs `try` | LogoutVM |

Slide 12's result of creating a user: Firebase securely stores the **user account**, the **credentials** and a **unique user identifier** (the uid). Slide 13 on login: the **user session is maintained** (the user stays signed in across launches) and the **authentication state can be observed**.

The exam's distractors are near-misses of these names: `registerUser()`, `signUpWithEmail()`, `loginUser(email:password:)`, `authenticateUser`, `logout()`, `endSession()`. The real ones all use the argument label `withEmail:`.

## Registering: validate, create the account, save a profile

The to-do app's `RegisterVM` is an `ObservableObject` with `@Published var name`, `email`, `password` and `errMsg`. Its `register()` method first calls `validate()`, which sets `errMsg` and returns `false` when a field is blank, when the email lacks `@` and `.`, or when the password is shorter than 6 characters (Firebase's own minimum). The view shows `errMsg` in red when it is not empty.

Then it creates the account and stores extra profile data in Firestore, keyed by the new uid:

```swift
Auth.auth().createUser(withEmail: email, password: password) { [weak self] result, error in
   guard let userId = result?.user.uid else {
      return
   }
   self?.insertUserRecord(id: userId)
}
```

`insertUserRecord` builds a `User(id:name:email:joined:)` struct and writes it to `users/<uid>` with `setData` (the Firestore lessons). Authentication stores only the email and password, so the name and join date live in Firestore.

`[weak self]` stops the closure from keeping the view model alive, and `result?.user.uid` is the new user's id.

## Logging in, and switching screens on the auth state

`LoginVM.login()` validates the two fields, then calls `Auth.auth().signIn(withEmail: email, password: password)`.

Nothing in `LoginView` navigates after a successful login. Instead `ContentVM` listens for sign-in changes:

```swift
class ContentVM: ObservableObject {
   @Published var currentUserId: String = ""
   private var handler: AuthStateDidChangeListenerHandle?

   init() {
      self.handler = Auth.auth().addStateDidChangeListener { [weak self] _, user in
         DispatchQueue.main.async {
            self?.currentUserId = user?.uid ?? ""
         }
      }
   }
   public var isSignedIn: Bool {
      return Auth.auth().currentUser != nil
   }
}
```

`ContentView` shows the app when `vm.isSignedIn` and the id is not empty, and `LoginView` otherwise. When `signIn` or `createUser` succeeds, or `signOut` runs, the listener fires, `currentUserId` changes, and SwiftUI swaps the screen. `DispatchQueue.main.async` makes the `@Published` change on the main thread, where UI updates must happen.

## Logging out

```swift
func logout() {
  let firebaseAuth = Auth.auth()
  do {
    try firebaseAuth.signOut()
  } catch let signOutError as NSError {
    print("Error signing out: %@", signOutError)
  }
}
```

After sign-out, `currentUser` is `nil`, the listener reports no user, and `ContentView` shows `LoginView` again.

```quiz
[
  {
    "type": "match",
    "q": "Match each Firebase Authentication call to what it does.",
    "pairs": [
      ["createUser(withEmail:password:)", "creates a new account"],
      ["signIn(withEmail:password:)", "signs in an existing user"],
      ["currentUser", "the signed-in user, or nil"],
      ["signOut()", "ends the session; must be called with try"],
      ["addStateDidChangeListener", "runs a closure whenever the user signs in or out"]
    ],
    "explain": "All are called on Auth.auth()."
  },
  {
    "q": "Which list matches slide 11's authentication options?",
    "options": ["Email and password, anonymous, Apple, Google, phone", "Email and password, Face ID, SMS, QR code", "OAuth only", "Username and PIN"],
    "answer": 0,
    "explain": "Each is a sign-in method enabled in the console."
  },
  {
    "q": "According to slide 12, what does Firebase securely store when a user is created?",
    "options": ["The user account, the credentials and a unique user identifier", "The user's Firestore documents", "The app's bundle ID", "A copy of the GoogleService-Info.plist"],
    "answer": 0,
    "explain": "The unique identifier is the uid used to key the user's data."
  },
  {
    "q": "Why does the to-do app write a User document to Firestore after createUser succeeds?",
    "options": ["Authentication stores only the credentials, so extra profile data such as the name and join date go in users/<uid>", "createUser fails without it", "Firestore is needed to sign in", "To delete the account later"],
    "answer": 0,
    "explain": "insertUserRecord(id:) calls setData on users/<uid>."
  },
  {
    "q": "How does the to-do app move from LoginView to the app after a successful sign-in?",
    "options": ["ContentVM's addStateDidChangeListener updates a @Published user id, and ContentView shows the app when the user is signed in", "LoginView pushes a NavigationLink", "signIn returns a view", "The user restarts the app"],
    "answer": 0,
    "explain": "The listener fires on every sign-in and sign-out."
  },
  {
    "type": "tf",
    "q": "Auth.auth().signOut() can be called without try.",
    "answer": false,
    "explain": "It throws; the script wraps it in do/catch."
  }
]
```
