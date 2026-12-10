# COMP 4537 Lecture 10: sources

Source: the instructor's deck "COMP4537-10-Securing API services part 2 Public Private keys JWT" (42 slides). Slide numbers are PDF pages; code read from rendered screenshots.

- s3: DB rules for the last lab. s4: term-project rule (no third-party authentication).
- s5-8: public/private keys, Amir-to-Tom signing (figures s7, s8). s11: secret vs private key.
- s9-24: JWT: definition, flow, purpose, jwt.sign issues, generation, JWT vs HttpOnly, JWT in an HttpOnly cookie, server secret, eight best practices, env variables, where to store. The header.payload.signature structure is standard JWT and not on a slide; it is included because Quiz 12 asks for JWT's parts.
- s25-34: hosted login client (s26-28, with the checkStatus table) and server (s30-32, with the logout cookie table), withCredentials default (s33), the CSRF question (s34; the answer and defences are written for the lesson).
- s36-40: user, apikey and resource tables, the ERD and stat update (figures s37-s40).
- Quiz 12 (the user's graded attempt) is referenced by topic only.
