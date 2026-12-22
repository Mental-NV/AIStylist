# Can I wear this, and what should I buy with it?

**UX review of [mobile v0.3](ui-ux.md) and [PRD v0.2](prd.md) · 22 December 2026**

**Verdict — the single-item check is the strongest part.** I would keep its clear reasons, explicit Save and honest uncertainty. I would revise the journey before building it. A shopper who arrives with screenshots cannot use them. A shopper holding a shirt can learn that it matches, but has to leave the result to discover what would complete the outfit. At the end, “Complete” still leaves them to reconstruct a shopping list.

**Recommended path** — Start with a photo of a piece or an idea → confirm a goal → check a piece → save it → see what to find next → verify the outfit and take the list to the till. Keep colour advice available throughout. Ask for the minimum information that can change the next decision.

**Method.** I rendered the 20 mobile SVGs at 390 × 844, inspected labels, spacing and contrast, and walked the tasks below against the screens and written transitions. “Shown” means the design depicts a route. “Specified” means a necessary step exists only in writing. “Blocked” means the proposed flow lacks that capability. These are expert walkthroughs. There is no running app or participant data to establish speed, comfort or accuracy. The proposed changes below are separate from the current requirements.

## What happened on the three journeys

### 1 · First visit, already in a store

**Task.** I have a shirt in hand. I know my colour type, have no full-length photo and want to shop without sharing a picture of myself.

| Attempt | Finding | Change |
| --- | --- | --- |
| Open the app and start | **Specified.** [Today](forms/01-today.svg) already has an active target, a draft and a saved look. The empty state exists only in the contract. The camera requires a target first. | Show **Set a shopping goal** and **Check a piece** on first open. The latter can capture a local draft immediately. Ask for the occasion and style on review before checking. Keep the image through setup. |
| Set Autumn without photos | **Shown across several screens.** [Setup](forms/02-profile-setup.svg) says “Two photos to start”. The alternative sits below a disabled action. “Not now” is at the top right. [The picker](forms/04b-profile-picker.svg) assumes knowledge of seasonal names. | Offer **Choose my colours**, **Help me choose** and **Skip for now** together. Show named swatches beside seasonal choices and an “I'm not sure” option. Leave body shape unset. |
| Get colour help with only a face photo | **Blocked by design.** A13 requires both photos to start. [The inconclusive screen](forms/04c-profile-uncertain.svg) can already keep one useful result after analysis. | Propose independent, optional daylight face analysis. Defer silhouette advice and any full-body photo until requested. This changes A02/A13. Until then, lead with manual selection and skip, and explain the two-photo requirement before opening the picker. |

If skipped, say **“Style and occasion checked. Add your colours for a palette check.”** Let the shopper return to this item after adding a palette. Keep the existing review, consent, correction and deletion choices. A selfie offers a tentative palette. A shopper can prefer a different colour, and a hanger photo cannot establish fit.

### 2 · Two screenshots, no style vocabulary

**Task.** I like the cut in one screenshot and the muted colours in another. I need an outfit for work. Closed toes are mandatory. I want to reuse one reference for a date.

**Blocked at [Explore](forms/05-explore.svg).** The only routes are starter ideas or a custom target. [The editor](forms/06-target-editor.svg) has no reference input either. Using the garment camera would confuse inspiration with actual merchandise. The Elegant filter also displays Smart casual · Date. The featured “look” shows just a shirt, so there is little evidence for choosing the whole outfit.

**Proposed path**

