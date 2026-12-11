# Component diagram

This diagram shows the main parts of VoiceThread as built: the pages in the browser, the route groups on the API server, the login check, the services and repositories, and where data, recordings and photos are stored. It matches the code in `client/src` and `server/src`, the class names in [class.md](class.md) and the routes in [../api.md](../api.md).

It was first drawn in Sprint 2 as the planned design, before any code existed. In Sprint 3 it was updated to the final code. "What changed since Sprint 2" at the end lists every difference.

![Component diagram](component.png)

## Pages and routes

| Page or part | Routes it calls | FRs | Notes |
|---|---|---|---|
| Navigation bar (shared) | GET /auth/me, POST /auth/logout, GET /notifications | FR-02, FR-03, FR-28 | Logout lives here once. The Activity bell asks /notifications whether something is new. |
| Login / Sign-up | POST /auth/register, POST /auth/login | FR-01, FR-02 | |
| Feed | GET /posts/feed | FR-21 | Original posts only, followed users first, newest first, 20 per page. |
| Thread | GET /posts/:id/thread | FR-14 to FR-18, FR-25 | The Reply button opens the Recorder for the selected post. |
| Recorder | POST /posts, POST /posts/:id/replies, GET /posts/:id/thread, GET /topics | FR-06 to FR-10 | The only page that creates posts and replies. For a reply it loads the thread to show the post being answered. |
| Profile | GET /users/:id, GET /users/:id/posts, PATCH /users/me, POST and DELETE /follows/:userId | FR-04, FR-05, FR-20 | The user's original posts only, no replies. Editing works only on your own profile. |
| Followers / Following | GET /users/:id, GET /users/:id/followers, GET /users/:id/following, POST and DELETE /follows/:userId | FR-20 | Two tabs, with a Follow or Following button next to each person. |
| Topics | GET /topics, GET /topics/:id/posts | FR-19 | Original posts in a topic, newest first. Works without logging in. |
| Bookmarks | GET /bookmarks | FR-22 | Only the logged-in user's bookmarks, most recently saved first. |
| Search | GET /search | FR-29 | Users, original post titles and topics. |
| Activity | GET /notifications | FR-28 | Replies to the user's posts and new followers, newest first. |
| Settings | POST /auth/password | FR-31 | Playback speed, autoplay and browser notifications are kept in the browser (`localStorage`) and need no route. |
| Reports (moderators) | GET /reports, POST /reports/:id/resolve | FR-30 | Shown in the menu only for moderators. The server checks the role again. |
| Post card (shared) | POST and DELETE /posts/:id/like, POST /posts/:id/listens, DELETE /posts/:id, GET /posts/:id/download, POST /bookmarks, DELETE /bookmarks/:postId, POST /reports | FR-11, FR-22, FR-26, FR-27, FR-30, FR-32 | One post with its buttons, used by every page that lists posts. Delete is shown only to the author. |
| Player (shared) | GET /posts/:id/audio, GET /posts/:id | FR-12, FR-13, FR-18 | Inside every post card. Range requests let the progress bar seek. While playing, it asks for the post every 5 seconds and stops if the post was deleted. |
| Profile photos | GET /photos/:file | FR-04, FR-05 | Plain image files, served without a service. |

## Routes, services and repositories

Each route group has one service, and each service uses the repositories listed. The names are the ones in `class.md` and in the code.

| Route group | Login check | Service | Repositories it uses |
|---|---|---|---|
| /auth | No (changing the password needs a login) | AuthService | SessionRepository, UserRepository |
| /users | Yes | UserService | UserRepository, FollowRepository, PostRepository, PhotoStore |
| /posts | Yes | PostService | PostRepository, AudioRepository, TopicRepository, BookmarkRepository, ReportRepository, LikeRepository |
| /topics | Optional (public, read only) | TopicService | TopicRepository, PostRepository |
| /follows | Yes | FollowService | FollowRepository, UserRepository |
| /bookmarks | Yes | BookmarkService | BookmarkRepository, PostRepository |
| /reports | Yes | ReportService | ReportRepository, PostRepository, UserRepository |
| /search | Yes | SearchService | UserRepository, PostRepository, TopicRepository |
| /notifications | Yes | NotificationService | NotificationRepository |
| /photos | No | none (static files) | none |

