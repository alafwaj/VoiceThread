# API documentation

This is every route of the VoiceThread API server, written from the code in `server/src/routes/` and the services they call. The route groups are the ones in the component diagram ([uml/component.md](uml/component.md)), and the FR numbers are the ones in [requirements.md](requirements.md).

## Basics

### Address

The server runs on `http://localhost:3001` (or the port in the `PORT` environment variable). Every route starts with `/api`.

### Format

Requests and responses are JSON, except the three routes that take a file (publishing a post, replying and editing the profile). Those take `multipart/form-data`. JSON bodies can be at most 100 KB.

### Logging in

Registering or logging in sets a cookie called `vt_session`. It holds a random 64-character session id, is `httpOnly` (page scripts cannot read it) and lasts 30 days. The browser sends it with every request, so the user stays logged in after a refresh (FR-02).

### Who can use a route

| Label | Meaning |
|---|---|
| Public | Anyone, logged in or not. |
| Logged in | The auth check (`requireAuth` in `server/src/middleware/auth.js`) looks the session up with `AuthService.checkSession()`. Without a valid session the request stops with `401 Please log in first.` (FR-03, NFR-04). |
| Own data only | Logged in, and the server works on the logged-in user's own data. The server takes the user's id from the session, so nobody can act for another user (FR-05, FR-11). |
| Moderator | Logged in with the `moderator` role. Everyone else gets `403 Only moderators can do this.` |

### Errors

Every error is JSON with one readable message, for example `{ "error": "The recording is shorter than 30 seconds." }`. The status codes are:

| Code | When |
|---|---|
| 400 | The input breaks a rule (the message says which). |
| 401 | Not logged in, or a wrong username, email or password. |
| 403 | Logged in but not allowed, for example deleting someone else's post. |
| 404 | The post, user, topic, report or route does not exist. |
| 409 | The username or email is already taken. |
| 500 | Something went wrong on the server. The message is general and the details go to the server log only. |

## Objects the API returns

### User

Built by `publicUser()` in `UserService.js`. It leaves out the email and the password hash.

```json
{ "id": 1, "username": "amin", "displayName": "Amin", "photo": "a1b2.jpg", "bio": "...", "role": "member", "createdAt": "2026-11-15 18:20:00" }
```

A profile (`GET /api/users/:id`) adds `followers`, `following`, `isFollowing` and `isMe`.

### Post

Built by `shape()` in `PostRepository.js`. Replies have the same shape, with `parentPostId` and `rootPostId` set and no title or topics.

```json
{
  "id": 7, "parentPostId": null, "rootPostId": null,
  "title": "Best study spots on campus", "description": "...", "durationSeconds": 74,
  "createdAt": "2026-11-15 18:25:00", "isDeleted": false,
  "replyCount": 3, "likeCount": 5, "liked": true, "listenCount": 12, "bookmarked": false, "allowDownloads": false,
  "author": { "id": 1, "username": "amin", "displayName": "Amin", "photo": null },
  "topics": [{ "id": 2, "name": "Campus life" }]
}
```

A deleted post keeps its place in the tree but sends `isDeleted: true`, no title, description, author or topics, and zero likes and listens (FR-18).

## /api/auth: accounts and sessions

No login check on this group, except changing the password.

| Method and path | Body | Returns | Who | FR |
|---|---|---|---|---|
| `POST /api/auth/register` | `username`, `email`, `password`, `displayName` (optional, defaults to the username) | `201`, `{ user }`, and the session cookie | Public | FR-01 |
| `POST /api/auth/login` | `usernameOrEmail`, `password` | `{ user }` and the session cookie | Public | FR-02 |
| `POST /api/auth/logout` | none | `{ ok: true }`. Deletes the session and clears the cookie. | Public | FR-03 |
| `GET /api/auth/me` | none | `{ user }`, or `{ user: null }` if nobody is logged in | Public | FR-02 |
| `POST /api/auth/password` | `currentPassword`, `newPassword` | `{ ok: true }`. Logs out the user's other sessions. | Logged in | FR-31 |

Rules checked by `AuthService`:

- The username is 3 to 30 letters, numbers, dots or underscores. The email must look like an email. The password is at least 8 characters.
- A taken username or email gives `409`.
- A wrong login gives `401 Wrong username, email or password.` The message is the same whichever part was wrong, so it does not reveal which usernames exist.
- The new password must be at least 8 characters and different from the current one, and the current one must be right.
- Passwords are stored only as a salted scrypt hash (NFR-04).

