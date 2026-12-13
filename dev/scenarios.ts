import type { TrashCardConfig } from "../src/types";

/** A Friday route in Massachusetts: a black trash bin and a blue recycling bin, moved to Saturday in holiday weeks. */
export const DEV_CONFIG: TrashCardConfig = {
  type: "custom:trash-pickup-card",
  title: "Leonard St",
  day: "friday",
  out_by: "07:00",
  remind_at: "17:00",
  streams: [
    { name: "Trash", kind: "cart", color: "#2b2d30" },
    { name: "Recycling", kind: "cart", color: "#1e88e5" },
  ],
  holidays: { preset: "us_ma" },
  note: "Friday route. Trash in the black bin, recycling in the blue bin.",
  links: [{ name: "City trash & recycling page", url: "https://example.org/trash" }],
};

export interface Scenario {
  label: string;
  /** Local time to show. */
  at: string;
}

/** Moments through a pickup week and the seasons, for trying the card and taking screenshots. */
export const SCENARIOS: Record<string, Scenario> = {
  later: { label: "Mon · 4 days to go", at: "2026-12-07T10:00" },
  tomorrow: { label: "Thu afternoon", at: "2026-12-10T14:30" },
  tonight: { label: "Thu evening · put it out", at: "2026-12-10T18:30" },
  morning: { label: "Fri dawn · pickup", at: "2026-12-11T06:45" },
  collected: { label: "Fri noon · collected", at: "2026-12-11T12:00" },
  holiday: { label: "Christmas week", at: "2026-12-22T11:00" },
  "holiday-night": { label: "Christmas night", at: "2026-12-25T19:30" },
  spring: { label: "Spring · Patriots' Day", at: "2027-04-21T09:00" },
  summer: { label: "Summer dusk", at: "2027-07-08T20:00" },
  autumn: { label: "Autumn · Columbus Day", at: "2026-10-14T13:00" },
};
