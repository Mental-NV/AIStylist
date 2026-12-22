// Each action is one directed edge. A dot means that the view stays open.
// Rectangles use the original 390 × 844 artboard. Sketches map rows to action indexes.
const states = new Map(), sections = [];
let section;
function group(title) {
  section = {title, ids: []};
  sections.push(section);
}
function state(id, title, form, entry, question, actions) {
  if (states.has(id)) throw Error('Duplicate state ' + id);
  const original = typeof form === 'string';
  const type = original ? 'Original form' : id.startsWith('P') ? 'Proposal' : 'Spec sketch';
  for (const action of actions) {
    if (action.to === '.') action.to = id;
  }
  states.set(id, {id, title, section, form, original, type, entry, question, actions});
  section.ids.push(id);
}
function sketch(base, intro, rows, visual = '', primary = 0, secondary = -1) {
  return {base, intro, rows, visual, primary, secondary};
}
function action(label, to, effect, rect, kind = 'Action') {
  return {label, to, effect, rect, kind};
}
const system = (label, to, effect) => action(label, to, effect, null, 'System');
const proposal = (label, to, effect) => action(label, to, effect, null, 'Proposal');
const spec = (label, to, effect) => action(label, to, effect, null, 'Spec');
const back = (to, effect, rect = [20,46,44,44]) => action('Back', to, effect, rect);
const main = [24,722,342,52], lower = [40,779,310,40], menu = [326,46,44,44];
const briefTab = [24,166,114,38], piecesTab = [138,166,114,38], looksTab = [252,166,114,38];
const profileTab = () => action('Profile', 'S04m', 'Show saved choices, optional setup and privacy settings.', [265,750,108,66]);
const colour = () => action('Colour type', 'S04b', 'Open a single-choice list. Keep the existing value until the shopper confirms.', [24,259,342,78]);
const shape = () => action('Body shape', 'S04d', 'Choose a shape or leave it unset. No measurements are requested.', [24,351,342,78]);
const later = () => action('Set manually', 'S04m', 'Skip analysis. Both fields can be chosen independently or left unset.', lower);
const recheck = () => spec('Save changed values', 'S13r', 'Only changed inputs make affected decisions stale. Explain the impact before saving. Keep past looks visible.');

