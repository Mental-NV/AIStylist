# AI Stylist · Mobile UI/UX specification
Status: Visual baseline v0.3 · See [product requirements](prd.md) for decision rules and scope.

## User workflow

[Open the interactive workflow](workflow.html) · [First visit](workflow.html#S01e) · [Reference photos](workflow.html#P01) · [In-store check](workflow.html#S09) · [Purchase review](workflow.html#P09) · [Journey map](workflow.html#map)

In the **State explorer**, select an action or a highlighted area on the current form to preview its effect. Follow the arrow or the destination screen to move. A loop stays on the form and shows example feedback. Dashed connectors indicate system outcomes. Use the expand buttons for a larger view of either screen.

The **Journey map** shows selected paths through the same states. Each arrow opens the corresponding action in the explorer. Original forms use the SVGs below. **Spec sketches** illustrate steps described in the screen contract. **Proposals** illustrate alternatives from the [UX review](ux-review.md). Sketches and sample responses are discussion aids. Screen data is illustrative and does not carry forward as a live shopping session.

Use **Copy link** to refer to a particular action or cite the state ID and action name. Local file links depend on the same folder path. **Notes** are per screen and stay in the current browser when storage is available. Export them as Markdown to share the discussion. The page works offline with its adjacent `forms/` and `workflow/` folders.

![AI Stylist shopping journey: six main actions, optional actions alongside them, and a loop to add another garment.](forms/user-workflow.svg)

**Main path:** Today → use or choose a shopping target → add and review a garment → check it and save a match → review saved pieces → build and save a look.

**Optional paths:** Set up the profile with a face and full-body photo or from the predefined lists; browse starter ideas; enter garment details manually; filter saved pieces or adjust a look. A user with an active target can go straight to **Add garment**. Unclear and offline checks stay drafts; a rejection is not saved unless the user chooses **Keep anyway**. Those exceptions stay out of automatic looks by default.

## Final mobile mockups

**Direction: Field Notes.** Warm paper, deep pine, quiet editorial headings and neutrally lit garment imagery. The examples use fictional data and original garment illustrations; production garment tiles show the user's actual photos. The 390 × 844 iPhone artboards are the visual baseline, not a requirement to fix the app to those dimensions.

[Open the full mobile forms PDF](forms/AI%20Stylist%20-%20Final%20Mobile%20Forms.pdf)

| Flow | Final forms |
| --- | --- |
| Start and profile | [S01 Today](forms/01-today.svg) · [S02 Profile setup](forms/02-profile-setup.svg) · [S03 Photo review](forms/03-photo-review.svg) · [S04 Profile review](forms/04-palette-fit.svg) · [S04 Manual picker](forms/04b-profile-picker.svg) · [S04 Inconclusive result](forms/04c-profile-uncertain.svg) |
| Define a target | [S05 Explore](forms/05-explore.svg) · [S06 Target editor](forms/06-target-editor.svg) |
| Scan in store | [S07 Camera](forms/07-camera.svg) · [S08 Review](forms/08-review.svg) · [S09 Checking](forms/09-checking.svg) · [S09 Offline](forms/09b-offline.svg) |
| Decide | [S10 Matches](forms/10a-match.svg) · [S10 Doesn’t match](forms/10b-reject.svg) · [S10 Needs more info](forms/10c-uncertain.svg) |
| Build looks | [S11 Pieces](forms/11-pieces.svg) · [S12 Looks](forms/12-looks.svg) · [S13 Look detail](forms/13-look-detail.svg) · [S14 Garment detail](forms/14-garment.svg) |
| Privacy | [S15 Privacy and permissions](forms/15-privacy.svg) |

### Profile setup sequence

| Add two photos | Review and approve photo use | Confirm or adjust |
| --- | --- | --- |
| ![Add a face and a full-body photo](forms/02-profile-setup.svg) | ![Review and replace either photo before analysis](forms/03-photo-review.svg) | ![Confirm or edit both profile values](forms/04-palette-fit.svg) |

### In-store decision sequence

| Review | Decision | Output |
| --- | --- | --- |
| ![Review the photographed garment](forms/08-review.svg) | ![See why it matches the active target](forms/10a-match.svg) | ![Build looks with saved garments](forms/12-looks.svg) |

### Visual handoff

| Element | Visual direction |
| --- | --- |
| Colour | Paper background `#F9F7F1`, white cards `#FFFFFF`, ink `#1E3029`, pine action `#23493D`, muted text `#57645D`, soft border `#D9DFD6`. |
| Type | Editorial serif for primary headings (usually 32 pt); system sans for UI (13–16 pt typical). Keep explanatory text readable when enlarged; nonessential eyebrow labels may wrap or yield. |
| Layout | Start with 24 pt gutters, 8/12/16/24 pt spacing, 13–21 pt corner radii and 52 pt main actions. Keep system safe areas and minimum hit targets. Larger text should expand rows and scroll; never shrink text to fit. |
| Decision signal | Check + sage means match; cross + clay means conflict; image icon + sand means needs info. Never use colour alone. Offline is a service state, not a verdict. |
| Camera | Camera uses a dark surround and an oversized shutter; gallery and manual entry are visible. Photos are previewed before analysis; no checkout or purchase flow exists in this scope. |
| Permissions | In S03, **Review photo use** leads to disclosure and explicit permission before off-device personal-image analysis. Choosing a photo is not upload consent. S15 retention is a separate choice and defaults to off. |

These frames show the default and key alternate states. The screen contract remains authoritative for first use, empty collections, stale decisions, denied permissions, destructive confirmations and interruption recovery. A pending draft may have a missing slot even when another compatible piece is available; filling it requires a user action. No application behavior has been implemented or user-tested.

## Navigation and hierarchy
- **Today:** active target card, continue draft if present, recent decisions and saved-look shortcuts. First visit offers “Create a target” and “Set up my profile.” Neither requires a photo.
- **Targets:** Explore and My targets. Opening a saved target shows **Brief / Pieces / Looks** within that target. Show the active target name and a group switcher; never mix items across targets without a separate check.
- **Add garment:** persistent, labeled primary action on Today and target Pieces. Camera is a full-screen flow with explicit exit. One unambiguous primary action per step.
- **Profile:** color type and body shape, derived palette, and photo and privacy controls. Saved looks live under their target; show a Today shortcut so a shopper can retrieve one quickly.

Avoid putting a feed ahead of scanning. Usual in-store path: open Today → Add garment → capture → result → Save or Retake. A user who already picked a target shouldn't have to pick it again for every garment. A result always names the target.

## Screen contract
| Screen | Layout and visible content | Primary action, navigation and states |
| --- | --- | --- |
| **S01 Today / first use** | Active target name + style + occasion, large Add garment button, resumable draft, recent saved looks. On empty show a one-sentence example of the product. | Add garment. If no target, choose an existing target or create one inline before camera. Selecting another target changes future scans only. |
| **S02 Profile setup** | Two image slots: **Face photo** and **Full-body photo**. Explain what each is used for. Tap an individual tile to use the system picker or camera; show added/missing state. | **Review photos** available only when both photos are present. **Set manually** opens S04 with the same predefined choices; **Not now** skips setup. No early permission prompt. |
| **S03 Review photos** | Two labeled previews. Face: even daylight, no filter. Body: head to toe, camera straight on, no measurements. Crop, replace or remove either separately; return to S02 if needed. | **Review photo use** explains processing and retention; **Analyze photos** starts only after consent. Show cancellable progress. Denied consent, offline or service failure: retry or set manually without upload. No silent retry on reconnect. |
| **S04 Review / edit profile** | Two tappable rows: **Color type** and **Body shape**, each labeled Suggested, Set by you, or Not set as appropriate. Show a short palette preview if type is known. Each row opens a single-select list defined in the [PRD](prd.md#profile-fields). | **Save profile** applies the values; Back does not save. An inconclusive result shows which photo to replace and lets the user pick manually or save just the other value. For later edits, show the recheck effect before saving. |
| **S05 Explore** | Style and occasion filters displayed separately. Starter cards show three swatches, suggested silhouettes and example required slots; label these as ideas, not saved garments. | Use this idea → target editor. No selection also allows a custom brief. |
| **S06 Target editor** | Title, style, occasion, constraints with Required / Preferred, palette choice and slots preview. Keep optional season/budget lower in view. | Save target / Set active. Before editing an existing brief, explain that past decisions will need recheck. Missing style or occasion gets a precise, inline field message. |
| **S07 Capture** | Fullscreen viewfinder, target name, one-item guide, flash if available, shutter, gallery alternative, close. Clothing framing instructions: fill frame, lay flat where possible, avoid store lighting glare and other people. | Capture → crop/review; manual entry accessible without permission. No auto-shutter or auto-upload. |
| **S08 Review garment** | Thumbnail, category and color, Add another angle, optional price/size/store/fabric/notes. Photo guide flags blur, truncation, multiple items and questionable color. | Check match. Retake, save draft or discard. Warn if required information is missing; allow an uncertainty result rather than blocking when appropriate. |
| **S09 Checking / failed** | Show the garment, active target and text status; do not use a fake percent. | Cancel keeps draft if opted in. Offline or error: Retry, Edit details, or Discard. Repeated taps do not create duplicate checks. Foreground reopen returns to the same draft or result. |
| **S10 Result** | Garment + prominent verdict + target. First line answers “why,” followed by Palette / Style / Occasion / Fit as applicable. Show any missing hard requirement or uncertain data. | Match: Save to target. Doesn't match: Check another target or Retake/Edit; Keep anyway confirmed via overflow. Uncertain: one specific recommended correction. Reject never adds to Pieces automatically. |
| **S11 Target Pieces** | Group title, count of accepted items, category chips, view toggle if needed, sort and filters. A garment card shows photo, category, price or unknown, and any manual/stale status. Separate excluded or unreviewed items from eligible list. | Add garment or open detail. Allow changing filters, switching target, or clearing empty filters. A group with zero pieces explains how to add one. |
| **S12 Target Looks** | Cards show thumbnails in outfit-slot order, Complete/Partial, brief rationale, known subtotal and missing prices. Missing slot is a labeled placeholder. Saved looks and Suggested looks are separate. | Generate looks, open a card, or Add missing piece. An empty result names a missing category/constraint. Never show made-up product tiles. |
| **S13 Look detail** | Goal/target, full outfit slot list and reasons. Each slot maps to the existing garment detail. Mark stale, deleted or manually overridden pieces. | Save, Pin piece, Swap, or Replace missing item. Swap sheet defaults to eligible pieces for that slot in the same target; preserves other slots. A change to a saved look is previewed before saving. |
| **S14 Garment detail** | Photos and editable user-entered fields. Target-specific verdicts sit below; bought status is separate. | Recheck against target, edit, mark Bought, change stored photo or delete. Preview affected saved looks before deletion. |
| **S15 Privacy and permissions** | Photo storage/external processing explanation, optional retention toggle, Profile inputs, Export and Delete. List permissions with a readable alternative. | Confirm destructive app data operations with scope text. Explain whether personal suggestions will also be removed. Account/sync controls only if designed later. |

## Design for the shopping floor
- Show **“Doesn't match: Elegant · Work”**, not “Bad for your body.” Sample reason: “The brief requires closed-toe shoes; these are open-toe.” For uncertainty: “This light makes navy and black hard to tell apart. Retake near a window or enter the color.” For positives: “The muted navy works with your palette, and the cut meets your work dress code.” Never assert fit from a hanger photo.
- Place Save, Retry and Retake within thumb reach. Label AI suggestions and saved manual choices; don't overwrite a correction. Provide a subtle but clear Saved confirmation, and show the actual destination group.
- Filters are multi-select within a facet, combined across facets. Show resilient empty states and “Clear filters.” Images are thumbnails for recovery, not the only visual description. Phone interruption preserves the decision context; background transitions should not leave a loading spinner permanently.
- For cross-target review, show the active target verdict first and existing other decisions when requested. Add only on explicit Save. An existing item remains one piece, even if added to multiple groups. For “Keep anyway,” explain why it is a manual exception and its default exclusion from recommendations.

## Visual and accessible behavior
Use a quiet, editorial look that lets garment images and palette chips carry the color: neutral surfaces, legible type, one clear accent for important actions, and no green/red-only signals. Distinct icon + text for Match, Doesn't match, Needs info and Recheck. Make color chips accessible by hue name and role, not by appearance only. Use a single-column layout on narrow phones, adapt to large text without clipping, and keep reading and focus order consistent. Working targets: 44 × 44 pt touch areas on iOS, 48 × 48 dp on Android; 4.5:1 normal text contrast. Test with screen reader, dynamic type and reduced motion. No gesture-only essential actions. No animation hides completion, rejection or camera permissions. See [PRD](prd.md) for the privacy and acceptance rules.

## Prototype and handoff checks
- **Flow 0 · Profile:** Add a face and full-body photo, review permission, confirm suggestions and adjust each from its list. Test missing photo, inconclusive result, manual-only setup, and reanalysis after a manual correction.
- **Flow 1 · Explore → target:** Try with no photos; discover the difference between Elegant (style) and Work (occasion), and make one dress-code requirement explicit.
- **Flow 2 · Shop → decision:** From the home screen photograph a garment, correct its color, and save it or understand a rejection. Test low light, multi-garment frame, declined camera permission and offline interruption.
- **Flow 3 · Pieces → looks:** Build separates and a one-piece variant with real captured items. Test unknown price, no shoes, swap, manual exception and a garment included in two targets with different decisions.
- **Flow 4 · Recheck → privacy:** Update a profile value, recheck an existing garment, and remove a source photo without erasing unrelated manually entered data.
- Measure with observation, not invented targets: whether users can complete the flows, can state why an item was rejected, can find a saved group, and can tell why an outfit is partial. Review mobile designs and test these transitions before choosing a stack or building code.
