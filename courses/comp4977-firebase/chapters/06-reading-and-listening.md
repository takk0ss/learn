---
title: "getDocuments reads once; addSnapshotListener and @FirestoreQuery keep the screen in sync as data changes"
minutes: 13
---

Reading is where Firestore differs most from a REST API: besides one-off reads, it can push every change to the app as it happens.

## Reading once: getDocuments and getDocument

Slide 16, "Reading Data":

```swift
db.collection("books")
    .getDocuments()
```

`getDocuments()` fetches a collection's documents one time; `getDocument` fetches one document. The to-do app's `ProfileVM.fetchUser()` reads the signed-in user's profile:

```swift
guard let userId = Auth.auth().currentUser?.uid else { return }
db.collection("users").document(userId).getDocument { [weak self] snapshot, error in
   guard let data = snapshot?.data(), error == nil else { return }
   DispatchQueue.main.async {
      self?.user = User(
         id: data["id"] as? String ?? "",
         name: data["name"] as? String ?? "",
         email: data["email"] as? String ?? "",
         joined: data["joined"] as? TimeInterval ?? 0)
   }
}
```

`snapshot?.data()` is the document as `[String: Any]`; each field is cast with `as?` and given a default with `??`. Assigning to `@Published var user` on the main thread refreshes `ProfileView`, which shows the name, email and "Member since" date.

## Listening: addSnapshotListener

Slide 17: *Firestore listeners automatically receive changes.*

```swift
db.collection("books")
    .addSnapshotListener { snapshot, error in
        // Update UI
    }
```

The closure runs once with the current data and again every time the matching documents change, from this device or any other. The benefit: *Changes appear immediately on all devices.* This is the "real-time updates" feature of slide 14.

FireTask's `TaskRepository` listens to the current user's tasks and decodes each document into the `Codable` model:

```swift
db.collection("tasks")
   .order(by: "createdTime")
   .whereField("userId", isEqualTo: currentUserId)
   .addSnapshotListener { (querySnapshot, error) in
      if let querySnapshot = querySnapshot {
         self.tasks = querySnapshot.documents.compactMap { document in
            // the script uses do/catch here and prints the error
            try? document.data(as: Task.self)
         }
      }
   }
```

`document.data(as: Task.self)` decodes a document into a struct (it fills the `@DocumentID` id). `compactMap` drops any document that fails to decode. `whereField(_:isEqualTo:)` filters and `order(by:)` sorts, both on the server. `tasks` is `@Published`, so every change flows on to the view models and the list.

| | `getDocuments()` / `getDocument` | `addSnapshotListener` |
|---|---|---|
| Runs | once | now and after every change |
| Sees other devices' edits | only when called again | immediately |
| Course use | the profile page | FireTask's task list |

## The shortest listener: @FirestoreQuery

The week 9 to-do list skips the view model for reading. `TodoListView` declares a property wrapper that is a live query:

```swift
@FirestoreQuery var items: [TodoListItem]

init(userId: String) {
   self._items = FirestoreQuery(collectionPath: "users/\(userId)/todos")
   self._viewModel = StateObject(wrappedValue: TodoListVM(userId: userId))
}
```

and shows it with `List(items) { item in SingleItemView(item: item) }`. `@FirestoreQuery` listens to the collection at that path and keeps `items` up to date, so adding, toggling or deleting an item changes the list with no extra code. The path is built in `init` because it contains the user's id; `self._items` sets the wrapper itself, as `self._viewModel` does for a `@StateObject`.

## Storage holds the files, Firestore holds their URLs

Slide 19: use Firebase Storage for images, PDFs, videos and audio files (`profile.jpg`, `assignment.pdf`, `video.mov`). Slide 20 gets a reference to a path:

```swift
let storageRef = Storage.storage().reference()
storageRef.child("images/photo.jpg")
```

The typical process: **select image, upload to Storage, save URL in Firestore**.

![Firestore holds the user record and its photo URL; Storage holds the actual image file, which the URL points to (Firebase-Platform deck, slide 21)](courses/comp4977-firebase/figures/firestore-and-storage.png)

Slide 21 calls this *a common pattern in production apps*: Firestore documents stay small (the deck's best practices say to avoid large complex documents), and the bytes live in Storage.

```quiz
[
  {
    "q": "Which Firestore call keeps receiving changes after the first read?",
    "options": ["addSnapshotListener", "getDocuments", "getDocument", "setData"],
    "answer": 0,
    "explain": "Slide 17: listeners automatically receive changes, so they appear immediately on all devices."
  },
  {
    "type": "match",
    "q": "Match each Firestore query method to what it does.",
    "pairs": [
      ["whereField(\"userId\", isEqualTo: uid)", "keeps only matching documents"],
      ["order(by: \"createdTime\")", "sorts the results"],
      ["getDocuments()", "reads the results once"],
      ["addSnapshotListener { }", "reads now and on every change"],
      ["document.data(as: Task.self)", "decodes a document into a Codable struct"]
    ],
    "explain": "FireTask chains the first, second and fourth."
  },
  {
    "q": "What does @FirestoreQuery(collectionPath:) give TodoListView?",
    "options": ["A property that listens to that collection and stays up to date", "A one-time read of the collection", "A way to delete the collection", "The current user's uid"],
    "answer": 0,
    "explain": "`@FirestoreQuery var items: [TodoListItem]`, set in init with FirestoreQuery(collectionPath: \"users/\\(userId)/todos\")."
  },
  {
    "q": "In fetchUser(), how is the name read from the document's data?",
    "options": ["data[\"name\"] as? String ?? \"\"", "data.name", "data.get(\"name\")!", "try data.decode(\"name\")"],
    "answer": 0,
    "explain": "snapshot?.data() is a [String: Any]; each value is cast and given a default."
  },
  {
    "q": "Slide 21's pattern for user photos is:",
    "options": ["Upload the image to Storage and save its URL in the user's Firestore record", "Store the image bytes inside the Firestore document", "Save the image in GoogleService-Info.plist", "Send the image with Messaging"],
    "answer": 0,
    "explain": "Process (slide 20): select image, upload to Storage, save URL in Firestore."
  },
  {
    "q": "Which line gets a Storage reference for an image path?",
    "options": ["Storage.storage().reference().child(\"images/photo.jpg\")", "Firestore.firestore().collection(\"images\")", "Auth.auth().storage(\"images\")", "FileManager.default.child(\"images\")"],
    "answer": 0,
    "explain": "Slide 20."
  }
]
```