group('Start & profile');
state('S01e','First visit',sketch('S01','Check a piece before you buy it and find what goes with it.',[
  ['Elegant · Work','Example only · no pieces saved',0]
], 'outfit',0,1),
'No active target or profile. The written design starts with a target or optional profile setup.',
'Should the first action be setting a goal or checking a piece already in hand?',[
  action('Create a target','S05','Choose an idea or open a blank target. No camera permission yet.'),
  action('Set up my profile','S02','Open the optional two-photo route. The shopper can choose manual setup or skip.'),
  proposal('Start with inspiration','P01','Open the proposed goal creator with image references, ideas or a manual style.'),
  proposal('Check a piece first','P03','Hold one local draft before there is a goal. Ask for the goal before checking.'),
  proposal('Choose my colours','P02','Offer a palette without requiring a full-body photo.')
]);
state('S01','Today','01-today','An active work target, a draft and a saved look are available.',
'Which should be easier to reach here, switching goals or opening the camera?',[
  action('Add garment','S07','Use the active target for this scan. Ask for camera access only when needed.',[24,416,342,52]),
  action('View brief','S06b','Show the active rules, saved pieces and looks for Elegant workday.',[24,168,342,229]),
  action('Resume shirt draft','S08','Restore the same image, details and target. Wait for an explicit check.',[24,537,342,61]),
  action('Open recent look','S13s','Reopen the saved combination. Flag unavailable or stale pieces.',[24,661,342,61]),
  action('Targets','S05','Browse starter ideas or open My targets. Browsing leaves the active target unchanged.',[138,750,114,68]),
  profileTab(),
  proposal('Filter all looks','P08','Find saved looks by style and occasion without changing the active trip.')
]);
state('S02','Profile setup','02-profile-setup','Automatic setup needs two photos. Manual setup and skipping remain available.',
'Does “Two photos to start” make an optional step feel compulsory?',[
  action('Add face photo','.','Open the camera or picker for this tile. Store a local preview only. One photo alone keeps Review disabled.',[24,275,165,218]),
  action('Add full-body photo','.','Fill the second tile. Enable Review only when both photos are present.',[201,275,165,218]),
  action('Review photos','S03','Available only with both photos. Display local previews before consent.',main),
  later(),
  action('Not now','S01e','Continue setup without a profile or palette judgement.',[283,46,87,44]),
  back('S04m','Return to the profile without applying a new suggestion.'),
  proposal('Use only a face photo','P02','Discuss a separate colour route. This would change the current two-photo rule.')
]);
state('S03','Review photos','03-photo-review','Both pictures are local. Selecting them has not authorised analysis.',
'Is the separation between picking, analysing and keeping originals clear?',[
  action('Review photo use','S03a','Explain processing, temporary retention and the separate choice to keep originals.',main),
  action('Replace either photo','.','Open the picker for one tile. Keep the other photo intact.',[24,540,342,52]),
  spec('Crop or remove','S02','Crop locally or remove a photo. Return to the slots if the pair is incomplete.'),
  later(), back('S02','Keep local selections for review. Nothing is sent.')
]);
state('S03a','Photo permission',sketch('S03','Review how these photos will be used before you continue.',[
  ['Analysis','Face for colour · full body for shape'],['Keep originals','Off by default',1],['Processing details','Where and for how long',2]
],'',0,3),'Consent is pending. Actual processing location and retention terms must be supplied before release.',
'Which processing details must appear before the shopper decides?',[
  action('Agree and analyse','S03b','Only an explicit agreement starts the analysis. Retention remains a separate choice.'),
  action('Keep originals','.','Opt in or out independently. Keeping originals is off initially.'),
  action('Review details','.','Expand the disclosure with actual processing location and retention terms.'),
  action('Set manually','S04m','Decline analysis and use manual choices without uploading.'),
  back('S03','Return to both local previews.')
]);
state('S03b','Profile analysis',sketch('S03','Checking colour and proportions. You can stop this check.',[
  ['Face photo','Checking colour cues'],['Full-body photo','Checking proportions']
],'profile',3,4),'An authorised check is running. Results remain suggestions until saved.',
'If one image is unclear, should the useful suggestion stay visible during a retry?',[
  system('Both suggestions ready','S04','Present both suggestions for review. Preserve any previous manual choices.'),
  system('One result unclear','S04c','Keep the usable suggestion and identify the photo to retake.'),
  system('Analysis unavailable','S03a','Show the error. Require a deliberate retry or use manual choices.'),
  action('Cancel check','S03','Stop processing and return to review without applying changes.'),
  action('Set manually','S04m','Leave automatic setup and choose values directly.')
]);
state('S04','Review profile','04-palette-fit','Review the colour and shape suggestions before using them in future checks.',
'Can someone tell which values are suggested and which they chose?',[
  action('Save profile','S01e','On first use, save confirmed choices and resume goal setup. Missing values stay unchecked.',main),
  colour(),shape(),recheck(),
  back('S03','Leave without saving these suggestions.')
]);
state('S04m','My profile',sketch('S04','Choose either value, both, or neither.',[
  ['Colour type','Not set',1],['Body shape','Not set',2],['Suggest from photos','Optional · two photos',3],['Privacy & permissions','Photo use and saved data',4]
],'',0,5),'Manual or returning profile. Show the saved values when they exist.',
'Is a colour-only route discoverable without trying the photo route?',[
  action('Save profile','S01e','Apply only confirmed values. On first visit continue to goal setup.'),
  colour(),shape(),
  action('Suggest from photos','S02','Begin optional automatic setup without overwriting current values.'),
  action('Privacy & permissions','S15','Review access, retention and deletion options.'),
  action('Return to Today','S01','For a returning shopper, close the profile and resume the existing target.'),
  recheck()
]);
state('S04b','Colour picker','04b-profile-picker','The field is being edited. Done applies it to the draft profile.',
'Would named swatches help someone who does not know their season?',[
  action('Select a season or Not set','.','Move the check to one choice. Not set disables palette advice.',[24,353,342,295]),
  action('Done','S04','Apply the selection to the open review. Update swatches. Save profile is still required.',[24,687,342,52]),
  action('Cancel','S04','Close the picker and keep the previous value.',[96,745,198,54])
]);
state('S04c','Unclear profile','04c-profile-uncertain','Colour was detected. The full-body picture was cropped.',
'Is saving just the useful suggestion obvious?',[
  action('Save profile','S01e','Save the confirmed colour only. Leave the uncertain field unset.',main),
  action('Replace full-body photo','S03','Keep the usable face result and review a replacement before retrying.',[24,452,342,134]),
  shape(),colour(),back('S03','Return to the previews without saving.')
]);
state('S04d','Body shape picker',sketch('S04','Select a styling cue or leave it unset.',[
  ['Shoulders wider than hips','',0],['Hips wider than shoulders','',0],['Balanced · defined waist','',0],['Balanced · straighter waist','',0],['Fuller through the midsection','',0],['Not set','',0]
],'',1,2),'An optional, single-select cue. Use the same choices for manual and suggested values.',
'Would a cut preference be more useful than a body-shape label?',[
  action('Select one option','.','Move the selection. Not set omits the corresponding advice.'),
  action('Done','S04','Apply to the draft only. The shopper confirms on the profile screen.'),
  action('Cancel','S04','Restore the previous choice.')
]);
state('P02','My colours',sketch('S04b','Choose a palette you know or skip this step.',[
  ['Spring · Summer','Preview named colours',0],['Autumn · Winter','Preview named colours',0],['Help me choose','Optional daylight face photo',1]
],'palette',0,2),'Alternative setup for shoppers who only want colour advice. A face-only check changes the current policy.',
'Should colour help ever require a full-body photo?',[
  action('Choose a colour type','S04b','Select a season or leave it unset. Body shape remains optional.'),
  action('Help me choose','P02a','Review one face photo, disclosure and separate consent for colour advice.'),
  action('Skip for now','S01e','Leave palette advice unavailable. Style and occasion can still be checked.')
]);
state('P02a','Colour advice',sketch('S03','Use one daylight face photo for an optional colour suggestion.',[
  ['Choose or replace photo','Review locally before analysis',1],['Review photo use','Processing and retention details',2],['Keep original','Off by default',3]
],'profile',0,4),'Proposed single-photo route. Do not run until the disclosure has been shown and accepted.',
'Should an inconclusive check offer swatches first or a retake?',[
  action('Agree and analyse','S04b','With consent and a usable image, show a tentative season for confirmation. Never infer body shape.'),
  action('Choose or replace','.','Use the picker or camera for one photo and show its local preview.'),
  action('Review photo use','.','Expand the processing and retention terms before consent.'),
  action('Keep original','.','Optional storage is off until separately enabled.'),
  action('Skip analysis','P02','Discard the preview and return to manual colour options.'),
  system('Inconclusive or offline','.','Leave colour unset. Offer a better-lit photo or a manual choice. No automatic retry.')
]);

