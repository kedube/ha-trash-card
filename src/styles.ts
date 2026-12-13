import { css } from "lit";

export const cardStyles = css`
  :host {
    display: block;
    --tp-accent: var(--primary-color, #03a9f4);
    --tp-holiday: var(--orange-color, #f08c00);
    --tp-done: var(--success-color, #43a047);
    --tp-text: var(--primary-text-color, #212121);
    --tp-muted: var(--secondary-text-color, #727272);
    --tp-line: var(--divider-color, rgba(127, 127, 127, 0.22));
    --tp-surface: var(--secondary-background-color, rgba(127, 127, 127, 0.08));
    --tp-radius: var(--ha-card-border-radius, 12px);
  }

  ha-card {
    position: relative;
    display: block;
    overflow: hidden;
    color: var(--tp-text);
    background: var(--ha-card-background, var(--card-background-color, #fff));
    border-radius: var(--tp-radius);
    box-shadow: var(--ha-card-box-shadow, none);
    border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));
  }

  .phase-tomorrow { --tp-accent: var(--info-color, #039be5); }
  .phase-tonight { --tp-accent: var(--warning-color, #ffa600); }
  .phase-morning { --tp-accent: var(--error-color, #db4437); }
  .is-out { --tp-accent: var(--tp-done); }

  .wrap {
    container-type: inline-size;
  }

  .layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
  }

  @container (min-width: 760px) {
    .layout {
      grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
    }
    .side {
      border-top: none !important;
      border-left: 1px solid var(--tp-line);
    }
  }

  /* ---------- Scene ---------- */

  .paints {
    position: absolute;
    width: 0;
    height: 0;
    overflow: hidden;
  }

  .scene {
    position: relative;
    aspect-ratio: 480 / 210;
    overflow: hidden;
    isolation: isolate;
    background: #6b9cd2;
  }
  .sky-night .scene { background: #0a1329; }
  .sky-dusk .scene { background: #504a7e; }
  .sky-dawn .scene { background: #7d7aa8; }
  .layer {
    position: absolute;
    inset: 0;
    display: block;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }
  .layer.clouds {
    overflow: visible;
  }
  /* The rendered scene fades in once its first frame is ready. */
  .layer.gl canvas {
    display: block;
    width: 100%;
    height: 100%;
    opacity: 0;
    transition: opacity 0.5s ease;
  }
  /* Lamplight adds to what's under it, as light does. */
  .layer.glow {
    mix-blend-mode: screen;
  }
  /* A lens's falloff toward the corners, and a little contrast where the picture meets the card. */
  .layer.grade {
    background:
      radial-gradient(ellipse 75% 90% at 50% 42%, transparent 60%, rgba(10, 14, 22, 0.24) 100%),
      linear-gradient(to bottom, rgba(0, 0, 0, 0.1), transparent 22%);
  }
  .overlay {
    position: absolute;
    inset: 10px 10px auto 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    pointer-events: none;
  }
  .title {
    padding: 4px 10px;
    border-radius: 999px;
    background: rgba(0, 0, 0, 0.32);
    color: #fff;
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.01em;
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .round {
    pointer-events: auto;
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    margin-left: auto;
    padding: 0;
    border: none;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.32);
    color: #fff;
    cursor: pointer;
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
  }
  .round:hover {
    background: rgba(0, 0, 0, 0.46);
  }
  .round svg {
    width: 18px;
    height: 18px;
  }

  .item {
    transition: transform 1.4s cubic-bezier(0.45, 0, 0.2, 1), opacity 0.7s ease;
  }
  .item.gone {
    opacity: 0;
  }
  /* On its way: stopped at the neighbour's at the left edge. Animated, it pulls in from the left,
     waits with its beacons going and drives on past. */
  .truck {
    transform: none;
  }
  .ghost {
    fill: rgba(255, 255, 255, 0.16);
    stroke: #fff;
    stroke-width: 1.2;
    stroke-dasharray: 3 2.5;
    vector-effect: non-scaling-stroke;
  }
  .spot {
    fill: rgba(255, 255, 255, 0.22);
    stroke: #fff;
    stroke-opacity: 0.8;
    stroke-width: 0.6;
  }
  .march {
    fill: none;
    stroke: #fff;
    stroke-width: 1.8;
    stroke-linecap: round;
    stroke-dasharray: 0.1 4.4;
  }
  .arrow {
    fill: none;
    stroke: #fff;
    stroke-width: 1.5;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .animated .star { animation: twinkle 5s ease-in-out infinite; }
  .animated .layer.clouds { animation: drift 150s ease-in-out infinite alternate; }
  .animated .march { animation: march 1.3s linear infinite; }
  .animated .ghost,
  .animated .spot { animation: pulse 2.6s ease-in-out infinite; }
  .animated .truck.driving { animation: drive 36s infinite; }
  .animated .beacon { animation: blink 1s steps(2, jump-none) infinite; }
  .animated .rain { animation: fall 0.45s linear infinite; }
  .animated .snow { animation: fall 9s linear infinite; }
  /* Lightning: a strike and a fainter second stroke, then a long wait. Only when animated. */
  .bolt, .flash { opacity: 0; }
  .animated .bolt,
  .animated .flash { animation: strike 9s linear infinite; }

  @keyframes twinkle { 50% { opacity: 0.25; } }
  @keyframes drift { from { transform: translateX(-3%); } to { transform: translateX(3%); } }
  @keyframes march { to { stroke-dashoffset: -9; } }
  @keyframes pulse { 50% { opacity: 0.45; } }
  @keyframes blink { 50% { opacity: 0.2; } }
  @keyframes fall { to { transform: translateY(70px); } }
  @keyframes strike {
    0%, 100% { opacity: 0; }
    0.8% { opacity: 1; }
    2% { opacity: 0.1; }
    3% { opacity: 0.7; }
    4.5% { opacity: 0; }
  }
  @keyframes drive {
    0% { transform: translateX(-330px); animation-timing-function: cubic-bezier(0.2, 0.6, 0.35, 1); }
    22% { transform: translateX(0); }
    70% { transform: translateX(0); animation-timing-function: cubic-bezier(0.55, 0, 0.8, 0.5); }
    92% { transform: translateX(620px); }
    100% { transform: translateX(620px); }
  }

  @media (prefers-reduced-motion: reduce) {
    .item { transition: none; }
    .animated * { animation: none !important; }
  }

  /* ---------- Summary ---------- */

  .summary {
    display: grid;
    gap: 14px;
    padding: 16px 16px 18px;
  }
  .when {
    min-width: 0;
  }
  .eyebrow {
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--tp-accent);
    font-size: 12.5px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
  .eyebrow .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: currentColor;
  }
  .phase-tonight .eyebrow .dot,
  .phase-morning .eyebrow .dot {
    animation: pulse 1.6s ease-in-out infinite;
  }
  .eyebrow .tick {
    width: 15px;
    height: 15px;
  }
  .headline {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px 14px;
    margin-top: 4px;
  }
  .action {
    font-size: 26px;
    font-weight: 600;
    line-height: 1.15;
    letter-spacing: -0.015em;
  }
  .sub {
    margin-top: 5px;
    color: var(--tp-muted);
    font-size: 14px;
  }
  .sub .left {
    color: var(--tp-accent);
    font-weight: 600;
  }
  /* Mark as out, or back in. Filled when it's the thing to do next; quiet when it's an undo. */
  button.marking {
    display: inline-flex;
    flex: none;
    align-items: center;
    gap: 6px;
    min-height: 38px;
    padding: 0 16px 0 12px;
    border: 1px solid transparent;
    border-radius: 999px;
    font: inherit;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: filter 0.15s ease, background 0.15s ease;
  }
  button.marking svg {
    width: 18px;
    height: 18px;
  }
  button.marking.primary {
    background: var(--tp-accent);
    color: var(--text-primary-color, #fff);
  }
  button.marking.primary:hover {
    filter: brightness(1.08);
  }
  button.marking.quiet {
    padding: 0 14px;
    background: transparent;
    color: var(--tp-muted);
    border-color: var(--tp-line);
  }
  button.marking.quiet:hover {
    background: var(--tp-surface);
  }
  button.marking:focus-visible {
    outline: 2px solid var(--tp-accent);
    outline-offset: 2px;
  }

  /* The week, with the time to put things out marked on it. */
  .timeline {
    display: grid;
    gap: 5px;
  }
  .timeline .days {
    display: grid;
    text-align: center;
  }
  .day {
    display: grid;
    gap: 1px;
    color: var(--tp-muted);
    line-height: 1.15;
  }
  .day .wd {
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }
  .day .num {
    color: var(--tp-text);
    font-size: 15px;
    font-weight: 500;
  }
  .day.today .wd {
    color: var(--tp-text);
  }
  .day.pickup .wd,
  .day.pickup .num {
    color: var(--tp-accent);
    font-weight: 700;
  }
  .day.done .num {
    color: var(--tp-done);
  }
  .track {
    position: relative;
    height: 8px;
    border-radius: 4px;
    background: var(--tp-surface);
  }
  .track .tick {
    position: absolute;
    top: 2px;
    bottom: 2px;
    width: 1px;
    background: var(--tp-line);
  }
  .track .window {
    position: absolute;
    top: 0;
    bottom: 0;
    min-width: 6px;
    border-radius: 4px;
    background: var(--tp-accent);
  }
  .track .now {
    position: absolute;
    top: 50%;
    box-sizing: border-box;
    width: 14px;
    height: 14px;
    margin: -7px 0 0 -7px;
    border: 3px solid var(--tp-text);
    border-radius: 50%;
    background: var(--ha-card-background, var(--card-background-color, #fff));
  }
  .marks {
    position: relative;
    height: 14px;
    color: var(--tp-muted);
    font-size: 11px;
    line-height: 14px;
  }
  .mark {
    position: absolute;
    top: 0;
    white-space: nowrap;
  }
  .mark.start {
    padding-right: 3px;
  }
  .mark.end {
    padding-left: 3px;
  }
  .mark.pin-left {
    right: auto !important;
    left: 0;
  }
  .mark.pin-right {
    left: auto !important;
    right: 0;
  }

  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 12px 4px 6px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--c) 14%, transparent);
    font-size: 14px;
    font-weight: 500;
  }
  .chip svg {
    width: 22px;
    height: 22px;
  }

  .banner {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    padding: 10px 12px;
    border-radius: 10px;
    background: color-mix(in srgb, var(--b) 14%, transparent);
    color: var(--tp-text);
    font-size: 14px;
    line-height: 1.35;
  }
  .banner svg {
    flex: none;
    width: 20px;
    height: 20px;
    color: var(--b);
  }
  .banner small {
    display: block;
    color: var(--tp-muted);
    font-size: 12.5px;
  }
  .banner.holiday { --b: var(--tp-holiday); }

  /* ---------- Coming up and the calendar ---------- */

  .side {
    display: grid;
    align-content: start;
    gap: 4px;
    padding: 4px 0 8px;
    border-top: 1px solid var(--tp-line);
  }
  section {
    padding: 10px 16px;
  }
  h3 {
    margin: 0 0 10px;
    color: var(--tp-muted);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  .tiles {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(58px, 1fr));
    gap: 8px;
  }
  .tile {
    display: grid;
    justify-items: center;
    gap: 1px;
    padding: 0 0 7px;
    overflow: hidden;
    border: 1px solid var(--tp-line);
    border-radius: 10px;
    background: var(--ha-card-background, var(--card-background-color, #fff));
    color: inherit;
    font: inherit;
    cursor: pointer;
  }
  .tile:hover,
  .tile.selected {
    border-color: var(--t, var(--primary-color, #03a9f4));
  }
  .tile .wd {
    justify-self: stretch;
    padding: 3px 0;
    background: color-mix(in srgb, var(--t, var(--primary-color, #03a9f4)) 16%, transparent);
    color: var(--t, var(--primary-color, #03a9f4));
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
  .tile.moved {
    --t: var(--tp-holiday);
  }
  .tile .num {
    margin-top: 4px;
    font-size: 22px;
    font-weight: 600;
    line-height: 1;
  }
  .tile .mon {
    color: var(--tp-muted);
    font-size: 12px;
  }
  .dots {
    display: flex;
    gap: 3px;
    margin-top: 3px;
  }
  .dots i {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--c);
  }
  .detail {
    margin-top: 10px;
    color: var(--tp-muted);
    font-size: 13px;
  }
  .detail b {
    color: var(--tp-text);
    font-weight: 600;
  }

  .toggle {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    padding: 0;
    border: none;
    background: none;
    color: var(--tp-muted);
    font: inherit;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    cursor: pointer;
  }
  .toggle svg {
    width: 18px;
    height: 18px;
  }
  .toggle .chev {
    margin-left: auto;
    transition: transform 0.2s ease;
  }
  .toggle[aria-expanded="true"] .chev {
    transform: rotate(180deg);
  }

  .month {
    margin-top: 10px;
  }
  .month-nav {
    display: flex;
    align-items: center;
    gap: 4px;
    margin-bottom: 8px;
  }
  .month-nav .name {
    flex: 1;
    font-weight: 600;
  }
  .month-nav button {
    display: grid;
    place-items: center;
    min-width: 30px;
    height: 30px;
    padding: 0 8px;
    border: 1px solid var(--tp-line);
    border-radius: 8px;
    background: none;
    color: inherit;
    font: inherit;
    font-size: 13px;
    cursor: pointer;
  }
  .month-nav button svg {
    width: 18px;
    height: 18px;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 2px;
    text-align: center;
  }
  .grid .head {
    padding-bottom: 4px;
    color: var(--tp-muted);
    font-size: 11px;
    font-weight: 600;
  }
  .cell {
    position: relative;
    display: grid;
    place-items: center;
    height: 34px;
    font-size: 13px;
  }
  .cell span {
    display: grid;
    place-items: center;
    width: 28px;
    height: 28px;
    border-radius: 50%;
  }
  .cell.other { color: var(--tp-muted); opacity: 0.45; }
  .cell.past:not(.other) { color: var(--tp-muted); }
  .cell.today span { box-shadow: inset 0 0 0 2px var(--tp-text); font-weight: 700; }
  .cell.pickup span { background: var(--primary-color, #03a9f4); color: var(--text-primary-color, #fff); font-weight: 600; }
  .cell.pickup.moved span { background: var(--tp-holiday); }
  .cell.pickup.past span { opacity: 0.45; }
  .cell.holiday::after {
    content: "";
    position: absolute;
    bottom: 1px;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: var(--tp-holiday);
  }
  .legend {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 8px;
    color: var(--tp-muted);
    font-size: 12px;
  }
  .legend i {
    display: inline-block;
    width: 9px;
    height: 9px;
    margin-right: 5px;
    border-radius: 50%;
    vertical-align: -1px;
  }

  /* ---------- How pickup works ---------- */

  .info {
    position: absolute;
    inset: 0;
    z-index: 2;
    display: flex;
    flex-direction: column;
    background: var(--ha-card-background, var(--card-background-color, #fff));
    animation: rise 0.22s ease;
  }
  @keyframes rise {
    from { opacity: 0; transform: translateY(12px); }
  }
  .info-head {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 12px 12px 4px 16px;
  }
  .info-head h2 {
    flex: 1;
    margin: 0;
    font-size: 18px;
    font-weight: 600;
  }
  .info-head .round {
    background: var(--tp-surface);
    color: var(--tp-text);
    backdrop-filter: none;
  }
  .info-body {
    flex: 1;
    overflow: auto;
    padding: 4px 16px 16px;
    font-size: 14px;
    line-height: 1.45;
  }
  .rules {
    display: grid;
    gap: 10px;
    margin: 8px 0 16px;
    padding: 0;
    list-style: none;
  }
  .rules li {
    display: flex;
    gap: 10px;
  }
  .rules svg {
    flex: none;
    width: 20px;
    height: 20px;
    color: var(--tp-muted);
  }
  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13px;
  }
  th {
    padding: 6px 8px 6px 0;
    color: var(--tp-muted);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-align: left;
    text-transform: uppercase;
  }
  td {
    padding: 7px 8px 7px 0;
    border-top: 1px solid var(--tp-line);
    vertical-align: top;
  }
  td.moved {
    color: var(--tp-holiday);
    font-weight: 600;
  }
  td.same {
    color: var(--tp-muted);
  }
  .note {
    margin: 16px 0 0;
    color: var(--tp-muted);
  }
  .links {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
  }
  .links a {
    padding: 6px 12px;
    border-radius: 999px;
    background: var(--tp-surface);
    color: var(--primary-color, #03a9f4);
    font-weight: 500;
    text-decoration: none;
  }

  button:focus-visible {
    outline: 2px solid var(--primary-color, #03a9f4);
    outline-offset: 2px;
  }
`;
