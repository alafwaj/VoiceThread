# 4. Implementation

VoiceThread runs on one laptop. A Node.js server (Express 5) keeps its data in SQLite, using the database built into Node 22 and later, and stores recordings and profile photos as files in `uploads/`. The interface is a React app built with Vite. Both live in one repository as npm workspaces (`server` and `client`), so `npm install` and `npm run dev` start everything. Every tool is free, as the project requires.

## 4.1 How the parts connect

A request goes through four layers, and each layer only calls the one below it:

1. **Routes** (`server/src/routes/`, 10 groups) read the request and send the response. They hold no rules.
2. **Middleware** (`requireAuth` and `optionalAuth`) looks up the session cookie before a route runs.
3. **Services** (9 of them, for example `PostService` and `AuthService`) hold the rules: who may do what, length limits, what happens when a post is deleted.
4. **Repositories** (11 of them) are the only code that writes SQL or touches files on disk.

The interface has 13 pages. They call the server through one helper, `api()` in `client/src/api.js`, which sends the cookie and turns an error response into a readable message. The component diagram in [docs/uml/component.md](../uml/component.md) shows every route group with its service and repositories, and [docs/api.md](../api.md) lists every route.

Errors follow the same path back. A service throws `AppError(status, message)`, for example `AppError(400, 'The recording is shorter than 30 seconds.')`, and one error handler in `app.js` turns it into JSON `{ error }`. Unexpected errors become a general 500 message, and the details go only to the server log.

## 4.2 The hard technical problems

### Recording audio in the browser

Browsers record in different formats. Chrome and Edge record WebM, Firefox records Ogg, and Safari records MP4. `Record.jsx` asks `MediaRecorder.isTypeSupported()` about five types in order and uses the first one the browser accepts. The server then accepts exactly these three containers.

Getting the microphone fails in several ways, and each needs a different message. When the user has blocked the microphone (`NotAllowedError`), the page tells them how to allow it from the address bar. When there is no microphone, or another app is using it, the message says so. When the browser cannot record at all, it suggests Chrome or Edge.

The length rule (30 seconds to 5 minutes, FR-10) is enforced while recording. A timer updates the clock every second and stops the recorder on its own at 300 seconds. Until 30 seconds have passed, the page shows how many seconds are left and the publish button stays off. The length is measured with the clock (`Date.now()`), not read from the file, because Chrome's WebM files often carry no duration. The server checks the number again in `checkRecording()`, along with the format and the 10 MB size limit. Before anything is published, a dialog asks the user to confirm, which was one of Rayyan's ethics points for this screen.

### Playing with seeking

The progress bar has to let the user jump to any point in a five-minute recording (FR-12). The browser does this with HTTP Range requests: it asks for only the bytes it needs. The audio route serves files with Express's `res.sendFile()`, which answers Range requests with `206 Partial Content`, so seeking works without extra code. The route still goes through `PostService.getAudio()`, which checks the login and returns 404 for a deleted post, so a recording cannot be fetched by guessing a file name.

The player has a few behaviours on top of the browser's audio element. Only one recording plays at a time: starting one sends a `vt-play` event and every other player pauses. The speed choice and autoplay are saved in `localStorage`, and with autoplay on, the next recording on the page starts when one ends. The track is a normal range slider underneath, so it can be used with the keyboard.

### Building the reply tree

Every reply stores two ids: `parent_post_id`, the post it answers, and `root_post_id`, the original post at the top. An original post's root is its own id. Because of the root id, the whole conversation loads with one query (`WHERE root_post_id = ?`, which uses the `posts_root` index), however deep it goes. A query per level would have meant one database call for every layer of replies.

`buildTree()` in `PostService` then turns the flat list into a tree in one pass. It puts every post in a `Map` by id and adds each one to its parent's `children`. This is the Composite pattern from the class diagram: each node is a post with a list of nodes under it. Any post id opens its whole conversation, so a notification about a deep reply still shows the full tree, with that reply selected.

Collapsing a branch (FR-17) happens only in the browser. `Thread.jsx` keeps the collapsed ids in a `Set` and counts the hidden replies under a node, so the button can say "Show 4 hidden replies". The server never needs to know.

