---
title: "Public and private keys: Amir signs twice for Tom"
minutes: 12
---

Lecture 10 repeats lecture 9's key rules (slides 5 and 6), then uses them on one message that must be both secret and proven to come from its sender. The [lecture 9 lesson](#/comp4537-l9/public-and-private-keys) covers the key-exchange problem.

## The rules again (slide 6)

- **Symmetric**: *same key to open and to lock* (the **secret key**).
- **Asymmetric**: *2 keys of public key and private key.* Tom gives his public key to anyone; only Tom has his private key.
- What Tom locks with his **private** key, only Tom's **public** key opens: proof it came from Tom.
- What others lock with Tom's **public** key, only Tom's **private** key opens: only Tom can read it.

## Amir sends Tom one message, two envelopes (slides 7 and 8)

Tom has two concerns: **1** the message was not tampered with on the way, and **2** it came from Amir, not anyone else.

![Amir signs the message with Tom's public key, then signs the whole thing with his own private key (L10, slide 7)](courses/comp4537-l10/figures/amir-signs-for-tom.png)

**Amir, sending:**

1. *Sign the message by Tom's public key (this way only Tom can open it, since he is the only one with access to his private key), thus will not be tampered by anyone else.* This is the inner envelope.
2. *Then Amir signs the whole message from step one by his private key. This way the new message can only be opened by Amir's public key. Which verifies the message has come from Amir.* This is the outer envelope.

![Tom opens the outer envelope with Amir's public key, then the inner one with his own private key (L10, slide 8)](courses/comp4537-l10/figures/tom-opens-from-amir.png)

**Tom, receiving:**

1. *Tom first tries to open the larger envelope by Amir's public key. If it opens, it verifies the message has come from Amir.*
2. *Then Tom tries to open the inner envelope by his own private key … If the message opens, it guarantees it was not tampered (unless someone else also had access to Tom's private key).*

| Step | Key used | What it proves |
|---|---|---|
| Amir locks the inner envelope | **Tom's public** | only Tom can read it |
| Amir locks the outer envelope | **Amir's private** | it came from Amir |
| Tom opens the outer envelope | **Amir's public** | it came from Amir |
| Tom opens the inner envelope | **Tom's private** | it was not read or changed by anyone else |

The pattern to remember: **you encrypt with the receiver's public key, you sign with your own private key.** Each key is opened by its partner. Lecture 11's OAuth client app does the same, signing *twice (e.g. public key of google and private of itself)*.

## A secret key is not a private key (slide 11)

*Secret Key is often used in the context of symmetric encryption, where the same key is used for both encryption and decryption. In web development, secret keys are frequently used for things like session management, API authentication (like client secrets in OAuth), or signing data (like JWTs for authentication).* Both must stay confidential. A private key always has a public partner; a secret key is shared by whoever must lock and open, which for a JWT is only the server.

## The term project's rule (slide 4)

*Using third party APIs for authentication is not allowed. Using any third party libraries not recommended either. Implement the whole authentication yourself.* In school the point is to rebuild core functions to understand them; at work you would use well-tested libraries. Expect a question on how your team implemented login without one.

```quiz
[
  { "q": "Amir wants only Tom to be able to read his message. Which key does he lock it with?", "options": ["Tom's public key", "Tom's private key", "Amir's public key", "Amir's private key"], "answer": 0, "explain": "Only Tom's private key opens what Tom's public key locked." },
  { "q": "Amir wants Tom to know the message came from him. Which key does Amir sign with?", "options": ["Amir's private key", "Amir's public key", "Tom's public key", "Tom's private key"], "answer": 0, "explain": "Only Amir has his private key, so a message Amir's public key opens must be from Amir." },
  { "q": "Which key does Tom use first, on the outer envelope?", "options": ["Amir's public key", "Tom's private key", "Tom's public key", "Amir's private key"], "answer": 0, "explain": "Slide 8: *Tom first tries to open the larger envelope by Amir's public key. If it opens, it verifies the message has come from Amir.*" },
  { "q": "True or false: a secret key and a private key are the same thing.", "type": "tf", "answer": false, "explain": "A secret key is symmetric (one key locks and opens); a private key is half of an asymmetric pair. Both must be kept confidential (slide 11)." },
  { "q": "Match each step with the key it uses.", "type": "match", "pairs": [["Amir locks the inner envelope", "Tom's public key"], ["Amir locks the outer envelope", "Amir's private key"], ["Tom opens the outer envelope", "Amir's public key"], ["Tom opens the inner envelope", "Tom's private key"]], "explain": "Slides 7 and 8." },
  { "type": "free", "q": "How should Amir sign a message so that Tom knows it was not tampered with and that it came from Amir? Explain both steps and how Tom checks them.", "model": "Amir first encrypts the message with Tom's public key, so only Tom's private key can open it and nobody else can read or alter it. Then he signs the result with his own private key. Tom opens the outer layer with Amir's public key; if it opens, it came from Amir. Then he opens the inner layer with his own private key; if it opens, it was not tampered with.", "points": ["inner: Tom's public key", "outer: Amir's private key", "Tom opens outer with Amir's public key: proves sender", "Tom opens inner with his private key: proves not tampered"], "rows": 5, "explain": "Slides 7 and 8." }
]
```