1. **Goals → New goal → Add inspiration.** Pick several photos or screenshots, paste one, or drop files where supported. Also offer **Choose a style** and **Browse ideas**. Show full outfits on starter cards. Make tapping and selecting work without dragging.
2. Show removable previews. Ask **“What do you like?”** Offer optional **Cut / Colours / Overall style** per image. Let the shopper crop people out. Review what will be analysed before sending anything. Keep only confirmed cues by default. Never use a reference person's appearance to infer the shopper's profile.
3. Ask **“Where will you wear it?”** The shopper chooses **Work**. Suggest **Elegant**, **Straight cut** and **Muted colours** as editable preferences with their source images. If images disagree, offer a choice or split into two goals. A short note like “Only the jacket from photo 2” can resolve ambiguity.
4. Preview **Elegant · Work** as the editable name. Show **Must have** separately from **Prefer**. The shopper explicitly sets **Closed-toe shoes** as required and optionally adds an outfit limit. No name or paragraph is required. **Save goal** makes it active and offers **Check a piece**. A new goal starts with zero items.
5. To reuse the idea, copy the style cues into **Smart casual · Date**, review the rules afresh and start with an empty shortlist. The work shoe rule and garment approvals stay with Work.

Use **Goals** in the tab bar, **Shopping goal** on first mention, and **Ideas** for browsing. “Explore” describes browsing well but hides the task of creating something. Replace “Target”, “Brief” and “Group” in the UI with one named goal containing **Details / Pieces / Looks**. Use **Check a piece** before a decision and **Save to Work** afterwards. “Add garment” currently implies the item has already been accepted.

### 3 · One hand free, several items on the rail

**Task.** Build an elegant work outfit for up to ₽16,000. Try the shirt, chinos, open sandals and closed shoes. Find the look again and check the sandals for a date.

| Attempt | Finding | Change |
| --- | --- | --- |
| Photograph the shirt | **Shown.** With an active goal, the minimum is four actions per saved item — Add garment → shutter → Check match → Save. [Review](forms/08-review.svg) also presents price, size, angles, store and notes every time. | Keep the preview and explicit check. Show goal, image, editable category and colour. Collapse optional details. Surface a required price or size immediately. Keep **Retake** near **Check**. |
| Decide in bad light | **Shown.** [Uncertainty](forms/10c-uncertain.svg) gives a useful question, then offers a retake or generic manual entry. [Match](forms/10a-match.svg) repeats “Fits the work brief” without explaining the style evidence. | Put **Navy / Black / Retake** by the question, with another colour available. When resolved, lead with “The structured collar echoes your reference. Muted navy works with your palette.” Show unverified fit separately. |
| Save the shirt, then the chinos | **Gap after Save.** The positive result offers another target. No visible route to check the next piece or see combinations with this one. [Pieces](forms/11-pieces.svg) gives a count without saying what is missing. | On Save show **Saved to Elegant · Work** and actual progress. After the chinos, show **2 of 3 · Find closed-toe shoes** and **Check next piece**. If an outfit is possible, show **See looks with this shirt**. Keep the goal and selected item through the loop. |
| Try sandals, then closed shoes | **Shown in part.** [Rejection](forms/10b-reject.svg) names the rule correctly. Checking another goal is the primary action, while continuing the work trip is missing. | Lead with **Check another pair**. Offer **Also check for Date** without switching the trip. Only an explicit save adds the item to Date. A Work exception stays out of automatic looks by default. |
| Find and buy the outfit | **Partial.** [Looks](forms/12-looks.svg) has complete and draft combinations, but no visible style/occasion filters. [Look detail](forms/13-look-detail.svg) says “Pin” with no visible pin control. [Bought](forms/14-garment.svg) is buried one level deeper. | Show the best eligible combination automatically. Keep **Swap** and a visible **Pin** beside each piece. Add a list with item, price, size, store/rack note and **Mark bought**. Reopen it from Today. |

## What belongs to AI, lists and the shopper