## /api/posts: posts, replies and the conversation tree

Every route needs a login.

| Method and path | Body or query | Returns | Who | FR |
|---|---|---|---|---|
| `GET /api/posts/feed?page=1` | `page` (optional, starts at 1) | `{ posts }`, 20 original posts per page: posts from people the user follows first, then everyone else, newest first | Logged in | FR-21, NFR-05 |
| `POST /api/posts` | Form data: `audio` (file), `durationSeconds`, `title`, `description` (optional), `topicIds` (1 to 3), `allowDownloads` (optional, `"true"` to turn on) | `201`, `{ post }` | Logged in | FR-06 to FR-10, FR-19, FR-32 |
| `POST /api/posts/:id/replies` | Form data: `audio` (file), `durationSeconds`, `allowDownloads` (optional) | `201`, `{ post }`, the new reply | Logged in | FR-14, FR-10, FR-32 |
| `GET /api/posts/:id` | none | `{ post }`, also when it is deleted (`isDeleted: true`). The player asks for it every 5 seconds while playing, so it can stop when the author deletes the post. `404` if the id never existed. | Logged in | FR-18 |
| `GET /api/posts/:id/thread` | none | `{ rootId, tree }`. Any post id opens its whole conversation. `tree` is `{ post, children: [...] }` all the way down. | Logged in | FR-15, FR-16, FR-23, FR-25 |
| `GET /api/posts/:id/audio` | none | The audio file. Supports `Range` requests, so the player can seek. `404` if the post was deleted. | Logged in | FR-12, FR-13 |
| `GET /api/posts/:id/download` | none | The audio file as a download (`voicethread-<id>.webm`, `.ogg` or `.m4a`). `403` unless the author allowed downloads; the author can always download their own. `404` if the post was deleted. | Logged in | FR-32 |
| `POST /api/posts/:id/like` | none | `{ post }` with the new count. Liking twice counts once. | Logged in | FR-26 |
| `DELETE /api/posts/:id/like` | none | `{ post }` with the new count | Logged in | FR-26 |
| `POST /api/posts/:id/listens` | none | `{ ok: true }`. Adds one listen. The player calls it when playback starts. | Logged in | FR-27 |
| `DELETE /api/posts/:id` | none | `{ ok: true }` | Own data only (the author) | FR-11, FR-18 |

Recording rules, checked by `checkRecording()` in `PostService` for posts and replies (FR-10):

- A file must be attached, in WebM, Ogg or MP4 audio.
- It can be at most 10 MB. The upload is stopped at 10 MB before it reaches the service (`server/src/routes/upload.js`).
- `durationSeconds` must be 30 to 300 seconds. The server lets one extra second through (up to 301), because the browser's timer can stop a moment after 300, and saves anything over 300 as 300. The browser measures the length while recording. The server checks the number but does not read the length from the file itself yet (backlog B-05).

Extra rules for an original post: a title of 1 to 100 characters, a description of at most 500, and 1 to 3 topics from the topic list. A reply has no title or topics, and the post it answers must exist (`404`) and not be deleted (`400`).

Downloads (FR-32) are off unless the author turns on "Allow downloads" when publishing. When a post is deleted while someone is listening, the author's delete wins: the file is removed at once, and the listener's player stops within 5 seconds and says the post was deleted.

Saving is all or nothing (NFR-06). The audio file is written first and the database rows in one transaction. If the database step fails, the file is deleted again, so no orphaned audio is left.

Deleting a post (the "Deleting a post" rules in [uml/class.md](uml/class.md)): only the author can do it (`403` for anyone else). The row stays as a "post deleted" marker so the replies keep their place, the audio file is deleted from disk, and the post's bookmarks and likes are removed and its open reports closed, all in one transaction.

## /api/users: profiles and follow lists

Every route needs a login.

| Method and path | Body | Returns | Who | FR |
|---|---|---|---|---|
| `GET /api/users/:id` | none | `{ user }` with `followers`, `following`, `isFollowing`, `isMe` | Logged in | FR-04 |
| `GET /api/users/:id/posts` | none | `{ posts }`, the user's original posts only (no replies), newest first | Logged in | FR-04 |
| `GET /api/users/:id/followers` | none | `{ users }` | Logged in | FR-20 |
| `GET /api/users/:id/following` | none | `{ users }` | Logged in | FR-20 |
| `PATCH /api/users/me` | Form data: `displayName`, `bio`, `photo` (file), `removePhoto` (`"true"`) | `{ user }` | Own data only | FR-05 |

