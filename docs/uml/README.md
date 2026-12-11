# UML diagrams

UML diagrams of VoiceThread. The use case, class and component diagrams are written in Mermaid, so GitHub draws them when you open each file. The final sequence diagrams are draw.io images. Every diagram is built from `docs/requirements.md` and `docs/design.md` and uses the same names, numbers and IDs.

The class and component diagrams and the seven final sequence diagrams match the code as built in Sprint 3. The three Mermaid sequence diagrams are the Sprint 2 versions, kept to show the design before it was built.

| Diagram | File | What it shows | Covers |
|---|---|---|---|
| Use case | [use-case.md](use-case.md) | Who uses the app and what they can do | US-01 to US-12 |
| Class | [class.md](class.md) | The stored data with its methods (including Report, Session and Like), the conversation tree (TreeNode), and every service and repository on the API server, updated to the final code in Sprint 3 | Design sections 3 and 4, FR-01 to FR-31 |
| Component | [component.md](component.md) | The pages, the route groups they call, the login check, the services and repositories, and where data and audio are stored | FR-01 to FR-25, NFR-04 |
| Sequence: publish an original post | [sequence-create-post.md](sequence-create-post.md) | Recording, the checks, and saving the audio and the post | US-03, US-04, FR-06 to FR-10 |
| Sequence: reply with voice | [sequence-reply.md](sequence-reply.md) | How a reply is checked and linked to the post it answers | US-07, FR-09, FR-10, FR-14 |
| Sequence: load a thread | [sequence-load-thread.md](sequence-load-thread.md) | How a whole conversation is loaded, built into a tree, and played | US-08, FR-15, FR-16, FR-18, FR-23 |
| Sequence (final): log in | [sequence-01-log-in.png](sequence-01-log-in.png) | Checking the password against the stored hash and creating the session cookie | US-01, FR-02, NFR-04 |
| Sequence (final): home feed | [sequence-02-home-feed.png](sequence-02-home-feed.png) | The login check on every protected request, then the feed with followed users first, 20 posts a page | US-11, FR-03, FR-21 |
| Sequence (final): listen to a post | [sequence-03-listen.png](sequence-03-listen.png) | Adding a listen and sending the audio so the player can play and seek | US-06, FR-12, FR-13, FR-27 |
| Sequence (final): open a conversation | [sequence-04-open-thread.png](sequence-04-open-thread.png) | Loading every post with the same root and building the tree on the server | US-08, US-09, FR-15 to FR-18 |
| Sequence (final): reply with voice | [sequence-05-reply.png](sequence-05-reply.png) | Checking the parent post and the recording, saving the audio and the reply, and removing the audio again if the save fails | US-07, FR-10, FR-14, NFR-06 |
| Sequence (final): publish an original post | [sequence-06-publish-post.png](sequence-06-publish-post.png) | Checking the recording, title and topics, then saving the audio, the post and its topics | US-03, US-04, FR-09, FR-10, NFR-06 |
| Sequence (final): delete my own post | [sequence-07-delete-post.png](sequence-07-delete-post.png) | The author check, the "post deleted" marker, and deleting the recording | US-05, FR-11, FR-18 |

The architecture diagram is in section 2 of `docs/design.md`. The sequence diagrams use its four parts: the web interface, the API server, the SQLite database and the audio folder.

The seven final sequence diagrams were drawn in Sprint 3 from the code in `server/src`, so every route, method name and error message in them matches the app as built. Their editable source is [voicethread-sequence.drawio](voicethread-sequence.drawio), with one page per diagram (open it at app.diagrams.net). The three older files (`sequence-create-post.md`, `sequence-reply.md` and `sequence-load-thread.md`) stay as the Sprint 2 versions, which show the design before it was built. Following, bookmarks, search, reports and notifications have no diagram of their own because they follow the same route, service, repository and database pattern.

## Not drawn

The activity diagrams planned in Sprint 1 were not drawn, because the seven final sequence diagrams show the same flows step by step.

## Points to settle in Sprint 2

Drawing the diagrams showed a few places where the documents disagree or leave something open. The diagrams follow the requirements where the two disagree.

1. Logging in: section 3 of the design says the email is used to log in, while FR-02 says the username or the email. The diagrams follow FR-02.
2. Building the tree: design section 4 says "the app" groups the posts into a tree without saying which part. The thread diagram puts this on the server. Settled in Sprint 2: PostService.getThread builds the tree on the server (see class.md).
3. Length of a recording: FR-10 says the server refuses recordings under 30 seconds or over 5 minutes, but nothing says yet how the server measures the length. This belongs to backlog item B-05.
4. Opening a thread without an account: the requirements do not say whether someone who is not logged in can view a thread, for example from a shared link.
5. API addresses: the sequence diagrams describe each request in plain words because the API addresses are not designed yet. Settled in Sprint 2: the routes are listed in component.md.
