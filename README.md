# VoiceThread

VoiceThread is an audio-first social network. You record a short voice post and people reply with their own voice. Each reply answers one specific post, so a conversation grows into a tree of replies.

This is Project 3 for SWEN 360 / CMPE 460 (Software Design and Engineering) at the American University of Bahrain, Fall 2026.

We are at the end of Sprint 3, which ends on December 7, 2026. Pull requests are due on December 8, and the final project report is due on December 11. The app is a working website that runs locally: accounts, recording and publishing voice posts, voice replies, the conversation tree, the player, profiles, following, the Home feed, topics, search, bookmarks, likes, listen counts, sharing links, reporting, Activity, changing your password, and downloads. Sprint 3 also added the instructor's Phase 2 feedback (downloads, a notice when a post is deleted while you are listening, and a message after publishing) and matched the final Figma designs. The rest of Sprint 3 is testing and the final report.

## Team

| Member | Sprint 1 package | Sprint 3 work |
|---|---|---|
| Amin | Team leader, reviewer, and Scrum Master for Sprint 1 | Building the app, the API documentation, and Section 4 (Implementation) of the final report |
| Yousif | Package 1: user stories | Testing: the test plan, coverage, traceability, user acceptance testing, and Section 5 |
| Omar | Package 2: functional and non-functional requirements | Scrum Master for Sprint 3, the final requirements, Sections 1 and 3, and putting the final report together |
| Yaqoob | Package 3: architecture and initial design | Scrum Master for Sprint 2, and Section 2 (Architecture and Design) |
| Rayyan | Package 4: wireframes | The final designs and wireframes, the user manual, and Section 7 |
| Layla | Package 5: product backlog and sprint plan | Section 6 (Ethics), the sequence diagrams, and the Sprint 3 burndown |

The course instructor is the Product Owner. The Scrum Master changes every sprint.

## Getting started

1. Accept the GitHub invitation to this repo (check your email or https://github.com/notifications).
2. Clone it and set your Git name and email. The commands are in [CONTRIBUTING.md](CONTRIBUTING.md).
3. Open the board and find the card with your name on it.
4. Read the card. It says what to write, which file it goes in, and when it counts as done.

## Running the app

You need Node.js 22.12 or newer. Check with `node -v`. If it is missing or older, install the LTS version from https://nodejs.org.

In the repo folder, install the packages once (and again whenever `package.json` changes):

```bash
npm install
```

Then start the server and the interface together:

```bash
npm run dev
```

Open http://localhost:5173 in Chrome or Edge and sign up. If a page says it cannot reach the server, look at the terminal for a `[server]` error. Press Ctrl+C in the terminal to stop both.

The database (`server/data/`) and the uploaded recordings and photos (`server/uploads/`) are created the first time the server starts. They stay on your computer and are never committed. To start again with an empty app, stop the server and delete those two folders.

Other commands, run from the repo folder:

| Command | What it does |
|---|---|
| `npm test` | Runs the API tests in `server/test/`, on a throwaway database |
| `npm run build` then `npm start` | Builds the interface and serves the whole app from http://localhost:3001 (for the demo) |
| `npm run make-moderator -w server -- <username>` | Gives a user the moderator role, so they can review reported posts |

The server runs on port 3001 and the interface on port 5173. The interface passes every `/api` request on to the server, so in the browser you only use port 5173.

## The board

All our tasks are cards on the Kanban board: https://github.com/users/alafwaj/projects/2

If it opens as a list, click the small arrow next to the view name and choose Board under Layout.

Move your card to In progress when you start and to In review when you open a pull request. It moves to Done when the pull request is merged. If a card has no owner and you want it, open it, click Assignees on the right, and choose yourself.

Besides the five package cards there are "Everyone" cards that all six of us do (tick your own name when your part is done) and process cards for the Scrum Master.

## What's in the repo

| Path | What it is |
|---|---|
| `CONTRIBUTING.md` | Git steps: clone, branch, commit, pull request |
| `docs/requirements.md` | User stories (Package 1), then functional and non-functional requirements (Package 2) |
| `docs/design.md` | Technology choice, architecture diagram, database tables, and how the reply tree is stored (Package 3). Section 8 links the Sprint 2 design |
| `docs/wireframes/` | The final Figma designs and grey wireframes for every screen, with the Sprint 1 and Sprint 2 versions in archive folders (Package 4) |
| `docs/uml/` | UML diagrams: use case, class, component, and sequence diagrams, updated to the final code |
| `docs/api.md` | Every API route, what it takes, and what it returns |
| `docs/architecture/` | Sprint 2 architecture analysis report and design patterns |
| `docs/ethics/` | Sprint 2 ethical design statement |
| `docs/backlog.md` | Features for Sprints 2 and 3 in priority order (Package 5) |
| `docs/process/` | Sprint planning minutes, stand-up log, impediment log |
| `docs/process/kanban/` | Sprint 1 board screenshots from the beginning, middle, and end of the sprint |
| `docs/process/sprint-2/` | Sprint 2 planning, stand-ups, impediments, velocity, burndown, board screenshots and the consistency check |
| `docs/process/sprint-3/` | Sprint 3 planning, stand-ups, metrics, burndown and board screenshots |
| `docs/testing/` | Where the Sprint 3 test plan and test results go |
| `docs/final/` | Sections of the final project report |
| `package.json` | Lists the two halves of the app and the `npm run dev` command that starts both |
| `client/` | The interface: React, set up with Vite. The pages are in `client/src/pages/` and the shared parts, such as the player and the post card, in `client/src/components/` |
| `server/` | The API server: Node.js with Express. Routes, services and repositories are in `server/src/`, and the API tests in `server/test/` |
| `shared/` | Set up for code both sides could use. It only holds a README, because the app did not end up needing shared code |

Each document starts with a short note saying who owns it and how far along it is.

## How we work

Nobody commits straight to `main`. You work on your own branch, commit in small steps over several days, and open a pull request when a part is ready. Amin reviews pull requests at the end of the day, and one other teammate reads it and leaves a comment. If something needs fixing, fix it on the same branch and push again. Once it's approved it gets merged and your card moves to Done.

The review checks four things:

- it's your own work, in your own words
- it covers every heading on your card
- it agrees with the other documents (same feature names, same numbers)
- another member could explain it after reading it

## Sprints

| Sprint | Ends | Goal |
|---|---|---|
| 1 | October 16, 2026 | Requirements, initial design, repository, agile process (Assignment 1) |
| 2 | November 13, 2026 | Core features working |
| 3 | December 7, 2026 | Extra features, testing, documentation, presentation |

Each sprint needs a planning meeting, at least two stand-ups a week (eight or more in total), and a retrospective. The planning minutes, stand-ups and impediments are written up in `docs/process/`. The retrospective is submitted as its own PDF, not kept in the repo.

## Tech we use

React (set up with Vite) for the interface, Node.js with Express for the server, and SQLite for the database, all running locally. The reasons are in section 1 of `docs/design.md`. SQLite is the one built into Node.js, so there is no database server to install, and the recordings are saved as files in `server/uploads/`.