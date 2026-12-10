# User testing: test cases

We need at least 3 people who have never used VoiceThread to try it out. Yousif and Layla run the sessions together, and the results go in `docs/testing/uat-results.md`.

Each test is a small task we read out to the tester. We don't tell them which button to press, because we want to see if someone new can work it out on their own.

## Setting up

Before each tester comes, make sure that:

- the app is running in Chrome or Edge on the demo laptop and the microphone works
- the team account has at least 3 posts in different topics
- one of those posts has replies three levels deep (a reply to a reply to a reply)
- one post has "Allow downloads" turned on
- the tester is logged out and the browser is on the Welcome page
- someone has a phone ready to time test 4
- before the first tester only: copy the `server/data` and `server/uploads` folders somewhere safe (for example to the Desktop). The app has no way to delete an account, so this is how we remove the testers' accounts and recordings afterwards

## Before starting

Read this to the tester:

"Thanks for helping us test VoiceThread. It's a voice-based social app we made for our course. We're testing the app, not you, so you can't get anything wrong. Try to say what you're thinking as you go. We'll take notes, but we won't record you and your name won't be in our report. You'll record a short voice post, and we'll delete your account and recordings afterwards. You can stop whenever you want. Is that okay?"

Note down that they agreed and the date. In the results, call them Tester A, B and C instead of using their names.

## During the tests

Read each task as it's written. Try not to help. If they're really stuck for about a minute, give a small hint and write down what you said. Also note anything that confuses them, even if they get there in the end.

For each test, mark one of:

- Pass: they did it on their own
- Help needed: they did it after a hint
- Fail: they couldn't do it

## Main tests

Every tester does these. They take about 25 minutes.

| Test | What we say | What should happen | Linked to |
|---|---|---|---|
| 1 | "Make your own account." | They sign up and end up on the home feed. If they make a mistake, the red message tells them what to fix. | US-01, FR-01 |
| 2 | "Find a post you like and listen to it. Skip to the middle, then make it play faster." | It plays, they can skip ahead and pick a faster speed. The listen count goes up by one. | US-06, FR-12, FR-13, FR-27 |
| 3 | "Refresh the page. Is your speed still picked?" | The speed they chose is still selected. | FR-13 |
| 4 | Timed: "Record a voice post of at least 30 seconds about anything, give it a title and a topic, and post it." Start timing once you finish reading. | They post it in under 3 minutes without help, and listen back before posting. | US-03, US-04, NFR-01 |
| 5 | "Now try posting a recording that's only about 10 seconds long." | They can't post it, and the screen says it has to be at least 30 seconds. | FR-07, FR-10 |
| 6 | "Open the conversation with the most replies. Who answered who?" | They open the thread and can tell which reply answers which post. | US-08, FR-15, FR-16 |
| 7 | "Reply with your voice to one of the replies, not the first post. Your reply has to be at least 30 seconds long." | Their reply shows up right under the reply they picked, and its reply count goes up. | US-07, FR-14 |
| 8 | "Hide the replies under one part of the conversation, then show them again." | The replies hide, it says how many are hidden, and they come back. | US-09, FR-17 |
| 9 | "Follow the person whose post you listened to first, then go back to the home feed." | The button changes to Following, and that person's posts are now at the top of the feed. | US-11, FR-20, FR-21 |
| 10 | "Save a post so you can come back to it later. Where can you find it?" | They bookmark it and find it on the Bookmarks page. | US-12, FR-22 |
| 11 | "Delete the post you made earlier." | It asks them to confirm and the post is deleted. Delete only shows on their own posts, not on anyone else's. | US-05, FR-11 |

## Extra tests

Only if there's time left, about 10 more minutes.

| Test | What we say | What should happen | Linked to |
|---|---|---|---|
| 12 | "Find all the posts about a topic you're into." | They open Topics and pick one, and the newest posts are at the top. | US-10, FR-19 |
| 13 | "Search for our team account." | It shows up in the results under People. | FR-29 |
| 14 | "Copy a link to a reply and open it in a new tab." | The conversation opens with that reply highlighted. | US-12, FR-23 |
| 15 | "Add a short bio and change your display name." | The changes save and are still there after a refresh. | US-02, FR-05 |
| 16 | One of us replies to their post first, then: "Has anyone answered you?" | They notice the bell and find the reply in Activity. | FR-28 |
| 17 | "Report a post as if it was spam." | The report goes through and they see a confirmation. | FR-30 |
| 18 | "Like a post, then change your mind." | The like goes on and off, and the number changes each time. | FR-26 |
| 19 | "Download the recording that allows downloads." | The file downloads. Posts that don't allow it have no download option. | FR-32 |
| 20 | "Change your password, log out, then log back in." | The new password works and the old one doesn't. | FR-31, FR-02, FR-03 |

## Questions at the end

1. From 1 (really hard) to 5 (really easy), how easy was it to use?
2. What was the most confusing part?
3. What did you like the most?
4. Was there anything you expected to find but couldn't?

## Results sheet

One for each tester.

Tester: ____ Date: ____ Device and browser: ____ Agreed to take part: ____

| Test | Result | Time | Notes |
|---|---|---|---|
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |
| 6 | | | |
| 7 | | | |
| 8 | | | |
| 9 | | | |
| 10 | | | |
| 11 | | | |
| 12 to 20 | | | |

Ease of use (1 to 5): ____

Most confusing part: ____

Liked most: ____

Couldn't find: ____

## Afterwards

- After the last tester, stop the server and put back the `server/data` and `server/uploads` folders we copied before the first tester. This removes the testers' accounts and recordings, like we promised them.
- Every Fail or Help needed goes to Rayyan as something to fix (B-22), with the test number.
- NFR-01 only passes if all 3 testers finish test 4 in under 3 minutes without help.
