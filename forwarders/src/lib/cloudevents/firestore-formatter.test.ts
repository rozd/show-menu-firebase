import {describe, expect, it} from "vitest";
import {
  buildFirestoreCloudEventsHeaders,
  FIRESTORE_CREATED_TYPE,
  flattenValue,
  mapDocumentToEventData,
} from "./firestore-formatter";
import {forwardFirestoreEvent} from "../forward-firestore";

/** Duck-typed stand-ins for admin Timestamp / DocumentReference / GeoPoint. */
const timestamp = (iso: string) => ({toDate: () => new Date(iso), seconds: 1, nanoseconds: 0});
const reference = (path: string) => ({path, firestore: {}});

describe("buildFirestoreCloudEventsHeaders", () => {
  it("matches the production firestore-forwarder envelope", () => {
    expect(buildFirestoreCloudEventsHeaders("show-menu-dev", "accounts/acc-1", FIRESTORE_CREATED_TYPE, {
      eventId: "evt-1", timestamp: "2026-11-05T10:00:00.000Z",
    })).toEqual({
      "Content-Type": "application/json",
      "ce-specversion": "1.0",
      "ce-type": "google.cloud.firestore.document.v1.created",
      "ce-source": "//firestore.googleapis.com/projects/show-menu-dev/databases/(default)",
      "ce-id": "evt-1",
      "ce-time": "2026-11-05T10:00:00.000Z",
      "ce-subject": "documents/accounts/acc-1",
    });
  });

  it("ce-id is the trigger's eventId, stable across redeliveries", () => {
    const ctx = {eventId: "evt-7", timestamp: "2026-11-05T10:00:00.000Z"};
    const a = buildFirestoreCloudEventsHeaders("p", "accounts/a", FIRESTORE_CREATED_TYPE, ctx);
    const b = buildFirestoreCloudEventsHeaders("p", "accounts/a", FIRESTORE_CREATED_TYPE, ctx);
    expect(a["ce-id"]).toBe("evt-7");
    expect(b["ce-id"]).toBe(a["ce-id"]);
  });

  it("falls back to a random id without an event context", () => {
    const a = buildFirestoreCloudEventsHeaders("p", "accounts/a", FIRESTORE_CREATED_TYPE);
    const b = buildFirestoreCloudEventsHeaders("p", "accounts/a", FIRESTORE_CREATED_TYPE);
    expect(a["ce-id"]).toMatch(/^[0-9a-f-]{36}$/);
    expect(a["ce-id"]).not.toBe(b["ce-id"]);
  });
});

describe("flattenValue", () => {
  it("keeps primitives, turns Timestamps and Dates into ISO strings", () => {
    expect(flattenValue("a")).toBe("a");
    expect(flattenValue(3)).toBe(3);
    expect(flattenValue(false)).toBe(false);
    expect(flattenValue(null)).toBeNull();
    expect(flattenValue(timestamp("2026-11-05T10:00:00.123Z"))).toBe("2026-11-05T10:00:00.123Z");
    expect(flattenValue(new Date("2026-11-05T10:00:00.000Z"))).toBe("2026-11-05T10:00:00.000Z");
  });

  it("flattens references, geo points, bytes, maps and arrays", () => {
    expect(flattenValue(reference("users/u-1"))).toBe("users/u-1");
    expect(flattenValue({latitude: 1.5, longitude: 2.5})).toEqual({latitude: 1.5, longitude: 2.5});
    expect(flattenValue(new Uint8Array([1, 2, 3]))).toBe("AQID");
    expect(flattenValue({a: [timestamp("2026-11-05T10:00:00.000Z"), {b: reference("x/y")}]}))
      .toEqual({a: ["2026-11-05T10:00:00.000Z", {b: "x/y"}]});
  });
});

describe("mapDocumentToEventData", () => {
  it("builds {path, documentId, data} like the production forwarder", () => {
    expect(mapDocumentToEventData("accounts/acc-1", {
      name: "Cafe", creator: "u-1", createdAt: timestamp("2026-11-05T10:00:00.123Z"),
    })).toEqual({
      path: "accounts/acc-1",
      documentId: "acc-1",
      data: {name: "Cafe", creator: "u-1", createdAt: "2026-11-05T10:00:00.123Z"},
    });
  });

  it("an empty document yields empty data", () => {
    expect(mapDocumentToEventData("accounts/a", undefined).data).toEqual({});
  });
});

describe("forwardFirestoreEvent", () => {
  it("POSTs headers + JSON body, without Authorization; same ce-id on redelivery", async () => {
    const calls: Array<{url: string; init: RequestInit}> = [];
    const fetchImpl = (async (url: string, init: RequestInit) => {
      calls.push({url, init});
      return new Response("", {status: 200});
    }) as unknown as typeof fetch;
    const ctx = {eventId: "evt-9", timestamp: "2026-11-05T10:00:00.000Z"};
    const options = {backendUrl: "http://localhost:8080", projectId: "show-menu-dev", fetchImpl};

    await forwardFirestoreEvent("accounts/acc-1", {creator: "u-1"}, ctx, FIRESTORE_CREATED_TYPE, options);
    await forwardFirestoreEvent("accounts/acc-1", {creator: "u-1"}, ctx, FIRESTORE_CREATED_TYPE, options);

    expect(calls).toHaveLength(2);
    expect(calls[0].url).toBe("http://localhost:8080");
    expect(calls[0].init.method).toBe("POST");
    const headers = calls[0].init.headers as Record<string, string>;
    expect(headers["ce-id"]).toBe("evt-9");
    expect(headers["Authorization"]).toBeUndefined();
    expect((calls[1].init.headers as Record<string, string>)["ce-id"]).toBe("evt-9");
    expect(JSON.parse(calls[0].init.body as string)).toEqual({
      path: "accounts/acc-1", documentId: "acc-1", data: {creator: "u-1"},
    });
  });

  it("never throws when the backend is down or answers non-2xx", async () => {
    const down = (async () => { throw new Error("ECONNREFUSED"); }) as unknown as typeof fetch;
    const bad = (async () => new Response("nope", {status: 401})) as unknown as typeof fetch;
    await expect(forwardFirestoreEvent("accounts/a", {}, {}, FIRESTORE_CREATED_TYPE, {fetchImpl: down}))
      .resolves.toBeUndefined();
    await expect(forwardFirestoreEvent("accounts/a", {}, {}, FIRESTORE_CREATED_TYPE, {fetchImpl: bad}))
      .resolves.toBeUndefined();
  });
});
