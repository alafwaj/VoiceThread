# 6. Ethical Considerations in Software Design

A voice is personal data. Even without a name, a recording can give away who someone is, their accent, their age or how they feel. Our Sprint 2 ethical design statement (`docs/ethics/ethical-design-statement.md`) set three aims for VoiceThread: privacy, fairness and safety. This section shows how the final code meets them, with the file that does each thing, and where it still falls short.

## 6.1 Privacy and data protection

| What we protect | How the code does it | Where |
|---|---|---|
| The microphone | The browser only asks for the microphone after the user taps record, and the recording stays on the device until the user listens back and taps Post. Discarding it sends nothing. | `client/src/pages/Record.jsx` |
| Email and password | Other users never receive them. Every query that returns a user to someone else selects only the public fields (id, username, display name, photo, bio, role). | `UserRepository.js` (`PUBLIC`) |
| Bookmarks | Always filtered by the logged-in user, so nobody can see another person's list. An API test checks this. | `BookmarkService.js`, API test 10 |
| Who reported a post | Only moderators can list reports, so the author never learns who reported them. | `ReportRepository.js`, `ReportService.js` |
| Listens | Stored as a count on the post, not as a list of who listened. | `PostRepository.js` (`addListen`) |
| Downloads | Off by default. The author has to turn them on for each post, and the server refuses a download the author has not allowed. | `PostService.js`, FR-32, API test 15 |
| The audio files | Served only through a checked request behind the login check, never as a public folder. | `routes/posts.js` |
| Deleting a post | The recording file is deleted, and its bookmarks, likes and open reports are removed in the same transaction. A "post deleted" marker keeps the replies under it in place. | `PostService.deletePost`, FR-11 and FR-18 |
| No transcripts | Recordings are never turned into text, so there is no written copy of what anyone said. | design decision, Sprint 2 statement |
| No outside services | The app runs on one computer with SQLite and a local audio folder, so no data goes to a third party. | `server/src/db.js` |

What we have not built: a user cannot delete their whole account or download a copy of their data. Profile photos are public, like on most profile pages. Under a law such as Bahrain's Personal Data Protection Law or the GDPR, account deletion would be the first thing to add before real users joined.

## 6.2 Security

| Risk | What the code does | Where |
|---|---|---|
| Stolen passwords | Passwords are stored only as scrypt hashes with a random 16-byte salt, and compared in constant time. | `AuthService.js` |
| Guessing which accounts exist | A wrong username and a wrong password get the same message: "Wrong username, email or password." | `AuthService.login` |
| Stolen or guessed sessions | The session id is 32 random bytes in an `httpOnly`, `sameSite` cookie that page scripts cannot read. It expires after 30 days, log out deletes it, and changing the password logs out every other device. | `SessionRepository.js`, `routes/auth.js`, FR-31 |
| Using the app without logging in | The login check (`requireAuth`) sits in front of every route group except log in, sign up and the topic list. | `app.js`, `middleware/auth.js` |
| Changing someone else's content | The server checks the author before deleting a post and answers 403. Profile changes and bookmarks always use the logged-in user from the session, never an id sent by the browser. Hiding the button is not relied on. | `PostService.deletePost`, `UserService.js`, `BookmarkService.js` |
| A member acting as a moderator | The moderator role is checked on the server for listing and resolving reports. | `ReportService.checkModerator` |
| Harmful uploads | Recordings must be WebM, Ogg or MP4, at most 10 MB and 30 seconds to 5 minutes. Photos must be JPEG, PNG, WebP or GIF. Files get random names, so a user cannot choose a path on the server. Request bodies are limited to 100 KB. | `PostService.checkRecording`, `PhotoStore.js`, `AudioRepository.js`, `app.js` |
| SQL injection | Every query uses parameters, never text pasted into SQL. | all repositories |
| Leaking details in errors | Unexpected errors reach the user as "Something went wrong on the server. Please try again." The details stay in the server log. | `app.js` |

The API tests check this (NFR-04 in Section 5): logged-out requests, expired sessions, other people's bookmarks, non-moderators and deleting another user's post are all refused.

Known weaknesses: there is no limit on login attempts, so a password could be guessed by trying many times. The cookie is not marked `secure` because the app runs over plain HTTP on one laptop, so hosting it would need HTTPS first. The recording length is the one the browser measured, so a modified browser could lie about it. The size and type checks still apply, and reading the length from the file is in the backlog (B-05). Signing up says when a username or email is already taken, which shows that the account exists. We accepted this so that people can pick a free username.

## 6.3 Misuse scenarios and mitigations

| Misuse | What stops it now | What is still possible |
|---|---|---|
| Spam: many short or empty posts | Posting needs an account. Every recording must be at least 30 seconds, at most 10 MB, and have a title and 1 to 3 topics. Any user can report a post. | One account can still post many times, because there is no posting limit. |
| Harassment by voice replies | The reply is reported with a reason, a moderator listens to it in its conversation, and the author can delete their own post at any time. There are no private messages or live rooms, so a stranger cannot contact someone directly. | Users cannot block or mute someone. A moderator can only mark a report as resolved, not remove the post, so removing it needs the author or the person running the server. |
| False or mass reports | A report needs a written reason of 5 to 500 characters. It does not hide the post. A moderator decides, so reporting alone cannot silence anyone. | One user can report the same post many times. |
| Deleting or changing someone else's post | The server checks the author and refuses with 403. API test 16 covers this. | None found in testing. |
| Taking over an account | Hashed passwords, random session ids, log out, and a password change that logs out other devices. | Guessing passwords with many attempts (no rate limit). |
| Copying someone's voice and reposting it | Downloads are off unless the author allows them, and the publish screen tells the author whether others will be able to download. | Anyone can still record the sound with another device while it plays. No software can stop this. |
| Pretending to be someone else | Usernames are unique, cannot be changed and are shown on every post, even when the display name is changed. | A display name can copy someone else's name. |
| Uploading a file that is not audio | Type and size are checked on the server and files get random names. API test 4 covers it. | The type is the one the browser reports, and the file content is not inspected. |

## 6.4 Fairness and the main trade-off

The Home feed has no hidden ranking: posts from followed users come first, then everyone else, newest first. There are no trending lists, so a new user's post is shown the same way as anyone else's. The player works with a keyboard and has speeds from 0.5x to 2x. A voice-only app still excludes people who are deaf or cannot speak, and without transcripts we have not solved that.

Our main trade-off was free expression against moderation. Automatic moderation of voice would need speech to text, which we ruled out for privacy, and such tools are less accurate for accents and languages other than English. People could be flagged because of how they speak. We chose human moderation through reports instead. The cost is that a harmful post stays up until someone reports it and it is dealt with. For a small student group running on one laptop we think this is acceptable, but a public version would need blocking, posting and login limits, and moderators who can remove posts.

## 6.5 How the ethics changed during the project

In Sprint 2 the report button was only a plan. In Sprint 3 it was built with a moderator role (FR-30). Downloads were added as opt-in rather than on for everyone (FR-32), and changing the password now logs out other devices (FR-31). Building the code also showed gaps the Sprint 2 statement did not mention: moderators cannot remove posts, there is no rate limit and accounts cannot be deleted. We list them here instead of claiming the statement was met in full.
