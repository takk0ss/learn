---
title: "Function level, object level, and mass assignment"
minutes: 12
---

Authentication asks who you are; authorization asks what you may do. Vulnerabilities 4 to 6 are all authorization failures: a logged-in user reaching a function, a record, or a property they should not.

## 4. Broken function level authorization (slides 14 to 16)

*An attacker could gain unauthorized access to the application's functions and resources.* Example: a student runs `delete_course()`, *a function supposed to be accessed only by the admin*.

Prevention starts with a role check before the function runs:

```js
if (req.user.role !== 'admin') {
  return res.status(403).send('You are not authorized to perform this action');
}
```

**403 Forbidden**: the server knows who you are and refuses. (401 is "not authenticated".) The slide adds:

1. avoid hard-coded credentials or keys;
2. sanitize input data to prevent injection;
3. use vulnerability scanners, penetration testing and code reviews;
4. at the function level, check the teacher's role **together with their relation** to the course, class or student. Being a teacher is not enough to edit a course you do not teach.

## 5. Broken object level authorization (slides 17 to 19)

*Restricting access to specific objects or resources based on the user's assigned privileges.* Here the function is allowed; the specific record is not.

Example: a student may edit only their own profile through

```text
PUT /api/users/{user_id}/edit-profile
```

*Without object authentication an attacker can make a request simply by replacing parameters in the same URL.* Student 42 sends `PUT /api/users/43/edit-profile` and edits student 43. A second example: the app checks the user's **role** to open the personal-information page but never checks that this user may see **this record**.

Preventions:

1. a multi-layered approach: **role-based access control** and **object level access control**, for example access control lists (ACLs);
2. **fine-grained access controls** that let administrators set permissions *at the object level, rather than just the user level*.

In Express that is a middleware that compares the logged-in user with the record's owner:

```js
const isResourceOwner = (req, res, next) => {
  const userId = req.cookies.userId;        // better: the id inside the verified JWT
  if (userId === getResourceOwner(req.params.id)) next();
  else res.status(403).send('Access forbidden');
};
app.put('/update-profile/:id', isResourceOwner, updateProfile);
```

## 6. Mass assignment (slides 20 to 22)

*An API allows a client to submit a payload that sets multiple object properties at once by including each key and their value in the same request.*

![An Express route passes the whole req.body to User.update, so a body of firstName, lastName and "isAdmin": true makes the user an admin (L12, slide 21)](courses/comp4537-l12/figures/mass-assignment.png)

```js
app.post('/update_profile', (req, res) => {
  // This assumes that 'req.body' contains the entire user input
  User.update(req.body, { where: { id: req.user.id } })
    .then(() => res.send('Profile updated successfully.'))
    .catch(err => res.status(500).send('An error occurred.'));
});
```

The client was meant to send `firstName` and `lastName`. Because the route trusts every key, the attacker adds `"isAdmin": true` (or `isBanned`, or another user's fields) and the database writes it.

Preventions:

1. avoid payloads that let users set many properties at once;
2. **input validation and sanitization with a whitelist**: only expected properties are set.

```js
const { firstName, lastName } = req.body;      // whitelist
User.update({ firstName, lastName }, { where: { id: req.user.id } });
```

## Telling 4, 5 and 6 apart

| Attacker reaches… | Vulnerability | Example | Status to return |
|---|---|---|---|
| a function for another role | function level | student calls `delete_course()` | 403 |
| another user's record | object level | `/users/43/edit-profile` | 403 |
| a property they may not set | mass assignment | `"isAdmin": true` in the body | ignore the key |

```quiz
[
  { "q": "A student calls the admin-only `delete_course()` endpoint and it works. Which vulnerability?", "options": ["Broken function level authorization", "Broken object level authorization", "Mass assignment", "Injection"], "answer": 0, "explain": "Slide 15." },
  { "q": "Student 42 edits student 43's profile by changing the id in the URL. Which vulnerability?", "options": ["Broken object level authorization", "Broken function level authorization", "Excessive data exposure", "Security misconfiguration"], "answer": 0, "explain": "Slide 18." },
  { "q": "Which prevention is most effective against broken object level authorization?", "options": ["Fine-grained access controls set at the object level", "Rate limiting by IP", "Avoiding hard-coded keys", "Cherry-picking response fields"], "answer": 0, "explain": "Slide 19, prevention 2." },
  { "q": "Which status code does the slide 16 role check send?", "options": ["403", "401", "404", "429"], "answer": 0, "explain": "Known user, not allowed: 403 Forbidden." },
  { "q": "Why is `User.update(req.body, ...)` dangerous?", "options": ["The client can set any property, such as isAdmin", "It is too slow", "It skips the database", "req.body is always empty"], "answer": 0, "explain": "Mass assignment, slide 21." },
  { "q": "True or false: checking only that a user has the teacher role is enough to let them edit any course.", "type": "tf", "answer": false, "explain": "Slide 16: check the role together with the relation to the course." }
]
```
