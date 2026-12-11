# 7. Communication and Documentation Quality

VoiceThread's documents are written for three kinds of reader. People who use the app need the user manual. People who run or change the code need the README, the contribution guide, the API reference and the code comments. People who check the design, the instructor included, need the requirements, the diagrams and the wireframes. Everything is kept in the repository as Markdown, or as images next to the Markdown, so it is versioned and reviewed through pull requests like the code.

## 7.1 User documentation

The user manual (`docs/user-manual.md`) is written for someone who has never seen the app. It follows the order in which a new user meets the screens: getting started, the home feed and listening, threads and replies, recording and publishing, post actions, profiles and following, finding content, and activity and settings. A section for moderators follows.

Each task is a numbered list of taps, followed by what the user should see. Ten screenshots of the final build, in `docs/images/user-manual/`, show each part, and each one has a caption.

Every input rule is given where it applies: 30 seconds to 5 minutes for a recording, 1 to 3 topics, a title of up to 100 characters and a display name of up to 50. The "Account rules and messages" table lists each red error message the app can show and what it means. These messages were copied from `AuthService.js` and `UserService.js`, not written from memory, so the manual says exactly what the screen says.

The manual also tells users that their account, posts and bookmarks stay after a refresh or a restart (FR-24), and what they cannot do themselves: change their username, reset a forgotten password or delete their account. One section covers keyboard use (Tab, Skip to content, arrow keys on the player, Esc) and what a screen reader announces. A troubleshooting table covers common problems, such as a blocked microphone, a greyed-out Post button, "Cannot reach the server" and a missing Download option.

The app explains itself too, and the manual relies on that. Empty pages say what to do next ("No posts yet." with a "Record the first one" button). Each error names the field that needs fixing, and the publish screen says whether others will be able to download the recording.

The three people who tested the website on 11 December (Section 5) used it without the manual. All three found the recording screen intuitive, and two of the three found it very clear what the site does within 10 seconds. This suggests the interface's own wording does most of the work, with the manual there for the rules and the problems.

## 7.2 Code and API documentation

| Document | Reader | What it gives them |
|---|---|---|
| `README.md` | Anyone who downloads the code | What VoiceThread is, the team, the features, how to install and run it with `npm install` and `npm run dev`, the other commands, and a map of every folder |
| `CONTRIBUTING.md` | Team members | Git steps from cloning to review, and the code comment standard in section 10 |
| `docs/api.md` | Anyone changing the client or the server | Every route, with its inputs, result, who may call it and its errors |
| `CLAUDE.md` | AI assistants and the team | The conventions an assistant must follow, so its output matches ours |
| Comments in `server/src` and `client/src` | Anyone reading a file | What the file is for and the requirements it covers |
| Test names in `server/test/api.test.js` | Whoever checks a requirement | The requirements each test checks |
| `docs/testing/` | Anyone checking that the app works | The test plan, the 68 browser tests and their results, coverage, the traceability table, and the user testing test cases (`uat-test-cases.md`) |

### API documentation

`docs/api.md` was written from the code in `server/src/routes` and the services they call. It starts with the basics every route shares: the address, the JSON format, how the session cookie works, who can use which route and the error format. It then describes the two objects the API returns (a user and a post) field by field, and has one part for each of the nine route groups in the component diagram, from `/api/auth` to `/api/reports`. For every route it gives the method and path, what to send, what comes back, whether the caller must be logged in, the owner or a moderator, and the exact error messages. It ends with a list of which API test covers which route. Yousif checked it against the code when he reviewed pull request #149, and his review found a wrong note on the recording limit, which was fixed before merging.

### Comment standard

Section 10 of `CONTRIBUTING.md` makes the code traceable. Every file starts with a comment naming the requirements it covers. For example, `PostService.js` opens with "Posts, replies, the conversation tree, likes and listens (FR-06 to FR-18, FR-21, FR-23, FR-25 to FR-27) and downloads (FR-32)". Pages also name the wireframe they follow. Function comments explain why the code does something, not what it does, and every security or privacy decision is explained where it is made. The 23 API tests are named after their requirements ("FR-11 and FR-18: only the author deletes; the marker keeps the tree"), so a reader can go from a requirement to its code and its test without guessing. The browser tests in `test-results.md` have a Requirement column for the same reason, and `traceability.md` puts all of it in one table.

