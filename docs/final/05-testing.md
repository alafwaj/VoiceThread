# 5. Verification and Validation

Verification asks whether we built VoiceThread right: does it do what [requirements.md](../requirements.md) says? Validation asks whether we built the right thing: can real people use it? This section covers both. The full plan is in [test-plan.md](../testing/test-plan.md), every requirement and its result is in [traceability.md](../testing/traceability.md), and the test-by-test tables are in [test-results.md](../testing/test-results.md).

## 5.1 How we tested

| Level | What it checks | Size | Result |
|-------|----------------|------|--------|
| Automated API tests | Server rules, called the same way the browser calls them | 23 tests | 23 of 23 pass |
| Coverage | Which server code the API tests run | 34 source files | 99.60% of lines |
| Browser tests | What a person sees and does, in Chrome at 430 px | 68 tests | 65 passed first time, 3 failed and were fixed |
| Performance script | NFR-05: feed and long thread | 2 requests | Both far under the limits |
| Code inspection | NFR-04 and the cleanup behind NFR-06 | 2 checks | Passed |
| User testing | NFR-01: new people can record and publish a post | 3 people outside the team, 11 December | All 3 recorded and published; time not measured |

## 5.2 Automated API tests and coverage

The tests are in `server/test/api.test.js` and run with `npm test`. Each one is named after the requirement it checks, for example `FR-30: reports, and only moderators can list them`. They use a temporary database and temporary folders, so they never touch real data. Amin wrote the first 17 with the server.

We ran the tests with Node's coverage tool to find code that no test had reached. The first run showed real gaps, so we added six tests.

| | Before (17 tests) | After (23 tests) |
|---|---|---|
| Lines | 95.96% | 99.60% |
| Branches | 79.26% | 83.73% |
| Functions | 90.32% | 96.77% |

The gaps and the tests we added:

