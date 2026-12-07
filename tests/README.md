# Verification: Tests, Evals & User Feedback

Review agent changes and verify that the product works throughout the course. Use automated tests for application behavior when useful, model evals for output quality, and manual checks for the user experience. A test shows what it checked; record its limits.

## Build 4: choose one track

**Track A — Domain quality**

Define 3–4 rules for good output. Evaluate 10 cases: 5 normal, 3 messy, and 2 adversarial. Compare results before and after improvements, and ask one outside target user to review the result.

**Track B — User friction**

Watch 3–5 outside users try the product without coaching. Review PostHog replays, identify the top three friction points, and document fixes with before/after evidence. The app can still run locally.

Both tracks update PRD v4 and the build log on `docs/index.html`. Follow [Icerynk Build 4](https://www.icerynk.com/c/fa26-tech-gb-2160-dm2-f2/content/build-4-test-py-tests-model-evals) for the rubric. You do not need to complete both tracks.

## Korean course smoke check

From **My learning**, open **Korean → Read Hangul → Hangul letter chart**. Select **ㅓ eo** and check that the example reads **어 (eo)**. Start practice and check the 20-question count. Take the lesson test and answer four of five correctly. The dot in **Level progress** should fill and stay filled after reloading.

The question banks were checked across all 35 lessons for 20 distinct practice prompts and five separate test prompts. Chromium checks covered the chart, randomized retries, a failed test at 60%, a pass at 80%, the filled dot, an unsuccessful retake after passing, progress after reloading, the phone-width layout, and opening Spanish afterward. Actual pronunciation playback needs a device with a Korean system voice.

The course-wide panel was checked from the Korean overview, level pages, lessons, practice, tests, and quizzes. It lists 35 lessons under six dividers, scrolls to the active lesson, and keeps its overall count when navigating. At phone width the panel opens above the lesson. Spanish checks confirmed the existing review pass and locked or unlocked lesson links.

Run `node --test tests/korean-practice.test.js` to check that all 35 lesson tests use five separate examples and that grammar tests mix four question formats. For a browser check, take **Level 2 → Describe people and things → Test** and look for five different situations across the five questions.

## Spanish course smoke check

From **My learning**, open **Spanish → Read and write Spanish → Opening question and exclamation marks**. Check all three worked examples, then pass the lesson test with four out of five correct. Reopen Spanish and confirm that the progress panel counts the pass. **Extra practice** opens the original vocabulary and grammar activities.

Run `node --test tests/*.test.js` to check the Spanish question banks and Korean test variation. The Spanish checks cover all 35 lessons, distinct test scenes, four question formats, and the spelling distractors for ñ, accent marks, and opening punctuation.

## German course smoke check

From **My learning**, open **German → Read and pronounce German → Umlauts: ä, ö, and ü**. Open the examples, then pass the test with four out of five correct. Reload and check that the German course still shows one lesson passed. On a device with a German voice, use **Listen** on the first example to hear *Der Bär schläft*.

The German automated tests cover all 35 lesson banks, separate test examples, and drills for umlauts, ß, noun capitalization, and ch. The browser smoke check also exercises all lesson and quiz entry points and checks that the audio control selects a simulated German system voice.

## Account progress smoke check

Run `node --test tests/progress-store.test.js` to exercise guest import, account isolation, offline retry, and merging progress from different devices. The account-sync browser check uses a simulated signed-in session and Data API. The migration checks use local PostgreSQL with authenticated and anonymous roles.

With the migration applied to the Google sign-in project, sign in, pass a lesson test, and wait for **Progress saved to your Google account** under **My learning**. Open a private browser window, use the same Google account, and check that the lesson still shows as passed. Sign out and check that any guest progress remains available in the original browser.