group('Goals & ideas');
state('S05','Explore','05-explore','Browse starter ideas by style and occasion. Examples do not count as owned pieces.',
'Should personal references appear above the starter ideas?',[
  action('Use this idea','S06','Prefill the target editor with the selected example. The shopper confirms the rules.',[24,239,342,286]),
  action('Create a custom target','S06','Start the same editor with empty fields.',[24,670,342,52]),
  action('Filter style or occasion','.','Refresh matching cards. The current example incorrectly keeps Smart casual visible under Elegant.',[24,186,342,30]),
  spec('My targets','S05a','Open saved groups and switch the active one. This control is missing from the original form.'),
  proposal('Add inspiration','P01','Pick or drop references instead of starting from a preset.'),
  action('Today','S01','Return to the current trip.',[14,750,105,66]),profileTab()
]);
state('S05a','My targets',sketch('S05','Choose a group to review or make active.',[
  ['Elegant workday','Active · 4 pieces',0],['Smart casual date','2 pieces',1],['Browse ideas','Create another target',2]
],'',1,3),'Viewing another group and changing the active shopping target are separate actions.',
'Should opening a different group also switch the camera destination?',[
  action('View target','S06b','Read its brief without changing where future scans go.'),
  action('Set active','S01','Confirm which group future checks use. Earlier verdicts stay attached to their own targets.'),
  action('Browse ideas','S05','Start a separate target with no copied approvals.'),
  action('Cancel','S01','Leave the active target alone.')
]);
state('S06','Target editor','06-target-editor','An example or blank brief is open. Style and occasion are required.',
'Which inputs can move behind an optional details section?',[
  action('Save and set active','S11e','For a valid new target, make it active. Its shortlist starts empty.',main),
  action('Edit name, style or occasion','.','Edit the name and select independent style and occasion values.',[24,179,342,116]),
  action('Set required or preferred','.','Make closed toes mandatory only on confirmation. Keep preferences advisory.',[24,345,342,131]),
  action('Set budget and slots','.','Confirm required garment categories and an optional spending limit.',[24,531,342,122]),
  system('Required value missing','.','Highlight the specific missing field and keep all other input.'),
  spec('Edit an existing rule','S13r','On a confirmed change, flag affected checks and preserve previously saved looks.'),
  back('S05','Leave the editor without activating the draft.')
]);
state('S06b','Target brief',sketch('S06','Elegant workday · Elegant · Work',[
  ['Closed-toe shoes','Required'],['Muted colours','Preferred'],['Edit target','Review rules and budget',2],['My targets','View or switch group',3]
],'palette',0,1),'The active target defines the rules for new checks.',
'What context should remain visible while navigating pieces and looks?',[
  action('Pieces','S11','Show only this group’s accepted items. An empty group has its own state.'),
  action('Looks','S12','Open this group’s suggested and saved combinations.'),
  action('Edit target','S06','Change rules with a warning about checks that will become stale.'),
  action('My targets','S05a','Review other groups without moving any pieces.'),
  back('S01','Return to Today.')
]);
state('P01','Add inspiration',sketch('S05','Start with outfits you like or choose a style.',[
  ['Pick or drop photos','Screenshots · gallery · paste',0],['Choose a style','No photos needed',1],['Browse ideas','Use a complete starter look',2]
],'outfit',0,3),'References describe the desired look. They never enter the shopping shortlist.',
'Should we ask what someone likes about each reference before suggesting a style?',[
  action('Pick or drop photos','P04','Show removable local previews. Allow multi-select, paste or drag and drop. Do not start analysis.'),
  action('Choose a style','P05','Skip image analysis. Start with visual choices and an occasion.'),
  action('Browse ideas','S05','Use starter ideas as a fallback.'),
  action('Cancel','S01e','Leave the goal unsaved.')
]);
state('P04','Review inspiration',sketch('S05','Which details do you want to keep?',[
  ['Image 1 · Tailoring','Cut selected',1],['Image 2 · Soft colours','Colours selected',1],['Crop or remove','Edit local previews',2],['Review photo use','Keep only confirmed cues',3]
],'outfit',0,4),'Reference photos are separate from personal profile photos and actual items.',
'How should the app handle two references that suggest conflicting styles?',[
  action('Agree and suggest style','P05','After disclosure and consent, suggest editable style cues. Never copy a person’s traits or infer the event.'),
  action('Choose details','.','Select cut, colours or overall style per photo. Add a short note if needed.'),
  action('Crop or remove','.','Remove unwanted people or images. If no images remain, offer manual selection.'),
  action('Review photo use','.','Explain processing and retention before any transfer. Keep confirmed preferences by default.'),
  action('Continue manually','P05','Decline upload and select a style and occasion yourself.'),
  system('Conflicting references','.','Ask which cues to keep or offer a separate goal. No hard rule is inferred.'),
  back('P01','Return to the input choices.')
]);
state('P05','Confirm goal',sketch('S06','Elegant · Work',[
  ['Occasion','Work · chosen by you',1],['Style','Elegant · suggested',1],['Must have','Closed-toe shoes',2],['Prefer','Straight cut · muted tones',2],['Outfit limit','₽16,000',3],['Save and resume piece','Only when a draft is waiting',4]
],'',0,5),'Confirm the occasion and style. Explicitly approve any hard requirement.',
'Which suggested fields should need a deliberate confirmation?',[
  action('Save goal','P06','Start with zero saved pieces. Reference images never become available inventory.'),
  action('Change style or occasion','.','Keep the two lists independent. Update the suggested goal name.'),
  action('Move a rule','.','Only a shopper-confirmed requirement can block a match.'),
  action('Edit limit','.','Use a numeric outfit total with currency. A blank limit is allowed.'),
  action('Save and resume piece','S08','If the shopper started with a garment, attach the confirmed goal to that draft and return to review.'),
  action('Back to inspiration','P01','Edit the references without saving the goal.')
]);
state('P06','Goal ready',sketch('S11','Elegant · Work · 0 saved pieces',[
  ['Required','Closed-toe shoes'],['Outfit limit','₽16,000'],['Edit details','Review your goal',1]
],'outfit',0,2),'An active goal is ready. The preview is inspiration only.',
'Should the camera open immediately after saving the goal?',[
  action('Check a piece','S07','Open the camera with this goal already selected.'),
  action('Edit details','P05','Review confirmed rules and preferences.'),
  action('All goals','S05a','Switch groups deliberately.')
]);

