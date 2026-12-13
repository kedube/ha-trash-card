# Design notes and next steps

Where the card stands, the choices behind it and what's still open. Written for picking the work up in a new session.

## Status: 0.01, not yet released or committed

- Built: the schedule engine, the card, the visual editor, the dev page, tests and CI.
- 58 tests pass. They include every Saturday pickup from 2026 to 2028, as the Trash dashboard's template works them out.
- The 3D scene is checked by screenshot only (`npm run shots`). The tests run without WebGL, so they cover the fallback to the drawn scene.
- Not yet tried in Home Assistant. `npm run deploy` copies the build to the config share for that.
- Releases are MAJOR.MM: 0.01 … 0.99, 1.00. Tags and titles are the bare version, without a "v".
  - `release.yml` publishes a release for any push to `main` whose version is higher than the latest tag. The first push publishes 0.01.
  - Started by hand from GitHub Actions, it raises the version (minor: +0.01; major: next whole number), commits "Release X.YY" to `main` with the rebuilt bundle, and publishes that commit. It refuses a commit that's already released, and publishes nothing if `main` moved on during the run.
  - `npm run bump` does the same raise locally. The logic is in [scripts/release/](../scripts/release/), with tests in [tests/release.test.ts](../tests/release.test.ts).

## Choices

- **Element name `trash-pickup-card`, not `trash-card`.** The popular TrashCard already uses `custom:trash-card`, and two cards can't share a name.
- **The card works out the schedule itself**, from a weekday and the holiday rules. There is no sensor to set up, and there's a single copy of the holiday logic. Today the Trash dashboard keeps four copies: two template helpers, the Jinja in the Upcoming table, and the inline calendar card.
- **The engine works in calendar dates (YYYY-MM-DD), never in instants**, so time zones and daylight saving can't shift a pickup. Only the "now" comes from the browser's clock ([src/schedule.ts](../src/schedule.ts) `statusAt`).
- **Phases:**
  - `later`: two or more days away.
  - `tomorrow`: the day before, until `remind_at`.
  - `tonight`: from `remind_at` the evening before.
  - `morning`: pickup day, until `out_by`.
  - `collected`: pickup day, after `out_by`. The card moves on to next week, which fixes the old dashboard's "Today" that stayed up until midnight.
