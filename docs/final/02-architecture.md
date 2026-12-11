# 2. Architecture and Design

This section describes the architecture of the VoiceThread website as it was built, compares it with the alternatives we considered, shows the design patterns that are in the code, and explains how the design changed between Assignment 1, Assignment 2 and the final app.

## 2.1 The architecture we built

VoiceThread is a layered client-server application that runs on one laptop. The browser holds a React interface of 13 pages. It talks to a Node.js server (Express 5) through one helper, `api()` in `client/src/api.js`. On the server a request passes through four layers, and each layer only calls the one below it.

| Layer | Where | What it does | Count |
|---|---|---|---|
| Interface | `client/src/pages`, `client/src/components` | Screens in the browser. It talks only to the API. | 13 pages |
| Routes | `server/src/routes`, mounted in `server/src/app.js` | Read the request and send the response. They hold no rules. | 9 route groups, plus `/photos` for static image files |
| Middleware | `server/src/middleware/auth.js` | `requireAuth` and `optionalAuth` look up the session cookie before a route runs. | 2 functions |
| Services | `server/src/services` | The rules: who may do what, the length limits, what happens when a post is deleted. | 9 |
| Repositories | `server/src/repositories` | The only code that writes SQL or touches files on disk. | 11 |
| Storage | SQLite, and the `uploads/` folder | Data in SQLite (9 tables); recordings and profile photos as files. | |

The route groups are auth, users, posts, follows, bookmarks, topics, search, notifications and reports. Errors follow one path: a service throws `AppError(status, message)` and one handler in `app.js` turns it into a JSON response, so every error looks the same to the interface.

![Figure 1: the final layered architecture](../architecture/layered-architecture-final.png)

*Figure 1. The final layered architecture, with the real route, service and repository names.*

## 2.2 Comparing architectures

In Sprint 2 we compared three styles for the whole application: layered client-server, MVC and microservices. We scored each one from 1 to 5 on scalability, security, maintainability and team fit, with the highest weights on maintainability and team fit because of our six-person team, one semester and the requirement that a new member can run the app in under 15 minutes (NFR-08).

| Style | Main strength | Main weakness for us | Weighted score |
|---|---|---|---|
| Layered client-server | Clear separation, one place for each kind of rule, easy to split work by layer | More files for a small feature, because it crosses several layers | 4.45 |
| MVC | Simple and familiar | Rules tend to collect in the controllers, and checks are spread out | 3.60 |
| Microservices | Each part can scale on its own | Many services to build and run, which does not fit a laptop demo | 2.15 |

We chose the layered client-server style, and the finished code gives us evidence about that choice.

**What held up.** SQL appears only in the repositories, so the services and routes did not change when the data changed. The features added when the website was built show this: notifications are one route file, one service and one repository, and search is a route and a service that reuse the repositories we already had. The app starts with `npm install` and `npm run dev` from one repository, which meets NFR-08. Performance was not a problem: on the demo laptop a thread of 100 replies loads in a median of 2.6 ms against the limit of 3000 ms, and the feed of 20 posts in 1.5 ms against 2000 ms (section 4.5).

**What it cost.** Every feature touches several layers, so even a small change means editing a route, a service and a repository. SQLite and the local audio folder mean the app runs on one machine only. We accepted this because the project is a local demo. If VoiceThread had to serve many users, the repositories are where the database and audio storage would be replaced.

## 2.3 Design patterns in the code

### Repository

Each kind of data has a repository class in `server/src/repositories`, for example `PostRepository`, `UserRepository` and `LikeRepository`. `AudioRepository` and `PhotoStore` do the same for files on disk. The repositories are the only place that writes SQL. For example, the whole conversation of a thread is loaded by one query on `root_post_id`, `PostRepository.getThread(rootId, viewerId)`, and the service only asks for the result. We used the pattern so the rules in the services could be read without any SQL, and so the storage could change without touching them.

### Composite

A conversation is a tree: a post can have replies, and each reply can have replies. `PostService.getThread()` loads every post of the conversation, and `buildTree` in `server/src/services/PostService.js` turns that flat list into a tree in one pass: it puts every post in a `Map` by id, then adds each reply to the `children` of the post it answers. A node is a plain object with a `post` and a list of `children`, so a single reply and a whole branch are handled the same way. In the browser, `Thread.jsx` keeps which branches are collapsed in the page's state and counts the hidden replies under a collapsed node.

