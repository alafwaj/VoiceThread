# VoiceThread test results

Section 5 of the final report. Tested on 7 December 2026 against the final code on `main`. T66 to T68 were added on 8 December.


## How we tested

We tested the final code from the main branch (after pull request #152) on 7 December 2026. The server ran with a new, empty database, filled with four test accounts and their posts: NieR_9S (Rayyan), itsmecold (Cold), layla003 (Layla, also made a moderator) and a fresh sign-up account. Every test was run in Google Chrome only, at a phone width of 430 pixels only. We did not test other browsers such as Edge (NFR-07) or laptop widths (NFR-02).

Two kinds of tests were run:

**Automated API tests.** On 7 December there were 17 tests in server/test/api.test.js, and all 17 passed (npm test). They are listed at the end of this page. Pull request #161 adds 6 more, for 23 in total. The full list is in [traceability.md](traceability.md).

**Browser tests T01 to T68.** Each test was run in a real browser on the website, the way a user would use it. The browser filled in the forms, tapped the buttons and recorded with a test microphone, and we wrote down what the page actually showed. Every error message below is copied from the screen. The **Requirement** column gives the FR or NFR each test checks, for the traceability table. T66 to T68 were added on 8 December, after the fixes in #159 were merged, to cover FR-06 and FR-25.

Of the 68 browser tests, **65 passed the first time and 3 failed** (T14, T19 and T63). We fixed all three, ran them again and they passed. The fixes are explained under "Failed tests and fixes" below.

## 5.1 Accounts: sign up, log in and log out

A visitor creates an account with a full name, email, username and password, then logs in with the username or the email. Pages that need an account send logged-out visitors to Log in.

| **ID** | **Requirement** | **Feature**    | **Steps**                                                | **Expected result**                                         | **Actual result**                                                                             | **Pass / Fail**           |
|--------|--------|----------------|----------------------------------------------------------|-------------------------------------------------------------|-----------------------------------------------------------------------------------------------|---------------------------|
| T01 | FR-01    | Sign up        | Fill in all four fields correctly and tap Create account | The account is created and the home feed opens              | Account created; home feed opened                                                             | Pass                      |
| T02 | FR-01    | Sign up (rule) | Use a 2-letter username "ab"                             | Red message about the username rule; no account created     | Red message: "Choose a username of 3 to 30 letters, numbers, dots or underscores." No account | Pass                      |
| T03 | FR-01    | Sign up (rule) | Use a username with a space, "bad name"                  | Same username message; no account created                   | Same message; no account                                                                      | Pass                      |
| T04 | FR-01    | Sign up (rule) | Use the username NieR_9S, which exists                   | "That username is already taken."                           | "That username is already taken."                                                             | Pass                      |
| T05 | FR-01    | Sign up (rule) | Use an email that already has an account                 | "An account with that email already exists."                | "An account with that email already exists."                                                  | Pass                      |
| T06 | FR-01    | Sign up (rule) | Type "not-an-email" as the email                         | "Enter a valid email address."                              | "Enter a valid email address."                                                                | Pass                      |
| T07 | FR-01    | Sign up (rule) | Use the password "short"                                 | "The password must be at least 8 characters."               | "The password must be at least 8 characters."                                                 | Pass                      |
| T08 | FR-01    | Sign up (rule) | Leave every field empty and tap Create account           | A red message; no account created                           | "The password must be at least 8 characters." No account                                      | Pass                      |
| T09 | FR-02    | Log in         | Log in with the username and password                    | The home feed opens                                         | Home feed opened                                                                              | Pass                      |
| T10 | FR-02    | Log in         | Log in with the email and password                       | The home feed opens                                         | Home feed opened                                                                              | Pass                      |
| T11 | FR-02    | Log in (rule)  | Use a wrong password                                     | "Wrong username, email or password."                        | "Wrong username, email or password."                                                          | Pass                      |
| T12 | FR-02    | Log in (rule)  | Leave both fields empty                                  | A red message; still on Log in                              | "Wrong username, email or password."                                                          | Pass                      |
| T13 | FR-03    | Log out        | Settings \> Log out, then open Bookmarks                 | Welcome page; Bookmarks sends you to Log in                 | Welcome page; Bookmarks went to Log in                                                        | Pass                      |
| T14 | FR-02, FR-03    | Log in         | From Log in (after T13), log in again                    | The app goes back to Bookmarks, the page that was asked for | Opened the home feed instead of Bookmarks. Fixed and retested: now returns to Bookmarks       | Fail, then Pass after fix |

![T07: password too short](screenshots/t07-password-too-short.png)

*T07: password too short*

![T11: wrong password](screenshots/t11-wrong-password.png)

*T11: wrong password*


## 5.2 Recording and publishing a post

A user records 30 seconds to 5 minutes of audio in the browser, listens back, adds a title, 1 to 3 topics and an optional description, chooses whether others may download it, confirms and publishes.

| **ID** | **Requirement** | **Feature**     | **Steps**                                 | **Expected result**                                                      | **Actual result**                                                                    | **Pass / Fail**           |
|--------|--------|-----------------|-------------------------------------------|--------------------------------------------------------------------------|--------------------------------------------------------------------------------------|---------------------------|
| T15 | FR-06, FR-07    | Record          | Tap the microphone                        | Red Recording dot, a running timer and how many seconds are left to 0:30 | Red dot, 0:04, "Keep going: at least 30 seconds (26 s to go)."                       | Pass                      |
| T16 | FR-10    | Record (rule)   | Stop after about 5 seconds                | A message that it is under 30 seconds; Post stays grey                   | "This recording is shorter than 30 seconds. Re-record to publish." Post grey         | Pass                      |
| T17 | FR-08    | Re-Record       | Tap Re-Record on the short recording      | It is thrown away and recording can start again                          | Short recording removed; ready to record again                                       | Pass                      |
| T18 | FR-08    | Cancel          | Start recording, then tap Cancel          | Back to 0:00 with nothing kept                                           | Back to 0:00, nothing kept                                                           | Pass                      |
| T19 | FR-07    | Record          | Double-tap the microphone, then Stop      | The length on the review screen stays still                              | Length kept counting after Stop (0:05, then 0:09). Fixed and retested: stays at 0:04 | Fail, then Pass after fix |
| T20 | FR-09    | Publish (rule)  | Record 32 s, leave title and topics empty | Post stays grey with a hint saying what is missing                       | Post grey; "Add a title and at least one topic to post."                             | Pass                      |
| T21 | FR-09    | Publish (rule)  | Type 120 characters as the title          | The box stops at 100 characters                                          | Kept 100 characters                                                                  | Pass                      |
| T22 | FR-09    | Publish (rule)  | Choose 3 topics, then try a fourth        | The fourth topic cannot be chosen                                        | Fourth topic greyed out                                                              | Pass                      |
| T23 | FR-09    | Publish (rule)  | Type 600 characters as the description    | The box stops at 500 characters                                          | Kept 500 characters                                                                  | Pass                      |
| T24 | FR-32    | Allow downloads | Look at the switch on the review screen   | It is off by default                                                     | Off, "Off by default"                                                                | Pass                      |
| T25 | FR-09, FR-32    | Publish         | Tap Post                                  | A confirm box gives the length and says whether others can download it   | "Publish this post? ... (0:32). Downloads are off."                                  | Pass                      |
| T26 | FR-09, FR-21    | Publish         | Tap Publish                               | "Your post is published." banner; the post is at the top of the feed     | Banner shown; post first in the feed                                                 | Pass                      |
| T65 | FR-07    | Record (rule)   | Start recording and leave it running      | Recording stops by itself at 5:00 with a warning                         | Stopped by itself after 301 s at 5:00: "You reached the 5:00 limit."                 | Pass                      |
| T66 | FR-06    | Record (rule)   | Block the microphone for the site, then tap the microphone | A message explaining how to allow the microphone | "The microphone is blocked. Click the lock or camera icon in the address bar, allow the microphone for this site, then try again." | Pass |
| T67 | FR-06    | Record (rule)   | With no microphone connected, tap the microphone | A message saying no microphone was found | "No microphone was found. Plug one in or check your sound settings, then try again." | Pass |

![T16: under 30 seconds](screenshots/t16-under-30-seconds.png)

*T16: under 30 seconds*

![T25: confirm before publishing](screenshots/t25-confirm-before-publishing.png)

*T25: confirm before publishing*

![T65: stopped at 5:00](screenshots/t65-stopped-at-5-00.png)

*T65: stopped at 5:00*

![T66: microphone blocked](screenshots/t66-microphone-blocked.png)

*T66: microphone blocked*


## 5.3 Conversations and replies

Every reply answers one exact recording, so a conversation is a tree. Branches can be folded, and deleting a post leaves a marker so its replies stay in place.

| **ID** | **Requirement** | **Feature**             | **Steps**                                              | **Expected result**                                                | **Actual result**                                                                        | **Pass / Fail** |
|--------|--------|-------------------------|--------------------------------------------------------|--------------------------------------------------------------------|------------------------------------------------------------------------------------------|-----------------|
| T27 | FR-15, FR-16    | Open thread             | Tap the reply count under "Best study spots on campus" | The thread opens with both replies nested                          | Thread with 2 nested replies                                                             | Pass            |
| T28 | FR-17    | Hide replies            | Tap Hide reply, then the Show link                     | The branch folds and unfolds                                       | Folded to "Show 2 hidden replies", then unfolded                                         | Pass            |
| T29 | FR-14    | Reply                   | Reply to itsmecold's reply with a 31 s recording       | Replying-to banner, no title or topics, "Your reply is published." | "Replying to itsmecold", no title or topics; "Your reply is published."                  | Pass            |
| T39 | FR-11, FR-18    | Delete post             | Delete your own post that has replies and confirm      | "Post deleted" marker; replies stay under it                       | "Post deleted" box; both replies still there                                             | Pass            |
| T40 | FR-18    | Deleted while listening | Cold plays Rayyan's post while Rayyan deletes it       | Cold's player stops within a few seconds with a message            | Stopped after 2.6 s: "This post was deleted while you were listening. Playback stopped." | Pass            |
| T68 | FR-25    | Move in the tree        | Select itsmecold's reply, then use Reply 1, Post it answers, Reply 2 and Post it answers twice | Each button selects the right post; Post it answers is greyed out on the original post | Selected Layla's reply, back to itsmecold's, then Rayyan's reply, then the original post, where Post it answers was greyed out | Pass |

![T39: replies stay under the marker](screenshots/t39-replies-stay-under-the-marker.png)

*T39: replies stay under the marker*

![T40: deleted while listening](screenshots/t40-deleted-while-listening.png)

*T40: deleted while listening*

![T68: moving around the tree](screenshots/t68-moving-around-the-tree.png)

*T68: moving around the tree*


## 5.4 Listening

Every post has a player with play and pause, a progress bar to jump through the recording, a speed box from x0.5 to x2, likes and a listen count.

| **ID** | **Requirement** | **Feature** | **Steps**                                        | **Expected result**                                     | **Actual result**              | **Pass / Fail** |
|--------|--------|-------------|--------------------------------------------------|---------------------------------------------------------|--------------------------------|-----------------|
| T30 | FR-12    | Play        | Tap play, wait, tap pause                        | The recording plays and the time counts; pause stops it | Played (0:02), paused          | Pass            |
| T31 | FR-12, NFR-03    | Seek        | Focus the bars and press the right arrow 5 times | The position moves forward                              | Moved from 0 to 0.5 s          | Pass            |
| T32 | FR-13    | Speed       | Choose x1.5 in the speed box                     | The recording plays at 1.5x                             | Playing at 1.5x                | Pass            |
| T33 | FR-27    | Listens     | Play a post twice and reload                     | The listen count goes up once only                      | 0 to 1 listen, stayed 1        | Pass            |
| T34 | FR-26    | Like        | Tap the heart, then tap it again                 | Count goes up by one and the heart turns red; then back | 0 likes, 1 like (red), 0 likes | Pass            |
| T64 | None (extra feature)    | Autoplay    | Play the first post to the end                   | The next post starts by itself                          | Next post started by itself    | Pass            |

## 5.5 Post actions

The row under each post copies a link and saves bookmarks. The more menu downloads (when allowed), reports someone else's post or deletes your own.

| **ID** | **Requirement** | **Feature**     | **Steps**                                                                   | **Expected result**                                     | **Actual result**                                                                            | **Pass / Fail** |
|--------|--------|-----------------|-----------------------------------------------------------------------------|---------------------------------------------------------|----------------------------------------------------------------------------------------------|-----------------|
| T35 | FR-23    | Share           | Tap the share icon                                                          | "Link copied" and the link is on the clipboard          | "Link copied"; clipboard had the thread link                                                 | Pass            |
| T36 | FR-22    | Bookmark        | Bookmark a post, open Bookmarks, remove it                                  | It appears on Bookmarks, then the page is empty again   | Listed on Bookmarks; then "Nothing saved yet."                                               | Pass            |
| T37 | FR-32    | Download (rule) | Open the more menu on three kinds of post                                   | Download only on your own posts and posts that allow it | Own: Download, Delete post. Others (off): no Download. Allowed: Download saved the file      | Pass            |
| T38 | FR-30    | Report (rule)   | Report with "Something else" and no details; press Esc; then report as Spam | Error for missing details; Esc closes; Spam is sent     | "Tell the team what is wrong (at least 5 characters)." Esc closed. "Report sent to the team" | Pass            |

![T38: details required for Something else](screenshots/t38-details-required-for-something-else.png)

*T38: details required for Something else*


## 5.6 Profiles and following

Users edit their display name, bio and photo, follow other people, and see their followers and following lists.

| **ID** | **Requirement** | **Feature**         | **Steps**                                                      | **Expected result**                                           | **Actual result**                                               | **Pass / Fail** |
|--------|--------|---------------------|----------------------------------------------------------------|---------------------------------------------------------------|-----------------------------------------------------------------|-----------------|
| T41 | FR-04, FR-05    | Edit profile        | Change the bio and add a PNG photo, then Save                  | The profile shows the new bio and photo                       | New bio and photo shown                                         | Pass            |
| T42 | FR-05    | Edit profile (rule) | Empty the display name and Save                                | A message; nothing saved                                      | Browser stopped it: "Please fill out this field." Nothing saved | Pass            |
| T43 | FR-05    | Edit profile (rule) | Type 60 characters as the display name                         | The box stops at 50                                           | Kept 50                                                         | Pass            |
| T44 | FR-05    | Edit profile (rule) | Type 350 characters as the bio                                 | The box stops at 300                                          | Kept 300                                                        | Pass            |
| T45 | FR-05    | Edit profile (rule) | Choose a .txt file as the photo                                | "The photo must be a JPEG, PNG, WebP or GIF image."           | "The photo must be a JPEG, PNG, WebP or GIF image."             | Pass            |
| T46 | FR-05    | Edit profile        | Tick Remove my photo and Save; then change the name and Cancel | Grey placeholder returns; Cancel keeps the old name           | Placeholder back; name unchanged after Cancel                   | Pass            |
| T47 | FR-20, FR-21    | Follow              | Follow Layla                                                   | Button changes to Following; her posts come first in the feed | "You follow layla003"; her post first in the feed               | Pass            |
| T48 | FR-20    | Unfollow            | Tap Following on her profile                                   | "You unfollowed ..." and the button shows Follow              | "You unfollowed layla003"; Follow again                         | Pass            |
| T49 | FR-04    | Followers list      | Search the Followers list                                      | Only matching people are listed                               | "cold" found itsmecold; "lay": "Nobody matches that search."    | Pass            |

## 5.7 Finding content and activity

Search finds people, post titles and topics. Each of the nine topics has its own page. Activity lists replies to your posts and new followers, with a red dot on the bell when something is new.

| **ID** | **Requirement** | **Feature** | **Steps**                                | **Expected result**                                      | **Actual result**                                                       | **Pass / Fail** |
|--------|--------|-------------|------------------------------------------|----------------------------------------------------------|-------------------------------------------------------------------------|-----------------|
| T50 | FR-29    | Search      | Search "music", then "zzqx"              | Matching topic and post; a "Nothing found" message       | Music topic and "What got you into music?"; "Nothing found for "zzqx"." | Pass            |
| T51 | FR-19    | Topics      | Open Topics \> Music                     | Only Music posts are listed                              | Only "What got you into music?"                                         | Pass            |
| T52 | FR-28    | Activity    | Log in as Layla after Rayyan follows her | Red dot on the bell; "started following you" in Activity | Red dot; "NieR_9S started following you"                                | Pass            |

## 5.8 Settings and password

Settings change the password and the playback options, which are saved in the browser.

| **ID** | **Requirement** | **Feature**            | **Steps**                                                                                                    | **Expected result**                                      | **Actual result**                                                                                                                                                                                                                             | **Pass / Fail** |
|--------|--------|------------------------|--------------------------------------------------------------------------------------------------------------|----------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------|
| T53 | FR-31    | Change password (rule) | Try a wrong current password, a short new one, two that differ and the same one again, then a correct change | A clear message for each mistake, then a success message | "Your current password is wrong." / "The new password must be at least 8 characters." / "The two new passwords are not the same." / "Choose a password different from your current one." / "Password changed. Other devices were logged out." | Pass            |
| T54 | FR-31    | Change password        | Log out and log in with the old, then the new password                                                       | Old password refused; new one works                      | Old refused, new worked                                                                                                                                                                                                                       | Pass            |
| T55 | FR-13    | Default speed          | Set Default speed to x1.25                                                                                   | Every player starts at x1.25                             | Players start at x1.25                                                                                                                                                                                                                        | Pass            |

![T53: same password as before](screenshots/t53-same-password-as-before.png)

*T53: same password as before*


## 5.9 Moderation

Moderators see a Reports page with every open report and can mark each one resolved. Normal users cannot see it.

| **ID** | **Requirement** | **Feature**    | **Steps**                                              | **Expected result**                     | **Actual result**                                   | **Pass / Fail** |
|--------|--------|----------------|--------------------------------------------------------|-----------------------------------------|-----------------------------------------------------|-----------------|
| T56 | FR-30    | Reports (rule) | As a normal user, look for Reports and open #/reports | No menu item; the page refuses          | No menu item; "Only moderators can do this."        | Pass            |
| T57 | FR-30    | Reports        | As moderator Layla, open Reports and tap Mark resolved | The Spam report is listed, then removed | Listed "Reported as: Spam", then "No open reports." | Pass            |

## 5.10 Saving, errors and keyboard

Everything is saved on the server, so it stays after a refresh, closing the browser or restarting the server. The app should never crash when something goes wrong.

| **ID** | **Requirement** | **Feature** | **Steps**                                 | **Expected result**                                  | **Actual result**                                                                                            | **Pass / Fail**           |
|--------|--------|-------------|-------------------------------------------|------------------------------------------------------|--------------------------------------------------------------------------------------------------------------|---------------------------|
| T58 | FR-02, FR-24    | Saving      | Bookmark a post and press Refresh         | Still logged in and the bookmark is still there      | Still logged in, bookmark kept                                                                               | Pass                      |
| T59 | FR-02, FR-24    | Saving      | Close the whole browser and open it again | Still logged in; bookmarks still there               | Opened logged in; bookmark kept                                                                              | Pass                      |
| T60 | FR-24    | Saving      | Stop and restart the server               | All posts, profile and bookmarks are still there     | Everything still there                                                                                       | Pass                      |
| T61 | None (error message)    | Error       | Stop the server and open another page     | "Cannot reach the server. Check that it is running." | "Cannot reach the server. Check that it is running."                                                         | Pass                      |
| T62 | None (error message)    | Error       | Open a post that does not exist           | "This post does not exist."                          | "This post does not exist."                                                                                  | Pass                      |
| T63 | NFR-03    | Keyboard    | Press Tab, then Enter on Skip to content  | Focus jumps past the top bar to the page content     | Address changed to #main and showed "This page does not exist." Fixed and retested: focus moves to the feed | Fail, then Pass after fix |

![T59: bookmark kept after closing the browser](screenshots/t59-bookmark-kept-after-closing-the-browser.png)

*T59: bookmark kept after closing the browser*

![T61: server stopped](screenshots/t61-server-stopped.png)

*T61: server stopped*


## 5.11 Failed tests and fixes

Three tests failed the first time. For each one we found the cause in the code, fixed it, and ran the same test again. The fixes were merged in pull request #159.

| **ID** | **What went wrong**                                                                                                      | **Cause and fix**                                                                                                                                                            | **Retest**                                                                   |
|--------|--------------------------------------------------------------------------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------------------------------------------------------------------------|
| T14    | After being sent to Log in from Bookmarks, logging in opened the home feed instead of Bookmarks.                         | The Log in page always went to the feed. It now goes back to the page saved before the redirect (client/src/pages/Auth.jsx).                                                 | Logged in from Bookmarks and landed on Bookmarks. Pass                       |
| T19    | After a quick double tap on the microphone and Stop, the length on the review screen kept counting up (0:05, then 0:09). | The second tap started a second recorder whose timer was never stopped. A second tap while the microphone is starting is now ignored (client/src/pages/Record.jsx).          | Double tap, Stop: the length stayed at 0:04. Pass                            |
| T63    | Pressing Enter on Skip to content showed "This page does not exist."                                                     | The link changed the address to #main, which our router reads as a page name. It now moves the focus to the page content without changing the address (client/src/App.jsx). | The address stayed on the feed and the next Tab went to the first post. Pass |

![T19 before the fix: 0:09 and still counting](screenshots/t19-0-09-and-still-counting.png)

*T19 before the fix: 0:09 and still counting*

![T63 before the fix](screenshots/t63-before-the-fix.png)

*T63 before the fix*


## 5.12 Automated API tests

These tests run with npm test and call the server the same way the website does. Each one is named after the requirements it checks. Result on 7 December: 17 of 17 pass. These are the 17 tests that existed on 7 December. Pull request #161 adds tests 18 to 23, and [traceability.md](traceability.md) lists all 23.

| **#** | **Test**                                                                   | **Result** |
|--------|----------------------------------------------------------------------------|------------|
| 1      | FR-01: register checks the password, username and email                    | Pass       |
| 2      | FR-02 and FR-03: log in by username or email, log out ends the session     | Pass       |
| 3      | FR-31: change password checks the old one and logs out other devices       | Pass       |
| 4      | FR-09 and FR-10: publishing checks title, topics, length, size and format  | Pass       |
| 5      | FR-14: replies link to the exact post they answer, at any depth            | Pass       |
| 6      | FR-15, FR-16 and FR-23: any post opens the whole tree with reply counts    | Pass       |
| 7      | FR-12: audio is served, including byte ranges for seeking                  | Pass       |
| 8      | FR-20 and FR-21: follow rules and feed order                               | Pass       |
| 9      | FR-04, FR-05 and FR-19: profile, editing and topic pages                   | Pass       |
| 10     | FR-22: bookmarks are private and newest first                              | Pass       |
| 11     | FR-26 and FR-27: likes and listens are real counts                         | Pass       |
| 12     | FR-29: search finds users, post titles and topics                          | Pass       |
| 13     | FR-28: notifications show replies to my posts and new followers            | Pass       |
| 14     | FR-30: reports, and only moderators can list them                          | Pass       |
| 15     | FR-32: downloads are off by default and only the author can turn them on   | Pass       |
| 16     | FR-11 and FR-18: only the author deletes; the marker keeps the tree        | Pass       |
| 17     | FR-18: deleted while listening, the player can see that a post was deleted | Pass       |

Testing with people outside the team (issue #139) will be added once those sessions are done.
