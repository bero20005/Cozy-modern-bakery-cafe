import { afterEach, describe, expect, it, vi } from "vitest";
import { site } from "@/config/site";
import { groupedHours } from "@/lib/opening-hours";
import { firstBookableDate, validateReservation } from "@/lib/reservation";

const now = new Date("2026-12-28T14:00:00Z"); // Monday 15:00 in Vienna, closed
const valid = { date: "2026-12-29", time: "10:00", guests: "2", name: " Ana ", email: "ana@example.com" };
const errorsFor = (change: object) => {
  const result = validateReservation({ ...valid, ...change }, now);
  return result.ok ? {} : result.errors;
};

describe("reservation rules", () => {
  it("accepts a valid booking and tidies it", () => {
    expect(validateReservation(valid, now)).toEqual({
      ok: true,
      data: { ...valid, guests: 2, name: "Ana" },
    });
  });
  it.each([
    [{ date: "" }, { date: "date_missing" }],
    [{ date: "2027-02-30" }, { date: "date_missing" }],
    [{ date: "2026-12-27" }, { date: "date_past" }],
    [{ date: "2027-01-04" }, { date: "date_closed" }],
    [{ date: "2027-03-10" }, { date: "date_far" }],
    [{ time: "10:15" }, { time: "time" }],
    [{ time: "17:30" }, { time: "time" }],
    [{ guests: "0" }, { guests: "guests" }],
    [{ guests: "9" }, { guests: "guests" }],
    [{ guests: "" }, { guests: "guests" }],
    [{ name: "  " }, { name: "name" }],
    [{ email: "ana@" }, { email: "email" }],
  ])("rejects %o", (change, errors) => expect(errorsFor(change)).toEqual(errors));
  it("survives junk sent straight to the server", () => {
    for (const junk of [null, undefined, "x", 5, [], { date: {}, name: [] }]) expect(validateReservation(junk, now).ok).toBe(false);
  });
  it("prefills the next open day", () => expect(firstBookableDate(now)).toBe("2026-12-29"));
});

describe("opening hours", () => {
  it("groups days with equal hours, Monday first", () => {
    expect(groupedHours().map(({ from, to }) => [from, to])).toEqual([[1, 1], [2, 5], [6, 0]]);
  });
});

describe("delivery", () => {
  const reservation = { ...valid, guests: 2 };
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.resetModules();
    vi.doUnmock("@/config/site");
  });
  const deliveryWith = async (demo: boolean) => {
    vi.resetModules();
    vi.doMock("@/config/site", () => ({ site: { ...site, demo } }));
    return (await import("@/lib/deliver-reservation")).deliverReservation;
  };
  it("sends nothing in demo mode", async () => {
    const send = vi.fn();
    vi.stubGlobal("fetch", send);
    const deliver = await deliveryWith(true);
    expect(await deliver(reservation)).toBe("demo");
    expect(send).not.toHaveBeenCalled();
  });
  it("never confirms a live booking that was not delivered", async () => {
    const deliver = await deliveryWith(false);
    vi.stubEnv("RESERVATION_WEBHOOK_URL", "");
    await expect(deliver(reservation)).rejects.toThrow("not set");
    vi.stubEnv("RESERVATION_WEBHOOK_URL", "https://hook.example");
    vi.stubGlobal("fetch", vi.fn(async () => new Response("", { status: 500 })));
    await expect(deliver(reservation)).rejects.toThrow("500");
    vi.stubGlobal("fetch", vi.fn(async () => new Response("ok")));
    expect(await deliver(reservation)).toBe("sent");
  });
});
