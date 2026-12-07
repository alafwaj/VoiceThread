# Wireframes and designs

> **Status:** Sprint 3, final. High-fidelity designs for every screen, plus the matching grey wireframes.
> **Owner:** Rayyan (Package 4).

All screens were drawn in Figma at 412 by 917 pixels, the size of a phone, and exported as PNG files. The website was built to match the designs in [designs/](designs/).

| Figma file | Link |
|---|---|
| Designs (final, high fidelity) | https://www.figma.com/design/w8bOHgjgPjFQKqpiI7TYk8/Designs |
| Wireframes (grey) | https://www.figma.com/design/CKYiVGtwJllHe7USKXzevC/Wireframes |
| Clickable prototype of the wireframes | https://www.figma.com/proto/CKYiVGtwJllHe7USKXzevC/Wireframes?node-id=12-902&starting-point-node-id=12%3A902 |

## Folders

| Folder | What is in it |
|---|---|
| [designs/](designs/) | The 29 final screens in the app's colours: a red accent, navy play buttons and waveforms, grey dividers and the Poppins font. |
| [grey/](grey/) | The 28 matching wireframes in grey. Each one has the same number as its design, so `grey/04-home-feed.png` matches `designs/04-home-feed.png`. There is no grey 16, because Random thread was only drawn in high fidelity. |
| [archive-sprint-2/](archive-sprint-2/) | The Sprint 2 versions: 9 main screens and the first 25 grey screens, plus the grey Discover screen (`grey/26-discover.png`), which was dropped in Sprint 3. |
| [archive-sprint-1/](archive-sprint-1/) | The Sprint 1 low-fidelity wireframes. |
| `user-flow.png` | How the screens connect, drawn in Sprint 2. |

## Final designs

The screens are numbered in the order a user moves through the app.

| # | Screen | File in `designs/` | Requirements |
|---|---|---|---|
| 1-3 | Welcome, Log in, Sign up | `01-welcome.png`, `02-log-in.png`, `03-sign-up.png` | FR-01, FR-02 |
| 4 | Home feed | `04-home-feed.png` | FR-21, FR-22, FR-23, FR-26, FR-27 |
| 5 | Thread view | `05-thread-view.png` | FR-12, FR-13, FR-15 to FR-18, FR-25 |
| 6 | More actions menu | `06-more-actions-menu.png` | FR-11, FR-22, FR-30 |
| 7-9 | Record a post, Review recording, 5-minute limit reached | `07-record-a-post.png`, `08-review-recording.png`, `09-review-recording-limit-reached.png` | FR-06, FR-07, FR-08, FR-09, FR-10 |
| 10-11 | Confirm publish, Post published | `10-confirm-publish.png`, `11-post-published.png` | FR-09, FR-32 |
| 12 | Record a reply | `12-record-a-reply.png` | FR-14 |
| 13 | Deleted while listening | `13-deleted-while-listening.png` | FR-11, FR-18 |
| 14 | Report a post | `14-report-a-post.png` | FR-30 |
| 15-17 | Topics, Random thread, Search | `15-topics.png`, `16-random-thread.png`, `17-search.png` | FR-19, FR-29 |
| 18 | Activity | `18-activity.png` | FR-28 |
| 19-20 | Side menu, Bookmarks | `19-side-menu.png`, `20-bookmarks.png` | FR-22 |
| 21-25 | Settings, Edit profile, Change password, Terms of service, Privacy policy | `21-settings.png` to `25-privacy-policy.png` | FR-03, FR-05, FR-13, FR-31 |
| 26-29 | Your profile, someone else's profile (not following and following), Followers | `26-user-profile.png` to `29-followers.png` | FR-04, FR-05, FR-20 |

## Changes since Sprint 2

- Every screen now has a high-fidelity design. In Sprint 2 only 9 screens did, and Recording and Topics were still grey.
- New screens for the instructor's Phase 2 feedback: Post published, Deleted while listening, and the Allow downloads switch on the review and confirm screens (FR-32).
- New screens: the More actions menu, Report a post and Random thread.
- The grey wireframes were redrawn to match, with the same numbering. Log in and sign up use a username or email and a password only, with no Google option.

## Designed but not built

A few parts of the designs were not built because they are not in the requirements: the voice bio and changing your username on Edit profile, the Random thread page, notifications for likes, Follow back and Mark all read on Activity, the icons next to Posts on your profile, and the extra topics on the Topics page. The website has the nine topics from the requirements, and its sound-wave tab opens Topics.

Two screens were built differently from the design. Confirm publish is a box over the review screen instead of a separate page, because the title and topics are already filled in there. The bio on Edit profile allows 300 characters instead of the 150 shown in the design.

## Screen previews

| | | |
|---|---|---|
| ![Welcome](designs/01-welcome.png) | ![Home feed](designs/04-home-feed.png) | ![Thread view](designs/05-thread-view.png) |
| ![Record a post](designs/07-record-a-post.png) | ![Review recording](designs/08-review-recording.png) | ![Confirm publish](designs/10-confirm-publish.png) |
| ![Activity](designs/18-activity.png) | ![Settings](designs/21-settings.png) | ![Your profile](designs/26-user-profile.png) |
