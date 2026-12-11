---
title: "A Docker container packages an app with everything it needs and shares the host's kernel: lighter than a VM, run with docker run -p"
minutes: 14
---

Docker has no line of its own in the final's breakdown, but Aspire runs its databases and Redis as containers, and seven midterm practice questions are on Docker commands (in the practice lesson).

## Containers are a lighter alternative to VMs

Slide 3: *containers are a lightweight alternative to VMs: smaller, less costly, faster to start, and self contained.*

![Virtual machines: each App and its Libraries run on its own Guest OS, over a Hypervisor and the Host Operating System. Containers: each App and its Libraries run on one Container Engine over one Operating System (W9 Docker, slide 3)](courses/comp4976-w9/figures/docker-vms-vs-containers.png)

The difference is the **guest OS**. Three VMs carry three full operating systems, each several gigabytes and taking a minute to boot. Three containers share the host's kernel through the container engine, so each holds only the app and its libraries, a few hundred megabytes, and starts in seconds.

## Package once, run anywhere

Slide 4: *Docker provides the ability to package and run an application in an isolated environment called a container. Containers are lightweight and contain everything needed to run the application, so you don't need to rely on what's installed on the host.*

Slide 5, Docker tooling: develop the app and its supporting components in containers; *the container becomes the unit for distributing and testing your app*; deploy to production *as a container or an orchestrated service*. Docker Desktop (slide 6) installs it on Mac, Windows and Linux. Containers follow an open standard, so they run on all major Linux distributions, macOS and Windows (midterm Q66).

## docker run: start SQL Server in one line

The Aspire lab starts its database this way (password elided):

```bash
docker run --cap-add SYS_PTRACE -e ACCEPT_EULA=1 -e MSSQL_SA_PASSWORD=<password> \
  -p 1444:1433 --name azsql -d mcr.microsoft.com/azure-sql-edge
```

| Part | Meaning |
|---|---|
| `-e NAME=value` | sets an environment variable in the container |
| `-p 1444:1433` | **host port 1444 → container port 1433** (host first) |
| `--name azsql` | names the container |
| `-d` | detached: runs in the background |
| last argument | the image, pulled from a registry if missing |

SQL Server always listens on 1433 inside the container. The connection string uses `localhost,1444` because the app connects from the host. Midterm Q2 is exactly this.

## The commands the midterm asks about

```bash
docker ps                              # running containers
docker exec -it azsql bash             # a shell inside a running container
docker network ls                      # list networks, including Docker's own
docker push bingo/ringo:tango          # upload to Docker Hub: user/repository:tag
```

In `bingo/ringo:tango`, **bingo** is the Docker Hub username, **ringo** the repository and **tango** the tag (Q35). The Redis lab in week 13 used `docker exec -it redis sh` to reach `redis-cli`.

## WordPress in two containers on a virtual network

![Two Linux containers on one virtual network: MySQL (container name db) and PHP WordPress (container name wordpress), talking to each other (W9 Docker, slide 7)](courses/comp4976-w9/figures/docker-wordpress-demo.png)

Slide 7's demo runs WordPress and its MySQL database as two containers. On a shared virtual network, **a container reaches another by its name**: WordPress connects to the host `db`, not to an IP address. This is the same idea as Aspire's service discovery.

## docker-compose runs several containers from one file

**Docker Compose** is *a tool for defining and running multi-container Docker applications* (Q6). The course's SQL Server sample, trimmed:

```yaml
services:
  db:
    image: mcr.microsoft.com/azure-sql-edge
    ports:
      - "1433:1433"
    environment:
      ACCEPT_EULA: Y
      MSSQL_SA_PASSWORD: <password>
    volumes:
      - sqldata:/var/opt/sqlserver/data   # keeps data across restarts
  webapp:
    build:
      context: .
      dockerfile: Dockerfile               # builds the ASP.NET app's image
    depends_on:
      - db                                 # start db first
    ports:
      - "8888:80"
    environment:
      - DBHOST=db                          # the service name is the host name
      - DBPORT=1433
volumes:
  sqldata:
```

`docker compose up` starts both on one network; the web app is on `http://localhost:8888`. Compose is a precursor to an Aspire AppHost: `depends_on` is like `.WaitFor`, and `DBHOST=db` is service discovery by name.

```quiz
[
  { "q": "What do VMs have that containers do not?", "options": ["A guest operating system each", "Libraries", "An app", "A host operating system"], "answer": 0, "explain": "Slide 3: containers share the OS through the container engine." },
  { "q": "In `docker run -p 1444:1433 ...`, which port does an app on the host computer connect to?", "options": ["1444", "1433", "Both", "Neither; -p is for logging"], "answer": 0, "explain": "Host port first, container port second." },
  { "q": "What does `-d` do in `docker run -d`?", "options": ["Runs the container detached, in the background", "Deletes the container on exit", "Enables debugging", "Downloads the image only"], "answer": 0, "explain": "The terminal is returned immediately." },
  { "q": "Which command opens a shell in a running container?", "options": ["`docker exec -it <container> bash`", "`docker run -it <container>`", "`docker attach --shell`", "`docker shell <container>`"], "answer": 0, "explain": "Midterm Q27." },
  { "q": "In `docker push bingo/ringo:tango`, what is tango?", "options": ["The tag", "The username", "The repository", "The registry"], "answer": 0, "explain": "username/repository:tag (Q35)." },
  { "q": "Two containers are on one virtual network. How does the WordPress container reach MySQL?", "options": ["By the container name, `db`", "Only by IP address", "Through the host's port 1433", "It cannot"], "answer": 0, "explain": "Slide 7." },
  { "q": "What does `depends_on: - db` do in docker-compose.yml?", "options": ["Starts db before webapp", "Copies db into webapp", "Shares db's ports with webapp", "Deletes db when webapp stops"], "answer": 0, "explain": "Like Aspire's `.WaitFor`." },
  { "type": "match", "q": "Match each Docker command to its job.", "pairs": [["`docker network ls`", "list networks"], ["`docker push user/repo`", "upload an image to Docker Hub"], ["`docker exec -it id bash`", "access a running container"], ["`docker compose up`", "start a multi-container app"]], "explain": "Midterm Q19, 24, 27, 6." }
]
```
