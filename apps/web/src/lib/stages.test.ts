import { describe, expect, it } from "vitest";

import { stages } from "./stages";

describe("stages", () => {
  it("covers all eight workflow stages", () => {
    expect(stages).toHaveLength(8);
  });
});
