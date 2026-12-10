---
title: "API keys and usage stats in the database"
minutes: 10
---

The term project had to count how often each user calls each endpoint. Slides 3 and 36 to 40 give the table design for that, and slide 40 says how to update a count from Node. Writing SQL is not examined on the final; reading these tables and the two-query update is.

## Four rules for the tables (slide 3)

- *Do not use same table to represent two different entities.*
- *Do not use same column to represent two different purposes/roles.*
- *The two tables, if related, must be explicitly connected (through foreign keys).*
- *Combining two different entities in one table may speed up performance, however, violates 2NF normal form; and makes your design more prone to anomalies.* Each table represents one entity and its own properties, plus foreign keys to others.

## user and apikey (slides 37 and 38)

*We have added two new tables to hold our apikeys and user registrations.*

![The webdev database: user linked to apikey, and the older patient, visit and score tables (L10, slide 37)](courses/comp4537-l10/figures/apikey-tables-erd.png)

![CREATE TABLE for user and apikey, with apikey.userid a foreign key to user, and the first key inserted (L10, slide 38)](courses/comp4537-l10/figures/user-apikey-create.png)

```sql
INSERT INTO `apikey` (`userid`,`apikey1`,`stat`,`description`)
values (1,'MyAppKey', 0,'My First App')
```

*The stat here is not the same stat that stores the number of times each resource is consumed … The stat here is there to store the number of times a particular apikey is used.*

## resource: one row per endpoint per user (slides 39 and 40)

*In order to keep a stat about a resource (storing how many times a resource was consumed), we can have another table … The following table "may" work (but it is your responsibility to make sure it fits your design).*

![CREATE TABLE resource: resourceid, uri, userid (foreign key to user), stat INT DEFAULT 0, description (L10, slide 39)](courses/comp4537-l10/figures/resource-table.png)

![The ERD and sample rows: John (userid 1) has the key MyAppKey and two resources, /patients used 14 times and /patients/{patient-id} 3 times (L10, slide 40)](courses/comp4537-l10/figures/resource-stats-example.png)

Reading the ERD: *each user (developer) can have an APIkey (or more); each user can have multiple resources.* Both are 1:M from user, through the `userid` foreign key.

## Updating a count takes two queries in sequence (slide 40)

*In order to update the stat, first you need to read the corresponding row for the resources, then you need to update its stat value. That means running two successive SQL statements for which you would need two promises (one for each SQL query).*

```js
db.promise("SELECT stat FROM resource WHERE uri = '/patients' AND userid = 1")
  .then((rows) => {
    const next = rows[0].stat + 1;                 // 14 becomes 15
    return db.promise("UPDATE resource SET stat = " + next +
                      " WHERE uri = '/patients' AND userid = 1");
  })
  .then(() => console.log("stat updated"))
  .catch((err) => console.log(err));
```

The second query must wait for the first: run them side by side and the UPDATE might use a stale count. Lecture 11 builds the `db.promise` wrapper. In real code the values go in `?` placeholders, as lecture 12 requires.

How a request is counted, in the order a server does it:

1. Check the API key or session: who is calling?
2. Look up that user's row for the requested URI.
3. Add one to its `stat`.
4. If the count is past the free limit, answer **429 Too Many Requests** instead of serving it.

```quiz
[
  { "q": "Per slide 40, how many SQL statements does updating a resource's stat take, and why?", "options": ["Two: read the current row, then update it, chained with promises", "One UPDATE is enough", "Three: insert, read, delete", "None: the browser counts it"], "answer": 0, "explain": "*First you need to read the corresponding row … then you need to update its stat value … two promises (one for each sql query).*" },
  { "q": "In slide 40's example, how many times has John's `/patients` resource been consumed?", "options": ["14", "3", "1", "0"], "answer": 0, "explain": "/patients 14 times, /patients/{patient-id} 3 times." },
  { "q": "What relationship does the ERD show between user and apikey?", "options": ["1:M: a user can have one or more API keys", "M:M", "1:1 only", "None"], "answer": 0, "explain": "apikey.userid is a foreign key to user; each user can have an API key or more." },
  { "q": "True or false: putting two different entities in one table is recommended because it is faster.", "type": "tf", "answer": false, "explain": "Slide 3: it *may* speed things up but violates 2NF and invites anomalies. One entity per table." },
  { "q": "What does `stat` count in the apikey table?", "options": ["How many times that API key has been used", "How many times each resource was used", "The user's age", "Failed logins"], "answer": 0, "explain": "Slide 38's note: per-key usage, not per-resource usage, which the resource table holds." },
  { "type": "free", "q": "Your API gives each user 20 free calls. Describe what the server does on each request, using the usage table.", "model": "Authenticate the request (token or API key) to find the user. Read that user's usage row for the endpoint (or total). Increment the count with an UPDATE after the read, chained with promises. If the count exceeds 20, reply 429 Too Many Requests (or flag it) instead of serving the request. Admins can read the table for a usage dashboard.", "points": ["identify the user first", "read the usage row", "update the count in a second query", "the two queries run in sequence", "over the limit: 429"], "rows": 5, "explain": "Slides 38 to 40, and the term project's requirement." }
]
```
