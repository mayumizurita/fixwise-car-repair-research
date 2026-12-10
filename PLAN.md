# FixWise Plan

Written December 10, 2026 from the shared [research](RESEARCH.md). Nothing is built yet.

## Team

| Name | GitHub | Contribution to the plan |
| --- | --- | --- |
| Mayumi Zurita | [mayumizurita](https://github.com/mayumizurita) | Customer, goal and the two versions; user stories; owns Version A and the shared parts |
| Jit | [Jit380](https://github.com/Jit380) | Owns Version B; reviews Version A and the shared parts; explains the customer task back (peer check) |

## 1. Customer, goal and two ways to get there

**Customer:** a first-time car owner, age 19–26, who bought a used car about 8 years old and has no mechanic they trust ([Research, Part 2](RESEARCH.md#part-2-customer-task-and-features)).

**Goal:** decide today whether to approve a front-brake quote for about $780.

**What they see when they finish:** a "Quote check saved" screen with a reference such as `FW-20261210-4K7Q`. It shows each quote line split into parts and labor with an urgency tag, the price range with who publishes it, and three questions to ask the shop. It is labeled "Demo, not advice. FixWise does not book repairs." It is still there after a reload.

**Kept small enough to finish:** the user picks one of three sample quotes (front brakes $780, battery, oil change) instead of typing or uploading their own. No photo upload, no AI and no real recall lookup (we link to [NHTSA](https://www.nhtsa.gov/recalls) instead).

| | Version A: Guided Quote Checker (step by step) | Version B: One-page quote check |
| --- | --- | --- |
| Path | 1 Pick a service → 2 Recall check link → 3 Lines explained → 4 Price range and who publishes it → 5 Questions → Save | Pick a service; everything shows on one page in sections; Save at the bottom |
| From the research | Option A, the team's choice | Lighter, closer to option B (reference library) |
| Tools | HTML, CSS, JavaScript to move between steps, `localStorage` to save | HTML, CSS, less JavaScript (show and hide sections), `localStorage` to save |
| Strength | One decision per screen for a stressed first-timer | Fewer clicks on a phone, easy to scan |
| Risk | More steps, may feel slow | Long page; urgent items may get lost |

## 2. User stories and saving

| # | Story | Steps | Expected result |
| --- | --- | --- | --- |
| US-1 | As a first-time car owner, I want to pick the repair I was quoted, so I see an explanation of my quote. | Open the site. Choose "Front brakes ($780)" from the three sample quotes. | The quote shows each line split into parts and labor. Pressing Save before picking a service shows "Pick a service first" and saves nothing. |
| US-2 | As a first-time car owner, I want to see how urgent each line is and a typical price range with who publishes it, so I can decide without being upsold. | After picking Front brakes, read each line and the price section. | Each line has one tag: "Safety: fix now," "Soon" or "Can wait." The range names its publisher, how it makes money and the date, plus "Why your quote may differ." The site never says "overpriced" or "fair." |
| US-3 | As a first-time car owner, I want to save my check and the questions I've already asked, so I can find it again at the shop. | Tick the questions already asked. Press Save. Reload the page. | A reference like `FW-20261210-4K7Q` shows. After the reload, the Saved checks sidebar lists the same reference, service, total, date and asked questions. |

**Clickable site:** both versions are plain pages published on GitHub Pages from this repository.

**What JavaScript stores:** one list in `localStorage` under the key `fixwise:checks`. Each saved check holds `reference`, `service`, `quoteTotal`, `date` and `askedQuestions`. On Save, the page runs `localStorage.setItem("fixwise:checks", JSON.stringify(checks))`.

**How we find it after reloading:** on every page load, the page reads `JSON.parse(localStorage.getItem("fixwise:checks") ?? "[]")` and lists each check in a **Saved checks** sidebar on the side of the home page (below the main content on a phone). Missing or broken data shows an empty list instead of an error. Saved checks stay only in the same browser.

**Clear history:** a button that asks "Delete all saved checks? This can't be undone." with Cancel and Delete. Only Delete empties `fixwise:checks`.

## 3. Who does what

Each person owns one whole version (design, coding and testing) and reviews the other person's work, so every task has a different reviewer.

| Task | Owner | Reviewer |
| --- | --- | --- |
| Version A: step by step (design, code, test) | Mayumi Zurita | Jit |
| Version B: one page (design, code, test) | Jit | Mayumi Zurita |
| Shared parts: sample quotes, Saved checks sidebar, Clear history | Mayumi Zurita | Jit |

**Peer explains the task back:** Jit explains the customer task back in a GitHub issue *(link to be added)*. We had no classmate outside the team available, so a teammate acts as the peer.

## 4. AI review, checks and measuring

*To be written.*