A deleted post (FR-18) cannot simply be removed, because its replies would lose their parent. The row stays as a "post deleted" marker. The audio file is deleted from disk, and the post's bookmarks, likes and open reports are cleared, all in one transaction.

### Sessions

Logging in creates a session id from 32 random bytes (`randomBytes(32)`), stored in the `sessions` table and sent as the `vt_session` cookie. The cookie is `httpOnly`, so page scripts cannot read it, and `sameSite=lax`. It lasts 30 days, which keeps the user logged in after a refresh (FR-02). On every request the middleware looks the id up, and an expired session is deleted. Changing the password deletes the user's other sessions, so a stolen session stops working. Passwords are stored as salted scrypt hashes and compared with `timingSafeEqual` (NFR-04). A wrong login gives the same message whichever part was wrong, so the login form does not reveal which usernames exist.

### Saving a post all or nothing

A post is two things: an audio file and database rows (the post and its topics). If one is saved and the other fails, the data is broken. `PostService` writes the file first, then saves the rows in one SQLite transaction. If the transaction fails, the file is deleted again (NFR-06). Uploads are held in memory by multer and stopped at 10 MB, so a half-written file never reaches the disk.

### Notifications without a table

The activity page (FR-28) shows replies to the user's posts and new followers. That information is already in the `posts` and `follows` tables, so `NotificationRepository` builds the list with one `UNION` query (the 40 newest) instead of copying it into a third table that could fall out of step. Which items the user has already seen is kept in the browser's `localStorage`. The app checks for new activity once a minute and, if the user turned it on in Settings, shows a browser notification.

## 4.3 What was new for us

Recording audio in the browser was new to the team, and most of the work in `Record.jsx` is about the cases where it fails: a browser that records a different format, a blocked or missing microphone, and files that carry no duration. Using Node's built-in SQLite meant there was no database server to install, which matters for a project that must run on any team member's laptop. The root id on every reply was the decision that made threads simple: one query and one pass, with no recursion in SQL.

## 4.4 Keeping the code clean

- **Layers.** Routes, services and repositories are separate folders with one job each, as described in 4.1. SQL appears only in repositories.
- **One error type.** Services throw `AppError`, and one handler formats every error the same way.
- **Comments.** CONTRIBUTING.md section 10 sets the comment standard. Every file starts with a comment saying what it does and which FRs it covers, and security rules are explained where they are enforced.
- **Reviews.** Work reaches `main` only through a pull request that the team leader reviews. In Sprint 3 each person's pull request also has a named reviewer.
- **Tests.** `server/test/api.test.js` has 15 tests that call the API the way the browser does. Each test is named after the requirements it checks, for example "FR-12: audio is served, including byte ranges for seeking". All 15 pass (`npm test`). The traceability matrix in [docs/testing/traceability.md](../testing/traceability.md) links each requirement to its tests.

## 4.5 Performance (NFR-05)

NFR-05 says the feed loads within 2 seconds and a thread with 100 replies within 3 seconds. The script `server/scripts/measure-performance.js` checks this. It creates a temporary database with 40 posts and one conversation of 100 replies at random depths, then times each request 20 times through the real API. It deletes the temporary data afterwards. Anyone can run it with `npm run perf -w server`.

Results on the laptop used for the demo (13th Gen Intel Core i7-13620H, Node v23.3.0, 20 timings each):

| Request | Median | Slowest | Limit | Result |
|---|---|---|---|---|
| Feed, page 1 (20 posts) | 1.5 ms | 3.1 ms | 2000 ms | Pass |
| Thread with 100 replies | 2.6 ms | 6.7 ms | 3000 ms | Pass |

Both are far under the limits. The times are for the server only; the browser then needs time to draw the page. Three things keep the server fast: the thread loads with one indexed query, the feed is paged at 20 posts, and the audio is not sent with the post list but fetched only when the user presses play.

## 4.6 Known limits

- The server trusts the length the browser reports and does not read it from the audio file (backlog B-05). A modified browser could send a wrong length.
- A listen is counted each time playback starts, so one user can raise the count by playing a recording again.
- Notifications are checked once a minute rather than pushed by the server, so a new reply can take up to a minute to show.
