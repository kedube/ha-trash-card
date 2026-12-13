import { LitElement, html, nothing, type PropertyValues, type TemplateResult } from "lit";
import { clock } from "./clock";
import { STUB_CONFIG, WEEKDAYS, settingsFrom, type CardSettings, type Stream } from "./config";
import { EDITOR_TAG } from "./const";
import { addDays, daysBetween, localKey, minutesOfDay, mondayOf, parseKey, dateKey, weekday, type DateKey } from "./dates";
import { Formatter } from "./format";
import { holidaysBetween, type Holiday } from "./holidays";
import { icon } from "./icons";
import { isBackIn, isOut, localMarks, markFromEntity, type Mark } from "./mark";
import { guides } from "./scene/actors";
import { SCENE_HEIGHT, SCENE_WIDTH, describeScene, paints, scene, shape, shapeViewBox, type SceneState } from "./scene/index";
import { Scene3D, type View3D } from "./scene3d/renderer";
import { isShifted, pickupsBetween, pickupsFrom, statusAt, type Pickup, type Status } from "./schedule";
import { seasonFor, skyFor, sunFor } from "./sky";
import { cardStyles } from "./styles";
import type { HomeAssistant, TrashCardConfig, Weekday } from "./types";
import { weatherEntity, weatherFrom, weatherKey } from "./weather";

