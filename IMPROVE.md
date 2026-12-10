# FixWise Improve

**Draft.** Items marked *To fill in* wait for the classmate's test and the fix.

## Version we would launch

**Version A, step by step:** https://mayumizurita.github.io/fixwise-car-repair-research/version-a.html

Why: *(confirm after the classmate test)* one decision per screen suits a stressed first-time car owner, and it was the research team's original choice. See [Build A/B](BUILD.md).

The other version stays live for comparison: [Version B, one page](https://mayumizurita.github.io/fixwise-car-repair-research/version-b.html).

## Classmate test, without coaching

**Issue:** [#3 Outside student test](https://github.com/mayumizurita/fixwise-car-repair-research/issues/3)

**Customer task:** "Your car's front brakes are grinding, and a shop gave you a quote of about $780. Find the most urgent line on the quote, save your check, then reload the page and find your saved check again."

| | First try | Retry after the fix |
| --- | --- | --- |
| Reviewer | *To fill in (name, GitHub)* | Same reviewer |
| Date and device | *To fill in* | *To fill in* |
| Finished the task? | *To fill in* | *To fill in* |
| Time | *To fill in* | *To fill in* |
| Where they got stuck | *To fill in* | *To fill in* |

## What we changed because of the feedback

| What the reviewer said | What we changed | Commit |
| --- | --- | --- |
| *To fill in* | *To fill in* | *To fill in* |

**Story in one line:** *To fill in, for example: "Our reviewer couldn't find their saved check after reloading. We moved Saved checks above the steps on phones. They tried again and found it right away."*

## Changes made before the classmate test

These came from our own phone-size review during Build, not from the classmate:
- The top menu now folds into a **Menu** button on phones, so the task starts higher on the screen.
- Fewer boxes and more space, so the page feels less crowded (Mayumi's review of the preview).

## Team

| Name | GitHub | Built | Checked for someone else |
| --- | --- | --- | --- |
| Mayumi Zurita | [mayumizurita](https://github.com/mayumizurita) | FixWise Versions A and B, the homepage, the 15 sample quotes, saving and Saved checks, and the fix above | Retested Jit's AutoClarity fixes on [#2](https://github.com/Jit380/autoclarity-research/issues/2), [#4](https://github.com/Jit380/autoclarity-research/issues/4), [#5](https://github.com/Jit380/autoclarity-research/issues/5) and [#11](https://github.com/Jit380/autoclarity-research/issues/11) |
| Jit Patel | [Jit380](https://github.com/Jit380) | [AutoClarity](https://jit380.github.io/autoclarity/), the team's chosen shared product | Keyboard check of FixWise ([#4](https://github.com/mayumizurita/fixwise-car-repair-research/issues/4)), *pending* |

## AI help

Claude (AI) wrote most of the code and the automated checks, and drafted these records. Mayumi chose every feature, reviewed each preview before it went live, and decided what to keep or change. A teammate or classmate checked the work in the linked issues.

## Setup

Plain HTML, CSS and JavaScript on GitHub Pages from `main`. No build step. To run locally: `python3 -m http.server` in the repository folder, then open http://localhost:8000/. Saved checks are kept in the browser's `localStorage` under `fixwise:checks`.

## Still needs work

- Price ranges are national averages from one publisher (RepairPal). A second source would make them more balanced.
- Saved checks live in one browser only, so they don't move between a phone and a laptop.
- The quotes are samples. Users can't enter their own quote yet.
- Real-iPhone and person-run keyboard checks are still pending (see [Build A/B](BUILD.md)).