### Middleware

Express runs middleware before a route. `requireAuth` in `server/src/middleware/auth.js` looks up the session cookie and stops the request with a 401 if the user is not logged in. The login rule is written once and placed in front of every route group that needs it (all except `/auth`, `/topics` and `/photos`), instead of being repeated in each route. `optionalAuth` does the same for the public topics route, which behaves differently for a logged-in user.

## 2.4 How the design changed

| Part | Assignment 1 | Assignment 2 | Final app | Why it changed |
|---|---|---|---|---|
| Interface | Five phone wireframes, and React named in the design | High-fidelity wireframes, nine screens | 13 React pages | The high-fidelity design added likes, listen counts, search, the Activity page and follower lists, and each became part of the app |
| Routes | Not designed yet (the API addresses were left open) | 7 route groups | 9 route groups, plus static `/photos` | Search and notifications were added. Profile photos are plain files, so they need no service |
| Data | 6 tables (User, Topic, Post, PostTopic, Follow, Bookmark) | 8 tables, with sessions and reports added | 9 tables, with likes added; `listen_count` and `audio_type` on posts; notifications have no table | Likes and listen counts were in the high-fidelity design. Notifications are built from `posts` and `follows` by one query, so they cannot fall out of step with the data |
| Where the rules live | The API server handled everything | The API checks login, the service checks ownership | Middleware (`requireAuth`) checks login, services check ownership and the moderator role, repositories hold all SQL | The layered design made the checks easy to place |
| Reply tree | Stored with `parent_post_id` and `root_post_id`; "the app" builds the tree | The server builds the tree, and `TreeNode` has `collapse()` and `expand()` | The server builds the tree in `buildTree()`; a node is a plain object with `post` and `children`; which branches are collapsed is kept in the page's state | A plain object sent as JSON was simpler, and it is still the Composite pattern |
| Reading a thread | `getThread(rootId)` | Same | `getThread(postId, viewerId)` accepts any post id, and every post says whether the viewer liked or bookmarked it | A shared link to a reply opens the whole conversation (FR-23) |
| Deleting a post | A "post deleted" marker, replies stay | The marker, and the audio file is deleted | The post is marked deleted, its bookmarks and likes are removed and open reports closed in one transaction, then the audio file is deleted | Privacy, and a failed delete must not leave half-changed data (NFR-06) |
| Scope | Likes, listen counts and notifications appeared in the wireframes but were out of scope | Reports go to a moderator | Likes, listens, the Activity page, search, Settings and downloads are in the app (FR-26 to FR-32) | The requirements have to describe the app we built, so section 7 of `docs/requirements.md` records each change |

The class diagram document (`docs/uml/class.md`) has its own table of what changed since Sprint 2, and the component diagram document (`docs/uml/component.md`) has another.

## 2.5 Diagrams

![Figure 2: class diagram of the stored data](../uml/class.png)

*Figure 2. Class diagram of the stored data (Omar, `docs/uml/class.md`).*

![Figure 3: services and repositories](../uml/class-services.png)

*Figure 3. The services and repositories and the methods they use (Omar, `docs/uml/class.md`).*

![Figure 4: sequence diagram, reply with voice](../uml/sequence-05-reply.png)

*Figure 4. Replying with voice in the final code, through the auth check, route, `PostService` and repositories, including the clean-up when saving fails (Layla, `docs/uml/sequence-05-reply.png`).*

![Figure 5: component diagram](../uml/component.png)

*Figure 5. The pages, route groups, services, repositories and storage as built (Amin, `docs/uml/component.md`).*

The class diagrams show what is stored and how the classes relate. The sequence diagram follows one request through the layers. The component diagram shows how the 13 pages, the route groups, the services and the repositories connect.

## 2.6 References

This section is based on the project's own documents and code:

- `docs/architecture/architecture-analysis.md`, our Sprint 2 architecture report (the comparison and the decision matrix)
- `docs/uml/class.md`, `docs/uml/component.md` and `docs/uml/sequence-05-reply.png`, the final class, component and sequence diagrams
- `docs/final/04-implementation.md` and `docs/api.md`, the implementation section and the API documentation
- `docs/requirements.md`, the requirements (FR and NFR numbers)
- the code in `server/src` and `client/src`, which we checked for every file and function named above
