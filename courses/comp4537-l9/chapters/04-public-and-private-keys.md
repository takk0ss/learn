---
title: "Key exchange: why public and private keys"
minutes: 8
---

Slides 31 to 34 introduce public and private keys as *basic concept to understand oAuth*. Lecture 10 repeats these slides and adds the Amir-to-Tom signing example; [its lesson](#/comp4537-l10/keys-and-signing) goes further.

## The key-exchange problem (slide 32)

*For two parties to communicate confidentially, they must first exchange the secret key so that each party is able to encrypt messages before sending, and decrypt the received ones. This process is known as the key exchange.*

The challenge: *How to exchange the secret key over an unsecured network?* Slide 32's picture: you lock a parcel in a box and mail it to a friend. Now you must mail the key too. *How can you mail her/him the key and ensure no one else makes a copy of that key on the way?*

Slide 33 follows the logic through: the exchange itself must be secure, but it cannot be, because no key has been exchanged yet. *So may be using the same key by the two parties is not a good idea! That's how the concept of private key – public key, and RSA and Diffie-Hellman were born.*

![Client and server each run a key generation program on a large random number, giving a public key and a private key; only public keys cross (L9, slide 33, from Wikipedia)](courses/comp4537-l9/figures/key-exchange.png)

## Symmetric vs asymmetric (slide 34)

| | Symmetric | Asymmetric |
|---|---|---|
| Keys | one secret key | a pair: public and private |
| Rule | *same key to open and to lock* | what one key locks, only the other opens |
| Problem | the key must be exchanged secretly | none: the public key can be given to anyone |

Slide 34's rules, with Tom:

- *Tom gives his public key to anyone. However only Tom has access to his private key.*
- *What Tom locks/signs using his private key can only be opened by Tom's public key.*
- *What other people have locked/signed using Tom's public key can only be opened by Tom's private key.*
- **Confidentiality**: to send Tom a parcel only he can open, *sign (encrypt) that thing with Tom's public key*.
- **Authenticity**: to make sure a parcel came from Tom, *ask him to sign it by his private key*: if Tom's public key opens it, Tom sent it.

A worked case: a pharmacy sends a prescription to a clinic. Locked with the **clinic's public key**, only the clinic's private key can open it, so a stolen copy is useless. Signed with the **pharmacy's private key**, the clinic opens it with the pharmacy's public key and knows the pharmacy sent it. Lecture 10 does both at once.

HTTPS uses the same idea at the start of every connection: the server's SSL certificate carries its public key (lecture 11).

```quiz
[
  { "q": "What problem do public and private keys solve?", "options": ["Exchanging a secret key over an unsecured network", "Making hashes reversible", "Speeding up symmetric encryption", "Storing cookies safely"], "answer": 0, "explain": "Slides 32 and 33: the key exchange itself cannot be secure before any key is shared, so two different keys are used." },
  { "q": "You want only Tom to be able to open your message. Which key do you use?", "options": ["Tom's public key", "Tom's private key", "Your public key", "A shared secret key"], "answer": 0, "explain": "What is locked with Tom's public key can only be opened by Tom's private key, which only Tom has." },
  { "q": "Tom wants to prove a message came from him. What does he do?", "options": ["Signs it with his private key; anyone opens it with his public key", "Signs it with his public key", "Hashes it", "Sends his private key along"], "answer": 0, "explain": "Only Tom has his private key, so a message his public key opens must be from him." },
  { "q": "True or false: in symmetric encryption the same key locks and opens.", "type": "tf", "answer": true, "explain": "Slide 34: *Symmetric security (encryption) same key to open and to lock.*" },
  { "q": "Name the two algorithms slide 33 credits with solving key exchange.", "options": ["RSA and Diffie-Hellman", "SHA-256 and MD5", "AES and DES", "JWT and OAuth"], "answer": 0, "explain": "*That's how the concept of private key – public key, and RSA and Diffie-Hellman were born.*" }
]
```