group('In the store');
state('P03','Capture before setup',sketch('S07','No goal yet. Hold one item as a local draft.',[
  ['Take a photo','Frame one piece',0],['Choose from gallery','One existing photo',1],['Enter details','Skip camera access',2]
],'shirt',0,3),'Proposed fast start for a shopper already holding a garment.',
'Can someone finish setup without losing the item in hand?',[
  action('Take a photo','P05','Keep one local image while the shopper confirms a goal. Do not upload or give a verdict yet.'),
  action('Choose from gallery','P05','Use the same local draft route with an existing image.'),
  action('Enter details','P05','Confirm the goal first, then enter category and colour on review.'),
  action('Cancel','S01e','Exit without a saved item.')
]);
state('S07','Camera','07-camera','A target is active. Frame one garment without bystanders or glare.',
'Can the shopper reach the shutter and alternatives with one hand?',[
  action('Take a photo','S08','Capture one local frame. Offer crop and review before any check.',[157,696,76,76]),
  action('Gallery','S08','Choose a single photo using the system picker. Cancelling leaves the camera open.',[16,701,98,78]),
  action('Enter details','S07m','Use manual garment fields without a camera or photo.',[260,701,118,78]),
  action('Toggle flash','.','Switch flash mode only when the device supports it.',[326,58,44,44]),
  system('Camera access denied','S07d','Show gallery, manual entry and device settings without repeating the permission prompt.'),
  action('Close','S01','Return to the launching screen. Do not save an unconfirmed capture.',[19,58,44,44])
]);
state('S07d','Camera unavailable',sketch('S07','Camera access is off. You can still check a piece.',[
  ['Use a photo','Choose from gallery',0],['Describe the item','Enter category and colour',1],['Device settings','Review camera access',2]
],'',0,1),'The camera is blocked or missing. No upload has started.',
'Is the camera-free route as easy to find as device settings?',[
  action('Choose from gallery','S08','Select an existing photograph with the system picker.'),
  action('Enter details','S07m','Supply a category and colour manually.'),
  action('Device settings','S07','Return to the camera only after access is granted. Otherwise keep these alternatives.'),
  back('S01','Exit without losing the active target.')
]);
state('S07m','Manual entry',sketch('S08','Describe the garment without a photo.',[
  ['Category','Shirt',1],['Colour','Muted navy',1],['Price · size','Optional unless required',2],['Store · fabric · notes','Add details',2]
],'',0,3),'A camera-free draft. Only supplied facts may be checked.',
'Which facts are essential before asking for a decision?',[
  action('Check match','S09','Use the selected target and entered facts. Mark visual evidence unavailable.'),
  action('Pick category and colour','.','Use lists with named colours. Allow a short description for an unusual item.'),
  action('Add details','.','Enter exact facts. Bring required budget or size information forward.'),
  action('Save draft','S01','Keep a private, unchecked draft only on request.'),
  back('S07','Return to capture choices without checking.')
]);
state('S08','Review garment','08-review','A single draft is attached to a goal. The shopper can correct the evidence before checking.',
'Should the optional details collapse until a rule makes them relevant?',[
  action('Check match','S09','Start one check with this target and profile version. Keep corrections on retry.',main),
  action('Retake','S07','Replace the photograph without starting a second item.',[282,46,87,44]),
  action('Another angle','S07','Append an extra view to the same draft. Keep the existing image.',[278,177,88,216]),
  action('Correct category or colour','.','Edit the suggested labels. Respect manual changes on subsequent checks.',[24,413,342,68]),
  action('Add price, size or notes','.','Reveal optional store, fabric and notes. Warn when a hard requirement is unknown.',[24,494,342,135]),
  action('Save draft','S01','Keep the unchecked draft for Today. No group membership is created.',lower),
  action('Back or discard','S09d','Confirm before throwing away a draft. Cancelling keeps the edits.',[20,46,44,44])
]);
state('S09','Checking','09-checking','One check is in progress. The shopper can cancel. The service determines the outcome.',
'Should a cancelled check return to editing or offer a draft immediately?',[
  system('Requirements met','S10a','Enough evidence supports the match. Nothing is saved automatically.'),
  system('Clear conflict','S10b','A confirmed requirement fails or the stated style and occasion clearly conflict.'),
  system('Evidence unclear','S10c','Ask for one correction when lighting, missing price or another gap prevents a decision.'),
  system('Offline or failed','S09b','Keep the draft separate from Pieces. Reconnection alone must not trigger upload.'),
  action('Cancel check','S08','Stop the current request and return to review without a decision.',main),
  action('Keep this as a draft','S01','Cancel and save one private draft for explicit retry.',lower),
  system('App interrupted','.','On reopen restore the same pending check or its finished result. Never submit twice.')
]);
state('S09b','Offline','09b-offline','The check failed. The item has no verdict and is outside Pieces.',
'Should Keep draft be visible beside Retry, with Discard farther away?',[
  action('Try again','S09','Retry only on request. Reuse the same draft and prevent duplicate submissions.',main),
  action('Edit details','S08','Return to the draft with the photo and edits intact.',[100,778,99,44]),
  action('Discard','S09d','Ask for explicit confirmation before deleting the private draft.',[206,778,85,44]),
  spec('Keep draft','S01','The text promises this option but the control is missing. Save privately for later review.'),
  system('Connection restored','.','Leave the draft idle until the shopper taps Try again.')
]);
state('S09d','Discard draft?',sketch('S08','This removes the unchecked draft and its local images.',[
  ['Muted navy shirt','No saved pieces affected'],['Keep draft','Stay private on this device',2]
],'shirt',0,1),'The shopper is leaving an unfinished check. No saved piece is affected.',
'Should a private draft be offered as a third option?',[
  action('Continue editing','S08','Keep the same draft and its corrections.'),
  action('Discard draft','S01','Delete the draft only. Do not touch earlier decisions.'),
  action('Keep draft','S01','Store one private copy without scheduling an upload.')
]);

