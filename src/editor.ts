import { LitElement, css, html, nothing } from "lit";
import { DEFAULT_OUT_BY, DEFAULT_REMIND_AT, KINDS, WEEKDAYS, defaultColor, guessKind } from "./config";
import type { HolidayPreset } from "./holidays";
import type { DelayRule } from "./schedule";
import type { CalendarMode, HolidayConfig, HomeAssistant, SceneMode, StreamConfig, StreamKind, TrashCardConfig, Weekday } from "./types";

const KIND_NAMES: Record<StreamKind, string> = { bags: "Bags", cart: "Wheeled bin", crate: "Open bin" };
const PRESET_NAMES: Record<HolidayPreset, string> = {
  us: "US federal holidays",
  us_ma: "US federal + Patriots' Day (Massachusetts)",
  none: "No holidays",
};
const DELAY_NAMES: Record<DelayRule, string> = {
  week: "A holiday on or before pickup day that week",
  day: "A holiday on pickup day",
  none: "Never",
};
const CALENDAR_NAMES: Record<CalendarMode, string> = { collapsed: "Folded away", open: "Open", hidden: "Hidden" };

/** The card's visual editor in Home Assistant's dashboard editor. */
export class TrashPickupCardEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
  };

  declare hass?: HomeAssistant;
  declare _config?: TrashCardConfig;

  setConfig(config: TrashCardConfig): void {
    this._config = config;
  }

  protected render() {
    const config = this._config;
    if (!config) return nothing;
    const holidays = holidayConfig(config);
    const streams = config.streams ?? [];
    const ids = Object.keys(this.hass?.states ?? {}).sort();
    const weather = ids.filter((id) => id.startsWith("weather."));
    const toggles = ids.filter((id) => id.startsWith("input_boolean."));
    return html`
      <section>
        <h3>Pickup</h3>
        <label>
          <span>Title</span>
          <input .value=${config.title ?? ""} placeholder="Optional, e.g. your street" @change=${(e: Event) => this._set({ title: text(e) || undefined })} />
        </label>
        <div class="pair">
          <label>
            <span>Pickup day</span>
            <select @change=${(e: Event) => this._set({ day: text(e) as Weekday })}>
              ${WEEKDAYS.map((d) => html`<option value=${d} ?selected=${(config.day ?? "monday") === d}>${capitalize(d)}</option>`)}
            </select>
          </label>
          <label>
            <span>At the curb by</span>
            <input type="time" .value=${short(config.out_by ?? DEFAULT_OUT_BY)} @change=${(e: Event) => this._set({ out_by: text(e) || undefined })} />
          </label>
        </div>
        <label>
          <span>Remind me from, the evening before</span>
          <input type="time" .value=${short(config.remind_at ?? DEFAULT_REMIND_AT)} @change=${(e: Event) => this._set({ remind_at: text(e) || undefined })} />
        </label>
      </section>

      <section>
        <h3>What goes out</h3>
        ${streams.map((s, i) => this._stream(s, i))}
        <button @click=${() => this._setStreams([...streams, { name: streams.length ? "Recycling" : "Trash", kind: "cart" }])}>Add</button>
      </section>

      <section>
        <h3>Holidays</h3>
        <label>
          <span>Holidays</span>
          <select @change=${(e: Event) => this._setHolidays({ preset: text(e) as HolidayPreset })}>
            ${(Object.keys(PRESET_NAMES) as HolidayPreset[]).map(
              (p) => html`<option value=${p} ?selected=${(holidays.preset ?? "us") === p}>${PRESET_NAMES[p]}</option>`,
            )}
          </select>
        </label>
        <label>
          <span>Pickup moves a day later after</span>
          <select @change=${(e: Event) => this._setHolidays({ delay: text(e) as DelayRule })}>
            ${(Object.keys(DELAY_NAMES) as DelayRule[]).map(
              (d) => html`<option value=${d} ?selected=${(holidays.delay ?? "week") === d}>${DELAY_NAMES[d]}</option>`,
            )}
          </select>
        </label>
        <label class="check">
          <input type="checkbox" .checked=${holidays.observed === true} @change=${(e: Event) => this._setHolidays({ observed: checked(e) || undefined })} />
          <span>Count a weekend holiday on the weekday it's observed</span>
        </label>
        <p class="hint">Holidays to skip or add, a note and links for the info panel can be set in YAML.</p>
      </section>

      <section>
        <h3>Display</h3>
        <div class="pair">
          <label>
            <span>Calendar</span>
            <select @change=${(e: Event) => this._set({ calendar: text(e) as CalendarMode })}>
              ${(Object.keys(CALENDAR_NAMES) as CalendarMode[]).map(
                (c) => html`<option value=${c} ?selected=${(config.calendar ?? "collapsed") === c}>${CALENDAR_NAMES[c]}</option>`,
              )}
            </select>
          </label>
          <label>
            <span>Later pickups to list</span>
            <input type="number" min="0" max="12" .value=${String(config.upcoming ?? 5)} @change=${(e: Event) => this._set({ upcoming: clampInt(text(e), 0, 12, 5) })} />
          </label>
        </div>
        <label>
          <span>Street scene</span>
          <select @change=${(e: Event) => this._set({ scene: text(e) === "3d" ? undefined : (text(e) as SceneMode) })}>
            <option value="3d" ?selected=${(config.scene ?? "3d") === "3d"}>3D, lit by the real sun (WebGL)</option>
            <option value="drawn" ?selected=${config.scene === "drawn"}>Drawn (lighter on older tablets)</option>
          </select>
        </label>
        <label class="check">
          <input type="checkbox" .checked=${config.animation !== false} @change=${(e: Event) => this._set({ animation: checked(e) ? undefined : false })} />
          <span>Animate the street scene</span>
        </label>
        <label>
          <span>Weather in the scene</span>
          <select @change=${(e: Event) => this._set({ weather_entity: text(e) || undefined })}>
            <option value="" ?selected=${!config.weather_entity}>Automatic${weather.length ? ` (${weather[0]})` : ""}</option>
            ${weather.map((id) => html`<option value=${id} ?selected=${config.weather_entity === id}>${this._name(id)}</option>`)}
            <option value="none" ?selected=${config.weather_entity === "none"}>None: a fair day for the season</option>
          </select>
        </label>
      </section>

      <section>
        <h3>Marking it out</h3>
        <label class="check">
          <input type="checkbox" .checked=${config.mark_out === true} @change=${(e: Event) => this._set({ mark_out: checked(e) || undefined })} />
          <span>Show a “Mark as out” button</span>
        </label>
        ${config.mark_out
          ? html`
            <label>
              <span>Remember it in</span>
              <select @change=${(e: Event) => this._set({ mark_out_entity: text(e) || undefined })}>
                <option value="" ?selected=${!config.mark_out_entity}>This device only</option>
                ${toggles.map((id) => html`<option value=${id} ?selected=${config.mark_out_entity === id}>${this._name(id)}</option>`)}
                ${config.mark_out_entity && !toggles.includes(config.mark_out_entity)
                  ? html`<option value=${config.mark_out_entity} selected>${config.mark_out_entity}</option>`
                  : nothing}
              </select>
            </label>
            <p class="hint">
              Once you've marked the containers out, the card stops telling you to put them out. To share that between
              every screen and person in the house, make a Toggle helper (Settings → Devices &amp; services → Helpers)
              and choose it here.
            </p>`
          : nothing}
      </section>
    `;
  }

  /** An entity's friendly name, with its id when the name doesn't say it. */
  private _name(id: string): string {
    const name = this.hass?.states[id]?.attributes?.friendly_name;
    return typeof name === "string" && name ? `${name} (${id})` : id;
  }

  private _stream(s: StreamConfig, i: number) {
    const streams = this._config?.streams ?? [];
    const every = s.every ?? 1;
    const update = (patch: Partial<StreamConfig>) => this._setStreams(streams.map((x, j) => (j === i ? clean({ ...x, ...patch }) : x)));
    return html`<div class="stream">
      <div class="row">
        <input class="color" type="color" .value=${hex(s.color, defaultColor(s.name, s.kind ?? guessKind(s.name)))} title="Colour" @change=${(e: Event) => update({ color: text(e) })} />
        <input .value=${s.name} placeholder="Name" @change=${(e: Event) => update({ name: text(e) })} />
        <select @change=${(e: Event) => update({ kind: text(e) as StreamKind })}>
          ${KINDS.map((k) => html`<option value=${k} ?selected=${(s.kind ?? guessKind(s.name)) === k}>${KIND_NAMES[k]}</option>`)}
        </select>
        <button class="remove" aria-label=${`Remove ${s.name}`} @click=${() => this._setStreams(streams.filter((_, j) => j !== i))}>✕</button>
      </div>
      <div class="row">
        <select @change=${(e: Event) => update({ every: Number(text(e)) === 1 ? undefined : Number(text(e)) })}>
          ${[1, 2, 3, 4].map((n) => html`<option value=${n} ?selected=${every === n}>${n === 1 ? "Every week" : `Every ${n} weeks`}</option>`)}
        </select>
        ${every > 1
          ? html`<label class="inline"><span>one pickup on</span><input type="date" .value=${s.starting ?? ""} @change=${(e: Event) => update({ starting: text(e) || undefined })} /></label>`
          : nothing}
      </div>
    </div>`;
  }

  private _set(patch: Partial<TrashCardConfig>): void {
    this._update(clean({ ...this._config!, ...patch }));
  }

  private _setStreams(streams: StreamConfig[]): void {
    this._set({ streams });
  }

  private _setHolidays(patch: Partial<HolidayConfig>): void {
    const merged = clean({ ...holidayConfig(this._config!), ...patch });
    const keys = Object.keys(merged);
    // Keep the short form, holidays: us, while nothing but the preset is set.
    this._set({ holidays: keys.length === 1 && keys[0] === "preset" ? merged.preset : merged });
  }

  private _update(config: TrashCardConfig): void {
    this._config = config;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }

  static styles = css`
    :host {
      display: grid;
      gap: 18px;
      color: var(--primary-text-color);
    }
    section {
      display: grid;
      gap: 10px;
    }
    h3 {
      margin: 0;
      font-size: 1rem;
      font-weight: 600;
    }
    label {
      display: grid;
      gap: 4px;
      font-size: 0.85rem;
      color: var(--secondary-text-color);
    }
    label.check {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--primary-text-color);
    }
    label.inline {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .pair {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      align-items: end;
    }
    .stream {
      display: grid;
      gap: 6px;
      padding: 10px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      border-radius: 8px;
    }
    .row {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .row > input:not(.color),
    .row > select {
      flex: 1;
      min-width: 0;
    }
    input:not([type="checkbox"]):not(.color),
    select {
      box-sizing: border-box;
      width: 100%;
      padding: 9px 10px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.4));
      border-radius: 6px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      font: inherit;
      font-size: 0.9rem;
    }
    input.color {
      flex: none;
      width: 38px;
      height: 38px;
      padding: 2px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.4));
      border-radius: 6px;
      background: none;
      cursor: pointer;
    }
    button {
      justify-self: start;
      padding: 7px 12px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.4));
      border-radius: 6px;
      background: transparent;
      color: var(--primary-text-color);
      font: inherit;
      cursor: pointer;
    }
    button.remove {
      flex: none;
      padding: 7px 10px;
    }
    .hint {
      margin: 0;
      color: var(--secondary-text-color);
      font-size: 0.8rem;
    }
  `;
}

function holidayConfig(config: TrashCardConfig): HolidayConfig {
  const h = config.holidays;
  return typeof h === "string" ? { preset: h } : { ...(h ?? {}) };
}

function text(e: Event): string {
  return (e.target as HTMLInputElement).value.trim();
}

function checked(e: Event): boolean {
  return (e.target as HTMLInputElement).checked;
}

function short(time: string): string {
  return time.length > 5 ? time.slice(0, 5) : time.padStart(5, "0");
}

/** The colour input needs #rrggbb; anything else shows the default colour until changed. */
function hex(color: string | undefined, fallback: string): string {
  return color && /^#[0-9a-f]{6}$/i.test(color) ? color : fallback;
}

function clampInt(value: string, min: number, max: number, fallback: number): number | undefined {
  const n = Math.round(Number(value));
  if (!Number.isFinite(n)) return fallback;
  const v = Math.min(max, Math.max(min, n));
  return v === fallback ? undefined : v;
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** Drops keys set to undefined, so the YAML stays short. */
function clean<T extends object>(o: T): T {
  return Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined)) as T;
}
