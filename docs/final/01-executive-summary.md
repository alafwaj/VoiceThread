# 1. Executive Summary

## 1.1 The project and its goals

VoiceThread is an audio-first social network. Every post and every reply is a voice recording of 30 seconds to 5 minutes, and every reply answers one specific recording, so a conversation grows into a tree that people can listen to and follow. We built it for SWEN 360 / CMPE 460 at the American University of Bahrain in Fall 2026 (Project 3), with the course instructor as our Product Owner.

Our goals were to:

- let people record, publish and reply by voice, and follow a conversation as a tree instead of a flat list;
- keep it simple for first-time users, accessible, and safe, with privacy built in and a way to report harmful posts;
- run the whole app on one laptop with free tools only, so anyone can download it and start it in a few minutes;
- work as a Scrum team over three sprints and show how the requirements and design changed on the way.

The code and every document are in one repository: https://github.com/alafwaj/VoiceThread. To run it, install Node.js 22.12 or newer, then run `npm install` and `npm run dev` and open http://localhost:5173 (Section 4 and the README give the details).

## 1.2 What we achieved

- A working website with 13 pages that covers all 32 functional requirements: accounts and profiles, recording and publishing, voice replies at any depth, the conversation tree, playback with speed control, following, topics, bookmarks, likes and listen counts, the Activity page, search, reporting with a moderator review, changing the password, and downloads that the author allows.
- Testing at three levels (Section 5). 23 automated API tests all pass and run 99.6% of the server's lines. 68 browser tests were run on the final website: 65 passed the first time, and the 3 that failed were fixed and passed when run again. A traceability table links every requirement to its tests: 29 of the 32 functional requirements passed in full and 3 were partly tested.
- Speed well inside the limits (NFR-05): a feed of 20 posts loads in a median of 1.5 ms against a limit of 2 seconds, and a thread of 100 replies in 2.6 ms against 3 seconds.
- Full documentation: the requirements and their change log, UML class, component and sequence diagrams, API documentation, a user manual with screenshots, a code comment standard, and a README that explains how to run everything.
- A visible process: 58 pull requests merged across the three sprints, a Kanban board, planning minutes, stand-up logs, burndown charts and metrics for each sprint (Section 3).
- User testing with three people outside the team on 11 December. All three signed up, recorded and published a post, found the recording screen intuitive and reliable, and found no bugs. Their ideas (direct messages, a dark mode and more even loading times) are kept for a later version.

What we did not finish: the user testing was shorter than planned and not timed, so NFR-01 (a new user can publish a post in under 3 minutes) is only partly tested. Section 5 says this openly.

## 1.3 How VoiceThread is built

VoiceThread uses a layered client-server architecture, chosen in Sprint 2 over MVC and microservices with a weighted decision matrix (Section 2). The browser runs a React interface. It talks to a Node.js server built with Express, where every request passes through four layers, and each layer only calls the one below it:

1. Routes read the request and send the response.
2. Middleware (`requireAuth`) checks the login before any route that needs an account.
3. Services hold the rules, such as the recording limits and who may delete a post.
4. Repositories are the only code that reads or writes the SQLite database and the audio and photo folders.

The reply tree is stored with two links on every reply (the post it answers and the first post of the conversation), so a whole conversation loads with one query and the server builds the tree in one pass. The code uses the Repository, Composite and Middleware design patterns.

## 1.4 The team

We were six members. The Scrum Master role rotated so that three of us ran one sprint each, and each member kept a main area of work.

| Member | Process role | Main work |
|---|---|---|
| Amin | Team leader, Scrum Master in Sprint 1 | Repository and process setup, the website code, the implementation section, API documentation and the component diagram |
| Yaqoob | Scrum Master in Sprint 2 | Architecture: the initial design, the architecture analysis and decision matrix, and the final architecture section |
| Omar | Scrum Master in Sprint 3 | Requirements and their changes, the UML class diagram, the Sprint 3 plan, the metrics and the development process section |
| Yousif | Developer | User stories, the first sequence diagram and design patterns, then the test plan, coverage and traceability |
| Rayyan | Developer | Wireframes and the high-fidelity design, the browser tests and the bug fixes they found, and the user manual |
| Layla | Developer | The product backlog and sprint plan, the ethics statement, the Sprint 2 burndown, the final sequence diagrams and the user testing test cases |

## 1.5 How the project changed

The project grew while we built it. Before Sprint 3 the requirements stopped at FR-25. They now go to FR-32, because features from the high-fidelity design (likes, listen counts, notifications, search, reports, a password change and downloads) were built and then written down, instead of leaving the documents out of date. The Discover page was dropped. The design moved from a `TreeNode` class to a plain object built by one function, and deleting a post became one transaction. Each section shows these changes, and `docs/requirements.md` section 7 lists every one.