/** Shows when the next pickup is and what to do about it, with a little street scene that acts it out. */
export class TrashPickupCard extends LitElement {
  static styles = cardStyles;

  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _now: { state: true },
    _info: { state: true },
    _calendarOpen: { state: true },
    _month: { state: true },
    _selected: { state: true },
    _localMark: { state: true },
    _pending: { state: true },
  };

  declare hass?: HomeAssistant;
  declare _config?: TrashCardConfig;
  declare _now: Date;
  declare _info: boolean;
  declare _calendarOpen: boolean;
  /** The first of the month the calendar shows, or undefined for the current month. */
  declare _month?: DateKey;
  /** The upcoming pickup whose details are shown. */
  declare _selected?: DateKey;
  /** Out or back in, as marked in this browser when there's no helper to keep it. */
  declare _localMark?: Mark;
  /** A mark just made, shown until the helper's new state comes back from Home Assistant. */
  declare _pending?: Mark;

  private _settings?: CardSettings;
  private _fmt = new Formatter();
  private _signature = "";
  private _timer?: ReturnType<typeof setTimeout>;
  private _reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
  /** The WebGL scene, while the card shows one. */
  private _scene3d?: Scene3D;
  private _view3d?: View3D;
  /** WebGL isn't available, or the GPU gave up on it: draw the scene instead. */
  private _noWebgl = false;

  constructor() {
    super();
    this._now = clock.now();
    this._info = false;
    this._calendarOpen = false;
  }

  static getStubConfig(): Omit<TrashCardConfig, "type"> {
    return structuredClone(STUB_CONFIG);
  }

  static getConfigElement(): HTMLElement {
    return document.createElement(EDITOR_TAG);
  }

  setConfig(config: TrashCardConfig): void {
    this._settings = settingsFrom(config);
    this._config = config;
    this._calendarOpen = this._settings.calendar === "open";
  }

  getCardSize(): number {
    return 7;
  }

  getGridOptions() {
    return { columns: 12, rows: "auto", min_columns: 6 };
  }

  connectedCallback(): void {
    super.connectedCallback();
    this._tick();
    this.requestUpdate();
    document.addEventListener("visibilitychange", this._onVisible);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearTimeout(this._timer);
    document.removeEventListener("visibilitychange", this._onVisible);
    this._scene3d?.dispose();
    this._scene3d = undefined;
  }

  /** Home Assistant sets hass on every state change in the house; only re-render for the few things the card uses. */
  protected shouldUpdate(changed: PropertyValues<this>): boolean {
    if (changed.size === 1 && changed.has("hass")) return this._hassSignature() !== this._signature;
    return true;
  }

  protected willUpdate(changed: PropertyValues<this>): void {
    if (changed.has("hass")) {
      const signature = this._hassSignature();
      if (signature !== this._signature) {
        this._signature = signature;
        this._fmt = new Formatter(this.hass);
      }
    }
  }

  protected render() {
    const settings = this._settings;
    if (!settings) return nothing;
    const now = this._now;

    let status: Status;
    try {
      status = statusAt(settings.rules, now);
    } catch (e) {
      return html`<ha-card><div class="summary">${(e as Error).message}</div></ha-card>`;
    }

    const inView = status.collected ?? status.next;
    const curb = this._curb(settings, status);
    const state: SceneState = {
      phase: status.phase,
      sky: skyFor(this.hass, now),
      season: seasonFor(this.hass, now),
      items: inView.streams.map((i) => settings.streams[i]),
      atCurb: curb.atCurb,
      guides: !curb.atCurb && (status.phase === "tonight" || (status.phase === "morning" && settings.markOut)),
      animate: settings.animation && !this._reducedMotion?.matches,
      weather: weatherFrom(weatherEntity(this.hass, settings.weatherEntity)),
    };

    const box = `0 0 ${SCENE_WIDTH} ${SCENE_HEIGHT}`;
    const webgl = settings.scene === "3d" && !this._noWebgl;
    this._view3d = webgl ? { ...state, sun: sunFor(this.hass, now) } : undefined;

    return html`
      <ha-card class=${`phase-${status.phase} sky-${state.sky} ${state.animate ? "animated" : ""} ${curb.out ? "is-out" : ""}`}>
        <svg class="paints" aria-hidden="true">${paints()}</svg>
        <div class="wrap">
          <div class="layout">
            <div class="main">
              <div class="scene" role="img" aria-label=${describeScene(state)}>
                ${webgl ? this._scene3dLayers(state, box) : this._drawnLayers(state, box)}
                <div class="overlay">
                  ${settings.title ? html`<div class="title">${settings.title}</div>` : nothing}
                  <button class="round" aria-label="How pickup works" title="How pickup works" @click=${this._openInfo}>${icon("info")}</button>
                </div>
              </div>
              ${this._summary(settings, status, curb)}
            </div>
            ${settings.upcoming > 0 || settings.calendar !== "hidden"
              ? html`<div class="side">${this._upcoming(settings, status)}${this._calendar(settings)}</div>`
              : nothing}
          </div>
        </div>
        ${this._info ? this._infoPanel(settings) : nothing}
      </ha-card>
    `;
  }

  /** The drawn scene: sky, clouds, land and what's on it, each its own layer. */
  private _drawnLayers(state: SceneState, box: string): TemplateResult {
    const layers = scene(state);
    return html`
      <svg class="layer" viewBox=${box} preserveAspectRatio="xMidYMid slice" aria-hidden="true">${layers.sky}</svg>
      <svg class="layer clouds" viewBox=${box} preserveAspectRatio="xMidYMid slice" aria-hidden="true">${layers.clouds}</svg>
      <svg class="layer" viewBox=${box} preserveAspectRatio="xMidYMid slice" aria-hidden="true">${layers.land}</svg>
      <svg class="layer" viewBox=${box} preserveAspectRatio="xMidYMid slice" aria-hidden="true">${layers.actors}</svg>
      ${layers.weather ? html`<svg class="layer weather" viewBox=${box} preserveAspectRatio="xMidYMid slice" aria-hidden="true">${layers.weather}</svg>` : nothing}
      ${layers.glow ? html`<svg class="layer glow" viewBox=${box} preserveAspectRatio="xMidYMid slice" aria-hidden="true">${layers.glow}</svg>` : nothing}
      <div class="layer grade"></div>
    `;
  }

  /** The rendered scene, with the way to the curb drawn over it the evening before pickup. */
  private _scene3dLayers(state: SceneState, box: string): TemplateResult {
    return html`
      <div class="layer gl"></div>
      ${state.guides
        ? html`<svg class="layer" viewBox=${box} preserveAspectRatio="xMidYMid slice" aria-hidden="true">${guides(state.items)}</svg>`
        : nothing}
    `;
  }

  /** Starts, feeds or stops the WebGL scene to match what was just rendered. */
  protected updated(): void {
    const host = this.renderRoot.querySelector<HTMLElement>(".gl");
    if (!host || !this._view3d) {
      this._scene3d?.dispose();
      this._scene3d = undefined;
      return;
    }
    if (this._scene3d?.canvas.parentElement !== host) {
      this._scene3d?.dispose();
      try {
        this._scene3d = new Scene3D(host, this._webglLost);
      } catch {
        this._webglLost();
        return;
      }
    }
    this._scene3d.update(this._view3d);
  }

  private _webglLost = () => {
    this._noWebgl = true;
    this._scene3d?.dispose();
    this._scene3d = undefined;
    this.requestUpdate();
  };

  // ---------- Summary ----------

  // ---------- Out at the curb ----------

  /**
   * Where everything is. Without marking, the card goes by the clock: out on pickup morning and
   * until the end of the day. With it, by what's been marked: out once someone says so, and back
   * by the house once they say that.
   */
  private _curb(settings: CardSettings, status: Status): Curb {
    const byClock = status.phase === "morning" || status.phase === "collected";
    if (!settings.markOut) return { atCurb: byClock, out: false, backIn: false };
    const mark = this._mark(settings);
    if (status.phase === "collected") {
      const backIn = isBackIn(mark, status.collected!.date, settings.rules.outBy);
      return { atCurb: !backIn, out: isOut(mark, status.collected!.date), backIn };
    }
    if (status.phase === "later") return { atCurb: false, out: false, backIn: false };
    const out = isOut(mark, status.next.date);
    return { atCurb: out, out, backIn: false };
  }

  /** The current mark: just made, from the helper, or from this browser. */
  private _mark(settings: CardSettings): Mark | undefined {
    const entity = settings.markOutEntity ? markFromEntity(this.hass?.states[settings.markOutEntity]) : this._localMark ?? localMarks.get(this._markKey(settings));
    const pending = this._pending;
    if (pending && (!entity || entity.on !== pending.on || entity.changed < pending.changed)) return pending;
    return entity;
  }

  private _markKey(settings: CardSettings): string {
    return `trash-pickup-card:out:${settings.rules.day}:${settings.streams.map((s) => s.name).join(",")}`;
  }

  /** Marks everything as out at the curb, or back in. */
  private async _setMark(on: boolean): Promise<void> {
    const settings = this._settings;
    if (!settings) return;
    const mark = { on, changed: clock.now() };
    const id = settings.markOutEntity;
    if (!id) {
      localMarks.set(this._markKey(settings), mark);
      this._localMark = mark;
      return;
    }
    this._pending = mark;
    try {
      const current = this.hass?.states[id]?.state;
      // Already on from last time: switch it off first, so the time it changed is now.
      if (current === (on ? "on" : "off")) await this.hass?.callService?.("input_boolean", on ? "turn_off" : "turn_on", { entity_id: id });
      await this.hass?.callService?.("input_boolean", on ? "turn_on" : "turn_off", { entity_id: id });
    } catch (e) {
      this._pending = undefined;
      console.warn(`trash-pickup-card: couldn't update ${id}`, e);
    }
  }

  /** Leads with what to do and when, then the pickup it's for. */
  private _summary(settings: CardSettings, status: Status, curb: Curb): TemplateResult {
    const fmt = this._fmt;
    const next = status.next;
    const today = localKey(this._now);
    const outBy = fmt.time(settings.rules.outBy);
    const putOut = addDays(next.date, -1);
    const atTheCurb = `${fmt.longDate(next.date)} · at the curb by ${outBy}`;
    const bins = (status.collected?.streams ?? []).map((i) => settings.streams[i]).filter((s) => s.kind !== "bags");
    const days = status.daysUntil;

    let eyebrow: string;
    let action: string;
    let sub: TemplateResult | string;
    let button: TemplateResult | typeof nothing = nothing;
    const mark = settings.markOut ? this._mark(settings) : undefined;
    const marked = mark ? ` · marked ${fmt.time(minutesOfDay(mark.changed))}` : "";
    switch (status.phase) {
      case "morning":
        eyebrow = "Pickup today";
        action = `Out by ${outBy}`;
        sub = html`<b class="left">${fmt.duration(Math.max(0, status.minutesUntil))} left</b> · ${fmt.longDate(next.date)}`;
        break;
      case "tonight":
        eyebrow = "Pickup tomorrow";
        action = "Put it out tonight";
        sub = atTheCurb;
        break;
      case "tomorrow":
        eyebrow = "Pickup tomorrow";
        action = "Put it out this evening";
        sub = atTheCurb;
        break;
      case "collected":
        eyebrow = "Picked up this morning";
        action = curb.backIn ? "All put away" : bins.length ? `Bring the ${bins.length > 1 ? "bins" : "bin"} back in` : "All picked up";
        sub = `Next pickup ${fmt.longDate(next.date)}`;
        // Whether or not anyone marked it out, the bins are at the curb now.
        if (settings.markOut && curb.backIn) button = this._markButton("Undo", true, false);
        else if (settings.markOut && bins.length) button = this._markButton("Mark as back in", false, true);
        break;
      default:
        eyebrow = `Next pickup in ${days} days`;
        action =
          daysBetween(today, putOut) < 7
            ? `Put it out ${fmt.weekdayName(putOut)} evening`
            : `Put it out the evening of ${fmt.shortDate(putOut)}`;
        sub = atTheCurb;
    }
    // Once it's out, say so, and offer the way back if it was a slip.
    if (settings.markOut && (status.phase === "tomorrow" || status.phase === "tonight" || status.phase === "morning")) {
      if (curb.out) {
        action = "Out at the curb";
        sub = html`Ready for ${status.phase === "morning" ? "pickup this morning" : `${fmt.weekdayName(next.date)}'s pickup`}${marked}`;
        button = this._markButton("Undo", false, false);
      } else {
        button = this._markButton("Mark as out", true, true);
      }
    }
    const streams = next.streams.map((i) => settings.streams[i]);

    return html`
      <div class="summary">
        <div class="when">
          <div class="eyebrow">${curb.out && status.phase !== "collected" ? icon("check", "tick") : html`<span class="dot"></span>`}${eyebrow}</div>
          <div class="headline">
            <div class="action">${action}</div>
            ${button}
          </div>
          <div class="sub">${sub}</div>
        </div>
        ${this._timeline(settings, status)}
        ${next.holiday ? this._holidayBanner(next, next.holiday) : nothing}
        <div class="chips">${streams.map((s) => this._chip(s))}</div>
      </div>
    `;
  }

  /** The button that marks everything out or back in: filled for the next thing to do, quiet for undo. */
  private _markButton(label: string, on: boolean, primary: boolean): TemplateResult {
    return html`<button class=${`marking ${primary ? "primary" : "quiet"}`} @click=${() => void this._setMark(on)}>
      ${primary ? icon("check") : nothing}<span>${label}</span>
    </button>`;
  }

  /**
   * The coming week as a strip of days, with the window for putting things out marked on it:
   * from the reminder time the evening before until the out-by time on pickup day.
   */
  private _timeline(settings: CardSettings, status: Status): TemplateResult {
    const fmt = this._fmt;
    const rules = settings.rules;
    const today = localKey(this._now);
    const pickup = status.next.date;
    const putOut = addDays(pickup, -1);
    const start = putOut < today ? putOut : today;
    const count = Math.max(7, daysBetween(start, pickup) + 1);
    const days = Array.from({ length: count }, (_, i) => addDays(start, i));
    const at = (day: DateKey, minutes: number) => ((daysBetween(start, day) + minutes / 1440) / count) * 100;
    const from = at(putOut, rules.remindAt);
    const to = at(pickup, rules.outBy);
    const now = at(today, minutesOfDay(this._now));
    const collected = status.collected?.date;
    const label = `Put out from ${fmt.weekdayName(putOut)} ${fmt.time(rules.remindAt)} until ${fmt.weekdayName(pickup)} ${fmt.time(rules.outBy)}.`;

    return html`<div class="timeline" role="img" aria-label=${label}>
      <div class="days" style=${`grid-template-columns: repeat(${count}, minmax(0, 1fr))`}>
        ${days.map(
          (d) => html`<div class=${`day ${d === today ? "today" : ""} ${d === pickup ? "pickup" : ""} ${d === collected ? "done" : ""}`}>
            <span class="wd">${d === today ? "Today" : fmt.weekdayShort(d)}</span>
            <span class="num">${parseKey(d).day}</span>
          </div>`,
        )}
      </div>
      <div class="track">
        ${days.slice(1).map((_, i) => html`<i class="tick" style=${`left: ${((i + 1) / count) * 100}%`}></i>`)}
        <div class="window" style=${`left: ${from}%; width: ${to - from}%`}></div>
        <div class="now" style=${`left: ${now}%`}></div>
      </div>
      <div class="marks">
        <span class=${`mark start ${from < 18 ? "pin-left" : ""}`} style=${`right: ${100 - from}%`}>${fmt.time(rules.remindAt)}</span>
        <span class=${`mark end ${to > 80 ? "pin-right" : ""}`} style=${`left: ${to}%`}>${fmt.time(rules.outBy)}</span>
      </div>
    </div>`;
  }

  private _holidayBanner(pickup: Pickup, holiday: Holiday): TemplateResult {
    const fmt = this._fmt;
    const moved = daysBetween(pickup.regular, pickup.date) === 1 ? "a day later" : "";
    return html`<div class="banner holiday">
      ${icon("flag")}
      <div>
        Moved to ${fmt.weekdayName(pickup.date)} for ${holiday.name}
        <small>${holiday.observed ? "Observed" : "On"} ${fmt.shortDate(holiday.date)}, so pickup is ${moved || "moved"} this week.</small>
      </div>
    </div>`;
  }

  private _chip(stream: Stream): TemplateResult {
    return html`<span class="chip" style=${`--c: ${stream.color}`}>
      <svg viewBox=${shapeViewBox(stream.kind)} aria-hidden="true">${shape(stream)}</svg>${stream.name}
    </span>`;
  }

  // ---------- Coming up ----------

  private _upcoming(settings: CardSettings, status: Status) {
    if (settings.upcoming === 0) return nothing;
    const fmt = this._fmt;
    const later = pickupsFrom(settings.rules, addDays(status.next.date, 1), settings.upcoming);
    const selected = later.find((p) => p.date === this._selected);
    return html`<section class="upcoming">
      <h3>Coming up</h3>
      <div class="tiles">
        ${later.map((p) => {
          const { day } = parseKey(p.date);
          const names = p.streams.map((i) => settings.streams[i].name).join(", ");
          const label = `${fmt.longDate(p.date)}: ${names}${p.holiday ? `, moved for ${p.holiday.name}` : ""}`;
          return html`<button
            class=${`tile ${isShifted(p) ? "moved" : ""} ${p === selected ? "selected" : ""}`}
            aria-label=${label}
            aria-pressed=${p === selected ? "true" : "false"}
            title=${label}
            @click=${() => (this._selected = p === selected ? undefined : p.date)}
          >
            <span class="wd">${fmt.weekdayShort(p.date)}</span>
            <span class="num">${day}</span>
            <span class="mon">${fmt.monthShort(p.date)}</span>
            <span class="dots">${p.streams.map((i) => html`<i style=${`--c: ${settings.streams[i].color}`}></i>`)}</span>
          </button>`;
        })}
      </div>
      ${selected
        ? html`<div class="detail" aria-live="polite">
            <b>${fmt.longDate(selected.date)}</b> · ${selected.streams.map((i) => settings.streams[i].name).join(", ")}
            ${selected.holiday ? html` · a day later for ${selected.holiday.name}` : nothing}
          </div>`
        : nothing}
    </section>`;
  }

  // ---------- Calendar ----------

  private _calendar(settings: CardSettings) {
    if (settings.calendar === "hidden") return nothing;
    const open = this._calendarOpen;
    return html`<section class="calendar">
      <button class="toggle" aria-expanded=${open ? "true" : "false"} @click=${() => (this._calendarOpen = !open)}>
        ${icon("calendar")}<span>Calendar</span>${icon("chevronDown", "chev")}
      </button>
      ${open ? this._monthView(settings) : nothing}
    </section>`;
  }

  private _monthView(settings: CardSettings): TemplateResult {
    const fmt = this._fmt;
    const today = localKey(this._now);
    const { year, month } = parseKey(this._month ?? today);
    const first = dateKey(year, month, 1);
    const firstDay = firstWeekday(this.hass, fmt.language);
    const start = addDays(first, -((weekday(first) - firstDay + 7) % 7));
    const last = dateKey(year, month + 1, 0);
    const weeks = Math.ceil((daysBetween(start, last) + 1) / 7);
    const end = addDays(start, weeks * 7 - 1);

    const pickups = new Map(pickupsBetween(settings.rules, start, end).map((p) => [p.date, p]));
    const holidays = new Map(holidaysBetween(settings.rules.holidays, start, end).map((h) => [h.date, h]));
    const days = Array.from({ length: weeks * 7 }, (_, i) => addDays(start, i));
    const isCurrent = year === parseKey(today).year && month === parseKey(today).month;

    return html`<div class="month">
      <div class="month-nav">
        <span class="name">${fmt.monthYear(first)}</span>
        ${isCurrent ? nothing : html`<button @click=${() => (this._month = undefined)}>Today</button>`}
        <button aria-label="Previous month" @click=${() => (this._month = dateKey(year, month - 1, 1))}>${icon("chevronLeft")}</button>
        <button aria-label="Next month" @click=${() => (this._month = dateKey(year, month + 1, 1))}>${icon("chevronRight")}</button>
      </div>
      <div class="grid" role="grid">
        ${days.slice(0, 7).map((d) => html`<div class="head" role="columnheader">${fmt.weekdayShort(d).slice(0, 2)}</div>`)}
        ${days.map((d) => {
          const p = pickups.get(d);
          const h = holidays.get(d);
          const cls = [
            "cell",
            parseKey(d).month !== month ? "other" : "",
            d < today ? "past" : "",
            d === today ? "today" : "",
            p ? "pickup" : "",
            p && isShifted(p) ? "moved" : "",
            h ? "holiday" : "",
          ].join(" ");
          const tip = [
            p ? `Pickup: ${p.streams.map((i) => settings.streams[i].name).join(", ")}` : "",
            h ? `${h.name}${h.observed ? " (observed)" : ""}` : "",
          ]
            .filter(Boolean)
            .join(" · ");
          return html`<div class=${cls} role="gridcell" title=${tip || nothing} aria-label=${tip ? `${fmt.longDate(d)}: ${tip}` : fmt.longDate(d)}>
            <span>${parseKey(d).day}</span>
          </div>`;
        })}
      </div>
      <div class="legend">
        <span><i style="background: var(--primary-color, #03a9f4)"></i>Pickup</span>
        <span><i style="background: var(--tp-holiday)"></i>Moved for a holiday</span>
        <span><i style="background: var(--tp-holiday); transform: scale(0.55)"></i>Holiday</span>
      </div>
    </div>`;
  }

  // ---------- How pickup works ----------

  private _infoPanel(settings: CardSettings): TemplateResult {
    const fmt = this._fmt;
    const rules = settings.rules;
    const today = localKey(this._now);
    const dayName = capitalize(WEEKDAYS[rules.day]);
    const rotations = settings.streams
      .map((s, i) => ({ s, i }))
      .filter(({ s }) => s.every > 1)
      .map(({ s, i }) => {
        const next = pickupsFrom(rules, today, 60).find((p) => p.streams.includes(i));
        return html`<li>${icon("repeat")}<span>${s.name}: every ${s.every} weeks${next ? `, next on ${fmt.shortDate(next.date)}` : ""}.</span></li>`;
      });
    const delayText = {
      week: "When a holiday falls on a weekday from Monday up to pickup day, that week's pickup moves one day later.",
      day: "When a holiday falls on pickup day, pickup moves one day later.",
      none: "Holidays don't change the pickup day.",
    }[rules.delay];
    const observedText = rules.holidays.observed ? " A holiday on a weekend counts on the weekday it's observed." : "";

    const yearAhead = addDays(today, 365);
    const holidays = holidaysBetween(rules.holidays, today, yearAhead);
    const moved = pickupsBetween(rules, today, addDays(yearAhead, 7)).filter(isShifted);
    const effect = (h: Holiday) =>
      moved.find((p) => h.date <= p.regular && h.date >= (rules.delay === "day" ? p.regular : mondayOf(p.regular)));

    return html`<div class="info" role="dialog" aria-modal="true" aria-labelledby="info-title" @keydown=${this._infoKey}>
      <div class="info-head">
        <h2 id="info-title">How pickup works</h2>
        <button class="round" aria-label="Close" @click=${this._closeInfo}>${icon("close")}</button>
      </div>
      <div class="info-body">
        <ul class="rules">
          <li>${icon("calendar")}<span>Pickup is every ${dayName}: ${settings.streams.map((s) => s.name).join(", ")}.</span></li>
          ${rotations}
          <li>${icon("clock")}<span>Have everything at the curb by ${fmt.time(rules.outBy)} on pickup day.</span></li>
          <li>${icon("bell")}<span>The card reminds you from ${fmt.time(rules.remindAt)} the evening before.</span></li>
          <li>${icon("flag")}<span>${delayText}${observedText}</span></li>
        </ul>
        ${rules.delay === "none" || holidays.length === 0
          ? nothing
          : html`<h3>Holidays in the next year</h3>
              <table>
                <thead><tr><th>Date</th><th>Holiday</th><th>Pickup</th></tr></thead>
                <tbody>
                  ${holidays.map((h) => {
                    const p = effect(h);
                    return html`<tr>
                      <td>${fmt.shortDate(h.date)}</td>
                      <td>${h.name}${h.observed ? " (observed)" : ""}</td>
                      ${p ? html`<td class="moved">${fmt.shortDate(p.date)}</td>` : html`<td class="same">No change</td>`}
                    </tr>`;
                  })}
                </tbody>
              </table>`}
        ${settings.note ? html`<p class="note">${settings.note}</p>` : nothing}
        ${settings.links.length
          ? html`<div class="links">${settings.links.map((l) => html`<a href=${l.url} target="_blank" rel="noopener noreferrer">${l.name || l.url}</a>`)}</div>`
          : nothing}
      </div>
    </div>`;
  }

  private _openInfo = async () => {
    this._info = true;
    await this.updateComplete;
    this.renderRoot.querySelector<HTMLButtonElement>(".info .round")?.focus();
  };

  private _closeInfo = async () => {
    this._info = false;
    await this.updateComplete;
    this.renderRoot.querySelector<HTMLButtonElement>(".overlay .round")?.focus();
  };

  private _infoKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      void this._closeInfo();
    }
  };

  // ---------- Time ----------

  /** Re-renders on the minute, so phases change on time. */
  private _tick = () => {
    clearTimeout(this._timer);
    this._now = clock.now();
    const msToNextMinute = 60_000 - (Date.now() % 60_000) + 50;
    this._timer = setTimeout(this._tick, msToNextMinute);
  };

  private _onVisible = () => {
    if (document.visibilityState === "visible") this._tick();
  };

  private _hassSignature(): string {
    const h = this.hass;
    const sun = h?.states["sun.sun"];
    const settings = this._settings;
    const out = settings?.markOutEntity ? h?.states[settings.markOutEntity] : undefined;
    return [
      weatherKey(weatherFrom(weatherEntity(h, settings?.weatherEntity))),
      out ? `${out.state}@${out.last_changed}` : "",
      h ? skyFor(h, this._now) : "",
      h?.locale?.language ?? h?.language,
      h?.locale?.time_format,
      h?.locale?.first_weekday,
      h?.themes?.darkMode,
      (h?.config?.latitude ?? 0) < 0,
      sun ? "" : "no-sun",
    ].join("|");
  }
}

/** Where everything is, and whether that's because someone marked it. */
interface Curb {
  atCurb: boolean;
  /** Marked as out for the pickup in view. */
  out: boolean;
  /** Marked as back in after this morning's pickup. */
  backIn: boolean;
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** First day of the calendar week: the profile setting, else the language's custom, else Sunday. */
function firstWeekday(hass: HomeAssistant | undefined, language: string): number {
  const setting = hass?.locale?.first_weekday;
  const index = WEEKDAYS.indexOf(setting as Weekday);
  if (index >= 0) return index;
  try {
    const locale = new Intl.Locale(language) as Intl.Locale & {
      getWeekInfo?: () => { firstDay: number };
      weekInfo?: { firstDay: number };
    };
    const info = locale.getWeekInfo?.() ?? locale.weekInfo;
    if (info?.firstDay) return info.firstDay % 7;
  } catch {
    // Fall through to Sunday.
  }
  return 0;
}
