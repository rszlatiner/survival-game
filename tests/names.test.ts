import { describe, expect, it } from "vitest";
import { isRudeName } from "@/lib/engine/names";

describe("isRudeName", () => {
  it("blocks rude names, including look-alike spellings and spacing", () => {
    for (const n of ["f u c k", "Sh1t Squad", "b!tch", "NAZI team", "p0rn"]) expect(isRudeName(n)).toBe(true);
  });
  it("blocks short unfriendly words only as whole words", () => {
    expect(isRudeName("Hell Raisers")).toBe(true);
    expect(isRudeName("Kill Bill")).toBe(true);
  });
  it("allows ordinary names (no Scunthorpe problem)", () => {
    for (const n of ["Class 8A", "The Assassins", "Shell Seekers", "Palm Pirates", "Bassists", "Hello Island", "Dumbo Crew", "Cocktail", "Scunthorpe", "Sussex", "Analysts", "Mathletes"])
      expect(isRudeName(n), n).toBe(false);
  });
});