- **One place, two renderers.** [src/scene/world.ts](../src/scene/world.ts) lays out the street in metres and defines the camera: eye height 2.64 m, focal length 336 on a 480 × 210 picture.
  - The camera stands square to the main house, 3.2 m right of the street's origin, so both ends of the porch recede alike. A lens shift (`HORIZON_X`, and `filmOffset` in 3D) recentres the picture instead of turning the camera, which would put the house at an angle.
  - **The house** is in [src/scene/home.ts](../src/scene/home.ts), modelled on the owner's photos. Both renderers build it from that file.
    - A cedar-shingled Cape with close-cut gable ends and three 40° gable dormers, each with white corner boards, that fill the roof up to the ridge. Its charcoal shingle roof runs straight down into the black standing-seam porch roof, which has square ends and stops just short of the house's corners, so the main eave's white fascia and the corner boards show at each end. Its four square columns are spaced about the entry: the end pair stand just outside the outer windows' casings, with the beam ending just past their caps, and the middle pair frame the door, so the middle bay is about 0.7 of the outer ones.
    - The front door has a sidelight either side. The door, lanterns, windows, dormers, step and porch are all centred on the house, so the outer windows stand the same distance in from each corner. Seen straight on, the middle columns stand in front of the lanterns, so at night only their glow shows past them.
    - The left end of the garage's side-to-side roof is drawn out along its ridge, so it leans in only as much as the main roof's right end does, mirrored. In true perspective from in front of the main house, it would lean far in and hide behind the garage gable. Behind the roof, nothing shows the difference.
    - For the same reason, the garage gable's own roof is only its overhang over the rakes. Seen straight on, its slopes are edge-on and the side roof meets the rakes. From the camera off to the right, the full slopes back to the ridge would show as a band beside the right-hand rake.
    - Rake boards end cut square to their slope, so they end at an angle, as in the photos.
    - The shed dormer sits well up the roof, with metal below it about as tall as its face and shingles above. Its two windows run out to its sides, with siding between them, and its top board, sill and roof are as wide as the pair.
    - The camera stands 6 m right of the entry, so in true perspective the metal roof over it, its seams and the shed dormer would all lean toward the house. They are drawn as if seen from straight in front of the entry instead, like the porch roof from in front of the house. The metal narrows from the entry's full width at the eave to the dormer's width at its foot (`entryMetalX` in `home.ts`), so both its sides lean in and its seams fan out, showing the slope's depth. The dormer's sides and roof don't lean (`shiftToFace`).
    - The main house hides the right end of the entry from the camera, so the side door stands a little left of the entry's middle, with siding either side of it, as in the photos. The shed dormer, 1.06 m wide and 0.53 m tall, stands where it shows centred over the door.
    - The porch stands 2.4 m in front of the wall, close enough that perspective spreads it about an eighth wider than the house behind, which would put its end columns on the corners. So it is laid out by where its front lines up against the wall (`PORCH_SEEN` in `home.ts`) and built that much narrower. It is still drawn in true perspective, so its roof's ends lean back and its columns show a side, like the rest of the house.
    - The brick chimney stands against the outside of the right gable end, built up from the ground. From the street the roof's end and the house's corner stand in front of most of it, so in both scenes a strip of it shows past the corner down to the ground.
    - The shingles stay charcoal in every season; in 3D the roof takes half the skylight, because three.js would otherwise light dark asphalt pale grey under a bright winter sky.
    - A set-back entry with a navy side door (two tall navy panels side by side under its lites) and a shed dormer joins it to a two-car garage. A ridge runs side to side over the garage and the entry into the house's gable, and the garage's street-facing gable, with mitred rake boards meeting in a point, meets it at the same height. Its two carriage doors, each with a row of lites over four tall panels (wide stiles at the edges and in the middle, a narrow one between each pair), are evenly spaced under a metal pent roof, with shingles showing on the pier between them. The pent roof stands 0.85 m out, so its metal shows as a band under the gable, with the entry's roof rising above it, and its seams fan out from the middle of the garage, and of the entry, rather than all leaning toward the house. Seen straight on, as in the photos, the pent roof's left end shows 0.2 m past the garage's corner and the gable's rakes just past both corners: they are laid out by where they line up against the wall, since in true perspective, from a camera well to the right, they would spread out past the left corner. Three identical brackets hold the pent roof, each centred on a strip of shingles: one between each door and the garage's corner, and one on the pier. The corner boards are as narrow as the door casings, 12 cm, as in the photos.
    - The front door is stained brown, panels included.
    - A two-tier granite boulder wall holds the wooded bank beside the garage, and a crushed-stone driveway runs to the street.
    - The bins, a black trash cart and a blue recycling cart, stand on a gravel pad left of the garage. On the way out they cross the driveway on a slant to the curb.
    - On pickup morning the garbage truck is on its way: stopped at the neighbour's at the left edge, heading right with its cab toward the bins, which are next (`TRUCK_FRONT_X` in [world.ts](../src/scene/world.ts)). Only the cab and the front of the body come into the picture, beside the garage. Stopped at the bins it would hide the garage or the house, since the bins stand mid-picture. Animated, it pulls in from the left, waits with its beacons going and drives on past.
    - A black Victorian lantern on a tall, slender granite post stands by the curb at the end of the driveway (`LAMP` in [world.ts](../src/scene/world.ts)). The post is salt-and-pepper granite, 20 cm square and 1.85 m tall, its sides hand pitched, so its faces are rough and its edges run a little crooked; its top is sawn flat. The lantern sits on a post fitter: clear glass over two candle sleeves, widening to a pointed roof with a finial.
    - At dusk and night every window glows, and so does every pane of glass in the doors: the front door and its sidelights, the side door and the carriage doors.
    - The house number, the cars and the flags are left out.
    - The woods stay low enough that a band of sky shows above the roofs, so the weather reads in it: a few tall trees up the bank and off to the right frame the house, and the treeline stands well back (from about 60 m), its tops only a little past the ridge, with the odd spruce above it. Nothing tall stands directly behind the house.
  - **3D (default)**, in [src/scene3d/](../src/scene3d/), uses three.js. The camera matches the drawn scene exactly, so the drawn guides (outlines and dotted path) are laid over the render unchanged.
    - Lighting:
      - The sky is three.js's Preetham `Sky`, with its clouds, plus a night dome, stars and the moon.
      - The sky is baked into an environment map for image-based light, and its colour at the horizon becomes the haze colour. The sun's disc is left out of the bake, since the directional light already is the sun: left in, it lit everything facing it a second time, orange when low.
      - By day the bake also takes most of the colour cast out of the low sky and ground the front of the house faces, through a filter weighted by direction ([skydome.ts](../src/scene3d/skydome.ts) `bake`). A clear sky's light away from the sun is deep blue, and without it a front in shade turned blue; outdoors, light bounced off the sunlit ground does much the same. The sky as seen, and the light from overhead on the roofs and the road, keep their colour.
      - The sun comes from `sun.sun` azimuth and elevation. Without those, [src/sky.ts](../src/sky.ts) `solarPosition` works it out from the home's location.
      - The camera looks north-northeast, so the sun rakes across the front in the morning and evening.
      - Exposure follows the sky's brightness, and the sun is set at about five times the skylight. With the front in shade, exposure opens up to 1.5 times, as a camera metering the house would, so it reads as a white house in shade.
      - A white balance, applied before tone mapping, cools a low sun's orange where it lights the front, as a phone camera would. The sun turns orange only near the horizon (it is nearly white by 20° up), and dawn, dusk and night keep their colour.
      - The navy side door is a matte paint with almost no sheen: the sheen three.js gives all paint turned it grey with a low sun behind the viewer. At night it is lifted a little, so it doesn't go black.
    - The finish is our own pipeline, [post.ts](../src/scene3d/post.ts): multisampled HDR, then a mip-chain bloom, depth of field from the scene's depth buffer, AgX tone mapping, a grade, vignette and grain. It doesn't use EffectComposer, because an override depth material would draw the alpha-tested leaves as squares.
    - Everything is modelled in code: the house, containers and truck from boxes, lathes and extrusions, and the trees as instanced leaf cards. The leaf cards are shaded with their crown's normal. All textures are painted from seeded noise at load, so the card ships no images.
    - It draws on demand: once per change, at 12 fps for drifting clouds, and at 30 fps while something moves. It stops while off screen or in a hidden tab, and frees its WebGL context when the card is removed.
    - The bundle is about 240 kB gzipped, most of it three.js's renderer and shaders. Before 3D it was 25 kB.
  - **Drawn**, in [src/scene/](../src/scene/), is layered SVG projected with the same camera, with turbulence textures and colour-matrix grading. It's used for `scene: drawn`, without WebGL 2, or if the GPU drops the context.
  - Seasons are meteorological, by month.
