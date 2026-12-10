# FixWise Plan

Written December 10, 2026 from the shared [research](RESEARCH.md). Nothing is built yet.

## Team

| Name | GitHub | Contribution to the plan |
| --- | --- | --- |
| Mayumi Zurita | [mayumizurita](https://github.com/mayumizurita) | Wrote this plan for her own FixWise version; owns and builds both versions and the shared parts |
| Jit Patel | [Jit380](https://github.com/Jit380) | Reviews both FixWise versions and runs the keyboard check; explains the customer task back (peer check). Built the team's chosen product, [AutoClarity](https://jit380.github.io/autoclarity/) |

The team chose Jit's AutoClarity as the shared product ([selection issue #20](https://github.com/Jit380/autoclarity-research/issues/20)). FixWise is Mayumi's own version of the same customer task.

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

Every task has an owner and a different reviewer.

| Task | Owner | Reviewer |
| --- | --- | --- |
| Version A: step by step (design, code, test) | Mayumi Zurita | Jit Patel |
| Version B: one page (design, code, test) | Mayumi Zurita | Jit Patel |
| Keyboard check of both versions | Jit Patel | Mayumi Zurita |
| Phone check of both versions (iPhone, Safari) | Mayumi Zurita | Jit Patel |
| Shared parts: sample quotes, Saved checks sidebar, Clear history | Mayumi Zurita | Jit Patel |

**Peer explains the task back:** Jit explains the customer task back in [issue #2](https://github.com/mayumizurita/fixwise-car-repair-research/issues/2). We had no classmate outside the team available, so a teammate acts as the peer.

## 4. AI review, checks and measuring

**AI review, one decision at a time:** the first decision reviewed was step by step (Version A) vs one page (Version B). Claude (AI) reviewed it against the research on December 10, 2026. Mayumi read each suggestion and decided before asking for any code.

| # | AI suggestion | Decision | Why |
| --- | --- | --- | --- |
| 1 | Make A the main version: one decision per screen suits a stressed first-time owner, and the research chose the Guided Quote Checker. | Kept | The site is easier to follow when it gives step-by-step rather than scrolling. |
| 2 | Show the urgency tag on the first screen in both versions so a "Safety: fix now" line isn't buried on B's long page. | Kept | For first-time, inexperienced car owners it can be challenging to determine what is a major or minor issue. |
| 3 | In A, add "Step 2 of 5" and a Back button that keeps answers. | Kept | When I tested Jit's Guided review, "Step 2 of 4" made me feel less lost, and Back kept my answers. |
| 4 | In B, add a short summary at the top (total, most urgent line) with links to each section. | Kept | On Jit's dashboard I scrolled past folded sections on a phone. A summary with links fixes that. |
| 5 | Use the same sample quotes, wording and save code in both versions so only the layout differs. | Kept | Use the same content in both versions to make the comparison fair. |
| 6 | Test with a timed task, "Find the most urgent line and save the check," on both versions; the faster one with fewer mistakes guides the launch choice. | Kept | A number gives us real evidence for picking the launch version, not just opinions. |

**Real outside sources:** price ranges and repair explanations come from real, public sources (for example [RepairPal](https://repairpal.com/estimator), the [FTC](https://consumer.ftc.gov/articles/0211-auto-repair-basics) and [NHTSA](https://www.nhtsa.gov/recalls)), each shown with its publisher, how it makes money and the date we checked it. The quotes themselves stay fictional samples.

**Keyboard check** (Jit Patel): using only Tab, Shift+Tab, Enter and Space, pick a service, go through every step, tick a question, save, and clear history with the confirm box. Expected: every control is reachable in order, focus is always visible, and the confirm box can be cancelled with the keyboard.

**Phone check** (Mayumi Zurita, on an iPhone in Safari): run US-1 to US-3. Expected: no sideways scrolling, buttons are easy to tap, the Saved checks sidebar moves below the main content, and the saved check is still there after a reload.

**Protecting private data:** the site asks for no names, phone numbers, addresses, VINs or plates; users only pick a sample quote. Saved checks stay in the user's own browser (`localStorage`) and are never sent anywhere. The recall check is a link to NHTSA, so any VIN is typed on NHTSA's site, not ours. Clear history deletes everything we saved.

**One thing to measure:** how many people press **Save**, compared with how many open the site. **Tool:** [GoatCounter](https://www.goatcounter.com/), a free, privacy-friendly counter with no cookies, which can count a Save click as an event. Plan only; not set up.
