# Build 5: Ship.installer (Live Product & 2-Minute Video)

Optional working notes. Publish your required build log on `docs/index.html`; no separate journal submission is required.

**Build due:** Monday, Dec 7, 2026 at 12:00 PM (Noon)

---

## 1. What you made
- **PRs / Commits shipped:** 
- **Live URL / Demo link:** 
- **Summary of what works now:** 

## 2. Metacognition ("Learn with AI"): Security, Cost & Reliability Pre-Mortem
- **3 realistic failure/attack modes uncovered in your Socratic pre-mortem (and the exact files where they lived):**
  1. 
  2. 
  3. 
- **Guardrails you shipped before Demo Day and your 2-minute rollback plan:** 

## 3. What the agent did
- **Agent(s) & Model(s) used:** 
- **How you briefed/directed it (key prompts or `AGENTS.md` updates):** 
- **Where you had to step in, edit by hand, or reset context:** 

## 4. What didn't work
- **Bugs, agent loops, or broken assumptions:** 
- **How you diagnosed and fixed (or rolled back) them:** 

## 5. What it cost
- **Build 5 direct spending:** `$0`
- **Builder time for Build 5:** `8 hours`
- **Cumulative project spend to date:** Pending confirmation.

## 6. Pod Critique Sign-off
- **Tested by podmate(s):** 
- **Key feedback to address next:**

## Release and verification

- [Product Page](https://building-with-ai-f26.github.io/eb5291-language-learning-app/product/) and [live learner app](https://building-with-ai-f26.github.io/eb5291-language-learning-app/) already load. The learner redesign, PRD v5, Build 5 log, and demo video are published. The [Build 5 Pages deployment](https://github.com/building-with-ai-f26/eb5291-language-learning-app/actions/runs/47870625006) succeeded.
- Local commits show work on December 6 and 7 in New York time. Preserve the source commits when publishing. The weekly push still needs to be confirmed on the remote.
- For a joint release, build with `npm run build` and the approved public production settings. Publish the generated learner `index.html`, `assets/`, and `product/` in the same Pages release. Save the current successful `gh-pages` commit before promoting the candidate.
- **Build logs.** Open the repository’s [Actions history](https://github.com/building-with-ai-f26/eb5291-language-learning-app/actions) and inspect the **pages build and deployment** run that matches the release SHA.
- **Runtime logs.** In Cloudflare, open **Workers & Pages → word-of-mouth-speech → Logs → Live** and observe a supported sentence-audio request. Keep the PostHog event timestamp separately for the independent test.
- **Rollback.** Start the timer when initiating rollback. Revert the single Pages publish commit on the `gh-pages` branch and push the revert. Stop the timer after the public learner app and Product Page serve the previous release and the workflow opens. If a Worker deployment is the cause, select its prior healthy version in Cloudflare’s Deployments history and verify a sentence-audio request after restoring it. Record the actual elapsed time. The under-two-minute requirement is still unverified.
- **Unassisted test.** Share the live URL with one beginner. Ask them to start from the Product Page, find a Spanish lesson, use audio, and finish the exercise or test without coaching. Record their outcome, where they paused, and whether they could apply the rule to a new example. If they opt in, match the tagged PostHog visit or speaker event to the test window. Check the score in the app.

## Two-minute video outline

| Time | Record |
| --- | --- |
| 0:00–0:20 | Explain the shift from recognizing words to understanding how to use them in a sentence. Open the live Product Page and click **Try the app**. |
| 0:20–1:25 | Run a complete live workflow. In Spanish Extra practice, play a vocabulary clip, answer the review, then build a sentence and show the explanation. Use a clean guest profile and edit out waiting time while keeping each step visible. |
| 1:25–1:50 | Show the independent walkthrough result and its matching opt-in PostHog evidence if captured. Show the automated test result as separate evidence. |
| 1:50–2:00 | Show the end state and give the viewer the Product Page URL. Share the video link on the Product Page and include it in the Icerynk submission. |
