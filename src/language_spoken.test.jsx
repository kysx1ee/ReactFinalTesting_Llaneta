import { describe, it, expect, vi } from "vitest";
import {
  capitalize,
  getAlpha2Code,
  countryExtractor,
  countryListLookup,
  getResponse
} from "./language_spoken";

// test it() with no args first
// it();

// test converting object to array of country names
describe("countryExtractor()", () => {
  it("converts array of country data objects to array of countries", () => {
    const inputObject = {
      0: { name: "Argentina" },
      1: { name: "Belize" },
      2: { name: "Bolivia" }
    };

    const actualValue = countryExtractor(inputObject);

    expect(actualValue[0]).toEqual("Argentina"); // check first
    expect(actualValue).toContain("Belize"); // check contains
    expect(actualValue[2] === "Bolivia").toBe(true); // check third
    expect(actualValue[3]).toBeUndefined(); // check out of bounds
  });
});

// mock httpRequest for API call
vi.mock("./utils/http-request", () => ({
  default: vi.fn()
}));

import httpRequest from "./utils/http-request";

// async test for countryListLookup
it("returns a list of countries for a given language code", async () => {
  const mockResponse = {
    data: {
      0: { name: "Argentina" },
      1: { name: "Belize" }
    }
  };

  httpRequest.mockResolvedValue(mockResponse); //mocking httpReq return value

  const result = await countryListLookup("es");

  expect(result).toEqual(["Argentina", "Belize"]); // check result
});