| Decision | Fastest input to try | Division of work |
| --- | --- | --- |
| Personal colours | Known season with swatches, skip, or optional daylight face photo | AI suggests a palette and flags poor light. The shopper confirms or corrects. Apply it as advice, especially near the face. Keep profile colours separate from inspiration colours. |
| Fit and silhouette | Optional choices such as relaxed, straight or fitted. Confirm comfort after trying on. | Use visible cut as a suggestion. Never infer measurements, size availability or physical fit. A body photo adds little to the core purchase decision. |
| Occasion | Short list — Work, Date, Weekend, Wedding, Party, Travel, Other | The shopper supplies context. “Outdoor client dinner” can be a custom label or note. An outfit photo cannot establish the event or its rules. |
| Style | Visual presets — Elegant, Smart casual, Casual, Minimal, Sporty, Other — or inspiration photos | AI translates recurring visual cues into editable suggestions. Confirm one main style for grouping. Optional descriptors can refine it. Avoid a mandatory fashion quiz. |
| Dress code and spending | Explicit switches for common rules, numeric budget with currency and scope, optional short note | AI may propose a structured rule from text. The shopper must confirm a hard requirement. Apply confirmed rules and arithmetic consistently. Never turn a preference into a veto. |
| Item on the rail | One garment photo, gallery or manual category and named colour. A second angle only for missing evidence. | AI suggests item type, colour, cut and visible details. Flag glare, blur or multiple garments. Ask one question that can change the verdict. Manual input remains available when photography is prohibited. |
| Exact facts | Type a single price or pick size. Optionally scan a tag for several fields. Reuse the last confirmed store. | Confirm any text read from a label. Never estimate cost, fabric or stock from appearance. Free text is useful for exceptions and where to find the item again. |
| Looks | Save, pin, swap, mark bought | Rules select eligible items, fill slots, deduplicate and calculate totals. AI ranks compatible combinations and explains a concrete tradeoff. Only user-approved pieces can appear in the shopping list. |

## Grouping and purchase checks

**One piece, independent decisions.** In **Goals**, filter by occasion and style, then choose a named goal. In **All looks**, use the same filters and group results by goal. Within one goal, default to **Looks** and **Pieces** with category, store, price and purchase filters where relevant. Keep the active goal visible in capture, review and result. Browsing, filtering or checking for another goal never silently changes it. Only **Shop this goal** switches subsequent scans.

- Multiple choices within one filter broaden results. Different filters narrow them. **Work + Elegant** hides Smart casual · Date. **Work or Date + Elegant** can show two groups, each with its own eligible pieces. A missing combination offers **Clear filters**. Never assemble an outfit by pooling groups.
- A saved shirt may pass for both occasions after separate checks. One purchase updates both lists. A stale check, rejected pair or inspiration image cannot fill a slot. Preserve saved looks with a recheck warning when a rule changes.
- Keep **outfit completeness** separate from **what remains to buy**. A dress or jumpsuit plus shoes can also complete a look. A missing piece should offer an eligible saved option first, then a targeted scan. The shopper chooses what fills a saved draft.

| Work example | What the shopper should see |
| --- | --- |
| Shirt ₽3,490 and chinos ₽5,290 | **Partial · ₽8,780 so far.** Find closed-toe shoes up to ₽7,220. |
| Add derbies, price unknown | **Three pieces · shoe price needed.** Show the known subtotal. A hard budget remains unverified. Keep an unverified candidate in the draft until checked. |
| Derbies cost ₽6,990 | **Complete · ₽15,770 · ₽230 left.** Ask the shopper to verify size/fit and any unresolved requirements before marking the list ready. |
| Derbies cost ₽7,500 instead | **₽280 over budget.** Offer a shoe swap while keeping the other pieces. Avoid rejecting an otherwise useful pair across all possible outfits. |
| Chinos already bought in this look | **Two left to buy · ₽10,480.** Keep the full outfit total of ₽15,770 visible. Marking bought changes purchase status only. |

“Ready to buy” means the shopper has a complete, current look, all required checks pass, and the shopper has confirmed the items they can buy. Keep size and location editable on the list. Never promise retailer availability or checkout.

## Ergonomic fixes before a pilot