AudioRepository reads and writes the audio folder and PhotoStore the photos folder. Every other repository uses the SQLite database. NotificationRepository has no table of its own: it builds the Activity list from the posts and follows tables.

## Notes

- `requireAuth` in `server/src/middleware/auth.js` sits in front of every route group except `/auth`, `/topics` and `/photos`. It calls `AuthService.checkSession()`, which looks the session up through SessionRepository, and answers `401` if nobody is logged in (FR-03, NFR-04). `/topics` uses `optionalAuth` instead, so it works for everyone but still knows who is logged in.
- The `/reports` route lets users report a post with a written reason. Only users with the moderator role can list and resolve reports (`checkModerator()` in ReportService), and the list never shows who made a report.
- When a post is deleted, the row stays as a "post deleted" marker, the audio file is removed from the audio folder, and the post's bookmarks and likes are removed and its open reports closed, in one transaction (the "Deleting a post" section of `class.md`).

## What changed since Sprint 2

| Change | Why |
|---|---|
| Added the /search route group and SearchService | Search (FR-29, backlog B-18) was built with the high-fidelity design. |
| Added the /notifications route group, NotificationService and NotificationRepository | The Activity page and bell (FR-28) came from the high-fidelity design. |
| Added LikeRepository, used by PostService, and the like and listens routes under /posts | Likes and listen counts (FR-26, FR-27) are on every post in the high-fidelity screens. |
| Added PhotoStore, the photos folder and the /photos route | Users can add a profile photo in the high-fidelity profile screen (FR-05). |
| Added the Search, Activity, Settings, Followers / Following and Reports pages | Each has its own screen in the Sprint 2 wireframes. |
| Added the Post card as a shared part | Likes, bookmarks, reports and deleting are the same on every list, so they live in one shared component. |
| /topics changed from "no login check" to "login optional" | The topic list is still public, but a logged-in user should see which posts they liked and bookmarked. |
| /auth now has one route that needs a login | Changing the password (FR-31) was added in Settings. |
| Added GET /posts/:id/download and the allow_downloads column on posts | The instructor asked for a way to let others download a recording (FR-32). Off by default; PostService checks it. |
| Added GET /posts/:id, called by the Player while it plays | The instructor asked what happens when a post is deleted while someone is listening. The delete wins, and the player stops within 5 seconds (FR-18). |
| The planned "Nothing in it is built yet" note was removed | The diagram now describes the working code. |

## Mermaid source

<details>
<summary>Show the Mermaid code for this diagram</summary>

