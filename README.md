# Word of Mouth

A beginner Spanish and Korean app for learning everyday words, building sentences, and understanding why answers work.

- **Builder:** [Your Name] (`@github-handle`)
- **Pod:** [Pod Name / Number]
- **Product Page & Living PRD:** [Add your GitHub Pages URL]
- **App:** runs locally through Week 4; add a cloud URL in Build 5.

## Start here: Build 1

**Due Monday, November 9 at noon, New York time.** No class November 3; keep building that week.

1. Join the [class organization](https://github.com/building-with-ai-f26), then use this template to create a **public** repo named `<netid>-<project-slug>`. Ask Christian or Hew if the organization is missing from the owner list.
2. Set up Git and one coding agent during the week of October 27. Follow the [Icerynk setup guide](https://www.icerynk.com/c/fa26-tech-gb-2160-dm2-f2/content/pre-class-setup-github-openrouter-your-coding-agent).
3. Publish [`docs/index.html`](./docs/index.html): **Settings → Pages → Deploy from a branch → main → /docs → Save**. When deployment finishes, open `https://building-with-ai-f26.github.io/<your-repo-name>/`.
4. Fill in PRD v1: a reachable user, their painful before/after workflow, one core workflow, and three non-goals.
5. Build a rough local prototype. Add a screenshot or GIF and an honest Build 1 log to the Product Page, including progress, learning, problems, costs, and hours.
6. Push meaningful commits on **at least two separate days each week outside class**, including the November 3 break.
7. Submit your **Product Page URL and repository URL in Icerynk**. Come ready to demo the prototype in two minutes on November 10.

Create your PostHog account in Week 1. Install it on the Product Page and local app in **Build 2**, then verify events. The Product Page is public from Build 1; the app can stay local through Week 4.

## Repository map

| File / folder | Purpose |
| --- | --- |
| [`docs/index.html`](./docs/index.html) | Required public pitch, living PRD, and weekly build log. Update with actual work and evidence. |
| [`Intent.md`](./Intent.md), [`Plan.md`](./Plan.md), [`journal/`](./journal/) | Optional drafting aids. No duplicate submission is required. |
| [`AGENTS.md`](./AGENTS.md) | Local run commands, project context, and agent rules. Build 2 onward. |
| [`tests/`](./tests/) | Verification guidance. Build 4 offers Track A domain evals **or** Track B user replays. |
| [`SPONSOR_MEMO.md`](./SPONSOR_MEMO.md) | One-page recommendation backed by actual usage, full costs, and risks. Due December 14 at noon. |

[Icerynk](https://www.icerynk.com/c/fa26-tech-gb-2160-dm2-f2/content) holds the assignment instructions and submissions.

## Local setup

From the root of this checkout, run:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite and create or resume a learner profile. In **My learning**, choose Spanish or Korean. Run `npm run build` to verify the production build.

The Korean path has six levels and 35 lessons, from reading Hangul to connecting and reporting ideas. The first lesson is a chart of all 40 modern letters, including romanization, sound cues, and numbered pen strokes. Each lesson has 20 randomized practice questions per attempt and a separate five-question test. Four correct answers mark the lesson passed and color its dot and path segment in the level progress panel. The level quizzes are available from each overview. Progress saves in the browser. Korean example audio uses a Korean text-to-speech voice installed on the learner’s device. The lessons and exercises work without audio.

Korean lessons and level quizzes live in [`src/korean-content.js`](./src/korean-content.js), the letter chart lives in [`src/hangul-content.js`](./src/hangul-content.js), and the lesson practice and test examples live in [`src/korean-practice-content.js`](./src/korean-practice-content.js). [How to Study Korean](https://www.howtostudykorean.com/) inspired the progression. The [Human Resources Development Service of Korea textbook](https://epstopik.hrdkorea.or.kr/epstopik/eps_klt/ebook_pdf/1.%20%EC%9E%90%EA%B0%80%ED%95%99%EC%8A%B5%EC%9A%A9_%ED%91%9C%EC%A4%80%ED%95%9C%EA%B5%AD%EC%96%B41_%EC%98%81%EC%96%B4%EA%B6%8C_%EB%82%B4%EC%A7%80.pdf) and the [UNSW Hangul guide](https://www.unsw.edu.au/content/dam/pdfs/unsw-canberra/research/2022-10-korean-research-initiatives/2022-10-B1Unit02.pdf) served as references for writing and pronunciation.

If your app needs API keys, use a local environment file such as `.env`. Keep private keys out of source code, browser code, screenshots, and commits. The template ignores `.env`; `.env.example` contains placeholders only.
