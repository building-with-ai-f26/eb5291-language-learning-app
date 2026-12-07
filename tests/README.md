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
