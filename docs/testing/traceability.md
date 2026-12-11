# Traceability: requirements to tests

This page links every requirement in [requirements.md](../requirements.md) (32 functional requirements, FR-01 to FR-32, and 8 non-functional requirements, NFR-01 to NFR-08) to the test or check that covers it, and gives the result.

## How to read this page

Results come from four sources:

- **API** is one of the 23 automated tests in `server/test/api.test.js`, run with `npm test`. The numbers are listed in the last section. Result on 8 December 2026: **23 of 23 pass**. Tests 18 to 23 were added on 8 December to cover gaps found by the coverage run (see [coverage.md](coverage.md)).
- **T** is one of the 68 browser tests T01 to T68 in [test-results.md](test-results.md). They were run in a real Chrome browser that a script drove (see [test-results.md](test-results.md)). T01 to T65 were run on 7 December 2026 against `main`, and T66 to T68 on 8 December 2026.
- **Inspection** is a check of the code or a script run for requirements that a normal test cannot show.
- **User testing** (issue #139) was not run, so it gives no results here.

| Result | Meaning |
|--------|---------|
| Passed | Every part of the requirement has a test or check that passed. |
| Passed after fix | A test failed first. We fixed the code and ran it again, and it passed. |
| Partly tested | Some parts have a test. The Notes column says which part does not. |
| Not tested | No test or check yet. The Notes column says why. |

## Summary

| | Passed | Passed after fix | Partly tested | Not tested | Total |
|---|---|---|---|---|---|
| Functional (FR) | 27 | 2 | 3 | 0 | 32 |
| Non-functional (NFR) | 3 | 0 | 4 | 1 | 8 |

## Functional requirements

| ID | Requirement | API | Browser tests | Result | Notes |
|----|-------------|-----|---------------|--------|-------|
| FR-01 | Create an account (unique username and email, password of 8+ characters) | 1, 18 | T01 to T08 | Passed | |
| FR-02 | Log in with username or email, stay logged in | 2, 19 | T09 to T12, T14, T58, T59 | Passed | |
| FR-03 | Log out; pages that need an account send you to Log in | 2 | T13, T14 | Passed after fix | T14 failed: after Log in the app opened the feed, not the page asked for. Fixed in PR #159 and retested. |
| FR-04 | Profile page: name, photo, bio, follower counts, original posts | 9 | T41, T49 | Passed | |
| FR-05 | Edit your own name, photo and bio, and nobody else's | 9, 20 | T41 to T46 | Passed | |
| FR-06 | Record from the microphone, and explain what to do if permission is refused or there is no microphone | | T15, T66, T67 | Passed | T66 blocks the microphone and the page says how to allow it. T67 has no microphone connected and the page says none was found. |
| FR-07 | Recording shows the time and the 5-minute limit, stops at 5:00, and Post is disabled under 30 seconds | | T15, T16, T19, T65 | Passed after fix | T19 failed: after a quick double tap the length kept counting. Fixed in PR #159 and retested. |
| FR-08 | Before publishing: listen, record again or discard | | T17, T18 | Partly tested | Re-record (T17) and cancel (T18) are tested. Listening to the preview has no test of its own. |
| FR-09 | An original post needs a title and 1 to 3 topics; a reply needs neither | 4 | T20 to T23, T25, T26, T29 | Passed | |
| FR-10 | The server refuses recordings that are too short, too long, too big or the wrong format, and says why | 4 | T16 | Passed | |
| FR-11 | Delete your own posts and replies; the server refuses anyone else | 16 | T39 | Passed | |
| FR-12 | Player: play, pause, draggable progress bar, times | 7 | T30, T31 | Passed | |
| FR-13 | Playback speed 0.5x to 2x, kept after refresh | | T32, T55 | Passed | |
| FR-14 | Reply by voice to any post or reply that is not deleted | 5 | T29 | Passed | |
| FR-15 | Thread page shows every reply under the post it answers, at any depth | 6 | T27 | Passed | |
| FR-16 | Each post shows who recorded it, its length, its reply count and (for the original) its title | 6 | T27 | Passed | |
| FR-17 | Collapse and expand a branch, with the hidden count | | T28 | Passed | |
| FR-18 | A deleted post leaves a "post deleted" marker so replies keep their place | 16, 17 | T39, T40 | Passed | |
| FR-19 | Fixed list of topics; each topic page lists its posts, newest first | 9 | T51 | Passed | |
| FR-20 | Follow and unfollow, but not yourself | 8, 21 | T47, T48 | Passed | |
| FR-21 | Home feed: original posts only, followed users first, then newest first | 8 | T26, T47 | Passed | |
| FR-22 | Bookmark and unbookmark; a private Bookmarks page, newest first | 10 | T36 | Passed | |
| FR-23 | Copy a link to any post; the link opens its thread with that recording highlighted | 6 | T35 | Partly tested | The link is copied and opens the thread (T35, API 6). The highlight on the linked recording has no test. |
| FR-24 | Data is still there after a refresh or a server restart | | T58, T59, T60 | Passed | |
| FR-25 | From a selected post, move to the post it answers and to its replies | | T68 | Passed | The buttons for the reply, "Post it answers" and the next reply each select the right post. "Post it answers" is greyed out on the original post. |
| FR-26 | Like and unlike once per post; every post shows its likes | 11 | T34 | Passed | |
| FR-27 | Every post shows its listen count; +1 the first time you play it | 11 | T33 | Passed | |
| FR-28 | Activity page with replies and new followers, a bell dot, and optional browser notifications | 13 | T52 | Partly tested | The Activity list and the bell are tested. The browser pop-up notification has no test. |
| FR-29 | Search users, post titles and topics (up to 50 characters) | 12 | T50 | Passed | |
| FR-30 | Report a post with a reason of 5 to 500 characters; only moderators see and resolve reports | 14, 22 | T38, T56, T57 | Passed | |
| FR-31 | Change password with the current one; other sessions are logged out | 3 | T53, T54 | Passed | |
| FR-32 | "Allow downloads" is off by default; others can download only when it is on; the author always can | 15 | T24, T25, T37 | Passed | |

## Non-functional requirements

| ID | Requirement | Check | Result | Notes |
|----|-------------|-------|--------|-------|
| NFR-01 | At least 3 new testers record and publish a post in under 3 minutes, without help | User testing, 11 December | Partly tested | Three people outside the team each signed up, recorded and published a post, then answered an anonymous form (Section 5). The tasks were not timed, so the 3-minute limit is not verified. |
| NFR-02 | Usable from 360 px to 1440 px without sideways scrolling | T01 to T68 | Partly tested | All browser tests used one width, 430 px. 360 px and 1440 px were not tested. |
| NFR-03 | Everything works by keyboard alone, has a text label, and does not rely on color alone | T31, T38, T63 | Partly tested | Keyboard use was checked on the progress bar (T31), closing a dialog with Esc (T38) and Skip to content (T63, which failed first and was fixed in PR #159). A full keyboard-only walk through the app and a screen reader test were not done. |
| NFR-04 | Passwords stored only as hashes; the server checks login and ownership before every change | Inspection, API 2, 10, 14, 16, 19, 22 | Passed | `server/src/services/AuthService.js` hashes passwords with scrypt and a random salt. The API tests show the server refuses logged-out requests (2), expired sessions (19), other people's bookmarks (10), non-moderators (14, 22) and deleting someone else's post (16). |
| NFR-05 | Feed of 20 posts under 2 s; thread of 100 replies under 3 s | `npm run perf` | Passed | Feed median 1.5 ms (slowest 3.1 ms); thread median 2.6 ms (slowest 6.7 ms). The numbers are in Section 4.5 of the report. |
| NFR-06 | No reply saved without a valid parent; a failed upload leaves no half-saved post or orphaned audio | API 4, 5, 23 | Passed | API 4 checks that refused uploads leave no audio file. API 5 checks that a reply to a post that does not exist is refused (404). API 23 makes the save fail on purpose, for a post and for a reply, and checks that the user gets an error message, no audio file is left, and no post or reply is saved. |
| NFR-07 | Every feature works in current Chrome and Edge on Windows | T01 to T68 | Partly tested | All browser tests used Google Chrome. Edge was not tested, and the operating system was not recorded. |
| NFR-08 | A new team member can get the project running in under 15 minutes from the README | | Not tested | Nobody has timed a fresh setup from the README. The README steps are short (install Node 22.12 or newer, `npm install`, `npm run dev`). |

## Failed tests and fixes

| ID | What went wrong | Requirement | Result |
|----|-----------------|-------------|--------|
| T14 | After being sent to Log in from Bookmarks, logging in opened the feed instead of Bookmarks. | FR-03 | Fixed in PR #159, retest passed |
| T19 | After a quick double tap on the microphone and Stop, the length kept counting. | FR-07 | Fixed in PR #159, retest passed |
| T63 | Pressing Enter on "Skip to content" showed "This page does not exist." | NFR-03 | Fixed in PR #159, retest passed |

## What is not fully tested, and what we will do

- **FR-08** (listen to the preview), **FR-23** (highlight on the linked recording) and **FR-28** (browser pop-up notification): the main part works, but one part has no test.
- **NFR-01**: three new users published a post on 11 December, but nobody timed them. A timed session with the script in `uat-test-cases.md` would complete it.
- **NFR-02**, **NFR-03** and **NFR-07** were only tested in one browser at one width, so we do not claim more than that.
- **NFR-08** needs someone who has not seen the project to follow the README with a timer.

## Automated tests (`npm test`, 23 of 23 pass)

| # | Test name |
|---|-----------|
| 1 | FR-01: register checks the password, username and email |
| 2 | FR-02 and FR-03: log in by username or email, log out ends the session |
| 3 | FR-31: change password checks the old one and logs out other devices |
| 4 | FR-09 and FR-10: publishing checks title, topics, length, size and format |
| 5 | FR-14: replies link to the exact post they answer, at any depth |
| 6 | FR-15, FR-16 and FR-23: any post opens the whole tree with reply counts |
| 7 | FR-12: audio is served, including byte ranges for seeking |
| 8 | FR-20 and FR-21: follow rules and feed order |
| 9 | FR-04, FR-05 and FR-19: profile, editing and topic pages |
| 10 | FR-22: bookmarks are private and newest first |
| 11 | FR-26 and FR-27: likes and listens are real counts |
| 12 | FR-29: search finds users, post titles and topics |
| 13 | FR-28: notifications show replies to my posts and new followers |
| 14 | FR-30: reports, and only moderators can list them |
| 15 | FR-32: downloads are off by default and only the author can turn them on |
| 16 | FR-11 and FR-18: only the author deletes; the marker keeps the tree |
| 17 | FR-18: deleted while listening, the player can see that a post was deleted |
| 18 | FR-01: usernames must be 3 to 30 letters, numbers, dots or underscores |
| 19 | FR-02: an expired session is refused and removed |
| 20 | FR-05: a profile photo can be added and removed, and only images are accepted |
| 21 | FR-20: unfollowing removes the follow |
| 22 | FR-30: a moderator sees open reports and marks them resolved |
| 23 | NFR-06: if saving fails, the audio file is removed and no post or reply is left |
