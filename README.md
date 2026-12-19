# Public Comment — Fireworks contest snapshot

A self-contained, Sonoran-themed prototype. Start with a concern and a Tucson-area location; **no case number or address is required**. It is a small, hand-curated official-source sample, not a live citywide comment index.

## Run and test

1. Open `index.html` in a modern browser. No install, API key, or server is needed to run the saved sample.
2. Run `node test.cjs`. The suite uses Node’s built-ins. It runs **209 existing cumulative checks + 15 worksheet checks**. The first 99 are also printed separately as part of the cumulative suite. The worksheet checks and one dedicated replay button support the practice demo; ordinary searches keep their separate date checks.
3. Use **Try the December 16 worksheet replay**. It fills exactly `Where can I weigh in on Tucson’s native plant list?` with location `Tucson, AZ`. Nothing is sent. The replay is **dated local data, not live retrieval**.

## For judges

This repository is a self-contained local HTML app and test suite. There is no build step, server, account, or network dependency for the saved sample. Open `index.html`, use the replay button, and inspect the linked official sources.

The demo is intentionally a **dated replay** from December 16, 2026. It does not claim that a meeting is currently open. The point is to show how a concern can be checked against a saved official notice, how relevance is labeled, and how a verified route leads to an optional local worksheet. Nothing is submitted.

## Demo cues and coverage

- Point to the **Historical replay** warning and **Direct agenda match** on the Landscape Advisory Committee result. Its [official agenda, p. 1](https://assets.tucsonaz.gov/share/bcc/43655.pdf) lists item **3.A “Plant List + Memo to M&C — Discussion”** and, separately, item **5 “Call to the Audience (time permitting)”**. The meeting is listed for 3:30–5:00 p.m., in person or on Teams. The item is an advisory discussion, not a vote to remove or preserve saguaros on a parcel; no advance signup or written-comment route for it is verified. Point to the official agenda links and the **who decides / who advises / who accepts input** section.
- Point to the **Mayor & Council standing written-feedback** card labeled **General feedback only**. It is a channel, not a hearing on the plant list. The only upcoming Council meeting in the saved sample is marked **canceled**, offers no worksheet, and is a notice to watch. The Clerk's portal is the place to check for a new agenda.
- Select **Draft my comment** on the verified LAC agenda result to open the worksheet. Try editing an answer and copying again to verify that the clipboard follows your edits. Fill its three fields in your own words; the preview updates. **Copy comment** copies the assembled draft, including edits. The draft stays in page memory, is not saved, and nothing is submitted. **Drafts are optional**; the worksheet does not send or address a comment for you. A verified route opens it; a canceled meeting, view-only link, or standing feedback card does not.
- For the proposal example, enter `I want to protect saguaros in Tucson` at `Tucson, AZ` and expand the Desert Springs proposal. The saved evidence says **Not verified** for saguaros documented on site and for a preservation/relocation/removal outcome. That does not mean no saguaros. **Not verified** is also the expected state for missing plant records; the generic Booher garage proposal has no plant record and makes no plant claim. A historical LAC plant-list match does not establish a parcel impact.

The snapshot was read **December 16, 2026**; it does not confirm a meeting is open now. Normal search withholds the dated open routes after the snapshot; the explicitly labeled worksheet replay uses that dated sample for practice only. No background requests, analytics, accounts, cookies, storage, submissions, or messages are implemented. Official links open only when followed. Coverage is limited to the saved records in `index.html`: selected Tucson-area boards and commissions, Council, and two development leads. Jurisdictions outside the sample are not covered. A meeting or viewing link alone is not a comment route. CAP costs alone are not a flooding match. Desktop and mobile checks exercised the worksheet, editing, copying, and its negative cases. They are not a check of current meetings or other agencies’ agendas.

## Project origin and scope

- **Separate prior project:** AI for Advocacy predates this work. It is a separate project and is not included in this repository. Its private repository and history are not included here.
- **Built for the event:** The Public Comment prototype was developed during the December 2026 Fireworks Ultra-fast Buildathon with Codex assistance. The work included an issue-first Tucson civic guide, a dated official-source sample, relevance checks, and the Sonoran Desert interface. The snapshot also includes a local comment worksheet that drafts text from resident-written answers and copies it. It does not send comments, collect submissions, or claim to be a complete index of public input.

## Submission boundaries

This repository contains only the runnable prototype, its tests, and this guide. Keep credentials, private prompts, personal data, screenshots, logs, and unrelated work out of it. Check the contest dashboard for the current submission deadline and required artifacts.