```mermaid
flowchart LR
    subgraph Client["Client: React (browser)"]
        Nav["Navigation bar<br/>(menu and Activity bell)"]
        Login["Login / Sign-up page"]
        Recorder["Recorder page"]
        subgraph Lists["Pages that list posts"]
            Feed["Feed page"]
            Thread["Thread page"]
            Profile["Profile page"]
            TopicsPage["Topics page"]
            BookmarksPage["Bookmarks page"]
            SearchPage["Search page"]
        end
        FollowsPage["Followers / Following page"]
        Activity["Activity page"]
        Settings["Settings page"]
        ReportsPage["Reports page<br/>(moderators)"]
        PostCard["Post card<br/>(like, bookmark, download,<br/>report, delete)"]
        Player["Player"]
    end

    subgraph Server["Server: Express (API server)"]
        subgraph Routes["Routes"]
            AuthR["/auth"]
            PostsR["/posts"]
            UsersR["/users"]
            TopicsR["/topics"]
            FollowsR["/follows"]
            BookmarksR["/bookmarks"]
            ReportsR["/reports"]
            SearchR["/search"]
            NotifR["/notifications"]
            PhotosR["/photos<br/>(static files)"]
        end
        MW["Auth check (middleware)<br/>AuthService.checkSession()"]
        subgraph Services["Services"]
            AuthS["AuthService"]
            UserS["UserService"]
            PostS["PostService"]
            TopicS["TopicService"]
            FollowS["FollowService"]
            BookmarkS["BookmarkService"]
            ReportS["ReportService"]
            SearchS["SearchService"]
            NotifS["NotificationService"]
        end
        subgraph Repositories["Repositories"]
            SessionRepo["SessionRepository"]
            UserRepo["UserRepository"]
            PostRepo["PostRepository"]
            TopicRepo["TopicRepository"]
            FollowRepo["FollowRepository"]
            BookmarkRepo["BookmarkRepository"]
            LikeRepo["LikeRepository"]
            ReportRepo["ReportRepository"]
            NotifRepo["NotificationRepository"]
            AudioRepo["AudioRepository"]
            PhotoStore["PhotoStore"]
        end
    end

    subgraph Storage["Storage"]
        DB[("SQLite database")]
        Audio[("Audio folder")]
        Photos[("Photos folder")]
    end

    Nav --> AuthR
    Nav -->|bell| NotifR
    Login --> AuthR
    Settings -->|change password| AuthR
    Recorder --> PostsR
    Recorder --> TopicsR
    Feed --> PostsR
    Thread --> PostsR
    Thread -->|opens for reply| Recorder
    Profile --> UsersR
    Profile --> FollowsR
    TopicsPage --> TopicsR
    BookmarksPage --> BookmarksR
    SearchPage --> SearchR
    FollowsPage --> UsersR
    FollowsPage --> FollowsR
    Activity --> NotifR
    ReportsPage --> ReportsR
    Lists -.->|show posts with| PostCard
    PostCard --> PostsR
    PostCard --> BookmarksR
    PostCard --> ReportsR
    PostCard -.->|uses| Player
    Player -->|audio, checks the post| PostsR
    Client -.->|profile photos| PhotosR

    AuthR -->|no login check| AuthS
    TopicsR -->|login optional| TopicS
    PostsR --> MW
    UsersR --> MW
    FollowsR --> MW
    BookmarksR --> MW
    ReportsR --> MW
    SearchR --> MW
    NotifR --> MW
    PhotosR -->|public| Photos

    MW -.->|checkSession| AuthS
    MW --> UserS
    MW --> PostS
    MW --> FollowS
    MW --> BookmarkS
    MW --> ReportS
    MW --> SearchS
    MW --> NotifS

    AuthS --> SessionRepo
    AuthS --> UserRepo
    UserS --> UserRepo
    UserS --> FollowRepo
    UserS --> PostRepo
    UserS --> PhotoStore
    PostS --> PostRepo
    PostS --> AudioRepo
    PostS --> TopicRepo
    PostS --> BookmarkRepo
    PostS --> ReportRepo
    PostS --> LikeRepo
    TopicS --> TopicRepo
    TopicS --> PostRepo
    FollowS --> FollowRepo
    FollowS --> UserRepo
    BookmarkS --> BookmarkRepo
    BookmarkS --> PostRepo
    ReportS --> ReportRepo
    ReportS --> PostRepo
    ReportS --> UserRepo
    SearchS --> UserRepo
    SearchS --> PostRepo
    SearchS --> TopicRepo
    NotifS --> NotifRepo

    SessionRepo --> DB
    UserRepo --> DB
    PostRepo --> DB
    TopicRepo --> DB
    FollowRepo --> DB
    BookmarkRepo --> DB
    LikeRepo --> DB
    ReportRepo --> DB
    NotifRepo --> DB
    AudioRepo --> Audio
    PhotoStore --> Photos
```

</details>
