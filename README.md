# Trash Pickup Card

A Home Assistant card that tells you when to put the trash and recycling out, and acts it out in a rendered 3D street scene. It works out the schedule itself, holiday delays included, so it needs no sensors or integrations.

![The card on a holiday week](docs/images/holiday.png)

- **Knows what to do now.** The headline says what to do and when: "Put it out tonight", "Out by 7:00 AM", "Bring the bin back in". Under it, a week-long timeline marks today, pickup day and the window for putting things out. On pickup morning it counts down to the out-by time.
- **Holiday aware.** When a holiday delays pickup, the card says so and why, and marks that week in amber.
- **A scene lit by the real sun.** The street is rendered in WebGL with three.js. The sun's position comes from the Sun integration, or from your home's location, and it lights the street and casts soft shadows. Dawn and dusk glow in the sky, and at night the windows, porch lantern and the lantern on its granite post come on under the moon and stars. The yard and the woods change with the seasons.
- **Shows the weather.** With a weather entity in Home Assistant, the sky above the treeline clouds over to match it: grey cloud when it's overcast, darker cloud with shafts of rain hanging from it in rain, and lightning bolts in a thunderstorm. Rain, snow and fog fall on the street, and rain and snow slant with the wind.
- **Acts it out.** The evening before pickup, outlines at the curb and a dotted path show where things go. When the day turns, the containers are wheeled down the driveway. On pickup morning the truck is on its way, stopped at the neighbour's with its beacons going, and after pickup the cart's lid hangs open.
- **Mark it out, if you like.** Turn on `mark_out` and a button under the headline lets you mark the containers as out. The card then says they're at the curb instead of reminding you, and after pickup asks for them back in. Kept in a Toggle helper, the mark is shared by every screen in the house and can drive automations.
- **Coming up and calendar.** The next few pickups show as tiles; tap one for details. A month calendar is a tap away.
- **How pickup works.** The ⓘ button explains the rules and lists the year's holidays and what each does to pickup. It also shows your own note and links.

| Put it out tonight | Pickup morning | Collected |
| --- | --- | --- |
| ![Evening before pickup](docs/images/tonight.png) | ![Pickup morning with the truck on its way](docs/images/morning.png) | ![After pickup](docs/images/collected.png) |

| Marked as out | Rain | Snow |
| --- | --- | --- |
| ![Marked as out the evening before](docs/images/marked.png) | ![An autumn downpour](docs/images/rain.png) | ![Snow falling in December](docs/images/snow.png) |

## Install

**Marketplace (HACS):**

1. Add `https://github.com/kedube/ha-trash-card` as a custom repository of type **Dashboard**.
2. Install **Trash Pickup Card**, then reload your browser.

**By hand:**

1. Copy `dist/trash-pickup-card.js` to `/config/www/`.
2. Add `/local/trash-pickup-card.js` as a dashboard resource of type **JavaScript module**.

## Set up

Add the card from the card picker and set it up in the visual editor, or in YAML:

```yaml
type: custom:trash-pickup-card
day: friday
```

A fuller example: a Friday route with a black trash bin and a blue recycling bin. Pickup moves to Saturday in any week with a holiday on or before Friday:

```yaml
type: custom:trash-pickup-card
title: Leonard St
day: friday
out_by: "07:00"
remind_at: "17:00"
streams:
  - name: Trash
    kind: cart
    color: "#2b2d30"
  - name: Recycling
    kind: cart
    color: "#1e88e5"
holidays: us_ma
note: Trash in the black bin, recycling in the blue bin.
links:
  - name: City trash & recycling page
    url: https://example.org/trash
```

### Options

