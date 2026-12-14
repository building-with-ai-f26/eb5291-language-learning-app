# Word of Mouth | SWE AI Sponsor Memo

[Word of Mouth](https://building-with-ai-f26.github.io/eb5291-language-learning-app/) · Emma Bergqvist<br>
Due Monday, December 14, 2026 at 11:59 p.m. New York time

## 1. Executive Call: SUNSET

I enjoyed building Word of Mouth, but I’d stop developing this version. If I came back to the idea, I’d start fresh with one language and a short set of lessons. I’d first test whether the explanations help a beginner build a new sentence on their own before building out a full course.

## 2. Real Usage & Evidence

Four friends tried an earlier set of Spanish vocabulary cards. They got through the cards, but they could tap **Next** without guessing, and *pan* sometimes sounded like the English word “pan.” Friends also tried Build 5. Early PostHog tracking was unreliable, so I don’t have a reliable session count. The feedback helped me improve the app, but I didn’t test whether learners could apply what they learned to a new sentence.

## 3. Time & Cost

I spent **$0 out of pocket** and estimate about **27 hours** across the five builds: 8 hours on Keep in Touch before the pivot (3 + 5), and 19 hours on Word of Mouth (5 + 6 + 8). The 5 hours for Build 3 is my revised estimate. The tasks we tested incurred no out-of-pocket charges, but I didn’t track a separate cost per task.

## 4. What Broke and How I Fixed It

I made **Next** stay disabled until a learner guessed, whether they got it right or wrong. I also replaced all 100 Spanish vocabulary clips with a voice from Spain. In the public app, I checked that **Next** behaved as intended and that *pan* played all the way through.

I made smaller design fixes throughout the builds, too. Some screens didn’t make it obvious what to click next. In one case, tapping a button expanded a block of text over nearby text. I adjusted the layout so the text had room to open and made the next step clearer, including giving learners a clear way to retry or go back to practice after a quiz.

## 5. What I’d Keep

I’d archive the code, build logs, and demo, and leave the submitted links accessible for grading. If I started again, I’d keep the short practice sets and explanations, and make the exercises themselves fun without leaning on animations. My first test would be to watch a few beginners work through one lesson without coaching, then see whether they can build a new sentence without tiles.