| Gap | Requirement | New test |
|---|---|---|
| A moderator listing and resolving reports had never run | FR-30 | 22 |
| Unfollowing had never run | FR-20 | 21 |
| Profile photos had never run (0% of that code's functions) | FR-05 | 20 |
| Bad usernames were never refused in an API test | FR-01 | 18 |
| Deleting an expired session had never run | FR-02 | 19 |
| The cleanup after a failed save had never run | NFR-06 | 23 |

Test 23 makes the database step fail on purpose and checks that the user gets an error, no audio file is left behind and no post or reply is saved. All six new tests passed the first time, so they found no new bug. They protect rules that had no test before. To make sure they can fail, we broke the code on purpose in four places (no audio cleanup, unfollow doing nothing, any member allowed to resolve reports, any file type accepted as a photo). Each break made exactly one new test fail.

Coverage also showed one function that nothing calls (`findFollowedIds` in `FollowRepository.js`) and one that only a script calls (`setRole`). The remaining uncovered code is the part of `app.js` that serves the built interface.

## 5.3 Browser tests

Coverage only measures the server, so we tested the interface in a real browser. We ran 68 tests, T01 to T68, in Google Chrome at 430 px width, with a script that drives the browser, on a new database with four test accounts. Each test has an action, an expected result and the result we saw. Error messages in the results are copied from the screen. T66 to T68 were added for requirements that had no test (FR-06 and FR-25).

65 tests passed the first time and 3 failed. We fixed all three in pull request #159 and ran them again.

| Test | Problem found | Requirement | Fix |
|------|---------------|-------------|-----|
| T14 | After being sent to Log in from Bookmarks, logging in opened the feed instead of Bookmarks | FR-03 | Log in now returns to the page saved before the redirect |
| T19 | After a quick double tap on the microphone and Stop, the length on the review screen kept counting up | FR-07 | A second tap while the microphone is starting is ignored |
| T63 | Pressing Enter on "Skip to content" showed "This page does not exist" | NFR-03 | The link moves the focus without changing the address |

## 5.4 Requirements and results

[traceability.md](../testing/traceability.md) lists all 32 functional and 8 non-functional requirements with the test that covers each and its result.

| | Passed | Passed after fix | Partly tested | Not tested | Total |
|---|---|---|---|---|---|
| Functional (FR) | 27 | 2 | 3 | 0 | 32 |
| Non-functional (NFR) | 3 | 0 | 4 | 1 | 8 |

The requirements that are not fully tested:

- **FR-08** (before publishing: listen, re-record or discard): re-recording and cancelling are tested, listening to the preview has no test of its own.
- **FR-23** (copy a link to a post): the link is copied and opens the thread, but the highlight on the linked recording has no test.
- **FR-28** (Activity page): the list and the bell are tested, the browser pop-up notification is not.
- **NFR-02, NFR-03, NFR-07:** tested in one browser at one width only, so we do not claim more than that. A full keyboard-only walk and a screen reader test were not done, and Edge was not tested.
- **NFR-01:** three new users recorded and published a post in the user testing on 11 December, but we did not time them, so the 3-minute limit is not shown.
- **NFR-08** (a new team member can start the project from the README in 15 minutes): nobody has timed it.

The non-functional requirements that passed:

- **NFR-04 (security):** passwords are stored only as scrypt hashes with a random salt (`AuthService.js`), and API tests show that the server refuses logged-out requests, expired sessions, other people's bookmarks, non-moderators and deleting someone else's post.
- **NFR-05 (speed):** a feed of 20 posts took a median of 1.5 ms (slowest 3.1 ms) against a limit of 2 s. A thread of 100 replies took a median of 2.6 ms (slowest 6.7 ms) against a limit of 3 s.
- **NFR-06 (reliability):** refused uploads leave no audio file, a reply to a post that does not exist is refused, and test 23 shows that a failed save leaves nothing behind.

## 5.5 User testing

NFR-01 says at least 3 people who have never used the app must be able to record and publish a post in under 3 minutes without help. Layla wrote the test cases for this in `uat-test-cases.md`: 11 main tasks that take about 25 minutes, 9 extra tasks, a consent script and a results sheet. Test 4 is the timed one. Testers are told what we record and that their accounts and recordings will be deleted afterwards. Because the app has no way to delete an account, we planned to back up the data folders before the first tester and put them back after the last one.

We could not book full sessions before the deadline, so on 11 December we ran a shorter version. Three people who had never used VoiceThread used the website on their own laptops: they signed up, recorded and published a post, and listened to and followed a conversation. Afterwards each one filled in an anonymous online form with ten questions about first impressions, signing up, recording, listening, following a conversation and speed. We did not follow the full script or time the tasks, so NFR-01 is "Partly tested": all three published a post, but we cannot show it took under 3 minutes.

| Question | Answers (3 people) |
|---|---|
| Clear what the site does within 10 seconds | Very clear (2), mostly clear (1) |
| Signing up, allowing the microphone and posting a first recording | Very easy (2), somewhat easy (1) |
| The recording screen (start, re-record, preview, post) | Intuitive and reliable (3) |
| Lag, cut-offs or poor audio quality | None (3) |
| Playback controls (speed, pause, skip) | Very helpful (2), somewhat helpful (1) |
| Following who replies to whom | Very easy (2), somewhat easy (1) |
| Text and visual context next to the audio | The right balance (3) |
| Speed of the site | Fast throughout (2), acceptable with minor slowdowns (1) |

What they told us, and what we did:

| Person | Device | What they said | What we did |
|---|---|---|---|
| User 1 | Laptop | Liked it and found no bugs, but loading was slow at some stages and not consistent. | Not changed. Our server timings (NFR-05) are far under the limits, so the next step is to measure loading in the browser itself. |
| User 2 | MacBook, Chrome | Everything worked: the layout was clear and the buttons, microphone and playback all worked. Expected direct messages, possibly voice only, and would like a dark mode. | Not built. Both are new features, kept as ideas for a later version. |
| User 3 | Chrome | No issues and nothing frustrating. | Nothing needed. |

No tester found a bug, which agrees with the browser tests. The sessions were on the last day, so no change to the website came from them. Three people is enough to find large problems but not to show that most users succeed.

## 5.6 What testing found, and what we would do next

Testing found three real bugs in the interface (T14, T19 and T63) and six server rules that no test had checked. All of them are now fixed or covered. Coverage also pointed to code that nothing uses.

Limits of our testing:

- The browser tests used one browser at one width, so they do not show that Edge or other screen sizes work.
- Coverage shows that code ran, not that it is right, and it does not cover the interface.
- The browser tests are not part of `npm test`, so they only run when someone repeats them.
- Only three users outside the team tested the website, on one day, with no timing.

If we had more time, we would run the full timed user testing earlier in the sprint, because it is the only way to check NFR-01 and its results could still change the design. We would make the browser tests part of the automatic test run so that they run on every change, and we would repeat them in Edge and at the widest and narrowest screen sizes.
