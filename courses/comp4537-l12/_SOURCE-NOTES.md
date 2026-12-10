# COMP 4537 Lecture 12: sources

Source: the instructor's deck "COMP4537-12-Securing API services part 4 Best practices" (31 slides). Slide numbers are PDF pages; code read from rendered screenshots.

- s4: the API-centric LMS (figure). s5-13: broken user authentication (s7 middleware; the app.use wrapper and the missing increment note are written for the lesson), excessive data exposure, lack of resources / rate limiting.
- s14-22: broken function level authorization (s16 role check), broken object level authorization (the isResourceOwner middleware is written for the lesson), mass assignment (figure s21; the whitelist code is written for the lesson).
- s23-25: security misconfiguration (s24 code; the hard-coded secret and HTTPS notes are written for the lesson).
- s26-30: injection, the patient table, results and anatomy (figures s27, s28), parameterized fix (s29, transcribed), promises (s30).
- Quiz 13 (the user's graded attempt) is referenced by topic only; the mock quiz is new.
