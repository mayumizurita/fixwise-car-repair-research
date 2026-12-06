# FixWise Research: Helping New Car Owners Make Repair Decisions

Research date: December 5, 2026 · Research site: [`index.html`](index.html) · Decision issue: [#1](../../issues/1)

## Summary

FixWise (working name) helps first-time car owners decide what to do with a repair quote: is it urgent, is the price reasonable, and what should they ask the shop. Our research shows that the big existing sites each answer only one part of that decision. Each one also earns money from shops or mechanics. That leaves room for a neutral explainer.

The team names (Teammate A, B, C) are placeholders. Replace them with real names before you submit.

### Research questions we used

1. Where do people who know little about cars go today when they get a repair quote, and how do those sites make money?
2. What do new car owners not understand about a quote: the parts, the labor, the urgency, or their rights?
3. Which decision are they most afraid of getting wrong: overpaying, getting upsold, or ignoring a safety issue?
4. Should our site be a step-by-step tool, a reference library, or both?
5. What would make them trust a site that is not a shop?
6. Which claims can we back with official sources, such as the FTC, NHTSA, or state attorneys general, and which change from state to state?

## Part 1: Comparing three sites, two ways to present the product, and two customers

Two of the three sites earn money when you book a repair through them. Only the government site is fully neutral, and it covers just one thing: safety recalls. All three sources were opened on December 5, 2026.

| Site | What it does for a non-expert | How it makes money / related business | What we learn for FixWise |
| --- | --- | --- | --- |
| [RepairPal Fair Price Estimator](https://repairpal.com/estimator) (accessed Dec 5, 2026) | You enter your car and zip code and get a fair price range for a repair. The range is built from industry parts and labor data plus RepairPal's own labor-rate model. | **Related business: a network of certified shops.** Certified shops agree to honor the estimator's price range, and the estimate is guaranteed for 30 days ([FAQ](https://www.repairpal.com/faq)). Partners such as Consumer Reports and USAA send their members to this network. The price tool brings in customers for the shops. | A price range is useful, but the site doesn't tell you whether you need the repair at all. |
| [YourMechanic](https://www.yourmechanic.com/support) (accessed Dec 5, 2026) | You request a quote and usually get it instantly, with labor and parts listed separately. A mobile mechanic then comes to your home. | **Related business: a mechanic marketplace.** The quote is how you start booking. YourMechanic sells the repair itself and backs the work with a 12-month/12,000-mile warranty ([why.yourmechanic.com](https://why.yourmechanic.com/)). | Splitting parts from labor makes a quote easier to read. We should copy that, without the booking. |
| [NHTSA Recalls lookup](https://www.nhtsa.gov/recalls) (accessed Dec 5, 2026) | You enter a VIN or license plate to see unrepaired safety recalls. The [VIN tool](https://vinrcl.safercar.gov/vin/) covers the last 15 calendar years. | **No business. It is a federal agency.** Carmakers supply the recall data. Dealers do the recall repair, and the owner pays nothing. | A free recall check is a quick win. Some "repairs" may turn out to be free recall work. |

### Two ways to present the product

| Option | What the user sees | Strength | Risk |
| --- | --- | --- | --- |
| A. Guided Quote Checker | A step-by-step flow: enter a quote, see each line explained in plain words, get an urgency rating and a list of questions to ask the shop | It matches the stressful moment people are actually in | It must handle messy, inconsistent quote formats |
| B. Learn-first reference library | Short articles and a glossary ("What is a brake rotor?") plus maintenance schedules | Simple to build, works well for search, and is easy to keep accurate | People read it before they need it, or not at all |

### Two possible customers

| Customer | Situation | What they need most |
| --- | --- | --- |
| First-time car owner (student or new grad, first used car) | Gets an $800 quote and has no one to ask | To understand the quote and know what is urgent |
| Busy parent | Has little time and needs the car for school runs | A fast "fix now or wait" call and one trusted shop |

We chose the **first-time car owner** with **option A**. In a [2016 AAA survey](https://newsroom.aaa.com/2016/12/u-s-drivers-leery-auto-repair-shops/), Millennials were less likely than Baby Boomers to have a repair shop they trust (55% vs 76%).

## Part 2: Customer, task, and features

**Customer:** a first-time car owner, age 19–26, who bought a used car about 8 years old and has no mechanic they trust. **Task:** decide whether to approve a front-brake quote for about $780 before the shop closes today.

### From observation to feature

| # | Observation (source) | Feature | What we're assuming | How we could test it |
| --- | --- | --- | --- | --- |
| 1 | AAA found 76% of drivers who distrust shops name unneeded services as a reason ([AAA, 2016](https://newsroom.aaa.com/2016/12/u-s-drivers-leery-auto-repair-shops/)) | An urgency tag for each line ("Safety: fix now" / "Soon" / "Can wait") and three questions to ask the shop | Users will actually ask the shop those questions | Hand 5 classmates a sample quote. Count how many would use at least one question. Target: 3 of 5. |
| 2 | YourMechanic quotes list labor and parts separately ([support page](https://www.yourmechanic.com/support)) | A line-by-line breakdown of parts vs labor, in plain words | Real shop quotes show parts and labor separately | Collect 10 real quotes (photos, with personal details hidden) and count how many separate them |
| 3 | RepairPal says a certified shop's price can still differ from its estimate because each shop has its own parts prices and labor rates ([estimator](https://repairpal.com/estimator)) | Show the price as a range with "why your quote may differ," never as "overpriced" | A range calms people down more than it confuses them | Show 6 people two versions (a range vs a single verdict) and ask which they trust more and why |
| 4 | Recall repairs are free at the dealer ([NHTSA](https://www.nhtsa.gov/recalls)) | A first step that asks for your VIN or plate and checks for open recalls | Users can find their VIN in under 2 minutes | Time 5 people finding their VIN on their own car |
| 5 | The FTC says to ask for a written estimate that lists the problem, the parts, and the labor ([FTC](https://consumer.ftc.gov/articles/0211-auto-repair-basics)) | A "Your rights" card that links to your state's rules | First-time owners don't know they can ask for this | Ask 10 people one survey question: "Can you ask a shop for a written estimate?" |

### Roleplayed customer answers

> **ROLEPLAYED, NOT A REAL INTERVIEW.** Teammate B played "Jordan, 21" to warm up our questions. Nothing below is evidence. Every assumption above still needs a real test.

- **Q: What did you do the last time you got a repair quote?** *Roleplayed answer:* "I Googled the part name and got lost in forum threads, then just paid."
- **Q: What would make you trust a site?** *Roleplayed answer:* "Knowing they don't get paid by the shop."
- **Q: Would you type in your quote?** *Roleplayed answer:* "Only if I can take a photo instead of typing."

### Optional AI feature

**Explain-my-quote:** the user uploads a photo of a quote, and AI reads the lines and explains each one in plain language. Two guardrails: the AI never says whether a price is fair, and every safety claim links to an official source. The AI only explains. Prices come from ranges with a named source (finding #3).

## Part 3: Peer review and team decisions

Teammate C opened the RepairPal estimator page and challenged assumption #3. The challenge: a price range from a company whose certified shops honor that range is not a neutral benchmark. The team agreed to always show who publishes each price range and how that publisher makes money.

### Peer review record

- **Source opened:** [RepairPal Fair Price Estimator](https://repairpal.com/estimator) and [FAQ](https://www.repairpal.com/faq), accessed Dec 5, 2026
- **Assumption questioned:** "A price range tells the user whether their quote is reasonable."
- **What the peer found:** RepairPal's own page says certified shops may charge differently because of their own parts and labor rates. The same shops are part of RepairPal's business.
- **Decision:** Label every price range with its publisher and that publisher's business model. Show "why your quote may differ." Never show a verdict such as "overpriced."
- **Recorded in:** GitHub [issue #1](../../issues/1) (text also in [`ISSUE-price-range-decision.md`](ISSUE-price-range-decision.md))

### Team log

| Teammate | Researched | Checked | Helped decide |
| --- | --- | --- | --- |
| Teammate A | RepairPal and YourMechanic: business models and how quotes work | That every link in Part 1 opens and has an access date | Option A (Quote Checker) over option B |
| Teammate B | NHTSA recalls; FTC and state rules on estimates; played the roleplay customer | The AI suggestions in Part 4 against the original sources | Putting the recall check as step 1 |
| Teammate C | AAA survey on trust in repair shops | Peer review of assumption #3 | The "no verdict" price rule (GitHub issue #1) |

## Part 4: Checking AI suggestions against original sources

Of five AI suggestions, one held up as stated and four needed a fix. The most common problem was presenting a state-by-state rule or a dated figure as one national fact.

| AI suggestion | Original source checked (accessed Dec 5, 2026) | Result | What we changed |
| --- | --- | --- | --- |
| "A shop can never charge more than 10% above a written estimate." | [Minnesota AG](https://ag.state.mn.us/Consumer/Handbooks/Cars/CH10.asp): generally 10%. [Florida guide](https://orangecountyfl.net/Portals/0/Library/Open%20Government/docs/Motor%20Vehicle%20Tips%20FAQ-CERT.pdf): $10 or 10%, whichever is greater, but no more than $100. [Washington AG](https://www.atg.wa.gov/auto-repair): 110% rule for liens | **Wrong as a national rule.** The limit varies by state. | The rights card links to the user's own state; no single number is shown |
| "NHTSA's lookup shows every recall ever issued for your car." | [NHTSA VIN tool](https://vinrcl.safercar.gov/vin/): only unrepaired recalls from the past 15 calendar years | **Wrong.** | The site copy says "open safety recalls from the last 15 years" |
| "RepairPal has over 4,000 certified shops." | [Estimator page](https://repairpal.com/Estimator) says 3,800+. A [partner page](https://repairpal.com/partners/sellcaradvisor) says over 4,000 | **The sources disagree.** | Write "about 3,800–4,000 (RepairPal, Dec 2026)" |
| "YourMechanic offers 500+ services." | The 500 figure came from a third-party review ([Ridester](https://www.ridester.com/?p=10402)). YourMechanic's own [city page](https://www.yourmechanic.com/city/commerce-city-co) says over 600 | **Out of date or second-hand.** | Use the company's own page, with a date |
| "Two in three U.S. drivers don't trust repair shops (AAA)." | [AAA newsroom, Dec 1, 2016](https://newsroom.aaa.com/2016/12/u-s-drivers-leery-auto-repair-shops/) | **Correct, but from 2016.** | Always show the year next to the figure |

Our rule: an AI suggestion goes on the site only after a teammate opens the original source and logs the link and the date in this table.

### Audio and transcript

We added no audio to the research site. If you record a 60-second walkthrough, post this script next to it as the transcript:

> "FixWise helps first-time car owners make sense of a repair quote. Step one: check your VIN for free recall repairs on NHTSA's site. Step two: see each line of your quote split into parts and labor, in plain words, with an urgency tag. Step three: compare against price ranges, and always see who published them. Step four: take three questions to the shop, and ask for a written estimate. The rules on estimates vary by state, so we link to yours."

## Sources

All sources were accessed December 5, 2026.

- [RepairPal Fair Price Estimator](https://repairpal.com/estimator) · [RepairPal FAQ](https://www.repairpal.com/faq) · [RepairPal partner page (SellCarAdvisor)](https://repairpal.com/partners/sellcaradvisor)
- [YourMechanic support](https://www.yourmechanic.com/support) · [why.yourmechanic.com](https://why.yourmechanic.com/) · [YourMechanic city page](https://www.yourmechanic.com/city/commerce-city-co)
- [NHTSA Recalls](https://www.nhtsa.gov/recalls) · [NHTSA VIN lookup](https://vinrcl.safercar.gov/vin/)
- [AAA: Most U.S. Drivers Leery of Auto Repair Shops (Dec 1, 2016)](https://newsroom.aaa.com/2016/12/u-s-drivers-leery-auto-repair-shops/)
- [FTC: Auto Repair Basics](https://consumer.ftc.gov/articles/0211-auto-repair-basics)
- [Minnesota AG Car Handbook](https://ag.state.mn.us/Consumer/Handbooks/Cars/CH10.asp) · [Washington AG: Auto Repair](https://www.atg.wa.gov/auto-repair) · [Orange County, FL: Motor Vehicle Repair FAQ](https://orangecountyfl.net/Portals/0/Library/Open%20Government/docs/Motor%20Vehicle%20Tips%20FAQ-CERT.pdf)
- [Ridester: YourMechanic review](https://www.ridester.com/?p=10402) (third-party source, used only in the AI check)