group('Match results');
state('S10a','Matches','10a-match','Evidence supports this goal. Fit remains unverified and the item is not yet saved.',
'After saving, should we open Pieces or immediately show the next missing item?',[
  action('Save to Elegant workday','S11','Add this item only to the named target. Keep any other group decision separate.',main),
  action('Check another target','S10d','Reuse the garment and current evidence for a separate, unsaved check.',lower),
  action('Edit or retake','S08','Return to the draft before saving. A change requires another check.',[20,46,44,44]),
  proposal('Save and show progress','P07','Alternative to opening Pieces. Confirm the destination and show the next missing slot or a complete look.')
]);
state('S10b','Doesn’t match','10b-reject','Open-toe sandals conflict with the work rule. This group remains unchanged.',
'Should Check another pair replace Check another target as the primary action?',[
  action('Check another target','S10d','Keep the work rejection intact and choose another context for the same garment.',main),
  action('Edit details','S08','Correct an input or replace the photo and check again.',lower),
  action('More · Keep anyway','S10e','Open the exception confirmation. A rejected item is never added silently.',menu),
  back('S08','Leave this decision unsaved.'),
  proposal('Check another pair','S07','Continue shopping under the current goal without retaining this failed candidate.')
]);
state('S10c','Needs more info','10c-uncertain','The shopper needs to resolve one uncertainty. There is no positive or negative verdict.',
'Can a short choice such as Navy or Black avoid a full retake?',[
  action('Retake photo','S07','Keep the draft and target. Replace the unclear image in neutral light.',main),
  action('Enter colour manually','S08','Set the actual colour on review. Never guess a hard constraint.',lower),
  spec('Enter missing price or size','S08','If a required fact is unknown, ask for that fact instead of a new photo.'),
  proposal('Choose Navy or Black','S09','Apply the shopper’s correction and run an explicit recheck with the existing evidence.'),
  back('S08','Return to editing without a verdict.')
]);
state('S10d','Another target',sketch('S14','Check this piece elsewhere without switching your active trip.',[
  ['Elegant workday','Current decision'],['Smart casual date','Not checked yet',0]
],'shirt',0,1),'One garment may have different decisions in different groups.',
'Is checking for Date clearly separate from making Date active?',[
  action('Check for Date','S09','Run a separate check for Date. Save explicitly on success. Future scans still use Work.'),
  action('Cancel','S14','Return to the source result or garment. Do not change any decision.')
]);
state('S10e','Keep anyway?',sketch('S10b','The work goal requires closed toes.',[
  ['Manual exception','Excluded from automatic looks'],['Active target','Elegant workday']
],'shoes',0,1),'An explicit override is required to keep a rejected item.',
'Should an exception be available for manual styling only?',[
  action('Keep as exception','S14','Mark it as an exception for Work only. Exclude it from automatic looks by default.'),
  action('Cancel','S10b','Leave it out of the group.')
]);
state('P07','Saved to Work',sketch('S11','2 of 3 pieces · ₽8,780 so far',[
  ['Muted navy shirt','₽3,490',1],['Espresso chinos','₽5,290',1],['Find closed-toe shoes','Up to ₽7,220',0],['See partial look','Keep both pieces',3]
],'pair',0,1),'Proposed post-save feedback. This example has two saved pieces and a ₽16,000 limit.',
'Should scanning the missing category start in a single tap?',[
  action('Check next piece','S07','Keep the work goal. Prompt for closed shoes. The shopper can still capture another category.'),
  action('View pieces','S11','Review the destination group and filter its contents.'),
  system('Last slot filled','P09','When the latest save completes a compatible combination, show a purchase review instead.'),
  action('See partial look','S12p','Preserve the two pieces and offer existing eligible shoes before another scan.')
]);