- **Weather** comes from a `weather.*` entity, [src/weather.ts](../src/weather.ts): the condition sets cloud, rain, snow, fog and lightning, and `cloud_coverage`, `wind_speed` (in any of Home Assistant's units) and `wind_bearing` refine it.
  - In 3D the sky's cloud cover and haze follow it, the sun dims and shadows soften under overcast, surfaces darken and turn glossy in rain, and rain and snow fall as GPU particles that drift with the wind. Snow outside winter covers the ground.
  - Under an overcast a deck of cloud covers the 3D sky ([skydome.ts](../src/scene3d/skydome.ts) `setDeck`), lit by the haze colour, so it sits in the light of the hour. How dark its underside is comes from `cloudDarkness` in [weather.ts](../src/weather.ts): about a third under a plain overcast, paler for snow and fog, darker the harder it rains, and darkest in a thunderstorm. Rain hangs from it in streaked shafts toward the horizon, leaning with the wind, and the cloud drifts with the wind. Under heavy cloud the haze darkens with it, so the far trees fade into the cloud rather than standing out pale against it.
  - In a thunderstorm, when the scene is animated, each strike shows a jagged, forked bolt in the sky over the house for a moment, lights the cloud around it and brightens the picture.
  - The drawn scene greys the sky, darker for rain and storms, with darker clouds and the same streaked shafts of rain under them, lays animated rain or snow over the street, and in a thunderstorm flashes a bolt over the house when animated.
- **Mark as out** is opt-in (`mark_out`), [src/mark.ts](../src/mark.ts). The mark is an `input_boolean` (`mark_out_entity`) or, without one, localStorage on that device.
  - On means out; `last_changed` is when. A mark counts for a pickup from the start of the day before it, so last week's doesn't count. Off after the out-by time on pickup day means back in.
  - To mark it out when the helper is already on from last week, the card switches it off and on again, so `last_changed` is now.
  - While marked, the headline says "Out at the curb" in green and the scene shows everything at the curb. Without marking, the scene goes by the clock as before.
- **`hass` updates are filtered.** `shouldUpdate` re-renders only when something the card uses changes: the sky, the weather, the mark, the language and clock settings, or the theme. Otherwise it would re-render on every state change in the house.
- **The editor uses plain inputs, as the Viessmann card's does.** Only `skip`, `add`, `note` and `links` are YAML-only.

## Open questions

1. **Weekend holidays: does Gloucester observe them?** The dashboard's current logic ignores a holiday on a Saturday or Sunday. `holidays.observed: true` would count the weekday it's observed on instead. In 2027 that changes four weeks:
   - Juneteenth, Sat Jun 19, observed Fri Jun 18: pickup would move to Sat Jun 19.
   - Independence Day, Sun Jul 4, observed Mon Jul 5: pickup would move to Sat Jul 10.
   - Christmas, Sat Dec 25, observed Fri Dec 24: pickup would move to Sat Dec 25.
   - New Year's Day 2028, Sat Jan 1, observed Fri Dec 31: pickup would move to Sat Jan 1.

   The city's holiday schedule for 2027 should settle it.
2. **The recycling container.** The dev config draws a blue wheeled bin (`kind: cart`). If the recycling goes out in an open bin, use `kind: crate`.
3. **Replace the Trash dashboard?** The card covers the hero, both tiles, "How this works", the Upcoming table and the inline `trash-calendar-card`. After switching:
   - The inline resource and the two template helpers could go.
   - Check first what else reads `sensor.next_trash_pickup` and `sensor.next_trash_pickup_holiday`, such as automations or notifications.

## Ideas for later

- **Calendar entity as a source.** For towns with irregular schedules, e.g. from Waste Collection Schedule.
- **Translations.** The strings are English, written inline in `card.ts`.
- **Skipped weeks.** Some towns skip a pickup instead of delaying it, e.g. Christmas on a Friday with no Saturday pickup.
- **Trees in the wind.** Only rain and snow show the wind; the trees could sway too.
- **Try it on a wall tablet.** If 3D is slow on older tablets, lower the pixel ratio there, or drop the depth of field and the lamp's shadow.
