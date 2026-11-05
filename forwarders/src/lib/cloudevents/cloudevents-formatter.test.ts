import {describe, expect, it} from "vitest";
import type {UserRecord} from "firebase-admin/auth";
import {
  buildCloudEventsHeaders,
  mapUserRecordToAuthEventData,
  USER_CREATED_TYPE,
} from "./cloudevents-formatter";
import {forwardAuthEvent} from "../forward";

const user = (over: Partial<UserRecord> = {}): UserRecord => ({
  uid: "uid-1",
  email: "a@example.com",
  displayName: "Alice",
  photoURL: "https://x/y.png",
  phoneNumber: undefined,
  emailVerified: true,
  disabled: false,
  metadata: {creationTime: "Tue, 05 Nov 2026 10:00:00 GMT"},
  ...over,
} as unknown as UserRecord);

describe("buildCloudEventsHeaders", () => {
  it("uses the trigger's eventId as ce-id (stable across redeliveries)", () => {
    const ctx = {eventId: "evt-123", timestamp: "2026-11-05T10:00:00.000Z"};
    const a = buildCloudEventsHeaders("show-menu-dev", "uid-1", USER_CREATED_TYPE, ctx);
    const b = buildCloudEventsHeaders("show-menu-dev", "uid-1", USER_CREATED_TYPE, ctx);
    expect(a["ce-id"]).toBe("evt-123");
    expect(b["ce-id"]).toBe(a["ce-id"]);
    expect(a["ce-time"]).toBe("2026-11-05T10:00:00.000Z");
  });

  it("matches the production auth-forwarder envelope", () => {
    expect(buildCloudEventsHeaders("show-menu-dev", "uid-1", USER_CREATED_TYPE, {
      eventId: "evt-1", timestamp: "2026-11-05T10:00:00.000Z",
    })).toEqual({
      "Content-Type": "application/json",
      "ce-specversion": "1.0",
      "ce-type": "google.firebase.auth.user.v1.created",
      "ce-source": "//firebase.googleapis.com/projects/show-menu-dev",
      "ce-id": "evt-1",
      "ce-time": "2026-11-05T10:00:00.000Z",
      "ce-subject": "users/uid-1",
    });
  });

  it("falls back to a random id and the current time without an event context", () => {
    const a = buildCloudEventsHeaders("p", "u", USER_CREATED_TYPE);
    const b = buildCloudEventsHeaders("p", "u", USER_CREATED_TYPE);
    expect(a["ce-id"]).toMatch(/^[0-9a-f-]{36}$/);
    expect(a["ce-id"]).not.toBe(b["ce-id"]);
    expect(Number.isNaN(Date.parse(a["ce-time"]))).toBe(false);
  });
});

describe("mapUserRecordToAuthEventData", () => {
  it("maps like the production forwarder (photoURL→photoUrl, creationTime→createTime)", () => {
    expect(mapUserRecordToAuthEventData(user())).toEqual({
      uid: "uid-1",
      email: "a@example.com",
      displayName: "Alice",
      photoUrl: "https://x/y.png",
      phoneNumber: null,
      emailVerified: true,
      disabled: false,
      metadata: {createTime: "Tue, 05 Nov 2026 10:00:00 GMT"},
    });
  });

  it("turns empty strings into null and keeps false booleans", () => {
    const data = mapUserRecordToAuthEventData(user({
      email: "", displayName: "", photoURL: "", emailVerified: false,
    } as Partial<UserRecord>));
    expect(data.email).toBeNull();
    expect(data.displayName).toBeNull();
    expect(data.photoUrl).toBeNull();
    expect(data.emailVerified).toBe(false);
  });
});

describe("forwardAuthEvent", () => {
  it("POSTs headers + JSON body to the backend, without Authorization", async () => {
    const calls: Array<{url: string; init: RequestInit}> = [];
    const fetchImpl = (async (url: string, init: RequestInit) => {
      calls.push({url, init});
      return new Response("", {status: 200});
    }) as unknown as typeof fetch;

    await forwardAuthEvent(user(), {eventId: "evt-9", timestamp: "2026-11-05T10:00:00.000Z"},
      USER_CREATED_TYPE, {backendUrl: "http://localhost:8080", projectId: "show-menu-dev", fetchImpl});

    expect(calls).toHaveLength(1);
    expect(calls[0].url).toBe("http://localhost:8080");
    expect(calls[0].init.method).toBe("POST");
    const headers = calls[0].init.headers as Record<string, string>;
    expect(headers["ce-id"]).toBe("evt-9");
    expect(headers["Authorization"]).toBeUndefined();
    expect(JSON.parse(calls[0].init.body as string).uid).toBe("uid-1");
  });

  it("never throws when the backend is down or answers non-2xx", async () => {
    const down = (async () => { throw new Error("ECONNREFUSED"); }) as unknown as typeof fetch;
    const bad = (async () => new Response("nope", {status: 401})) as unknown as typeof fetch;
    await expect(forwardAuthEvent(user(), {}, USER_CREATED_TYPE, {fetchImpl: down})).resolves.toBeUndefined();
    await expect(forwardAuthEvent(user(), {}, USER_CREATED_TYPE, {fetchImpl: bad})).resolves.toBeUndefined();
  });
});