| Option | Default | |
| --- | --- | --- |
| `day` | `monday` | Regular pickup day: `sunday` … `saturday`. |
| `out_by` | `"07:00"` | When things must be at the curb on pickup day (24-hour). |
| `remind_at` | `"17:00"` | From this time the evening before, the card says to put things out tonight. |
| `streams` | one stream, Trash | What goes out. See below. |
| `holidays` | `us` | A preset name, or the settings below. |
| `title` | none | Shown over the scene, e.g. your street. |
| `upcoming` | `5` | How many later pickups to show as tiles; `0` hides them. |
| `calendar` | `collapsed` | `collapsed`, `open` or `hidden`. |
| `scene` | `3d` | `3d` renders the street in WebGL. `drawn` uses the lighter drawn scene, for older wall tablets. Devices without WebGL 2 get the drawn scene automatically. |
| `animation` | `true` | Animate the scene. The card also stays still when the device asks for reduced motion. |
| `weather_entity` | the first `weather.` entity | The weather the scene shows. `none` keeps a fair day for the season. |
| `mark_out` | `false` | Show a "Mark as out" button. See [Marking it out](#marking-it-out). |
| `mark_out_entity` | none | An `input_boolean` helper to keep the mark in, shared by every device. Without one, each device remembers its own. |
| `note` | none | Text for the ⓘ panel. |
| `links` | none | `name` and `url` pairs for the ⓘ panel. Only `http` and `https` links are shown. |

### Streams

| Option | Default | |
| --- | --- | --- |
| `name` | | Required. |
| `kind` | `cart` (`bags` if the name has "bag" in it) | How it's drawn: `bags`, `cart` (a wheeled bin) or `crate` (an open bin). |
| `color` | grey; blue for recycling, green for compost and yard waste | Any CSS colour. |
| `symbol` | from the name | `recycle`, `leaf` or `none`, printed on the bin. |
| `every` | `1` | Collected every this many weeks. |
| `starting` | | With `every` of 2 or more: the date of one of its pickups, e.g. `2027-01-08`. |

For example, recycling every other week:

```yaml
streams:
  - name: Trash
  - name: Recycling
    every: 2
    starting: 2027-01-08
```

### Holidays

`holidays` takes a preset name, or these settings:

| Option | Default | |
| --- | --- | --- |
| `preset` | `us` | `us`: the 11 US federal holidays. `us_ma`: those plus Patriots' Day. `none`: no holidays. |
| `delay` | `week` | Which holidays move pickup a day later. `week`: one on any weekday from Monday up to pickup day. `day`: only one on pickup day. `none`: holidays never move pickup. |
| `observed` | `false` | Also count the weekday a weekend holiday is observed on: Saturday → Friday, Sunday → Monday. |
| `skip` | none | Holidays from the preset that don't affect your pickup. |
| `add` | none | Holidays to add: a key, or a `date` and `name`. |

```yaml
holidays:
  preset: us
  skip: [columbus_day, veterans_day]
  add:
    - day_after_thanksgiving
    - date: 2027-03-17
      name: Evacuation Day
```

Holiday keys: `new_years_day`, `mlk_day`, `washingtons_birthday`, `patriots_day`, `memorial_day`, `juneteenth`, `independence_day`, `labor_day`, `columbus_day`, `veterans_day`, `thanksgiving`, `day_after_thanksgiving`, `christmas_eve`, `christmas_day`, `new_years_eve`.

### Marking it out

With `mark_out: true`, a button under the headline marks everything as out at the curb. The card then shows the containers at the curb and says they're ready, rather than reminding you to put them out. After pickup it asks for them back in, with a button for that too.

To share the mark between every screen and person in the house, create a Toggle helper (**Settings → Devices & services → Helpers → Create helper → Toggle**), for example `input_boolean.trash_out`, and choose it in the editor:

```yaml
mark_out: true
mark_out_entity: input_boolean.trash_out
```

The helper is on while things are out and off once they're back in. A mark counts from the day before pickup, so one left on from last week doesn't count for this week. Because it's an ordinary helper, automations can use it too, for example to send a reminder at 9 PM if it's still off.

## Good to know

- Dates and times follow the device showing the dashboard: its clock and time zone.
- The sky follows the **Sun** integration, which Home Assistant sets up by default. Without it, the sky follows the clock.
- The weather comes from your first `weather.` entity, such as the Met.no or Open-Meteo integration's. Pick another with `weather_entity`.
- Seasons flip south of the equator, when Home Assistant knows the home's latitude.

## Development

```sh
npm install
npm run dev      # the dev page at http://localhost:5181/dev/, with buttons for moments through the week and the seasons
npm run check    # typecheck, tests and build
npm run shots    # screenshots of the dev page into docs/images/, using the installed Google Chrome
npm run deploy -- /Volumes/config/www   # copy the build to Home Assistant to try it
```

`dist/` is committed, because HACS installs from it.

### Releases

Versions count up by 0.01 from 0.01: 0.01, 0.02 … 0.99, 1.00, 1.01. The first push to `main` publishes 0.01. After that, pushes to `main` are tested but not released until you publish one.

To publish a release, open **Actions → Release → Run workflow** on GitHub, keep **main** selected and choose:

- **minor:** the next 0.01 after the latest release, such as 0.37 → 0.38, or 0.99 → 1.00.
- **major:** the next whole number, such as 0.37 → 1.00.

The workflow runs the checks, commits the new version and rebuilt bundle to `main` as "Release 0.38", and publishes it as a GitHub release, which HACS offers as an update. It refuses to publish a commit that's already released.

To do the same from your own machine, run `npm run bump` (or `npm run bump -- major`), then commit and push the files it changes. The push publishes the release.

## License

[GNU Affero General Public License v3.0](LICENSE)