group('Pieces & looks');
state('S11e','Empty shortlist',sketch('S11','Elegant workday · No pieces saved',[
  ['Top · Bottom · Shoes','Check a piece to start'],['View brief','Review the rules',1]
],'outfit',0,2),'The active target is ready. This illustration represents an example, not inventory.',
'Would an example outfit be mistaken for pieces already saved?',[
  action('Add garment','S07','Capture the first actual item under this target.'),
  action('View brief','S06b','Return to the saved requirements.'),
  action('Today','S01','Return with the new active target. Hide empty draft and saved-look sections.')
]);
state('S11','Pieces','11-pieces','Four approved pieces belong to this group. Exceptions and stale items need separate labels.',
'Should this view prioritise the missing category, recent additions or all matching pieces?',[
  action('Add garment','S07','Continue scanning for this group.',[24,673,342,52]),
  action('Open a piece','S14','Show photos, exact details, purchase status and decisions for each target.',[24,294,342,360]),
  action('Filter pieces','.','Filter by category. Additional filters include store, price, group and verdict. Clear filters on an empty result.',[24,219,299,30]),
  action('Looks','S12','Show combinations within this target only.',looksTab),
  action('Brief','S06b','Open the requirements for this target.',briefTab),
  spec('Switch target','S05a','Select another group. Never merge its eligible pieces with this one.'),
  back('S01','Return to the trip summary.')
]);
state('S12','Looks','12-looks','Complete suggestions appear before partial looks. Drafts are preserved separately.',
'Should compatible looks appear automatically when the final piece is saved?',[
  action('Open complete look','S13','Review the specific pieces, prices and reasons for this suggestion.',[24,256,342,197]),
  action('Open partial draft','S12p','Show the preserved pieces and name the missing slot.',[24,490,214,197]),
  action('Add shoes','S13b','Offer an eligible saved pair first. Scan a new pair if needed.',[248,537,101,93]),
  action('Generate looks','.','Rebuild suggestions from current eligible pieces only. Complete looks come first. Preserve saved combinations.',[24,730,342,52]),
  action('Saved looks','S13s','Revisit an explicitly saved combination for this group.',[24,690,140,38]),
  action('Pieces','S11','Return to the group shortlist.',piecesTab),
  action('Brief','S06b','Inspect the rules used to recommend these outfits.',briefTab),
  proposal('Filter across goals','P08','Show a separate view grouped by goal, with style and occasion filters.')
]);
state('S12p','Partial look',sketch('S12','Ivory layers · ₽7,780 known subtotal',[
  ['Ivory tee','Top · ₽2,490',2],['Espresso chinos','Bottom · ₽5,290',2],['Shoes missing','Choose a saved pair or scan',0]
],'pair',0,1),'A required slot is empty. Eligible alternatives are not inserted into a draft silently.',
'Should Add shoes first suggest a saved pair or open the camera?',[
  action('Choose saved shoes','S13b','Show eligible shoe options from this target. Keep the top and bottom fixed.'),
  action('Scan shoes','S07','Carry the missing slot and the other pieces through the check. Confirm the new piece before using it.'),
  action('Open a piece','S14','Review its facts without losing the draft.'),
  back('S12','Leave the partial draft available for later.')
]);
state('S13','Look detail','13-look-detail','A complete combination uses three eligible items. The total is ₽15,770.',
'Where should Pin appear, and what is needed before calling this ready to buy?',[
  action('Save look','S13s','Keep this exact set of pieces and its group. Saving does not mark anything bought.',main),
  action('Swap a piece','S13b','Show only eligible replacements for that slot in this group.',[302,425,65,191]),
  action('Open garment','S14','Show the underlying item without changing the outfit.',[24,425,270,191]),
  spec('Pin or unpin','.','Keep a selected item fixed while replacing others. The design mentions pinning without a visible control.'),
  proposal('Review for purchase','P09','Check price coverage, required rules and fit before marking ready.'),
  back('S12','Return to the list of suggestions.')
]);
state('S13b','Swap a piece',sketch('S13','Select shoes for Elegant workday.',[
  ['Dark derbies','Closed toe · ₽6,990',0],['Current pieces','Top and bottom stay fixed'],['Cancel','Leave this look unchanged',3]
],'shoes',0,1),'Show only current, eligible alternatives for the selected slot. Exclude stale entries and implicit exceptions.',
'Should the price change be visible before committing a swap?',[
  action('Preview this pair','S13','Recalculate compatibility and total. Preview before overwriting a saved combination.'),
  action('Scan a new pair','S07','Keep the other slots and pins intact during capture.'),
  system('No eligible pair','S12p','Preserve the draft, explain why and allow another scan.'),
  action('Cancel','S12','Leave the prior combination unchanged.')
]);
state('S13s','Saved look',sketch('S13','The quiet workday · ₽15,770',[
  ['Muted navy shirt','Top · ₽3,490',1],['Espresso chinos','Bottom · ₽5,290',1],['Dark derbies','Shoes · ₽6,990',1]
],'outfit',0,2),'The saved combination is retrievable from Today or the target.',
'Should the shopper see the full outfit total or what remains to pay first?',[
  action('Review look','S13','Inspect, pin and preview swaps without altering the saved combination.'),
  action('Open garment','S14','Mark a piece bought independently of its recommendation.'),
  action('Return to Today','S01','Keep a shortcut to the saved outfit.'),
  system('An input changed','S13r','Flag the saved look when a linked item, profile or target is changed or deleted.'),
  proposal('Shopping checklist','P09','See unresolved purchase checks and mark bought items in one place.')
]);
state('S13r','Recheck needed',sketch('S13','Your saved look is still here. Its checks need review.',[
  ['Muted navy shirt','Palette changed · recheck',0],['Other pieces','Keep unaffected decisions',1],['Replace a missing item','If a linked piece was removed',2]
],'shirt',0,1),'A relevant rule, garment or profile value changed. Preserve old looks but exclude stale pieces from new suggestions.',
'Can someone identify exactly which piece needs a new check and why?',[
  action('Recheck piece','S09','After confirmation evaluate the affected garment against the latest rules once.'),
  action('Review saved look','S13s','Keep the warning visible. Do not promote a stale result to eligible.'),
  action('Replace missing item','S13b','If a garment was deleted, select an eligible replacement or leave the look partial.'),
  back('S01','Defer rechecking. The warning remains.')
]);
state('S14','Garment detail','14-garment','One garment has independent decisions per target and a separate purchase status.',
'Should Bought update every group containing this same garment?',[
  action('Mark as bought','.','Update the one item across its groups. No verdict changes.',main),
  action('Edit','S08','Edit price, size, store or image. Flag dependent looks when a relevant fact changes.',[296,46,74,44]),
  action('Check another target','S10d','Choose a second target. Reuse the item without duplicating it.',lower),
  action('Check for Date','S09','Check the same item for Smart casual date. Work remains unaffected.',[24,585,342,61]),
  spec('Recheck current target','S09','Refresh the decision for edited evidence or a changed rule.'),
  spec('Delete garment','S14d','Preview all groups and saved looks that refer to the item.'),
  back('S11','Return to the source group or look.')
]);
state('S14d','Delete garment?',sketch('S14','This removes one item from every group.',[
  ['Muted navy shirt','Elegant workday · Smart casual date'],['The quiet workday','Will need a replacement top']
],'shirt',0,1),'Preview affected saved looks before deletion. This review page never deletes real data.',
'Do we also need Remove from this goal as a separate action?',[
  action('Keep garment','S14','Cancel without changing inventory.'),
  action('Confirm deletion','S13r','Remove the garment from all memberships. Flag dependent looks and exclude the item from new suggestions.')
]);
state('P08','All looks',sketch('S12','Filter by occasion and style. Results stay grouped by goal.',[
  ['Occasion · Work','Change or add occasions',0],['Style · Elegant','Change or add styles',0],['Elegant workday','The quiet workday · ₽15,770',1],['Shop this goal','Switch future checks',3]
],'outfit',1,2),'Browsing a filtered list does not switch the camera destination.',
'Should filters persist when leaving All looks?',[
  action('Change filters','.','Match any selection inside a filter and all selected filters together. Keep each outfit in its original goal.'),
  action('Open saved look','S13s','Show the selected outfit with its own goal context.'),
  action('Clear filters','.','Restore all goal sections, including after an empty result.'),
  action('Shop this goal','S01','Explicitly make the selected group active for future scans.'),
  back('S12','Leave the active target unchanged.')
]);
state('P09','Purchase review',sketch('S13','Complete outfit · ₽15,770 of ₽16,000',[
  ['3 pieces · 3 prices','₽230 left in budget'],['Closed toes','Required rule met'],['Sizes and fit','Confirm after trying on',0]
],'outfit',0,3),'A complete outfit still needs current decisions and explicit confirmation of fit.',
'Should a look with an unverified price be allowed on the shopping checklist?',[
  action('Confirm size and fit','P10','Only with current pieces and confirmed hard requirements, mark ready to buy. No stock guarantee or checkout.'),
  system('Required price missing','S08','Keep a draft with a known subtotal. Ask for the missing price before claiming budget compliance.'),
  system('Outfit exceeds budget','P11','Show the overrun and let the shopper replace a piece. Do not reject an entire category.'),
  action('Review pieces','S13','Inspect or change the outfit before confirming.'),
  system('A check is stale','S13r','Require recheck or replacement of the affected piece.')
]);
state('P10','Shopping checklist',sketch('S13','2 left to buy · ₽10,480 remaining',[
  ['Navy shirt · M','Rail A · ₽3,490',0],['Espresso chinos · 32','Bought · ₽5,290',0],['Dark derbies · 42','Rail A · ₽6,990',0],['Whole outfit','₽15,770']
],'outfit',1,2),'The shopper has checked fit. Track purchases without changing recommendations.',
'What information would help the shopper find each piece again in the shop?',[
  action('Toggle Bought','.','Recalculate unpaid pieces once per garment. Preserve the full outfit total, saved look and all target verdicts.'),
  action('Open item','S14','View size, store, rack note and purchase status.'),
  action('Done','S01','Keep the saved look accessible from Today. This is not a checkout.')
]);
state('P11','Over budget',sketch('S13','₽16,280 total · ₽280 over the limit',[
  ['Shirt and chinos','Keep both · ₽8,780'],['Derbies','₽7,500 · replace',0],['Shoe allowance','Up to ₽7,220'],['Keep draft','Budget requirement unresolved',2]
],'shoes',0,1),'The pieces work together but the outfit exceeds the confirmed limit.',
'Should the app offer an eligible swap before prompting another scan?',[
  action('Find a replacement','S13b','Offer approved shoes in the active goal first. Recalculate before saving the selected option.'),
  action('Check another pair','S07','Look for shoes up to ₽7,220. Keep both existing pieces fixed.'),
  action('Keep draft','S12','Preserve the combination without showing Ready to buy.')
]);

