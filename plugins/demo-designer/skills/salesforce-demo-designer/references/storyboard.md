# Storyboard

A demo is decided on paper. This file covers what to ask, how long things take on screen, how to write captions, the visual language, and how each format is built.

## The brief

Ask only what you cannot read yourself. Release notes, documentation, the stories of a sprint and the requirements of a bid are written down - read them.

| Question                          | Why it matters                                                                                  |
| --------------------------------- | ----------------------------------------------------------------------------------------------- |
| Purpose and audience              | Picks the format - teaser, pitch walkthrough, sprint review, training clip, GIF                 |
| Channel                           | Sets aspect ratio, sound and length (feed, bid portal, slide deck, README, intranet)            |
| Length                            | The budget every scene is cut against                                                           |
| Language                          | Captions, cards and subtitles - one language per video; variants are re-runs                    |
| Brand                             | Colours and logo for cards and captions - the user's, the customer's, or the site's tokens      |
| What to show                      | Features, stories, requirements - and the one message the viewer must take away                 |
| Who acts                          | The people of the story, their roles, and which org users play them - see [the cast](#the-cast) |
| Where it runs                     | Org alias and page, or URL - and whether the click path may change data                         |
| What must not appear              | Customer names, real records, internal URLs, unreleased features                                |
| Delivery                          | Folder, file names, which variants, whether a post or cover message is wanted                   |
| For bids: the requirements and ID | Chapters follow the requirement IDs the evaluators score                                        |

Take brand colours from the source when there is one: the CSS custom properties of a documentation site, the customer's design tokens, the org's theme. Cards in a dark tone next to the light Lightning UI give a clear break between "story" and "product".

## The cast

When people act in the story - a coordinator, a nurse, a patient, a sales rep - keep one cast list and take every name, role and pronoun from it: cards, lower thirds, team slides, captions, narration and talk track. Narration written scene by scene drifts: a nurse called "she" in one block and shown as a man in the next is the kind of mistake viewers remember.

| Field        | Why                                                                          |
| ------------ | ---------------------------------------------------------------------------- |
| Name and age | Plausible for the prospect's country and industry; fictitious                |
| Role         | In the prospect's terms - the same words on every card and in the narration  |
| Pronouns     | Narration and talk track use them; the review checks them                    |
| Portrait     | One per person, used everywhere the person appears                           |
| Org user     | Who is logged in when the person acts - their name shows on screen           |
| Scenes       | Where the person acts, so a lower third introduces them at their first scene |

- **The logged-in user is the person on screen.** Their name appears in Owner, Created by, Chatter and on the avatar. Either the cast's person is that user, or the story speaks of the role only and keeps the name out of frame ([salesforce.md](salesforce.md#personas-and-demo-data)). When one org user plays several roles, name the roles, not the user.
- **Portraits.** Pitches with several roles gain from faces: a portrait with name and role at a person's first scene tells the viewer who acts now. Use generated portraits of people who do not exist, from a source whose terms allow the use, never photos of real people - colleagues included - and note the source and the person each file stands for in a README next to them. 3D scenes keep the abstract figures of the [visual language](#visual-language).
- **Write the pronouns into the narration's rules,** next to the wording rules, so a speaker and the next feedback round keep them.

## Formats and stages

Record each aspect ratio as its own pass with its own stage - cropping a 16:9 take to a square cuts the interface apart. The stage's viewport times its scale is the video size; a smaller viewport scaled up makes the interface larger, which is what keeps it legible on a phone.

| Aspect | Use                                     | Product stage (viewport x scale) | Card stage      | Video     |
| ------ | --------------------------------------- | -------------------------------- | --------------- | --------- |
| 16:9   | Pitches, decks, desktop feeds, YouTube  | 1280x720 x 1.5                   | 1600x900 x 1.2  | 1920x1080 |
| 1:1    | Social feeds                            | 900x900 x 1.2                    | 900x900 x 1.2   | 1080x1080 |
| 4:5    | Mobile-first feeds                      | 864x1080 x 1.25                  | 864x1080 x 1.25 | 1080x1350 |
| 9:16   | Stories, shorts - responsive sites only | 720x1280 x 1.5                   | 720x1280 x 1.5  | 1080x1920 |

Lightning Experience is built for wide screens; below about 1024 CSS pixels it gets cramped. Prefer 16:9 for Lightning and check a square stage with a probe screenshot before promising it.

## Timing

| Beat              | Time                                                 |
| ----------------- | ---------------------------------------------------- |
| Card to read      | Words / 3 + 2 s - see below                          |
| Intro card        | 3-4 s in a teaser; 8-9 s with title, subtitle, chips |
| Chapter card      | 5-6 s with a subtitle; 3 s for a title alone         |
| Outro card        | 3 s in a teaser; 7-8 s with stats, a link or contact |
| Caption on screen | About 4 s in a walkthrough, 2-3 s in a teaser        |
| Cursor move       | 0.5-0.8 s; 1-1.5 s for a slow opening glide          |
| Typing            | 35-70 ms a character; shorten long values            |
| Hold on a result  | 1.5 s or more - the result is the point of the beat  |
| Scroll            | 1-2.5 s for a page, eased                            |
| Cross-fade        | 0.4-0.5 s                                            |
| Focus frame       | 1.2 s or more on its element                         |
| Zoom in or out    | 0.7-1 s, eased                                       |
| Chapter ident     | As a chapter card, plus the wipe in and out          |
| Recap montage     | About 2.5 s a step when the narrator names each one  |
| Concept slide     | 15-20 s when someone talks over it                   |
| Generated scene   | At least as long as the narration it carries, + 1 s  |
| Narration         | About 2.5 words a second                             |

**Read without pausing.** A card or caption is long enough when someone who sees the topic for the first time reads it to the end without pausing the video - the viewer does not know the text, you do. Count the words on it (title, subtitle, chips, stats), divide by 3 and add 2 seconds for the eye to find its way in. Short durations suit a muted teaser of a few words; a pitch whose cards say what the chapter is about needs the longer ones. When a recorded caption is too short, `readable()` holds a frame until it reaches its time, without re-recording ([recording.md](recording.md#long-demos)).

The video is the sum of the scenes minus one fade per join. Add up the storyboard table before recording; if it runs long, cut beats, not holds - a rushed result is a lost result. Pages that load slowly are loaded before a scene starts, not during it.

**Budget the additions.** Longer cards, an AI beat or a dashboard at the end each add 20-40 seconds to a pitch. When a feedback round adds them, take time out elsewhere in the same round - typically configuration that the story shows twice, such as the same settings dialog for a second email. Long screen parts with typing and uploads can also play faster: `speed()` by 1.15-1.35 kept the cursor calm in a twelve-minute pitch ([recording.md](recording.md#long-demos)).

## Caption copy

- **One line.** Up to about 55 characters on 16:9, about 35 on square and portrait.
- **The benefit, not the button.** "One click - a scannable QR code", not "Click Generate".
- **Badges for context:** `NEW`, a version (`v1.3`), a step (`1/4`), a requirement ID (`REQ 4.2`). Short, upper case.
- **Keep it off the subject.** The caption band covers the bottom 100 pixels of the stage. Scroll so the result sits above it, or use `theme: { captionPosition: 'top' }` for a scene where the action is at the bottom.
- **Hide it before a change of subject** with `caption(null)`, so an old caption does not hang over a new page.
- **Sentence case, the language of the post,** and nothing that is not true (ground rule 3).

## Visual language

The finish that makes a demo look produced, not recorded. Decide it with the brief, then keep it the same in every scene.

- **One functional accent.** Take the brand's signature colour and reserve it for the moments that matter - focus frames, the data signal, the AI result, the action. Structure stays neutral (white, light grey), information dark. An accent that is everywhere marks nothing.
- **One focus per moment.** Zoom or frame the one element the narration is about; routine navigation moves quickly, the important beats get time to land.
- **Product recordings stay the product.** Do not restyle the interface; the brand lives around it - cards, idents, focus colour, transitions.
- **Generated visuals for what the product cannot show:** the opening, transitions between chapters, concept diagrams, and bridges from the physical world to the data (the product in use, the plant floor, the device that sends the signal). Never to fake functionality.
- **Executive audiences.** Line art and stick figures read as sketches. Use 3D with real light and soft shadows - products, machines, abstract layers - and abstract mannequin-style figures for people in those scenes, never photorealistic 3D faces. Portraits of the cast belong on cards and lower thirds ([the cast](#the-cast)). People move with planted feet and bend their knees: a figure that slides over the floor breaks the illusion. See [recording.md](recording.md#motion-graphics).
- **Restraint.** Precise, controlled motion with eased starts and stops, few particles, no neon, no glowing brains or holograms.
- **Brand reveals** work when the brand is made by the subject's own world: draw the logo from its SVG paths as the product would - cut, engraved, printed, plotted - then hand over to the flat logo at exactly the drawn logo's screen position, so the cut is invisible.
- **Mark what is not live.** A concept view, a mock-up page, demo data or a task created by hand for the story gets a small badge ("Concept view", "Mock-up", "Demo data"). Keep badge texts short; they are read in a glance.
- **Room for text.** Objects and their shadows stay clear of labels: place a 3D element beside the text column and light it so the shadow falls away from the text. Long labels break where you decide, not where the line ends.
- **Owners on the objects.** In architecture or layer slides, put who brings each part (the customer's data, the platform, the project) as uniform lettering on the object itself; mixing logos of different weights looks restless.

## The world around the screen

A process demo shows screens, but the process happens in the world: a call from a hospital, a van at the door, a nurse at the bedside, a signed report. Reviewers of long pitches ask for exactly these moments when they are missing. For each step of the storyboard, ask:

- **Before the screen** - who does what, where, and what made them open the system? A short generated scene there turns a jump between screens into a story.
- **What decides it** - when the system picks something by configuration (a plan by visit type, an approval by payer rule), a concept scene of that logic with the org's real values explains in seconds what clicking through setup cannot. Read the values from the org; never draw a rule that is not configured.
- **After the screen** - which document or result comes out, and where does it go? Show the artefact with the values from the take. Draw integrations that exist as solid lines, possible ones dashed and labelled "optional".

Keep these scenes short and in the [visual language](#visual-language): they bridge the screens, they do not replace them.

## Structures

**Teaser.** Intro card with what is new (eyebrow with the version range, title, up to three chips) - two to four highlights, one caption each - outro with a strong line, the numbers that hold, and the link. 15-30 s. The post that goes with it repeats the highlights as text.

**Pitch walkthrough.** Intro card for the prospect ("Prepared for ...", their logo if the bid allows it) - an agenda is the chapter list - one chapter per requirement or process: a chapter card with the requirement ID and the prospect's own words, the click path, the result held, a caption with the value - outro with the next step and the contact. A joint end card with both logos ("Prospect × Partner") closes a partner pitch; take the logos from the companies' own sites. For longer pitches, close with a recap montage - each step's chapter name with a short clip of its scene - before the outro. Keep the base storyboard generic and pass prospect data in, so the next bid is a re-run.

**Sprint review / story.** Story card with ID and title - the click path along the acceptance criteria, one caption each - result. One story per clip; a review is several clips, not one long take.

**Training clip.** Task card ("Create a quote") - one numbered caption per step (`badge: '1/4'`) - the result - a tip on the outro. Subtitles always; training clips are watched without sound.

**README GIF.** No cards, no captions or one short one, a single interaction that loops cleanly: end where it started, or hold the result.

A teaser of one component: crop to the component's box when encoding, and let the cursor start and end outside that crop. Prepare the state before the scene when the action cannot be undone - a column that cannot go back to unsorted starts sorted. Components with the same features get the same click path and the same data. A loop that opens with a jump is usually a difference between the first and last frame: compare them.

## Bids and RFPs

- **Score-friendly.** Evaluators look for their requirement. Name chapters after requirement IDs, keep the order of the requirement list, and put the chapter marks into the submission text.
- **Their language.** Use the prospect's terms for their processes in cards and captions, and demo data that fits their industry - fictitious, but plausible.
- **Their rules.** Ask for length and file size limits, accepted formats and naming rules of the bid portal before recording.
- **Nothing that does not belong.** No pricing, no other customers' names or logos, no features that are not generally available unless the bid asks for the roadmap.
- **One base, many prospects.** Prospect name, logo and colours go in as data; the click path stays the same. Keep each personalised render private (ground rule 8).

## Narration

Write the narration as a script per scene in the storyboard table, at about 2.5 words a second, and time the holds to it. Start each block where its scene starts in the joined video - `render` returns them as `timeline`; estimates drift by seconds after a few cross-fades and speed changes. Two ways to combine:

- **Video first** - record, then the user narrates to the finished video (QuickTime, a phone, a studio) and `addAudio` lays the track under it.
- **Voice first** - the user records the script, you measure each part, and set the holds of each scene to fit.

A text-to-speech tool of the user's choice can produce the voice; macOS `say -o draft.aiff "..."` is good enough to check timing, not to publish. Always deliver subtitles too - many viewers watch without sound.
