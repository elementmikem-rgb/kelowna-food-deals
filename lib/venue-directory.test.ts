import { describe, it, expect } from "vitest";
import { groupVenuesByCity } from "./venue-directory";

describe("groupVenuesByCity", () => {
  it("groups by town and sorts towns and venues by name", () => {
    const groups = groupVenuesByCity(
      [
        { id: 2, name: "Zed Pub", city: "Dartmouth" },
        { id: 1, name: "Anchor", city: "Dartmouth" },
        { id: 3, name: "Bar", city: "Bedford" },
      ],
      "Halifax",
    );
    expect(groups.map((g) => g.city)).toEqual(["Bedford", "Dartmouth"]);
    expect(groups[1].venues.map((v) => v.name)).toEqual(["Anchor", "Zed Pub"]);
  });

  it("files a venue with no town under the region name, so none is dropped", () => {
    expect(groupVenuesByCity([{ id: 1, name: "A", city: null }], "Halifax")).toEqual([
      { city: "Halifax", venues: [{ id: 1, name: "A", city: null }] },
    ]);
  });
});