## 7.3 Visual communication

| Visual | What it shows | Where |
|---|---|---|
| UML diagrams | Use case, class and component diagrams, and seven sequence diagrams of the final code | `docs/uml/` |
| Architecture diagram | The four layers of the final server and where the data is kept | `docs/architecture/` |
| Wireframes and designs | 29 final high-fidelity designs from Figma and 28 matching grey wireframes, each with the requirements it covers. Earlier versions are kept in the Sprint 1 and Sprint 2 archive folders | `docs/wireframes/` |
| User flow | How a user moves between the screens | `docs/wireframes/user-flow.png` |
| Screenshots | 10 in the user manual and 15 in the browser test results, each showing what the user sees | `docs/images/user-manual/`, `docs/testing/screenshots/` |
| Process charts | Burndown charts and Kanban board screenshots for Sprints 1 and 2 | `docs/process/` |

The use case, class and component diagrams are written in Mermaid. GitHub draws them from text, so a change to a diagram shows up line by line in its pull request, and a reviewer can see exactly what changed. The class and component diagrams were updated to the final code in Sprint 3. The seven final sequence diagrams were drawn in draw.io from the code in `server/src`, so every route, method and error message in them matches the app. Each arrow is numbered, so a reader can follow a request one step at a time. The editable source (`voicethread-sequence.drawio`) is kept next to the images. The three Sprint 2 sequence diagrams are kept to show the design before it was built, and `docs/uml/README.md` says which set is which.

We chose a picture where a picture is quicker than text: a tree of replies, the layers of the server and the order of calls in a request. Tables are used for anything a reader looks up, such as routes, error messages and test results.

## 7.4 Technical writing quality

### One name for each thing

The same IDs run through every document. A user story (US) leads to requirements (FR), which name the files that implement them, the tests that check them, the wireframe that shows them and the manual section that explains them. A feature has the same name in the requirements, the code, the API reference and the manual. The review checklist in the README asks every reviewer whether a pull request "agrees with the other documents (same feature names, same numbers)".

### Plain language

We wrote in short sentences and everyday words, because two of our three kinds of reader are not developers. Numbers are exact (30 seconds, 10 MB, 1.5 ms) instead of words like "fast" or "small", and anything not done is called "not tested" or "not built" instead of being left out.

### Reviewed like code

No document reached `main` without a pull request. Reviewers checked documents against the code and the other documents, and several fixes came from review comments. In #149 and #151 the reviews fixed test names without FR numbers, the API reference and the component diagram. In #150 the review fixed the report reason wording. In #154 the reviewer found that the grey wireframes were numbered differently from the final designs from screen 16 on, and that screens 6 and 13 listed the wrong requirements. In #158 a reviewer asked for a requirement on every browser test and for tests of FR-06 and FR-25, which led to tests T66 to T68.

### Updated, not left behind

When the website gained features that were in the design but not in the requirements (likes, listens, notifications, search, reports, password change and downloads), we added FR-26 to FR-32. We also updated the class diagram, the backlog and the API reference to match, instead of leaving the documents out of date. The manual's steps, limits and messages were checked against the final build and the source code, not against the plans.

## 7.5 Where our documentation falls short

- The Sprint 2 versions in Mermaid sit next to the final draw.io images. The README says which is which, but a reader who opens the folder first may look at the old ones.
- Screenshots go out of date. Any later change to a screen needs a new screenshot in the manual and the test results. We named the files by section and test (for example `05-publish.png` and `t66-microphone-blocked.png`) so it is clear which one to retake.
- The manual and README assume the app runs on one laptop. If VoiceThread were hosted, the parts about the server address and asking "the person who runs the server" would need rewriting.
- There is no demo video. The README gives step by step run instructions instead.

If we continued the project, each pull request would also have to update every README and diagram its change affects, and the reviewer would check that as part of the review checklist.
