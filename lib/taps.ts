import { site } from "@/lib/site";

// Anonymous tap counting with GoatCounter: no cookies, no customer details.
// GoatCounter's script watches every element with data-goatcounter-click.
// The event name must not start with "/", or it would look like a page.
export function countTap(kind: "call" | "text" | "message", place: string) {
  return {
    "data-goatcounter-click": `${kind}-${place.toLowerCase().replaceAll(" ", "-")}`,
    "data-goatcounter-title": `Tapped ${kind} (${place})`,
  };
}

const code: string = site.goatcounterCode;

// Pinned version plus integrity hash: the browser refuses a changed file.
// Published at https://www.goatcounter.com/help/countjs-versions
export const tapCounterScript = code
  ? {
      src: "https://gc.zgo.at/count.v5.js",
      integrity:
        "sha384-atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ",
      crossOrigin: "anonymous" as const,
      "data-goatcounter": `https://${code}.goatcounter.com/count`,
    }
  : null;
