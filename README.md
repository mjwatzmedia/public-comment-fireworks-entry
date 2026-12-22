# Public Comment

Public Comment helps Tucson residents find where to weigh in on an issue without already knowing a case number, address or government body. This Sonoran-themed prototype ranks relevant public-input opportunities using a curated sample of official records and offers an editable comment worksheet when a participation route is verified.

## Run the prototype

1. Open `index.html` in a modern browser. No installation, server or API key is required.
2. Run `node test.cjs` to execute the automated logic tests: 209 cumulative checks (including the first 99 checks reported separately) plus 15 worksheet checks.

## Walkthrough

Click **Try the December 16 worksheet replay** to search:

- Concern: `Where can I weigh in on Tucson’s native plant list?`
- Location: `Tucson, AZ`

The replay uses historical data from December 16, 2026, for demonstration only.

1. **Direct agenda match:** The Landscape Advisory Committee's [official agenda (p. 1)](https://assets.tucsonaz.gov/share/bcc/43655.pdf) includes the plant-list discussion (item 3.A) and a separate call to the audience (item 5, time permitting). The result explains who decides, who advises and who accepts input. No advance sign-up or written-comment route is verified for that item.
2. **General feedback only:** The standing Mayor & Council written-feedback channel is not a hearing on the plant list. The canceled Council meeting is a notice to watch, not a participation opportunity.
3. **Draft my comment:** Open the worksheet on the verified agenda result, complete its three prompts and edit your answers. The preview updates as you type, and **Copy comment** copies your latest draft. Canceled, view-only or general-feedback results do not open the worksheet.

For a second example, search `I want to protect saguaros in Tucson` and expand the Desert Springs proposal. A **Not verified** plant finding means evidence is missing; it does not mean there are no saguaros. The Booher garage proposal has no plant record, and the advisory plant-list discussion does not establish impacts at either parcel.

## Scope and safeguards

- The prototype covers selected Tucson-area public bodies and two development leads, not a complete citywide index.
- Ordinary searches use date checks to withhold expired opportunities. The explicitly labeled replay is not live retrieval or current participation guidance.
- A meeting listing or viewing link is not sufficient evidence of a comment route. Likewise, CAP costs alone do not establish relevance to flooding.
- Drafts stay in page memory. The app implements no accounts, analytics, cookies, persistent storage or automatic network requests; it does not submit comments. Official links open when followed.
- Desktop and mobile checks covered opening, editing and copying the worksheet, including cases where it should not be available.

## Project origin

Developed during the December 2026 Fireworks Ultra-fast Buildathon with Codex assistance. The build includes the issue-first guide, official-source replay, relevance checks, Sonoran Desert interface and local worksheet. AI for Advocacy is separate prior work; its repository and history are not included.

This README was streamlined after the buildathon. The [submitted snapshot](https://github.com/mjwatzmedia/public-comment-fireworks-entry/tree/3432aaefe0da10d48f610537c1dbc6d28fcabf34) remains unchanged.
