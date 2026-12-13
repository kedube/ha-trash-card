import { TrashPickupCard } from "./card";
import { CARD_TAG, CARD_VERSION, EDITOR_TAG } from "./const";
import { TrashPickupCardEditor } from "./editor";

if (!customElements.get(CARD_TAG)) customElements.define(CARD_TAG, TrashPickupCard);
if (!customElements.get(EDITOR_TAG)) customElements.define(EDITOR_TAG, TrashPickupCardEditor);

interface CustomCardEntry {
  type: string;
  name: string;
  description: string;
  preview?: boolean;
  documentationURL?: string;
}

const registry = window as unknown as { customCards?: CustomCardEntry[] };
registry.customCards ??= [];
if (!registry.customCards.some((c) => c.type === CARD_TAG)) {
  registry.customCards.push({
    type: CARD_TAG,
    name: "Trash Pickup Card",
    description: "When to put the trash and recycling out, with holiday delays and a little street scene.",
    preview: true,
    documentationURL: "https://github.com/kedube/ha-trash-card",
  });
}

console.info(
  `%c TRASH-PICKUP-CARD %c ${CARD_VERSION} `,
  "color:#fff;background:#6a3d9a;font-weight:700",
  "color:#6a3d9a;background:#fff",
);