The display name is 1 to 50 characters and the bio at most 300. The photo must be a JPEG, PNG, WebP or GIF image of at most 10 MB, and the old photo file is deleted when it is replaced or removed. There is no `PATCH /api/users/:id`, so the route can only ever change the logged-in user's own profile.

## /api/follows: following

| Method and path | Body | Returns | Who | FR |
|---|---|---|---|---|
| `POST /api/follows/:userId` | none | `{ ok: true }`. Following twice counts once. | Logged in | FR-20 |
| `DELETE /api/follows/:userId` | none | `{ ok: true }` | Logged in | FR-20 |

You cannot follow yourself (`400`), and the user must exist (`404`).

## /api/bookmarks: saved posts

| Method and path | Body | Returns | Who | FR |
|---|---|---|---|---|
| `GET /api/bookmarks` | none | `{ posts }`, the user's own bookmarks, most recently saved first | Own data only | FR-22 |
| `POST /api/bookmarks` | `postId` | `201`, `{ ok: true }` | Own data only | FR-22 |
| `DELETE /api/bookmarks/:postId` | none | `{ ok: true }` | Own data only | FR-22 |

Bookmarks are private: every query is filtered by the logged-in user's id, and there is no route to see another user's bookmarks. A deleted post cannot be bookmarked (`404`).

## /api/topics: topics

This group is public and read only. If someone is logged in, the posts still show whether they liked or bookmarked them.

| Method and path | Body | Returns | Who | FR |
|---|---|---|---|---|
| `GET /api/topics` | none | `{ topics }`, the fixed list, each `{ id, name }` | Public | FR-19 |
| `GET /api/topics/:id/posts` | none | `{ topic, posts }`, original posts in the topic, newest first | Public | FR-19 |

## /api/search: search

| Method and path | Query | Returns | Who | FR |
|---|---|---|---|---|
| `GET /api/search?q=text` | `q`, up to 50 characters (longer text is cut) | `{ users, posts, topics }`. Matches usernames and display names (at most 20 users), original post titles (at most 20 posts) and topic names. | Logged in | FR-29 |

Search reads names and titles only. It cannot find words spoken in a recording. An empty `q` returns three empty lists.

## /api/notifications: activity

| Method and path | Body | Returns | Who | FR |
|---|---|---|---|---|
| `GET /api/notifications` | none | `{ notifications }`, the 40 newest | Own data only | FR-28 |

Each item has a `type`:

- `reply`: someone else replied to one of the user's posts. It includes the reply's `postId`, the replier's `userId`, `username`, `displayName` and `photo`, and the `parentId` and `parentTitle` of the post they answered.
- `follow`: someone started following the user. It includes the follower's details.

`NotificationRepository` builds the list from the posts and follows tables, so notifications have no table of their own. Which items are new is remembered in the browser (`localStorage`), not on the server.

## /api/reports: reporting a post

| Method and path | Body | Returns | Who | FR |
|---|---|---|---|---|
| `POST /api/reports` | `postId`, `reason` (5 to 500 characters) | `201`, `{ ok: true }` | Logged in | FR-30 |
| `GET /api/reports` | none | `{ reports }`, the open reports, oldest first, with the reason and the reported post. Who reported it is not included. | Moderator | FR-30 |
| `POST /api/reports/:id/resolve` | none | `{ ok: true }` | Moderator | FR-30 |

A deleted post cannot be reported (`404`). The moderator check is `checkModerator()` in `ReportService`.

## Other routes

| Method and path | Returns | Who |
|---|---|---|
| `GET /api/health` | `{ status: "ok" }`, to check the server is running | Public |
| `GET /api/photos/:file` | A profile photo. Photos are public, like on any profile page. | Public |
| Any other `/api/...` path | `404`, `{ "error": "Not found." }` | Public |

When the interface has been built (`npm run build`), the same server also serves the web pages for every path that does not start with `/api`.

## Where the routes are tested

The API tests in `server/test/api.test.js` call these routes the way the browser does. Each test is named after the FRs it checks, for example "FR-11 and FR-18: only the author deletes; the marker keeps the tree". The full list of requirements and the tests that cover them is in [testing/traceability.md](testing/traceability.md).
