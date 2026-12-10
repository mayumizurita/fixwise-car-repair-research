# FixWise Build A/B

Built December 10, 2026. **Draft:** items marked *To fill in* wait for the team.

## Both live versions

| | Link | What it is |
| --- | --- | --- |
| Homepage | https://mayumizurita.github.io/fixwise-car-repair-research/ | What FixWise does, a simple car you can tap, and two ways to start |
| Version A: step by step | https://mayumizurita.github.io/fixwise-car-repair-research/version-a.html | One decision per screen: 5 steps with a quote, 4 steps without one |
| Version B: one page | https://mayumizurita.github.io/fixwise-car-repair-research/version-b.html | Everything on one page, with a summary and jump links at the top |
| Repository | https://github.com/mayumizurita/fixwise-car-repair-research | Code, [plan](PLAN.md) and [research](RESEARCH.md) |

**The customer task (same in both versions):** a first-time car owner picks the repair on their quote (or, with no quote yet, what they noticed), sees each line split into parts and labor with an urgency tag, a typical price range with who publishes it, and questions to ask the shop, then saves the check and finds it again after a reload.

## Setup

- Plain HTML, CSS and JavaScript. No build step and nothing to install.
- Hosted on GitHub Pages from `main`, root folder.
- Run locally: `python3 -m http.server` in the repository folder, then open http://localhost:8000/.
- **Code reused by both versions:** `assets/services.js` (the 15 sample quotes, symptoms and price ranges) and `assets/fixwise.js` (drawing the quote, saving, the Saved checks list, Clear history and dark mode). Only `version-a.js` and `version-b.js` differ, so the comparison is about layout, not content.

## What is labeled as demo

- A bar on every app page: "Demo with sample quotes. FixWise explains. It does not diagnose, book repairs, or get paid by any shop."
- Every quote card: "Written for this demo, not a real shop's quote."
- Every saved check ends with "Demo, not advice."
- Price ranges are real, from RepairPal, and labeled with the publisher, how it makes money, and the month we checked them.
- No real bookings and no AI replies.

## What is saved and how we find it again

One list in the browser's `localStorage` under the key `fixwise:checks`. Each saved check has a reference (like `FW-20261210-4K7Q`), the repair or symptom, the quote total, the date, and the questions already asked. Every page load reads that list and shows it in the **Saved checks** sidebar. **Clear history** asks "Delete all saved checks? This can't be undone." first. Saved checks stay only in the same browser.

## Check results

| Check from the plan | How | Result |
| --- | --- | --- |
| US-1: pick a service; "Pick a service first" if none | Automated browser test, both versions | Pass |
| US-2: urgency tag on every line, range names its publisher, never says "overpriced" or "fair" | Automated test on all 15 quotes | Pass |
| US-3: save, reload, find the same reference in Saved checks | Automated test, both versions and both paths; also tried on the live site | Pass |
| Clear history: Cancel keeps, Delete empties | Automated test | Pass |
| No quote yet: safety question, possible causes labeled "not a diagnosis", checklist saved | Automated test, both versions | Pass |
| Phone size (375 px): no sideways scrolling, buttons at least 44 px tall | Automated test in a phone-sized browser | Pass |
| Keyboard only: save and cancel Clear history without a mouse | Automated test | Pass |
| Phone check on a real iPhone (Mayumi) | *To fill in* | *To fill in* |
| Keyboard check by a person (Jit) | [Issue #4](https://github.com/mayumizurita/fixwise-car-repair-research/issues/4) | *Waiting on Jit* |
| Student outside the team tries both versions, no coaching | [Issue #3](https://github.com/mayumizurita/fixwise-car-repair-research/issues/3) | *Waiting on a student* |
| Phone-size screenshots (390 px browser, not a real phone) reviewed by Mayumi | Screenshots of both versions | Both work. The menu at the top takes three rows on a phone. |

51 automated checks passed on December 10, 2026.

## Outside student test

Asked in [issue #3](https://github.com/mayumizurita/fixwise-car-repair-research/issues/3). Task given to both versions, without coaching: "Your front brakes are grinding and the shop quoted about $780. Find the most urgent line and save the check. Then reload and find it again."

| | Version tried first | Time | Saved and found after reload? | Where they hesitated |
| --- | --- | --- | --- | --- |
| Version A | *To fill in* | | | |
| Version B | *To fill in* | | | |

## Which version we would launch

**Leaning toward Version A, step by step (tentative).** Mayumi prefers it because one decision per screen suits a stressed first-time owner, and it was the research team's original choice (the Guided Quote Checker). We will confirm or change this after the outside student test in issue #3.

## Team

| Name | GitHub | Built | Checked someone else's work |
| --- | --- | --- | --- |
| Mayumi Zurita | [mayumizurita](https://github.com/mayumizurita) | FixWise Versions A and B, the homepage, the 15 sample quotes, saving and Saved checks | Retested Jit's AutoClarity fixes on [#2](https://github.com/Jit380/autoclarity-research/issues/2), [#4](https://github.com/Jit380/autoclarity-research/issues/4), [#5](https://github.com/Jit380/autoclarity-research/issues/5) and [#11](https://github.com/Jit380/autoclarity-research/issues/11) |
| Jit Patel | [Jit380](https://github.com/Jit380) | [AutoClarity](https://jit380.github.io/autoclarity/), the team's chosen shared product | Keyboard check of FixWise ([issue #4](https://github.com/mayumizurita/fixwise-car-repair-research/issues/4)) and plan check ([issue #2](https://github.com/mayumizurita/fixwise-car-repair-research/issues/2)), *pending* |

AI (Claude) helped write the code and the automated checks. Mayumi chose the features, reviewed each preview before it went live, and decided what to keep.
