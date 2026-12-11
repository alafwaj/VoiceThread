# 4. Implementation

VoiceThread runs on one laptop. A Node.js server (Express 5) keeps its data in SQLite, using the database built into Node 22 and later, and stores recordings and profile photos as files in `uploads/`. The interface is a React app built with Vite. Both live in one repository as npm workspaces, so `npm install` and `npm run dev` start everything, and every tool is free.

## 4.1 How the parts connect

A request goes through four layers, and each layer only calls the one below it:

1. Routes (`server/src/routes/`, 9 route groups) read the request and send the response. They hold no rules.
2. Middleware (`requireAuth` and `optionalAuth`) looks up the session cookie before a route runs.
3. Services (9, for example `PostService` and `AuthService`) hold the rules: who may do what, length limits, what happens when a post is deleted.
4. Repositories (11) are the only code that writes SQL or touches files on disk.

The interface has 13 pages, which all call the server through one helper, `api()` in `client/src/api.js`. The component diagram ([docs/uml/component.md](../uml/component.md)) shows each route group with its service and repositories, and [docs/api.md](../api.md) lists every route.

Errors go back the same way: a service throws `AppError(status, message)`, and one handler in `app.js` turns it into JSON `{ error }`.

## 4.2 The hard technical problems

### Recording audio in the browser

Browsers record in different formats: Chrome and Edge record WebM, Firefox records Ogg, and Safari records MP4. `Record.jsx` asks `MediaRecorder.isTypeSupported()` about five types in order and uses the first one the browser accepts, and the server accepts exactly these three formats. The page gives a different message for a blocked, missing or busy microphone.

The length rule (30 seconds to 5 minutes, FR-10) is enforced while recording. A timer stops the recorder on its own at 300 seconds, and the publish button stays off until 30 seconds have passed. The length is measured with the clock (`Date.now()`) because Chrome's WebM files often carry no duration. The server checks it again in `checkRecording()`, with the format and the 10 MB limit. A dialog asks the user to confirm before anything is published, one of Rayyan's ethics points for this screen.

### Playing with seeking

To jump to any point in a recording (FR-12), the browser sends HTTP Range requests for only the bytes it needs. The audio route serves files with Express's `res.sendFile()`, which answers these with `206 Partial Content`, so seeking needed no extra code. The route still goes through `PostService.getAudio()`, which checks the login and returns 404 for a deleted post.

### Building the reply tree

Every reply stores `parent_post_id`, the post it answers, and `root_post_id`, the original post at the top. Because of the root id, a whole conversation loads with one indexed query (`WHERE root_post_id = ?`), however deep it goes. `buildTree()` in `PostService` then turns the flat list into a tree in one pass: it puts every post in a `Map` by id and adds each one to its parent's `children`. This is the Composite pattern from the class diagram. Collapsing a branch (FR-17) happens only in the browser, which keeps the collapsed ids in a `Set`.

Removing a deleted post's row (FR-18) would leave its replies without a parent. The row stays as a "post deleted" marker, the audio file is deleted from disk, and the post's bookmarks, likes and open reports are cleared in one transaction.

### Deleting a post while someone is listening

The instructor asked who wins when an author deletes a post someone is playing. The delete wins, because the author wants the recording gone. Deleting removes the file at once, but the listener's browser does not find out: it plays what it already loaded, then fails with a general error. So while a recording plays, the player asks for the post (`GET /api/posts/:id`) every 5 seconds, and when it comes back deleted, playback stops and a banner explains why. A network error does not count as a delete.

### Sessions

Logging in creates a session id from 32 random bytes, stored in the `sessions` table and sent as the `vt_session` cookie. The cookie is `httpOnly`, so page scripts cannot read it, and lasts 30 days (FR-02). An expired session is deleted when it is next used, and changing the password logs out the user's other sessions (FR-31). Passwords are stored as salted scrypt hashes and compared with `timingSafeEqual` (NFR-04).

### Saving a post all or nothing

A post is an audio file plus database rows. `PostService` writes the file first, then saves the rows in one SQLite transaction, and deletes the file again if the transaction fails (NFR-06). Uploads are held in memory and stopped at 10 MB, so a half-written file never reaches the disk.

### Notifications without a table

The activity page (FR-28) shows replies to the user's posts and new followers. That information is already in the `posts` and `follows` tables, so `NotificationRepository` builds the list with one `UNION` query instead of copying it into a third table that could fall out of step.

## 4.3 What changed from the original design

The Sprint 2 design did not include likes, listen counts, notifications or search. Likes, listens and the activity page came from Rayyan's high-fidelity designs, and search was an extra backlog item (B-18). They are now FR-26 to FR-29, with reports (FR-30) and password change (FR-31). The Discover page (B-19) was dropped, because search and the topic pages already let people find new speakers, and the time went to testing.

In the final week the instructor's feedback added FR-32: the author can allow downloads when publishing, off by default, and the server refuses a download unless it is on or the user is the author. The same feedback added a "post published" message and the delete rule above, and we restyled the screens to Rayyan's final Figma design. The component diagram's "What changed since Sprint 2" table lists every change to the structure.

## 4.4 Keeping the code clean

Routes, services and repositories live in separate folders, and SQL appears only in repositories. Services report problems with one error type, `AppError`, and one handler formats them all. Section 10 of CONTRIBUTING.md sets the comment standard: every file starts with what it does and which FRs it covers. Nothing reaches `main` without a reviewed pull request.

`server/test/api.test.js` has 23 tests that call the API the way the browser does, and each one is named after the FR or NFR it checks. All 23 pass (`npm test`). The traceability matrix ([docs/testing/traceability.md](../testing/traceability.md)) links each requirement to its tests.

## 4.5 Performance (NFR-05)

NFR-05 says the feed loads within 2 seconds and a thread with 100 replies within 3 seconds. `server/scripts/measure-performance.js` (`npm run perf -w server`) creates a temporary database with 40 posts and one conversation of 100 replies at random depths, times each request 20 times through the real API, then deletes the data.

Results on the demo laptop (13th Gen Intel Core i7-13620H, Node v23.3.0):

| Request | Median | Slowest | Limit | Result |
|---|---|---|---|---|
| Feed, page 1 (20 posts) | 1.5 ms | 3.1 ms | 2000 ms | Pass |
| Thread with 100 replies | 2.6 ms | 6.7 ms | 3000 ms | Pass |

These are server times; the browser then needs time to draw the page. The thread loads with one indexed query, the feed is paged at 20 posts, and audio is fetched only when the user presses play.

## 4.6 Known limits

- The server trusts the length the browser reports and does not read it from the file (backlog B-05).
- The server does not count listens per user, so opening a page again and replaying a recording counts again.
- Notifications are checked once a minute, so a new reply can take up to a minute to show.
- A listener can hear up to 5 more seconds of a post after it is deleted, because the player checks every 5 seconds.
- "Allow downloads" is chosen when publishing and cannot be changed afterwards, and a downloaded copy stays on the other person's computer even if the post is later deleted.