group('Privacy');
state('S15','Privacy & permissions','15-privacy','Camera access, processing consent and retention are separate choices.',
'Can the shopper see what is stored and remove one photo without losing manual choices?',[
  action('Keep original photos','.','Change retention independently of analysis. Explain past copies separately. Default is off.',[24,248,342,61]),
  action('Photo processing','.','Review processing location, retention and current consent. Do not start an analysis.',[24,319,342,61]),
  action('Camera permission','.','Show device settings and the manual alternative. Never force access.',[24,438,342,61]),
  action('Review profile inputs','S15a','Show the source of each value and retained photo.',[24,565,342,57]),
  action('Export my data','.','Show export scope and the device share or save choice. Do not send automatically.',[24,624,342,54]),
  action('Delete profile data','S15d','Preview what will be removed before asking for confirmation.',[24,680,342,55]),
  back('S04m','Return to profile settings.')
]);
state('S15a','Profile inputs',sketch('S15','Review the source of each saved choice.',[
  ['Face photo','Retained by choice',0],['Colour type','Suggested · Autumn',1],['Body shape','Set by you',1]
],'',0,2),'A retained original and the value derived from it can be removed separately.',
'Should clearing a linked suggestion be selected by default?',[
  action('Remove a photo','S15d','Show photo-only scope and an optional linked suggestion. Preserve unrelated manual choices.'),
  action('Review a value','S04m','Review its source and edit explicitly.'),
  action('Done','S15','Return to privacy settings.')
]);
state('S15d','Confirm removal',sketch('S15','Review the selected data before removal.',[
  ['Selected data','One photo or full profile'],['Linked suggestions','Review before clearing',1],['Affected checks','Recheck if a saved value changes']
],'',0,2),'Set the scope from the initiating action. Removing a photo alone keeps unrelated manual values.',
'How should the impact on saved looks be explained here?',[
  action('Cancel','S15','Close without removing anything.'),
  action('Review linked values','.','For photo removal, optionally clear its linked AI suggestion. Never clear a manual correction by association.'),
  action('Confirm removal','S15','Delete only the previewed data. If a saved input changed, flag affected recommendations for review.')
]);

// The URL records the caller so a dismissal can lead back to the right form.
function destination(s, edge, from) {
  if (s.id==='S04m' && edge.label==='Save profile' && from==='S01') return 'S01';
  if (['S04b','S04d'].includes(s.id) && edge.to==='S04' && ['S04','S04c','S04m','P02','P02a'].includes(from)) {
    if (from.startsWith('P') && edge.label==='Done') return 'S04m';
    return from;
  }
  if (s.id==='S10d' && edge.label==='Cancel' && ['S10a','S10b','S14'].includes(from)) return from;
  if (s.id==='S07' && edge.label==='Close' && ['S11','S11e','S08','S12p','P06','P07','P11','S13b'].includes(from)) return from;
  if (s.id==='S14' && edge.label==='Back' && ['S11','S13','S13s','S12p','P10'].includes(from)) return from;
  return edge.to;
}
