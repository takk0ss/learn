---
title: "SSL, OAuth, and the bearer token"
minutes: 12
---

Lecture 11 opens with how HTTPS gets its keys, then shows third-party login (OAuth) and the token it hands out. Both build on lecture 10's public and private keys.

## SSL is the layer that makes HTTPS encrypted (slide 4)

*SSL (Secure Sockets Layer) provides the encryption and security layer that enables HTTPS to securely transmit data over the internet.* When the browser opens an `https://` URL, browser and server run an *SSL/TLS handshake* and from then on *data exchange between browser-server becomes encrypted-decrypted automatically (you don't need to implement that in your code)*.

The slide's question is how the keys get exchanged. Its answer: *when the user opens the server url using https, behind the scenes, the server sends its SSL certificate to the client. This certificate contains the server's public key and is used for authentication.* That is the certificate you obtained when you hosted your server scripts.

Example: you open `https://api.example.com/v1/patients`. Before any JSON moves, the server sends its certificate; the browser now has the server's public key, the handshake sets up the encrypted channel, and your `fetch` code is unchanged.

| Question | Answer |
|---|---|
| What does SSL add to HTTP? | encryption and security, making HTTPS |
| Who encrypts and decrypts? | browser and server, automatically |
| What does the server send first? | its SSL certificate |
| What is in the certificate? | the server's public key, used for authentication |

## OAuth delegates access without sharing passwords (slides 6 and 7)

*OAuth is a standard for access delegation commonly used as a way for internet users to grant websites or applications access to their information on other websites (google, facebook etc) without giving them the passwords.*

In simple terms: you write a ClientApp that users log in to with Google. OAuth lets *users (of google) delegate access to their contents on google to that app*, such as name, contacts and calendar. OAuth is third-party authentication, which lecture 10 (slide 4) ruled out for the term project: there you built your own login.

![Google's consent screen: "Quora would like to: view your email address, view your basic profile info, manage your contacts", with Deny and Allow (L11, slide 7)](courses/comp4537-l11/figures/oauth-consent.png)

## Onboarding happens once, by the app's owner (slide 8)

1. The ClientApp's owner logs in to the Google developer console and fills in the app's details (*referred to as onboarding*).
2. In that form the owner lists what user information the app needs (contacts, profile info and so on).
3. On approval, Google creates a **client key/ID** and a **secret key** for the ClientApp.
4. The ClientApp uses those keys with a code snippet from Google to show the "Login with Google" button.

## The login flow, then the bearer token (slides 9 and 10)

1. The first time a user clicks the button, the ClientApp redirects them to Google's OAuth 2.0 endpoint (`google.com/login?client_id=1234`) with its client id.
2. After the user logs in, Google looks up the client id and shows a **consent screen** listing the data the app asked for.
3. When the user clicks Allow, Google generates an **access token (bearer token)** and redirects the browser back to the URL the owner gave at onboarding. The ClientApp now holds the token.
4. The ClientApp sends this token to Google with every later request for the user's data.

![The login button redirects to Google with the client_id; Google shows the consent screen when the user starts using the app (L11, slide 9)](courses/comp4537-l11/figures/oauth-login-and-consent.png)

![Sequence: Your App requests a token, the user logs in and consents, Google returns an authorization code, the app exchanges the code for a token, then uses the token to call the Google API (L11, slide 10)](courses/comp4537-l11/figures/oauth-sequence.png)

Why "bearer": *Anyone who holds this token (bearer token) is implicitly granted authorization.* Possession is the proof, so a stolen token works for the thief. Hence the slide's two safeguards:

- the token is **time limited** (*e.g. 6 months*);
- the ClientApp secures each request by **signing it twice** (Google's public key and its own private key), lecture 10's Amir-to-Tom pattern.

The slide calls this *a very simplified explanation of oAuth*. In real OAuth 2.0 the bearer token travels in an `Authorization: Bearer <token>` header over HTTPS, and TLS does the protecting; for the exam, give the slide's version.

What the ClientApp gains, per slide 10:

- it **delegates authenticating users** to another service instead of managing passwords itself;
- it **gains access to the user's data** (name, email and so on) as far as the user agreed.

```quiz
[
  { "q": "When a browser opens an HTTPS URL, what does the server send that contains its public key?", "options": ["Its SSL certificate", "A JWT", "A bearer token", "Its private key"], "answer": 0, "explain": "Slide 4: the certificate contains the server's public key and is used for authentication." },
  { "q": "True or false: to use HTTPS your JavaScript must encrypt each request body itself.", "type": "tf", "answer": false, "explain": "Slide 4: encryption and decryption happen automatically after the handshake." },
  { "q": "What does OAuth let a user do?", "options": ["Grant an app access to their data on another site without giving it their password", "Encrypt their password in the database", "Create an API key", "Bypass the consent screen"], "answer": 0, "explain": "Slide 6: access delegation without sharing passwords." },
  { "q": "What does Google create for the ClientApp at onboarding?", "options": ["A client key/ID and a secret key", "A bearer token for every user", "An SSL certificate", "A user password"], "answer": 0, "explain": "Slide 8, step 3." },
  { "q": "Why is it called a bearer token?", "options": ["Whoever holds it is implicitly granted authorization", "It bears the user's password", "Only Google can read it", "It is carried in a cookie named bearer"], "answer": 0, "explain": "Slide 10." },
  { "q": "Put the OAuth login steps in order.", "type": "reorder", "lines": ["User clicks Login with Google; app redirects with its client_id", "User logs in to Google", "Google shows the consent screen", "User clicks Allow; Google redirects back with a bearer token", "App sends the token with each request for the user's data"], "explain": "Slides 9 and 10." }
]
```