1. **Keep the camera and verdict readable.** The 64 pt shutter and 52 pt main actions are good starting points. On Today, the 229 pt active card pushes the check action to mid-screen. Compress it to a switchable goal row and anchor **Check a piece** above the bottom navigation. On the result, put the verdict and decisive reason above a smaller thumbnail. The current image takes 203 pt before the verdict.
2. **Make touch areas explicit.** Explore and Pieces draw 30 pt chips. The Pieces/Looks switcher is 38 pt high. Verify non-overlapping 44 pt iOS or 48 dp Android targets using the project's own criteria. Visible bounds cannot establish hit areas. Give **Edit details** and **Discard** separate controls on [Offline](forms/09b-offline.svg), which promises a draft but shows no save action. Put **Keep draft** there and require explicit retry.
3. **Prioritise decision text.** The match evidence is 12 pt. Start at 15–16 pt with wrapping and test enlarged text. At native size I found no unintended text collisions. White on pine measures 10.04∶1 and muted text on paper 5.79∶1. The navy swatch on the pine Today card is only 1.21∶1. Give swatches names and contrasting edges. Label which palette they represent.

## Checks on the proposed flow

I exercised a separate interactive sample trip in Chromium at 320, 390 and 736 px viewport widths. I inspected light and dark views, checked for horizontal overflow and repeated the narrow layout after fixing a wrapped price. The sample uses two goals, five pieces and one outfit per goal. Suggestions and garment photos are simulated. Dropped images are temporary local previews and receive no analysis.

| Test | Result in the sample trip |
| --- | --- |
| Start from a piece with no profile, then create the goal | The selected shoes returned on review. Starting from a goal also worked with a manually selected Autumn palette. |
| Select two sample cues, drop a PNG, remove it and pick a PNG | Previews appeared and could be removed. Saving the goal left zero saved items. |
| Leave a price blank, then check the shirt and chinos | The work limit triggered a request for price. With both prices entered, the next prompt specified closed-toe shoes up to ₽7,220. With no limit, the Date look showed a known subtotal and flagged the missing price. |
| Reject sandals for Work and save them for Date | Work remained active with its original two items. Filtering by Elegant hid Date. Adding Date to that filter showed an empty state and clearing it restored both goals. |
| Finish, save and revisit | Derbies produced ₽15,770. Marking chinos bought left ₽10,480 to pay. Both values survived a reload in the test wrapper. |
| Start with derbies priced at ₽7,500, then add the other pieces | The draft showed a ₽280 overrun and could not be saved as a ready look. Checking and explicitly swapping in sample loafers at ₽5,490 gave ₽14,270. |

These checks cover navigation and example calculations. Camera handling, AI accuracy, physical reach, assistive technology and shopper comprehension remain untested. The prototype omits production features such as offline recovery, automatic profile analysis, pinning and multiple concurrent looks.

## What to validate next

**First test** the empty start, reference review, saved-item loop and shopping list with shoppers. **Then** test the goal switcher and filters, low-light correction, denied permissions and offline draft recovery on a device. Defer automatic body analysis and advanced tagging until shoppers show a need.

Run the same tasks with first-time shoppers who do and do not know their colour type. Compare the current and proposed paths in alternating order. Use sample images, a small phone, one hand occupied, enlarged text and a screen reader. Do not coach participants with button names.

| Prompt | Observe |
| --- | --- |
| “You're in a store. Check this shirt without sharing personal photos.” | Can they start, skip and explain what was actually checked? Count detours and permission surprises. |
| “Use these two screenshots for work. You like the cut of the first, the colours of the second. Your office requires closed toes.” | Can they distinguish references from stock, correct a style suggestion and identify the one mandatory rule? |
| “Spend at most ₽16,000. This picture is dim. Try these two pairs, then show what you would take to the till.” | Record time to first useful verdict, retakes, repeat taps, reach changes, wrong saves, and whether they notice a missing price. Can they identify the three items and total? |
| “Use the rejected sandals for a date. Return to your work outfit and buy the chinos.” | Check goal isolation, filter recovery, saved-look retrieval and the remaining spend. Repeat after interruption and loss of connection. |

Treat silent uploads, unintended saves, cross-goal leakage and false budget passes as blocking errors. Collect observed completion, explanations and time before setting usability targets.
