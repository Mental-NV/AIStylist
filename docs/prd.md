# AI Stylist · Product requirements
Status: Draft v0.2 · Working name · 20 December 2026

## 1. Product
A mobile shopping companion that helps someone decide which clothes to buy and shows how those items could work together. The user first defines what suits them and what they are shopping for. In a physical store they photograph a garment, get a useful decision, and build looks using only items they have captured and accepted.

**Primary user:** Someone shopping for a specific look who finds it hard to judge individual pieces in isolation. First scenario: an elegant work outfit. Second: a relaxed date outfit, with a different dress code and some shared pieces.

**Product rule:** We evaluate a garment against the user's brief, not the user's body. Color type and body shape are editable styling cues, not judgments or hard rules. Style and occasion are separate: “elegant” can fit work, a date, or a ceremony, with different constraints.

## 2. MVP journey
See the [user workflow diagram](ui-ux.md#user-workflow) for the main path and optional actions.

1. **Create a style profile.** Add two photos: one of the face for color type, and one full-body photo for body shape. After review and consent, the app analyzes both and fills in those two fields on a review screen. Save the suggested values or adjust either from its predefined list. The same choices are available without photos, and the user can skip the profile entirely.
2. **Explore and define a target.** Browse examples of style × occasion: Elegant × Work, Smart casual × Date, Casual × Weekend, and similar editable examples. An exploration card explains the palette, silhouettes, dress-code cues and outfit slots without pretending that sample pieces are saved. Save a named target with its occasion, style, optional dress code/season/budget and what is mandatory versus preferred. Support multiple targets, but make one explicitly active while scanning.
3. **Capture one garment.** Open camera from the active target or pick one photo; optionally add extra views, price, store, size, fabric and notes. The user can correct category/color before or after analysis. A result remains attached to the target and profile versions used for that check.
4. **Decide and group.** The AI checks personal palette, active style, occasion/dress code and any stated fit or shopping constraints. A matching garment is saved in the active target group after the user taps Save; clear failures are rejected from that group by default. A user-confirmed match can also be checked against another target and shared there without duplicating the item. Rejection in one group does not alter another. Use real constraints, not aesthetic certainty.
5. **Build looks inside a group.** Generate distinct combinations from eligible saved garments in that group. Show complete looks before partial; explain why each combination works and what is missing. Let the user keep a piece fixed, swap it with an eligible item for the slot, and save/revisit a look. Never insert an item not captured by the user as if it were owned or available.
6. **Revisit after a shopping trip.** Filter by garment type, group, verdict, price known/unknown, and optional store. See whether pieces are candidates or already bought. Marking Bought is manual and does not change the recommendation verdict.

### Profile fields
| Field | Photo used | Predefined choices |
| --- | --- | --- |
| Color type | Face photo (visible skin, hair and eyes in neutral light) | Spring, Summer, Autumn, Winter, Not set |
| Body shape | Full-body photo (visible proportions, not measurements) | Shoulders wider than hips; Hips wider than shoulders; Balanced shoulders and hips, defined waist; Balanced shoulders and hips, straighter waist; Fuller through the midsection; Not set |

Both fields are single-select and editable at any time. There are no separate skin, hair, eye, face-shape, measurement or free-text inputs in MVP profile setup. Palette swatches and silhouette tips are derived from the chosen categories, not extra editable fields; style, occasion and dress-code preferences belong to the target.

An inconclusive result leaves only that field unset in a new profile and offers a retake or manual selection. Reanalysis never overwrites a saved choice without confirmation. Saving only one value, selecting **Not set**, or skipping setup leaves the corresponding recommendation check unavailable, not failed. Changed saved values trigger affected rechecks; rerunning analysis or saving unchanged values does not.

## 3. Decision rules
| Verdict | When | Inventory outcome |
| --- | --- | --- |
| Matches | No failed hard requirement; enough evidence for meaningful checks; compatible with the target | Eligible after Save; grouped only in explicitly approved targets |
| Doesn't match | Clear hard conflict, or clear mismatch against the stated style and occasion | Excluded by default; offer explanation, check another target or manual Keep anyway |
| Needs a better photo / more info | Lighting, cropping, multiple products, missing input, or uncertainty prevents a reliable verdict | Draft only; ask for one concrete correction or manual item details |
| Can't check right now | Service, permission or connectivity failure | Draft only; retry without duplicate records or switch to manual entry |

Results show the most consequential conflict or reason first, with separate Palette, Style, Occasion and Fit notes where the evidence supports them. Say “Can't assess fit from this photo,” not “Will fit.” When price or size is a hard requirement, an unknown field is unverified, not a pass or failure. A soft preference can produce a caveat but must not silently become a hard rejection. Never show numeric certainty that is not calibrated.

“Keep anyway” is an explicit override, stored as **Manual exception**, excluded from auto-generated looks unless the user enables it for the group or adds it manually. A target/profile edit marks affected verdicts stale; no quiet deletion or silent recalculation. Existing saved looks remain available with a recheck warning, but stale pieces do not enter new recommendations until rechecked.

## 4. Outfit composition
- MVP templates: **separates** = top + bottom + shoes; **one-piece** = dress or jumpsuit + shoes. Outerwear/accessories are optional unless the target requires them. Add an explicit alternate layer slot only when justified by the target.
- A complete look fills every required slot with distinct eligible garments. A partial look states the exact missing slot (“Add shoes”) and preserves the other pieces. If no viable combination exists, say why rather than force one.
- Check the entire combination for dress code, palette, compatible formality and silhouette. Evaluate color placement: an accent or piece worn away from the face may suit a palette even when the same shade as a top would not. Explain any tradeoff in plain language. De-duplicate permutations of the same pieces. Never invent product availability, fit, price, or retailer.
- Budget totals use known entered prices only. Label unknown prices and don't claim a look is within budget unless all required prices are known. Item edits/deletion flag dependent looks; no dangling garment references in new suggestions.

## 5. Privacy and quality
- Ask permission just in time and explain the manual alternative. The two photos are required only for automatic setup; there is no one-photo analysis mode. Face/body images are personal data, not identification material. Do not infer identity, ethnicity, age, health, weight, attractiveness or gender from images. Don't request or keep images of bystanders; let users crop, discard or retry.
- Separate “analyze now” from “keep original.” Default not to retain profile originals after analysis; retaining them requires explicit opt-in. Make any off-device processing and temporary retention clear before upload. Profile/photo deletion, data export and removal of derived observations must be available in settings. No photo or personal traits in analytics, and no model training use without separate opt-in.
- Test mixed lighting, diverse skin, hair and eye colors, and different body proportions. An inconclusive suggestion must not become a saved value by default. Labels never rely on color alone.
- No promised analysis offline. Retain a private draft if the user opts to; queue review only after shown consent and retry. Never upload silently on reconnect. Slow analysis has a cancellable waiting state. Avoid app-wide camera permission at launch.

## 6. MVP boundary and product signals
**Included:** mobile-first profile, target exploration, photo/manual garment intake, matching/rejection/uncertain states, saved target groups, suggestions and saved looks, privacy controls. **Excluded:** storefront search, direct purchases, public galleries, virtual try-on, automated body measurement, identity recognition, generated model photos, affiliate links, price/stock scraping, full closet management and implementation decisions.

**Pilot measures (no targets claimed):** median time from capture to a usable decision; fraction of scans needing better data; user corrections/override rate split by reason; users who save a target and assemble at least one complete look; user-rated usefulness of rejections and outfits. Define thresholds after a small usability pilot. Set platform order and locales after user review; no account or sync commitment implied.

## 7. Acceptance scenarios
| ID | Given / When / Then |
| --- | --- |
| A01 | No photos or camera permission → user can create a manual profile, target and garment. |
| A02 | Two usable photos and analysis consent → color type and body shape are filled on the review screen. The user changes either value from its list and saves → the next recommendation uses the saved values. Later effective edits mark affected verdicts stale. |
| A03 | Explore Elegant × Work and Casual × Date → save two targets, each with its own rules and group. |
| A04 | Eligible top checked for Elegant × Work → explicit Save adds one item to that group only. |
| A05 | A sneaker fails mandatory work dress code → rejection explains the conflict and stays out of work looks. A separate Date check may pass without changing the Work result. |
| A06 | Warm store lighting makes color uncertain or mandatory price is missing → ask for one correction; don't claim a match or failure on that basis. |
| A07 | User keeps a rejected item → it shows as a manual exception and is excluded from auto looks by default. |
| A08 | Eligible top, bottom and shoes exist → look uses only those group items. Without shoes, show a partial look with the slot missing. A dress may replace top and bottom. |
| A09 | Same garment added to two targets → one garment record, separate decisions; deleting it flags looks in both. |
| A10 | Scan is interrupted or retried → user can resume or discard without duplicate items or silent uploads. |
| A11 | User removes a retained photo → preview what is deleted and offer to clear its linked AI suggestion or saved AI value; manual values remain. |
| A12 | User edits a required rule after saving a look → old look is kept with recheck state; stale garments are excluded from new auto looks. |
| A13 | One required photo is missing → automatic analysis remains unavailable; manual setup still works. If one result is inconclusive, retain the usable suggestion and offer retake or manual selection for the other. |
| A14 | User has saved a manual correction or explicitly chosen Not set → reanalysis does not replace that choice unless the user selects the new suggestion and saves. An incomplete profile does not block target setup. |
